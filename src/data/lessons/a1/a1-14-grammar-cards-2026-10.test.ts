import {describe, expect, it} from "vitest";

import {lessonA114} from "@/data/lessons/a1/a1-14";
import {lessonA114B} from "@/data/lessons/a1/a1-14b";

/** gr1–gr2 في a1-14 وgr3 في a1-14b (تقسيم ب8). */
const allCards = [...lessonA114.flashcards, ...lessonA114B.flashcards];

/**
 * ب6 — ثلاث بطاقات قواعد للماضي المحكيّ تدخل جدولة المراجعة مع المفردات (عبر "أضف إلى الحقيبة").
 * هذا الحارس يثبت أن كل بطاقة قاعدة موجودة ومعرّفها فريد، وأن مثالها يحوي صيغة الـ Partizip
 * التي تشرحها القاعدة. المراجعة الألمانية البشرية لم تُنجز بعد (§0.76).
 */
describe("ب6: بطاقات قواعد الماضي المحكيّ (a1-14)", () => {
  // gr4 (ohne ge-) و gr5 (الشاذ) تحذفهما بطاقات المفردات الموجودة (besucht، gelesen)
  const expected: Record<string, string> = {
    gr1: "gemacht",
    gr2: "gekommen",
    gr3: "angerufen",
  };

  it.each(Object.entries(expected))("%s موجودة وأمثلتها تحوي %s", (id, form) => {
    const card = allCards.find((c) => c.id === id);
    expect(card, id).toBeDefined();
    expect(card?.example ?? "", id).toContain(form);
    expect(card?.ar.trim().length ?? 0, id).toBeGreaterThan(0);
  });

  it("معرّفات البطاقات فريدة", () => {
    const ids = allCards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
