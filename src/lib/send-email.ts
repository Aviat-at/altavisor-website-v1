import { Resend } from 'resend';
import { CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO } from './mail-config';

interface BusinessEmail {
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Email the business inbox, or throw if it was not accepted.
 *
 * Resend reports a refusal (unverified domain, bad key, quota) by returning
 * `{ error }` rather than throwing. Ignoring that would tell a visitor their
 * enquiry was sent when it was lost.
 *
 * The client is created here, not when the module loads, so the site can be
 * built without the key.
 */
export async function sendBusinessEmail(email: BusinessEmail): Promise<void> {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({ from: CONTACT_EMAIL_FROM, to: CONTACT_EMAIL_TO, ...email });
    if (result.error) throw new Error(`${result.error.name}: ${result.error.message}`);
  } catch (error) {
    // For the host's logs. Only the reason: never the visitor's details.
    console.error('Business email was not accepted:', error instanceof Error ? error.message : 'unknown error');
    throw error;
  }
}
