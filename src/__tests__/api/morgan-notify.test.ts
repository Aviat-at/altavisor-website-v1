import { describe, it, expect, vi, beforeEach } from 'vitest';

// ─── Mock Resend ──────────────────────────────────────────────────────────────
const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));
vi.mock('resend', () => ({
  Resend: class {
    emails = { send: mockSend };
  },
}));

import { POST } from '@/app/api/morgan/notify/route';
import { resetRateLimits } from '@/lib/rate-limit';
import { MAX_TRANSCRIPT } from '@/lib/limits';

// ─── Helper ──────────────────────────────────────────────────────────────────
// `ip` seeds x-forwarded-for so rate-limit cases can act as distinct clients.
function req(body: unknown, ip = '203.0.113.1') {
  return new Request('http://localhost/api/morgan/notify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  }) as unknown as Parameters<typeof POST>[0];
}

const VALID_BODY = {
  name: 'Alice',
  email: 'alice@corp.com',
  transcript: 'Alice: We need a billing system.\nMorgan: What scale are you operating at?',
};

// ─── Tests ───────────────────────────────────────────────────────────────────
describe('POST /api/morgan/notify — behavior', () => {
  beforeEach(() => {
    mockSend.mockReset();
    resetRateLimits();
  });

  it('returns { ok: true } and calls Resend when all fields are present', async () => {
    mockSend.mockResolvedValueOnce({ id: 'email-id-123' });
    const res = await POST(req(VALID_BODY));
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(mockSend).toHaveBeenCalledOnce();
  });

  it('sends to hello@ternoak.com', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req(VALID_BODY));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.to).toBe('hello@ternoak.com');
  });

  it('includes the lead name in the email subject', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req(VALID_BODY));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.subject).toContain('Alice');
  });

  it('includes name, email, and transcript in the email body', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req(VALID_BODY));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.html).toContain('Alice');
    expect(emailArgs.html).toContain('alice@corp.com');
    expect(emailArgs.html).toContain('billing system');
  });

  it('returns 502, not success, when Resend refuses the email without throwing', async () => {
    mockSend.mockResolvedValueOnce({ data: null, error: { name: 'validation_error', message: 'domain is not verified' } });
    const res = await POST(req(VALID_BODY));
    expect(res.status).toBe(502);
  });

  it('returns 502 when Resend throws', async () => {
    mockSend.mockRejectedValueOnce(new Error('Resend API error'));
    const res = await POST(req(VALID_BODY));
    expect(res.status).toBe(502);
  });
});

describe('POST /api/morgan/notify — validation', () => {
  beforeEach(() => {
    mockSend.mockReset();
    resetRateLimits();
  });

  it('returns 400 when name is missing', async () => {
    const res = await POST(req({ email: 'alice@corp.com', transcript: 'hi' }));
    expect(res.status).toBe(400);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 400 when email is missing', async () => {
    const res = await POST(req({ name: 'Alice', transcript: 'hi' }));
    expect(res.status).toBe(400);
  });

  it('returns 400 when transcript is missing', async () => {
    const res = await POST(req({ name: 'Alice', email: 'alice@corp.com' }));
    expect(res.status).toBe(400);
  });

  it('returns 400 for an empty name', async () => {
    const res = await POST(req({ name: '', email: 'alice@corp.com', transcript: 'hi' }));
    expect(res.status).toBe(400);
  });

  it('returns 400 for an empty transcript', async () => {
    const res = await POST(req({ name: 'Alice', email: 'alice@corp.com', transcript: '' }));
    expect(res.status).toBe(400);
  });

  it('returns 400 for a numeric name (truthy but not a string)', async () => {
    const res = await POST(req({ name: 42, email: 'alice@corp.com', transcript: 'hi' }));
    expect(res.status).toBe(400);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 400 for an object transcript rather than emailing "[object Object]"', async () => {
    const res = await POST(req({ name: 'Alice', email: 'alice@corp.com', transcript: { turns: [] } }));
    expect(res.status).toBe(400);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 400 for a whitespace-only transcript', async () => {
    const res = await POST(req({ name: 'Alice', email: 'alice@corp.com', transcript: '   \n  ' }));
    expect(res.status).toBe(400);
  });

  it('trims surrounding whitespace off accepted values', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req({ name: '  Alice  ', email: '  alice@corp.com  ', transcript: '  Alice: hi  ' }));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.subject).toBe('New lead via Morgan — Alice');
    expect(emailArgs.html).toContain('>Alice</td>');
    expect(emailArgs.html).toContain('>alice@corp.com</td>');
  });
});

