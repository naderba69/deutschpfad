import { describe, expect, it } from "vitest";

import {
  LESSON_REWARD_KEY,
  claimLessonCompletionReward,
  readRewardedLessons,
} from "./lesson-completion-reward";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      data.set(k, v);
    },
  };
}

describe("مكافأة إتمام الدرس — مرة واحدة لكل درس", () => {
  it("أول إتمام يُمنح المكافأة", () => {
    const s = memoryStorage();
    expect(claimLessonCompletionReward("a1-01", s)).toBe(true);
    expect(readRewardedLessons(s)).toEqual(["a1-01"]);
  });

  it("تراجع ثم إعادة إتمام لا تمنح المكافأة مرة ثانية", () => {
    const s = memoryStorage();
    expect(claimLessonCompletionReward("a1-01", s)).toBe(true);
    // التراجع لا يمسح السجل (هو في completedLessons فقط)
    expect(claimLessonCompletionReward("a1-01", s)).toBe(false);
    expect(readRewardedLessons(s)).toEqual(["a1-01"]);
  });

  it("كل درس له مكافأته المستقلة", () => {
    const s = memoryStorage();
    expect(claimLessonCompletionReward("a1-01", s)).toBe(true);
    expect(claimLessonCompletionReward("a1-02", s)).toBe(true);
    expect(readRewardedLessons(s)).toEqual(["a1-01", "a1-02"]);
  });

  it("سجل تالف يُعامل كفارغ ولا يمنع المكافأة", () => {
    const s = memoryStorage({ [LESSON_REWARD_KEY]: "{not json" });
    expect(readRewardedLessons(s)).toEqual([]);
    expect(claimLessonCompletionReward("a1-01", s)).toBe(true);
  });

  it("بلا تخزين متاح لا تُمنح المكافأة", () => {
    expect(claimLessonCompletionReward("a1-01", undefined)).toBe(false);
  });

  it("إن فشل الحفظ لا تُمنح المكافأة", () => {
    const s = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(claimLessonCompletionReward("a1-01", s)).toBe(false);
  });
});
