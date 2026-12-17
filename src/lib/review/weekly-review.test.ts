import {beforeEach, describe, expect, it, vi} from "vitest";

const events: unknown[] = [];

vi.mock("@/lib/analytics/events", () => ({
  getRecentEventsResult: async () => ({ok: true, events}),
}));

import {computeWeekSummary} from "@/lib/review/weekly-review";

const now = () => Date.now();

describe("ملخص الأسبوع: الأخطاء المسجّلة تُحسب من البيانات", () => {
  beforeEach(() => {
    events.length = 0;
  });

  it("تمرينان: واحد صحيح وواحد خاطئ ⇒ خطأ واحد مسجَّل", async () => {
    events.push(
      {ts: now(), type: "exercise-result", correct: true, lessonId: "a1-01"},
      {ts: now(), type: "exercise-result", correct: false, lessonId: "a1-01"},
    );
    const s = await computeWeekSummary();
    expect(s.exercisesAnswered).toBe(2);
    expect(s.exercisesCorrect).toBe(1);
    expect(s.mistakesLogged).toBe(1);
  });

  it("كل الإجابات صحيحة ⇒ صفر أخطاء", async () => {
    events.push({ts: now(), type: "exercise-result", correct: true, lessonId: "a1-01"});
    const s = await computeWeekSummary();
    expect(s.mistakesLogged).toBe(0);
  });
});
