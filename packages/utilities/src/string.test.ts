import { describe, expect, it } from "vitest";
import { countWords } from "./string";

describe("countWords", () => {
  it("should count words in a normal sentence", () => {
    expect(countWords("Hello world")).toBe(2);
  });

  it("should count words with multiple spaces", () => {
    expect(countWords("Hello    world   test")).toBe(3);
  });

  it("should handle empty string", () => {
    expect(countWords("")).toBe(0);
  });

  it("should handle string with only spaces", () => {
    expect(countWords("   ")).toBe(0);
  });

  it("should count single word", () => {
    expect(countWords("Hello")).toBe(1);
  });

  it("should handle string with leading and trailing spaces", () => {
    expect(countWords("  Hello world  ")).toBe(2);
  });

  it("should handle string with tabs and newlines", () => {
    expect(countWords("Hello\tworld\ntest")).toBe(3);
  });

  it("should count words in a longer sentence", () => {
    expect(countWords("The quick brown fox jumps over the lazy dog")).toBe(9);
  });

  it("should count long words as multiple words", () => {
    const twoHundredChars = "a".repeat(200);
    expect(countWords(twoHundredChars)).toBe(2);
    expect(countWords("Short " + twoHundredChars)).toBe(3);
  });

  it("should count Chinese Han characters individually", () => {
    expect(countWords("你好世界")).toBe(4);
  });

  it("should ignore Chinese punctuation when counting Han characters", () => {
    expect(countWords("你好，世界！")).toBe(4);
  });

  it("should count mixed Chinese and English without requiring spaces", () => {
    expect(countWords("今天meeting很多")).toBe(5);
  });

  it("should count mixed Chinese and numbers as separate units", () => {
    expect(countWords("版本v2已发布")).toBe(6);
  });
});
