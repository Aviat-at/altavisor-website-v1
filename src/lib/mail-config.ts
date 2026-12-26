// Server routes share the business inbox and verified sender configuration.
// Override these defaults when the registered domain or mailbox differs.
export const CONTACT_EMAIL_TO = process.env.CONTACT_EMAIL_TO?.trim() || 'hello@ternoak.com';
export const CONTACT_EMAIL_FROM = process.env.CONTACT_EMAIL_FROM?.trim() || 'Morgan at TernOak <morgan@ternoak.com>';
