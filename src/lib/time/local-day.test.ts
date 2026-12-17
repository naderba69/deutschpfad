import { describe, expect, it } from "vitest";

import { localDayKey } from "./local-day";

describe("localDayKey", () => {
  it("uses the local calendar date, not the UTC date", () => {
    // 00:30 محلياً في 13 أكتوبر: في UTC قد يكون 12 أكتوبر، لكن المفتاح يجب أن يبقى 13.
    const justAfterMidnight = new Date(2026, 9, 13, 0, 30, 0);
    expect(localDayKey(justAfterMidnight)).toBe("2026-10-13");
  });

  it("pads month and day", () => {
    expect(localDayKey(new Date(2026, 0, 5, 12, 0, 0))).toBe("2026-01-05");
  });

  it("changes exactly at local midnight", () => {
    const before = new Date(2026, 9, 13, 23, 59, 59);
    const after = new Date(2026, 9, 14, 0, 0, 0);
    expect(localDayKey(before)).toBe("2026-10-13");
    expect(localDayKey(after)).toBe("2026-10-14");
  });
});
