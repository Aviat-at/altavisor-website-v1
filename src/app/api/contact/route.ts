import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const TEAM_EMAIL = 'hello@altavisor.com';
const FROM_EMAIL = 'morgan@altavisor.com';

interface MorganAnalysis {
  problem: string;
  solution: string;
  encouragement: string;
}

export async function POST(request: NextRequest) {
  const { name, email, company, service, message, morganAnalysis } = await request.json() as {
    name: string;
    email: string;
    company?: string;
    service?: string;
    message: string;
    morganAnalysis: MorganAnalysis;
  };

  if (!name || !email || !message || !morganAnalysis) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  const teamHtml = `
    <h2>New lead via Altavisor.com</h2>
    <table style="border-collapse:collapse;width:100%;font-family:sans-serif;font-size:15px;">
      <tr><td style="padding:8px;font-weight:600;color:#555;width:140px">Name</td><td style="padding:8px">${name}</td></tr>
      <tr><td style="padding:8px;font-weight:600;color:#555">Email</td><td style="padding:8px"><a href="mailto:${email}">${email}</a></td></tr>
      ${company ? `<tr><td style="padding:8px;font-weight:600;color:#555">Company</td><td style="padding:8px">${company}</td></tr>` : ''}
      ${service ? `<tr><td style="padding:8px;font-weight:600;color:#555">Service area</td><td style="padding:8px">${service}</td></tr>` : ''}
      <tr><td style="padding:8px;font-weight:600;color:#555;vertical-align:top">Brief</td><td style="padding:8px;white-space:pre-wrap">${message}</td></tr>
    </table>
    <hr style="margin:24px 0;border:none;border-top:1px solid #e5e7eb"/>
    <h3 style="color:#1f9277;margin-bottom:4px">Morgan's Analysis</h3>
    <p><strong>The challenge:</strong><br>${morganAnalysis.problem}</p>
    <p><strong>A path forward:</strong><br>${morganAnalysis.solution}</p>
    <p style="color:#6b7280;font-style:italic">${morganAnalysis.encouragement}</p>
  `;

  const userHtml = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111">
      <p style="font-size:16px;color:#6b7280">Hi ${name},</p>
      <p style="font-size:16px;line-height:1.7">I've reviewed the brief you shared with us. Here's what I found:</p>
      <div style="background:#f9fafb;border-left:4px solid #1f9277;padding:18px 22px;border-radius:0 8px 8px 0;margin:20px 0">
        <p style="margin:0 0 12px;font-size:15px"><strong style="color:#111">The challenge</strong><br><span style="color:#374151">${morganAnalysis.problem}</span></p>
        <p style="margin:0 0 12px;font-size:15px"><strong style="color:#111">A path forward</strong><br><span style="color:#374151">${morganAnalysis.solution}</span></p>
        <p style="margin:0;font-size:15px;color:#6b7280;font-style:italic">${morganAnalysis.encouragement}</p>
      </div>
      <p style="font-size:15px;line-height:1.7;color:#374151">Our team has also received your brief and will follow up within 24 hours. In the meantime, feel free to reply to this email with any questions.</p>
      <p style="font-size:15px;margin-top:28px">— Morgan<br><span style="color:#6b7280;font-size:13px">AI advisor at Altavisor</span></p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:28px 0"/>
      <p style="font-size:12px;color:#9ca3af">Altavisor · Waterloo, Ontario · hello@altavisor.com</p>
    </div>
  `;

  await Promise.all([
    resend.emails.send({
      from: FROM_EMAIL,
      to: TEAM_EMAIL,
      replyTo: email,
      subject: `New lead: ${name}${company ? ` — ${company}` : service ? ` — ${service}` : ''}`,
      html: teamHtml,
    }),
    resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `Here's what Morgan found — Altavisor`,
      html: userHtml,
    }),
  ]);

  return NextResponse.json({ ok: true });
}
