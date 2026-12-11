
import { describe, it, expect } from "vitest";
import { getSeverityInfo } from "../getSeverityInfo";

describe("getSeverityInfo", () => {
  it("should classify severity 1 as Critical", () => {
    expect(getSeverityInfo(1).label).toBe("Critical");
  });

  it("should classify severity 2 as High", () => {
    expect(getSeverityInfo(2).label).toBe("High");
  });

  it("should classify severity 3 as Medium", () => {
    expect(getSeverityInfo(3).label).toBe("Medium");
  });

  it("should classify severity 4 as Low", () => {
    expect(getSeverityInfo(4).label).toBe("Low");
  });

  it("should handle missing severity", () => {
    expect(getSeverityInfo(undefined).label).toBe("Unknown Severity");
    expect(getSeverityInfo(null).label).toBe("Unknown Severity");
  });

  it("should handle unexpected severity values", () => {
    expect(getSeverityInfo(99).label).toBe("Severity 99");
    expect(getSeverityInfo(99).className).toBe("severity-unknown");
  });

});
