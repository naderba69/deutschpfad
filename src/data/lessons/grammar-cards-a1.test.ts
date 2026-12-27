/**
 * ب6 — توسيع بطاقات القواعد لدروس A1 (§0.82). الحارس البنيوي: كل بطاقة معلّمة
 * kind="grammar" وتنتمي إلى درس موجود، والمعرّفات فريدة، والحقول غير فارغة.
 * العدد مثبّت (14) حتى لا تختفي بطاقة بصمت. صحة الصياغة الألمانية تُراجع بالمصادر (§0.36).
 */
import {describe, expect, it} from "vitest";

import {GRAMMAR_CARDS_A1, withGrammarCards} from "./grammar-cards-a1";
import {LESSONS} from "./index";
import {grammarCardsOf} from "@/lib/srs/grammar-schedule";

describe("ب6: بطاقات القواعد لدروس A1", () => {
  const all = Object.entries(GRAMMAR_CARDS_A1).flatMap(([lessonId, cards]) =>
    cards.map((c) => ({lessonId, card: c})),
  );

  it("العدد مثبّت عند 14 بطاقة (توسيع §0.82)", () => {
    expect(all).toHaveLength(14);
  });

  it("كل درس مذكور موجود في الدروس وهو من A1", () => {
    for (const lessonId of Object.keys(GRAMMAR_CARDS_A1)) {
      const lesson = LESSONS.find((l) => l.id === lessonId);
      expect(lesson, lessonId).toBeDefined();
      expect(lesson?.level, lessonId).toBe("A1");
    }
  });

  it.each(all.map((x) => [x.lessonId, x.card] as const))("%s/%s معلّمة grammar وحقولها غير فارغة", (_l, card) => {
    expect(card.kind).toBe("grammar");
    expect(card.level).toBe("A1");
    expect(card.de.trim()).toBeTruthy();
    expect(card.ar.trim()).toBeTruthy();
    expect(card.example?.trim()).toBeTruthy();
    expect(card.exampleAr?.trim()).toBeTruthy();
  });

  it("المعرّفات فريدة عبر كل الدروس", () => {
    const ids = all.map((x) => x.card.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("الدروس الموسّعة تحوي بطاقاتها في LESSONS (بعد التحميل)", () => {
    const a101 = LESSONS.find((l) => l.id === "a1-01");
    expect(a101?.flashcards?.some((c) => c.id === "gr-a1-01-1")).toBe(true);
    expect(grammarCardsOf(a101?.flashcards).map((c) => c.id)).toContain("gr-a1-01-1");
  });

  it("withGrammarCards idempotent: لا يكرّر البطاقة إن أُضيفت مرتين", () => {
    const lesson = LESSONS.find((l) => l.id === "a1-06");
    if (!lesson) throw new Error("a1-06 مفقود");
    const once = withGrammarCards(lesson);
    const twice = withGrammarCards(once);
    expect(twice.flashcards?.length).toBe(once.flashcards?.length);
  });
});
