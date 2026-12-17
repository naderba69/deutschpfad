import {describe, it, expect} from "vitest";
import {applyEbbinghausReview, NORMAL_POLICY, LAPSE_RESCHEDULE_MS} from "./ebbinghaus";
import {createCard} from "./sm2";
import {countCardStats} from "./flashcard-service";
import {DAY_MS} from "./ebbinghaus";

const base = () => createCard({id: "c1", de: "Haus", ar: "بيت", source: "manual", level: "A1"} as never);

describe("L2: الفشل يجدول بعد 10 دقائق، والفاصل يطابق الموعد", () => {
  it("interval (بالأيام) × يوم = موعد الإعادة الفعلي", () => {
    const now = 1_000_000_000_000;
    const next = applyEbbinghausReview(base(), 0, now, NORMAL_POLICY);
    expect(next.due - now).toBe(LAPSE_RESCHEDULE_MS);
    expect(next.interval * DAY_MS).toBeCloseTo(LAPSE_RESCHEDULE_MS, 0);
  });
});

describe("L3: إحصاءات البطاقات", () => {
  it("البطاقة المتراجعة إلى الصفر ليست «جديدة»، والجديدة الحقيقية تُحسب", () => {
    const fresh = {...base(), id: "a", lastReview: null, repetitions: 0};
    const lapsed = {...base(), id: "b", lastReview: 123, repetitions: 0};
    const stats = countCardStats([fresh, lapsed] as never, 0);
    expect(stats.newCards).toBe(1);
    expect(stats.total).toBe(2);
  });
});
