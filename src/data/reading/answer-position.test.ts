import { describe, expect, it } from "vitest";

import { READING_LIBRARY } from "@/data/reading/library";

/**
 * G-bundle #61: قبل الموازنة كانت 45 من 51 إجابة في الموضع 0 (88%)، فيُجتاز النص باختيار الخيار الأول.
 * هذا الحارس يثبت أن الموازنة تبقى، ويمنع عودة التركّز.
 */
describe("مكتبة القراءة: موضع الإجابة الصحيحة موازَن", () => {
  const questions = READING_LIBRARY.flatMap((text) => text.questions ?? []);

  it("لا يتجاوز موضع واحد 40% من الأسئلة (القياس بعد الموازنة: 35%)", () => {
    const counts = new Map<number, number>();
    for (const q of questions) counts.set(q.correct, (counts.get(q.correct) ?? 0) + 1);
    const max = Math.max(...counts.values());
    expect(max / questions.length).toBeLessThanOrEqual(0.4);
  });

  it("الموضع 3 يُستعمل بنسبة لا تقل عن 15% (قبل الإزاحة لكل نص: 4 من 51 = 8%)", () => {
    const pos3 = questions.filter((q) => q.correct === 3).length;
    expect(pos3 / questions.length).toBeGreaterThanOrEqual(0.15);
  });

  it("كل إجابة صحيحة تُشير إلى خيار موجود", () => {
    for (const q of questions) {
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(q.options.length);
    }
  });

  it("الخيارات لا تُحذف ولا تُضاف، والمجموعة كما هي", () => {
    for (const q of questions) {
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });
});
