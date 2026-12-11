
import { describe, it, expect } from "vitest";
import { parseEveLogs } from "../parseEveLogs";

describe("parseEveLogs", () => {
  it("should parse a single valid JSON event", () => {
    const input = '{"event_type":"alert","timestamp":1786678923221}';

    const result = parseEveLogs(input);

    expect(result.events).toHaveLength(1);
    expect(result.errors).toHaveLength(0);

    expect(result.events[0].data.event_type).toBe("alert");
    expect(result.events[0].lineNumber).toBe(1);
  });

  it("should parse multiple valid JSON lines", () => {
    const input = [
      '{"event_type":"alert"}',
      '{"event_type":"dns"}',
      '{"event_type":"http"}',
    ].join("\n");

    const result = parseEveLogs(input);

    expect(result.events).toHaveLength(3);
    expect(result.errors).toHaveLength(0);
  });

  it("should collect malformed JSON lines without stopping parsing", () => {
    const input = [
      '{"event_type":"alert"}',
      '{"event_type":',
      '{"event_type":"dns"}',
    ].join("\n");

    const result = parseEveLogs(input);

    expect(result.events).toHaveLength(2);
    expect(result.errors).toHaveLength(1);

    expect(result.errors[0].lineNumber).toBe(2);
    expect(result.errors[0].rawLine).toBe('{"event_type":');
  });

  it("should ignore empty lines", () => {
    const input = [
      '{"event_type":"alert"}',
      "",
      "   ",
      '{"event_type":"dns"}',
    ].join("\n");

    const result = parseEveLogs(input);

    expect(result.events).toHaveLength(2);
    expect(result.errors).toHaveLength(0);
  });

  it("should reject valid JSON that is not an event object", () => {
    const input = [
      '{"event_type":"alert"}',
      "null",
      "[]",
      '"hello"',
      "123",
    ].join("\n");

    const result = parseEveLogs(input);

    expect(result.events).toHaveLength(1);
    expect(result.errors).toHaveLength(4);
  });

  it("should preserve the original event data", () => {
    const input = JSON.stringify({
      event_type: "alert",
      src_ip: "10.0.0.14",
      alert: {
        severity: 1,
        signature: "Suspicious TLS connection",
      },
    });

    const result = parseEveLogs(input);

    expect(result.events[0].data).toEqual(JSON.parse(input));
  });
});
