import {describe, it, expect} from "vitest";
import {sanitizePreferences} from "./preferences";

describe("بند 15: التفضيلات المستوردة تُتحقَّق منها", () => {
  it("قيم غير مسموحة تُستبدل بالافتراضي", () => {
    expect(sanitizePreferences({goal: "hacker", pace: "turbo"} as never)).toEqual({goal: "travel", pace: "medium"});
  });
  it("القيم الصحيحة تبقى كما هي", () => {
    expect(sanitizePreferences({goal: "exam", pace: "slow"} as never)).toEqual({goal: "exam", pace: "slow"});
  });
  it("قيمة غير كائن (تالفة) تعيد الافتراضي", () => {
    expect(sanitizePreferences(null)).toEqual({goal: "travel", pace: "medium"});
    expect(sanitizePreferences("x")).toEqual({goal: "travel", pace: "medium"});
  });
});
