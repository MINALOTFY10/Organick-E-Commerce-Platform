/**
 * The API rate-limits sign-in by client address. Without help it would see only
 * this server's address, so we pass the visitor's one along. The shared key
 * proves the header comes from us and not from someone calling the API directly.
 */
export function clientHeaders(incoming: Headers): Record<string, string> {
  const key = process.env.BFF_SHARED_KEY;
  // Vercel overwrites X-Forwarded-For, so a visitor cannot choose this value there.
  const address = incoming.get("x-forwarded-for")?.split(",")[0].trim() || incoming.get("x-real-ip");

  return key && address ? { "X-Bff-Key": key, "X-Client-Ip": address } : {};
}