describe('POST /api/morgan/notify — security', () => {
  beforeEach(() => {
    mockSend.mockReset();
    resetRateLimits();
  });

  it('escapes HTML in the name before embedding it in the email body', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    const res = await POST(req({
      name: '<script>alert("xss")</script>',
      email: 'attacker@evil.com',
      transcript: 'Some transcript',
    }));
    expect(res.status).toBe(200);

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.html).not.toContain('<script>');
    expect(emailArgs.html).toContain('&lt;script&gt;');
  });

  it('escapes HTML in the transcript', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req({
      name: 'Alice',
      email: 'alice@corp.com',
      transcript: 'Alice: <img src=x onerror="alert(1)"> we need help',
    }));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.html).not.toContain('<img src=x');
    expect(emailArgs.html).toContain('&lt;img src=x');
    expect(emailArgs.html).not.toContain('onerror="alert(1)"');
  });

  it('escapes HTML in the email address', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req({
      name: 'Alice',
      email: '"><script>steal()</script>@evil.com',
      transcript: 'Some transcript',
    }));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.html).not.toContain('<script>steal()</script>');
    expect(emailArgs.html).toContain('&lt;script&gt;');
  });

  it('strips CR/LF from the subject so a name cannot inject a mail header', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    await POST(req({
      name: 'Alice\r\nBcc: victim@example.com',
      email: 'alice@corp.com',
      transcript: 'Some transcript',
    }));

    const emailArgs = mockSend.mock.calls[0][0];
    expect(emailArgs.subject).not.toMatch(/[\r\n]/);
    expect(emailArgs.subject).toBe('New lead via Morgan — Alice Bcc: victim@example.com');
  });

  it('accepts a transcript at the limit and refuses one over it', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    expect((await POST(req({ ...VALID_BODY, transcript: 'x'.repeat(MAX_TRANSCRIPT) }))).status).toBe(200);
    expect((await POST(req({ ...VALID_BODY, transcript: 'x'.repeat(MAX_TRANSCRIPT + 1) }))).status).toBe(400);
    expect(mockSend).toHaveBeenCalledOnce();
  });

  it('does not crash with unicode characters in all fields', async () => {
    mockSend.mockResolvedValueOnce({ id: 'x' });
    const res = await POST(req({
      name: '日本語テスト 🚀',
      email: 'user@例え.jp',
      transcript: '用户: 我需要帮助。\nMorgan: 请告诉我更多。',
    }));
    expect(res.status).toBe(200);
  });

  it('returns 400 for a malformed JSON body instead of throwing', async () => {
    const malformed = new Request('http://localhost/api/morgan/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.1' },
      body: '{"name": ',
    }) as unknown as Parameters<typeof POST>[0];

    const res = await POST(malformed);
    expect(res.status).toBe(400);
    expect(mockSend).not.toHaveBeenCalled();
  });
});

// ─── Rate limiting ────────────────────────────────────────────────────────────
describe('POST /api/morgan/notify — rate limiting', () => {
  beforeEach(() => {
    mockSend.mockReset();
    resetRateLimits();
  });

  it('returns 429 with a Retry-After header once one client exceeds the window', async () => {
    mockSend.mockResolvedValue({ id: 'x' });

    for (let i = 0; i < 5; i++) {
      expect((await POST(req(VALID_BODY))).status).toBe(200);
    }

    const blocked = await POST(req(VALID_BODY));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(mockSend).toHaveBeenCalledTimes(5);
  });

  it('tracks clients independently by IP', async () => {
    mockSend.mockResolvedValue({ id: 'x' });

    for (let i = 0; i < 5; i++) await POST(req(VALID_BODY, '198.51.100.7'));
    expect((await POST(req(VALID_BODY, '198.51.100.7'))).status).toBe(429);
    expect((await POST(req(VALID_BODY, '198.51.100.8'))).status).toBe(200);
  });
});
