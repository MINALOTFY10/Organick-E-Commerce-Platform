/**
 * Accept only a path inside this site as a place to send someone after sign-in.
 * Anything else (a full URL, "//host", "/\host") could be used to send them to
 * another site.
 */
export function safeRedirectPath(value: string | null | undefined): string | null {
  if (!value || !value.startsWith("/") || /^\/[\\/]/.test(value) || /[\t\r\n]/.test(value)) return null;
  return value;
}
