
import { describe, it, expect } from "vitest";
import { formatEventSummary } from "../formatEventSummary";

describe("formatEventSummary", () => {
  it("should generate an alert summary", () => {
    const event = {
      event_type: "alert",
      alert: {
        signature: "Suspicious TLS connection",
        severity: 1,
      },
    };

    expect(formatEventSummary(event))
      .toContain("Suspicious TLS connection");
  });

  it("should generate a DNS summary", () => {
    const event = {
      event_type: "dns",
      dns: {
        rrname: "example.com",
        rrtype: "A",
      },
    };

    const result = formatEventSummary(event);

    expect(result).toContain("example.com");
    expect(result).toContain("A");
  });

  it("should generate an HTTP summary", () => {
    const event = {
      event_type: "http",
      http: {
        http_method: "GET",
        url: "/reports",
        status: 200,
      },
    };

    const result = formatEventSummary(event);

    expect(result).toContain("GET");
    expect(result).toContain("/reports");
    expect(result).toContain("200");
  });

  it("should handle unknown event types", () => {
    const result = formatEventSummary({
      event_type: "custom_event",
    });

    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  it("should generate a DNS query summary with record type", () => {
    const event = {
        event_type: "dns",
        dns: {
            type: "query",
            rrname: "example.com",
            rrtype: "A",
        },
    };

    const result = formatEventSummary(event);

    expect(result).toContain("DNS query");
    expect(result).toContain("example.com");
    expect(result).toContain("A");
});
});
