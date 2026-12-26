import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { escapeHeader, escapeHtml } from '@/lib/escape-html';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { requiredString } from '@/lib/validate';
import { CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO } from '@/lib/mail-config';

const resend = new Resend(process.env.RESEND_API_KEY);

// One notification per completed conversation — 5/min is generous.
const RATE_LIMIT = { limit: 5, windowMs: 60_000 };

export async function POST(request: NextRequest) {
  const limit = rateLimit('morgan-notify', request, RATE_LIMIT);
  if (!limit.allowed) return tooManyRequests(limit.retryAfterSeconds);

  let body: { name?: unknown; email?: unknown; transcript?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const name = requiredString(body.name);
  const email = requiredString(body.email);
  const transcript = requiredString(body.transcript);

  if (!name || !email || !transcript) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  // Everything below is visitor-controlled: escape before it reaches the
  // template, and flatten the subject so CR/LF can't inject a mail header.
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTranscript = escapeHtml(transcript);
  const safeSubject = escapeHeader(name);

  try {
    await resend.emails.send({
      from: CONTACT_EMAIL_FROM,
      to: CONTACT_EMAIL_TO,
      subject: `New lead via Morgan — ${safeSubject}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:24px;">
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#B84F2D,#F0B66E);display:inline-block;"></div>
            <span style="font-weight:700;font-size:16px;color:#28171D;">TernOak · New lead via Morgan</span>
          </div>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
            <tr><td style="padding:8px 0;color:#79686B;font-size:14px;width:100px;">Name</td><td style="padding:8px 0;color:#28171D;font-size:14px;font-weight:600;">${safeName}</td></tr>
            <tr><td style="padding:8px 0;color:#79686B;font-size:14px;">Email</td><td style="padding:8px 0;color:#28171D;font-size:14px;font-weight:600;">${safeEmail}</td></tr>
          </table>
          <div style="background:#FBF5EB;border-radius:12px;padding:20px;">
            <p style="color:#79686B;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;margin:0 0 12px;">Conversation</p>
            <pre style="color:#28171D;font-size:13px;line-height:1.7;margin:0;white-space:pre-wrap;font-family:monospace;">${safeTranscript}</pre>
          </div>
        </div>
      `,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to send notification.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
