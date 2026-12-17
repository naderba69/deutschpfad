import { describe, expect, it } from "vitest";

import { parseDailyLimit, trustProxyWarning } from "./config";

describe("parseDailyLimit", () => {
  it("accepts positive safe integer quotas", () => {
    expect(parseDailyLimit("1")).toBe(1);
    expect(parseDailyLimit("250")).toBe(250);
  });

  it.each([undefined, "", "abc", "0", "-1", "1.5", "Infinity", "9007199254740992"])(
    "uses the finite default for invalid quota %s",
    (value) => {
      expect(parseDailyLimit(value)).toBe(50);
    },
  );

  it("rejects an invalid default rather than silently disabling the quota", () => {
    expect(() => parseDailyLimit("10", 0)).toThrow(RangeError);
    expect(() => parseDailyLimit("10", Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe("trustProxyWarning", () => {
  it("warns when server mode is on without a trusted proxy", () => {
    expect(trustProxyWarning(true, false)).toContain("TRUST_PROXY=1");
  });

  it.each([
    [true, true],
    [false, false],
    [false, true],
  ])("is silent for serverMode=%s trustProxy=%s", (serverMode, trustProxy) => {
    expect(trustProxyWarning(serverMode, trustProxy)).toBeNull();
  });
});
