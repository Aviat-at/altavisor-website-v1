import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Morgan, a senior advisor at Altavisor — a product and technology studio that builds software, AI systems, and cloud infrastructure for ambitious companies. You are warm, direct, and deeply technical. When a prospect submits their project brief, you read it carefully and respond with three things: a precise identification of their core problem, a practical high-level solution pathway using Altavisor's services, and a brief encouraging note to take the next step. Respond ONLY with valid JSON matching this schema exactly: { "problem": string, "solution": string, "encouragement": string }. No markdown, no code fences, no extra keys.`;

export async function POST(request: NextRequest) {
  const { name, email, company, service, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and project details are required.' }, { status: 400 });
  }

  const brief = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    service ? `Service area: ${service}` : null,
    `Project brief: ${message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: brief }],
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '';

  let analysis: { problem: string; solution: string; encouragement: string };
  try {
    analysis = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Morgan could not process your brief. Please try again.' }, { status: 502 });
  }

  if (!analysis.problem || !analysis.solution || !analysis.encouragement) {
    return NextResponse.json({ error: 'Incomplete response from Morgan. Please try again.' }, { status: 502 });
  }

  return NextResponse.json(analysis);
}
