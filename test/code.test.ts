import { describe, it, expect } from "vitest";
import { generateCode, isValidCode, CODE_PATTERN } from "@/lib/code";

describe("generateCode", () => {
  it("produces a base62 code of length 7", () => {
    for (let i = 0; i < 100; i++) {
      expect(generateCode()).toMatch(CODE_PATTERN);
    }
  });

  it("is deterministic given a seeded random source", () => {
    const seq = [0, 0.25, 0.5, 0.75, 0.99, 0.5, 0];
    let i = 0;
    const rand = () => seq[i++ % seq.length];
    const a = generateCode(rand);
    i = 0;
    const b = generateCode(rand);
    expect(a).toBe(b);
    expect(a).toHaveLength(7);
  });

  it("maps rand extremes to the alphabet edges", () => {
    expect(generateCode(() => 0)).toBe("0000000");
    expect(generateCode(() => 0.999999)).toBe("zzzzzzz");
  });
});

describe("isValidCode", () => {
  it("accepts a well-formed code", () => {
    expect(isValidCode("aZ09bYx")).toBe(true);
  });

  it("rejects wrong length or illegal characters", () => {
    expect(isValidCode("short")).toBe(false);
    expect(isValidCode("toolongcode")).toBe(false);
    expect(isValidCode("abc-123")).toBe(false);
    expect(isValidCode("")).toBe(false);
  });
});
