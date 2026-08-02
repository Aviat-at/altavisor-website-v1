/**
 * Returns the trimmed value when `value` is a non-empty string, else null.
 *
 * A bare truthiness check lets through anything truthy — `42`, `{}`, `[]` —
 * which then reaches Claude or an email template coerced into nonsense like
 * "[object Object]". Whitespace-only input is rejected for the same reason.
 */
export function requiredString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}
