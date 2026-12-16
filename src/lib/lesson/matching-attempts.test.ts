import {describe, expect, it} from "vitest";

import {evaluateMatching} from "@/lib/lesson/exercise-engine";
import type {MatchingExercise} from "@/types/lesson";

const exercise = {
  id: "m1",
  type: "matching",
  pairs: [
    {left: "Hund", right: "Hund-Tier"},
    {left: "Katze", right: "Katzen-Tier"},
  ],
  explanation: "شرح",
  points: 10,
} as unknown as MatchingExercise;

const allPairs = exercise.pairs.map((p) => ({left: p.left, right: p.right}));

describe("تمرين الوصل: الأخطاء تُحسب", () => {
  it("بلا أخطاء: درجة كاملة", () => {
    const r = evaluateMatching(exercise, allPairs, 0);
    expect(r.isCorrect).toBe(true);
    expect(r.pointsEarned).toBe(10);
  });

  it("وصل كل الأزواج لكن بعد خطأ: ليس 100% ولا درجة كاملة", () => {
    const r = evaluateMatching(exercise, allPairs, 1);
    expect(r.isCorrect).toBe(false);
    expect(r.pointsEarned).toBe(0);
    expect(r.explanation).toContain("أخطأت 1 مرة");
  });

  it("الوصول الجزئي يبقى جزئياً", () => {
    const r = evaluateMatching(exercise, allPairs.slice(0, 1), 0);
    expect(r.partial).toBe(true);
    expect(r.isCorrect).toBe(false);
  });

  it("الاستدعاء القديم بلا عدد أخطاء يبقى صحيحاً", () => {
    expect(evaluateMatching(exercise, allPairs).isCorrect).toBe(true);
  });
});
