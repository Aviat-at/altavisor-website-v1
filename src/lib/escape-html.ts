const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escape user input before interpolating it into an HTML template. */
export function escapeHtml(value: unknown): string {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

/**
 * Flatten user input for use in an email header (subject, display name).
 * CR/LF in a header value allows header injection, so collapse all
 * whitespace runs into single spaces.
 */
export function escapeHeader(value: unknown): string {
  return String(value).replace(/\s+/g, ' ').trim();
}
