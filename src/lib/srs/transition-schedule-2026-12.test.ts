/**
 * ب7 — جدولة نقاط التبديل تلقائياً (§0.83). الحارس:
 *  - نقاط التبديل بطاقات قواعد من A1 فقط، ومعرّفاتها فريدة.
 *  - عند إتمام درس من مستوى أعلى تُعاد نقاط التبديل المستوى الأدنى تلقائياً.
 *  - لا تُعاد نقاط التبديل لدروس A1 نفسها (لا تبديل تحت المستوى الأول).
 */
import {describe, expect, it} from "vitest";

import {LESSONS} from "@/data/lessons";
import {transitionCardsBefore} from "./grammar-schedule";

describe("ب7: نقاط التبديل تُجدوَل تلقائياً", () => {
  const flagged = LESSONS.flatMap((l) => (l.flashcards ?? []).filter((c) => c.transition).map((c) => ({lesson: l, card: c})));

  it("نقاط التبديل موجودة وكلها بطاقات قواعد من A1، ومعرّفاتها فريدة", () => {
    expect(flagged.length).toBeGreaterThanOrEqual(3);
    for (const {lesson, card} of flagged) {
      expect(lesson.level, card.id).toBe("A1");
      expect(card.kind, card.id).toBe("grammar");
    }
    const ids = flagged.map((x) => x.card.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("عند درس من A2 تُعاد نقاط التبديل من A1", () => {
    const ids = transitionCardsBefore("A2", LESSONS).map((c) => c.id);
    for (const {card} of flagged) expect(ids).toContain(card.id);
  });

  it("درس من A1 لا يضيف نقاط تبديل (لا مستوى أدنى)", () => {
    expect(transitionCardsBefore("A1", LESSONS)).toEqual([]);
    expect(transitionCardsBefore(undefined, LESSONS)).toEqual([]);
  });

  it("درس من B1 يضيف نقاط A1 (المستوى الأدنى كله)", () => {
    const ids = transitionCardsBefore("B1", LESSONS).map((c) => c.id);
    for (const {card} of flagged) expect(ids).toContain(card.id);
  });
});
