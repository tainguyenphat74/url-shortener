/**
 * URL validation for the shortener. Only absolute http/https URLs are accepted;
 * everything else (other schemes, relative strings, garbage) is rejected.
 */
export function isValidUrl(input: string): boolean {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return false;
  }
  return url.protocol === "http:" || url.protocol === "https:";
}
