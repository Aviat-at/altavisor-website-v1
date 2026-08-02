import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { requiredString } from '@/lib/validate';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Output is a short fixed-shape JSON object, so thinking is disabled explicitly:
// Claude Sonnet 5 thinks by default and would eat the 512-token budget.
const MODEL = 'claude-sonnet-5';
const MAX_TOKENS = 512;

// One submission per contact-form fill.
const RATE_LIMIT = { limit: 5, windowMs: 60_000 };

const SYSTEM_PROMPT = `You are Morgan, a senior advisor at Altavisor — a product and technology studio that builds software, AI systems, and cloud infrastructure for ambitious companies. You are warm, direct, and deeply technical. When a prospect submits their project brief, you read it carefully and respond with three things: a precise identification of their core problem, a practical high-level solution pathway using Altavisor's services, and a brief encouraging note to take the next step. Respond ONLY with valid JSON matching this schema exactly: { "problem": string, "solution": string, "encouragement": string }. No markdown, no code fences, no extra keys.`;

export async function POST(request: NextRequest) {
  const limit = rateLimit('morgan-one-shot', request, RATE_LIMIT);
  if (!limit.allowed) return tooManyRequests(limit.retryAfterSeconds);

  let body: {
    name?: unknown;
    email?: unknown;
    company?: unknown;
    service?: unknown;
    message?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const name = requiredString(body.name);
  const email = requiredString(body.email);
  const message = requiredString(body.message);

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and project details are required.' }, { status: 400 });
  }

  // Optional, but reject a present-and-wrong type rather than interpolating
  // "[object Object]" into the brief.
  const company = body.company == null ? '' : body.company;
  const service = body.service == null ? '' : body.service;
  if (typeof company !== 'string' || typeof service !== 'string') {
    return NextResponse.json({ error: 'Company and service area must be text.' }, { status: 400 });
  }

  const companyText = company.trim();
  const serviceText = service.trim();

  const brief = [
    `Name: ${name}`,
    `Email: ${email}`,
    companyText ? `Company: ${companyText}` : null,
    serviceText ? `Service area: ${serviceText}` : null,
    `Project brief: ${message}`,
  ]
    .filter(Boolean)
    .join('\n');

  let response;
  try {
    response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      thinking: { type: 'disabled' },
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: brief }],
    });
  } catch {
    return NextResponse.json({ error: 'Morgan is unavailable right now. Please try again.' }, { status: 502 });
  }

  const first = response.content[0];
  const text = first?.type === 'text' ? first.text : '';

  let analysis: { problem: string; solution: string; encouragement: string };
  try {
    analysis = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Morgan could not process your brief. Please try again.' }, { status: 502 });
  }

  if (!analysis?.problem || !analysis.solution || !analysis.encouragement) {
    return NextResponse.json({ error: 'Incomplete response from Morgan. Please try again.' }, { status: 502 });
  }

  return NextResponse.json(analysis);
}
