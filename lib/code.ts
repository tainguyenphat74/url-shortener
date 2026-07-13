/** Short-code generation: base62, fixed length. Pure and injectable for tests. */

const ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
export const CODE_LENGTH = 7;
export const CODE_PATTERN = /^[0-9A-Za-z]{7}$/;

/**
 * Generate a random base62 code of length {@link CODE_LENGTH}.
 * `rand` returns a float in [0, 1); it is injectable so tests are deterministic.
 * Uniqueness across the store is enforced by the DB (unique constraint + retry),
 * not here — this only guarantees a valid, well-distributed code.
 */
export function generateCode(rand: () => number = Math.random): string {
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    const idx = Math.floor(rand() * ALPHABET.length);
    code += ALPHABET[idx];
  }
  return code;
}

/** True when `code` matches the canonical short-code format. */
export function isValidCode(code: string): boolean {
  return CODE_PATTERN.test(code);
}
