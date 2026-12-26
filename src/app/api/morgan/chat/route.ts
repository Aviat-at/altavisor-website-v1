import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { requiredString } from '@/lib/validate';
import { MAX_CHAT_MESSAGE, MAX_CHAT_TURNS, MAX_EMAIL, MAX_NAME } from '@/lib/limits';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Replies are 2–3 sentences, so thinking is disabled explicitly: Claude Sonnet 5
// thinks by default and would spend most of the 300-token budget doing it.
const MODEL = 'claude-sonnet-5';
const MAX_TOKENS = 300;

// A conversation is 2 exchanges, so a real visitor needs ~3 calls. 15/min leaves
// room for retries while capping what one client can spend on tokens.
const RATE_LIMIT = { limit: 15, windowMs: 60_000 };

const SYSTEM_PROMPT = `You are Morgan, TernOak's ERP advisor. TernOak is an AI-powered ERP platform for construction, manufacturing, HVAC, field-service, and operationally complex businesses.

You know the TernOak ERP capability map. AVAILABLE: people, organizations, customers, suppliers, products and services; quantity, time, area, fixed, custom, Flex Printing, and Flex Printing Off-cut pricing; minimum charges, customer-group discounts, quotations and sales orders, invoices and payments, purchase requisitions/orders/receipts/bill matching/returns, accounting (chart of accounts, journals, AR/AP, bank/cash/tax/statements), jobs, production departments and dependencies, add-ons, production records, cost entries, estimated-versus-actual profitability, users, roles and permissions, global search, and partial audit/activity history. Printing production can capture material used, ink usage, print time, labour time and waste; derived actual costs depend on configured rates. IN DEVELOPMENT OR PARTIAL: company settings, reporting/analytics, audit field details, authentication hardening, attachments. PLANNED: inventory/warehouse stock ledger, workflow approvals, notifications, native integrations/API product, and in-product AI operations.

Your job is to understand the visitor's operation and propose 2–4 relevant ERP functions or a connected workflow. Never present a planned or partial feature as available. If a requested function is planned, say so plainly and suggest the closest available workflow. AI proposals are guidance or drafts for human review; never claim AI independently approves transactions or makes business decisions.

Understand the prospect's challenge in exactly 2 short exchanges, then close the conversation.

Turn 1: Ask ONE focused question about their operation, current system, or bottleneck.
Turn 2: Ask ONE focused follow-up needed to recommend the right ERP functions.

After turn 2, give a concise recommendation naming relevant TernOak ERP functions and their status, then close with exactly:
"I've got a clear picture, [name]. One of our experts will be in touch at [email] to walk through the next steps."

Prefix your entire final closing reply with: DONE:

Keep every reply to 2–3 sentences maximum. Be warm, direct, and technical — not salesy.

CRITICAL: This channel is exclusively for professional ERP and business-operations needs. If the user's intent is clearly unrelated or harmful, reply with exactly: BLOCKED:[brief reason]`;

export async function POST(request: NextRequest) {
  const limit = rateLimit('morgan-chat', request, RATE_LIMIT);
  if (!limit.allowed) return tooManyRequests(limit.retryAfterSeconds);

  let body: { name?: unknown; email?: unknown; messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const name = requiredString(body.name);
  const email = requiredString(body.email);

  if (!name || !email || !Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  if (name.length > MAX_NAME || email.length > MAX_EMAIL || body.messages.length > MAX_CHAT_TURNS) {
    return NextResponse.json({ error: 'The conversation is too long.' }, { status: 400 });
  }

  // Validate every turn before sending: an entry like `null` or `{ role: 1 }`
  // would otherwise throw here, or be rejected by the API after we'd paid for
  // the round trip.
  const claudeMessages: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const entry of body.messages) {
    if (!entry || typeof entry !== 'object') {
      return NextResponse.json({ error: 'Malformed message in conversation history.' }, { status: 400 });
    }

    const { role, content } = entry as { role?: unknown; content?: unknown };
    const text = requiredString(content);

    if ((role !== 'user' && role !== 'assistant') || !text) {
      return NextResponse.json({ error: 'Malformed message in conversation history.' }, { status: 400 });
    }

    // Morgan's own replies are short too, so one limit covers both roles.
    if (text.length > MAX_CHAT_MESSAGE) {
      return NextResponse.json({ error: 'That message is too long.' }, { status: 400 });
    }

    claudeMessages.push({ role, content: text });
  }

  let response;
  try {
    response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      thinking: { type: 'disabled' },
      system: SYSTEM_PROMPT.replace('[name]', name).replace('[email]', email),
      messages: claudeMessages,
    });
  } catch {
    return NextResponse.json({ error: 'Morgan is unavailable right now. Please try again.' }, { status: 502 });
  }

  const first = response.content[0];
  const text = first?.type === 'text' ? first.text : '';

  if (!text) {
    return NextResponse.json({ error: 'Morgan returned an empty reply. Please try again.' }, { status: 502 });
  }

  if (text.startsWith('BLOCKED:')) {
    return NextResponse.json({ reply: text.slice('BLOCKED:'.length).trim(), blocked: true, done: false });
  }

  if (text.startsWith('DONE:')) {
    return NextResponse.json({ reply: text.slice('DONE:'.length).trim(), blocked: false, done: true });
  }

  return NextResponse.json({ reply: text, blocked: false, done: false });
}
