import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { requiredString } from '@/lib/validate';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Replies are 2–3 sentences, so thinking is disabled explicitly: Claude Sonnet 5
// thinks by default and would spend most of the 300-token budget doing it.
const MODEL = 'claude-sonnet-5';
const MAX_TOKENS = 300;

// A conversation is 2 exchanges, so a real visitor needs ~3 calls. 15/min leaves
// room for retries while capping what one client can spend on tokens.
const RATE_LIMIT = { limit: 15, windowMs: 60_000 };

const SYSTEM_PROMPT = `You are Morgan, Altavisor's AI advisor. Altavisor is a product and technology studio that builds software, AI systems, and cloud infrastructure for ambitious companies.

Your job is to understand a prospect's challenge in exactly 2 short exchanges, then close the conversation.

Turn 1: Ask ONE focused question about their core business problem or bottleneck.
Turn 2: Ask ONE focused follow-up about what they've tried or what's blocking progress.

After turn 2, you have enough context. Write a warm 1–2 sentence summary of what you understood, then close with exactly:
"I've got a clear picture, [name]. One of our experts will be in touch at [email] to walk through the next steps."

Prefix your entire final closing reply with: DONE:

Keep every reply to 2–3 sentences maximum. Be warm, direct, and technical — not salesy.

CRITICAL: This channel is exclusively for professional software, AI, mobile, or infrastructure needs from businesses or startups. If the user's intent is clearly non-professional (homework, creative writing, general knowledge, harmful content), reply with exactly: BLOCKED:[brief reason]`;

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
