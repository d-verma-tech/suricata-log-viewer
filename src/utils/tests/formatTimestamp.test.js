
import { describe, it, expect } from "vitest";
import {
  normalizeTimestamp,
  formatTimestamp,
} from "../formatTimestamp";

describe("normalizeTimestamp", () => {
  it("should convert Unix seconds into milliseconds", () => {
    expect(normalizeTimestamp(1786678931)).toBe(1786678931000);
  });

  it("should preserve Unix milliseconds", () => {
    expect(normalizeTimestamp(1786678923221)).toBe(1786678923221);
  });

  it("should support numeric strings", () => {
    expect(normalizeTimestamp("1786678931")).toBe(1786678931000);
  });

  it("should return null for missing timestamps", () => {
    expect(normalizeTimestamp(null)).toBeNull();
    expect(normalizeTimestamp(undefined)).toBeNull();
    expect(normalizeTimestamp("")).toBeNull();
  });

  it("should return null for invalid timestamps", () => {
    expect(normalizeTimestamp("invalid-date")).toBeNull();
    expect(normalizeTimestamp(NaN)).toBeNull();
  });

  it("should format a valid timestamp as a readable UTC date", () => {
    const result = formatTimestamp(1786678931);

    expect(result).toContain("UTC");
    expect(result).not.toBe("Unknown timestamp");
  });

  it("should display a fallback for invalid timestamps", () => {
    expect(formatTimestamp(null)).toBe("Unknown timestamp");
  });
});
