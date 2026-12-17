import {describe, it, expect} from "vitest";
import {READING_LIBRARY} from "@/data/reading/library";
import {prepareReadingQuestions} from "@/lib/reading/prepare-questions";

describe("تجهيز أسئلة القراءة", () => {
  it("نص الإجابة الصحيحة يبقى نفسه بعد الخلط، والفهرس الجديد يشير إليه", () => {
    for (const text of READING_LIBRARY) {
      const before = text.questions ?? [];
      const after = prepareReadingQuestions(before);
      expect(after.length).toBe(before.length);
      after.forEach((q, i) => {
        const original = before[i];
        expect(q.options[q.correct]).toBe(original.options[original.correct]);
        expect([...q.options].sort()).toEqual([...original.options].sort());
      });
    }
  });

  it("الإجابة الصحيحة لا تبقى دائماً في الموضع الأول (انحدار: كانت 88% في الموضع 0)", () => {
    const question = {q: "Q", qAr: "س", options: ["a", "b", "c", "d"], correct: 0};
    const positions = new Set<number>();
    for (let i = 0; i < 200; i++) positions.add(prepareReadingQuestions([question])[0].correct);
    expect(positions.size).toBeGreaterThan(1);
  });
});
