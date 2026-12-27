/**
 * ب6 — توسيع بطاقات القواعد لدروس A1 وA2 (§0.82، §0.85). الحارس البنيوي: كل بطاقة معلّمة
 * kind="grammar" وتنتمي إلى درس موجود من مستواها، والمعرّفات فريدة، والحقول غير فارغة.
 * العدد مثبّت حتى لا تختفي بطاقة بصمت. صحة الصياغة الألمانية تُراجع بالمصادر (§0.36).
 */
import {describe, expect, it} from "vitest";

import {GRAMMAR_CARDS_A1, withGrammarCards} from "./grammar-cards-a1";
import {GRAMMAR_CARDS_A2} from "./grammar-cards-a2";
import {LESSONS} from "./index";
import {grammarCardsOf} from "@/lib/srs/grammar-schedule";

const ALL_MAPS = {...GRAMMAR_CARDS_A1, ...GRAMMAR_CARDS_A2};
const all = Object.entries(ALL_MAPS).flatMap(([lessonId, cards]) => cards.map((c) => ({lessonId, card: c})));

describe("ب6: بطاقات القواعد لدروس A1 وA2", () => {
  it("العدد مثبّت: 14 بطاقة A1 + 12 بطاقة A2", () => {
    expect(Object.values(GRAMMAR_CARDS_A1).flat()).toHaveLength(14);
    expect(Object.values(GRAMMAR_CARDS_A2).flat()).toHaveLength(12);
    expect(all).toHaveLength(26);
  });

  it("كل درس مذكور موجود وينتمي إلى مستوى بطاقته", () => {
    for (const {lessonId, card} of all) {
      const lesson = LESSONS.find((l) => l.id === lessonId);
      expect(lesson, lessonId).toBeDefined();
      expect(lesson?.level, lessonId).toBe(card.level);
    }
  });

  it.each(all.map((x) => [x.lessonId, x.card] as const))("%s/%s معلّمة grammar وحقولها غير فارغة", (_l, card) => {
    expect(card.kind).toBe("grammar");
    expect(["A1", "A2"]).toContain(card.level);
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
    const a201 = LESSONS.find((l) => l.id === "a2-01");
    expect(a201?.flashcards?.some((c) => c.id === "gr-a2-01-1")).toBe(true);
  });

  it("withGrammarCards idempotent: لا يكرّر البطاقة إن أُضيفت مرتين", () => {
    const lesson = LESSONS.find((l) => l.id === "a1-06");
    if (!lesson) throw new Error("a1-06 مفقود");
    const once = withGrammarCards(lesson);
    const twice = withGrammarCards(once);
    expect(twice.flashcards?.length).toBe(once.flashcards?.length);
  });
});
