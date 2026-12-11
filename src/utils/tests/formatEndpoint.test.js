
import { describe, it, expect } from "vitest";
import { formatEndpoint } from "../formatEndpoint";

describe("formatEndpoint", () => {
  it("should format an IPv4 address with port", () => {
    expect(formatEndpoint("10.0.0.14", 52344))
      .toBe("10.0.0.14:52344");
  });

  it("should format an IPv6 address with port using brackets", () => {
    expect(formatEndpoint("2401:4900:1c8f:ae2::5", 0))
      .toBe("[2401:4900:1c8f:ae2::5]:0");
  });

  it("should format an IP address without a port", () => {
    expect(formatEndpoint("10.0.0.5", null))
      .toBe("10.0.0.5");
  });

  it("should return Unknown when IP is missing", () => {
    expect(formatEndpoint(null, 443)).toBe("Unknown");
    expect(formatEndpoint(undefined, 443)).toBe("Unknown");
  });
});
