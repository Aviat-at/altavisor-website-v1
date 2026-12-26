import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));
vi.mock('resend', () => ({
  Resend: class {
    emails = { send: mockSend };
  },
}));

import { POST } from '@/app/api/contact/route';
import { resetRateLimits } from '@/lib/rate-limit';
import { MAX_ENQUIRY, MAX_FIELD } from '@/lib/limits';

function req(body: unknown, ip = '203.0.113.1') {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  }) as unknown as Parameters<typeof POST>[0];
}

const VALID = { name: 'Alice', email: 'alice@corp.com', businessName: 'Corp', message: 'We need job costing.' };

describe('POST /api/contact', () => {
  beforeEach(() => {
    mockSend.mockReset();
    resetRateLimits();
  });

  it('emails the business inbox and replies to the visitor', async () => {
    mockSend.mockResolvedValueOnce({ data: { id: 'x' }, error: null });
    const res = await POST(req(VALID));
    expect(res.status).toBe(200);
    const email = mockSend.mock.calls[0][0];
    expect(email.to).toBe('hello@ternoak.com');
    expect(email.replyTo).toBe('alice@corp.com');
    expect(email.html).toContain('We need job costing.');
  });

  it('returns 502, not success, when Resend refuses the email without throwing', async () => {
    mockSend.mockResolvedValueOnce({ data: null, error: { name: 'validation_error', message: 'domain is not verified' } });
    expect((await POST(req(VALID))).status).toBe(502);
  });

  it('returns 502 when Resend throws', async () => {
    mockSend.mockRejectedValueOnce(new Error('network'));
    expect((await POST(req(VALID))).status).toBe(502);
  });

  it('never logs the visitor details', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockSend.mockRejectedValueOnce(new Error('network'));
    await POST(req(VALID));
    expect(log).toHaveBeenCalled();
    expect(JSON.stringify(log.mock.calls)).not.toContain('alice');
    log.mockRestore();
  });

  it('accepts an enquiry at the limit and refuses one over it', async () => {
    mockSend.mockResolvedValue({ data: { id: 'x' }, error: null });
    expect((await POST(req({ ...VALID, message: 'x'.repeat(MAX_ENQUIRY) }))).status).toBe(200);
    expect((await POST(req({ ...VALID, message: 'x'.repeat(MAX_ENQUIRY + 1) }))).status).toBe(400);
    expect((await POST(req({ ...VALID, phone: '1'.repeat(MAX_FIELD + 1) }))).status).toBe(400);
    expect(mockSend).toHaveBeenCalledOnce();
  });

  it('escapes HTML in the email', async () => {
    mockSend.mockResolvedValueOnce({ data: { id: 'x' }, error: null });
    await POST(req({ ...VALID, message: '<script>alert(1)</script>' }));
    expect(mockSend.mock.calls[0][0].html).not.toContain('<script>');
  });

  it('requires a name, an email and a message', async () => {
    for (const field of ['name', 'email', 'message']) {
      expect((await POST(req({ ...VALID, [field]: '' }))).status).toBe(400);
    }
    expect(mockSend).not.toHaveBeenCalled();
  });
});
