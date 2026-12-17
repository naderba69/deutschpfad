import {describe, it, expect} from "vitest";
import {LESSONS} from "@/data/lessons";

/**
 * قواعد بنية الدرس. كل درس يجب أن يحققها، بلا استثناء.
 * القواعد مأخوذة من عقد النوع `Lesson` في src/types/lesson.ts (الحقول الإلزامية).
 */
describe("قواعد بنية الدروس", () => {
  const lessons = LESSONS as any[];

  it("عدد الدروس 54", () => {
    expect(lessons.length).toBe(54);
  });

  it.each(lessons.map((l) => [l.id, l]))("%s يحقق بنية الدرس الإلزامية", (_id, l) => {
    // هوية
    expect(typeof l.id).toBe("string");
    expect(l.id).toMatch(/^(a1|a2|b1|b2)-\d{2}[a-z]?$/);
    expect(l.level).toBe(String(l.id.slice(0, 2)).toUpperCase());
    expect(typeof l.titleDe).toBe("string");
    expect(l.titleDe.length).toBeGreaterThan(0);
    expect(l.titleAr.length).toBeGreaterThan(0);
    expect(typeof l.summary).toBe("string");
    // المراحل الإلزامية
    expect(Array.isArray(l.lernziele) && l.lernziele.length > 0).toBe(true);
    expect(l.einfuehrung).toBeTruthy();
    expect(Array.isArray(l.theory) && l.theory.length > 0).toBe(true);
    expect(l.listening && Array.isArray(l.listening.items) && Array.isArray(l.listening.questions)).toBe(true);
    expect(l.pronunciation).toBeTruthy();
    expect(Array.isArray(l.writing)).toBe(true);
    expect(Array.isArray(l.practiceBank) && l.practiceBank.length > 0).toBe(true);
    expect(l.fehlerUndTipps).toBeTruthy();
    expect(Array.isArray(l.miniTest) && l.miniTest.length > 0).toBe(true);
    expect(Array.isArray(l.flashcards)).toBe(true);
  });

  it("داخل كل وحدة: أرقام order فريدة وغير سالبة (الترتيب داخل الوحدة لا يتكرر)", () => {
    const byUnit: Record<string, number[]> = {};
    for (const l of lessons) (byUnit[l.unitId] ??= []).push(l.order);
    for (const [unit, orders] of Object.entries(byUnit)) {
      expect(new Set(orders).size, `تكرار order في الوحدة ${unit}`).toBe(orders.length);
      for (const o of orders) expect(o).toBeGreaterThanOrEqual(0);
    }
  });
});
