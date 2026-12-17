import {describe, expect, it} from "vitest";
import {ownMistakesForLesson, pickMistakeSlots} from "@/lib/lesson-summary-mistakes";
import type {NotebookEntry} from "@/lib/storage/error-notebook";

const common = [
  {wrong: "der Tisch ist", right: "Tisch ist", whyAr: "شرح 1"},
  {wrong: "Ich bin Student", right: "Ich bin Student/in", whyAr: "شرح 2"},
  {wrong: "شرح 3 خطأ", right: "صح 3", whyAr: "شرح 3"},
];

function row(p: Partial<NotebookEntry> & {id: string}): NotebookEntry {
  return {
    errorType: "gender",
    explanation: "شرح الخطأ",
    count: 1,
    lastAt: 1,
    firstAt: 1,
    ...p,
  };
}

describe("ownMistakesForLesson", () => {
  it("keeps only entries of the same lesson that are not self-marked as reviewed", () => {
    const rows = [
      row({id: "a1-01::e1", lessonId: "a1-01"}),
      row({id: "a1-02::e1", lessonId: "a1-02"}),
      row({id: "a1-01::e2", lessonId: "a1-01", mastered: true}),
      row({id: "a1-01::e3", lessonId: "a1-01", explanation: "", correctAnswer: undefined}),
      row({id: "old::e4"}),
    ];
    expect(ownMistakesForLesson(rows, "a1-01").map((r) => r.id)).toEqual(["a1-01::e1"]);
  });

  it("orders by repeat count, then by most recent", () => {
    const rows = [
      row({id: "x", lessonId: "a1-01", count: 1, lastAt: 9}),
      row({id: "y", lessonId: "a1-01", count: 3, lastAt: 1}),
      row({id: "z", lessonId: "a1-01", count: 3, lastAt: 5}),
    ];
    expect(ownMistakesForLesson(rows, "a1-01").map((r) => r.id)).toEqual(["z", "y", "x"]);
  });
});

describe("pickMistakeSlots", () => {
  it("fills the slots with the learner's own errors first, then common lesson mistakes", () => {
    const rows = [row({id: "a1-01::e1", lessonId: "a1-01", count: 2, correctAnswer: "der Tisch"})];
    const slots = pickMistakeSlots(rows, "a1-01", common, 2);
    expect(slots.map((s) => s.kind)).toEqual(["own", "common"]);
    expect(slots[0]).toMatchObject({kind: "own", count: 2, correctAnswer: "der Tisch"});
    expect(slots[1]).toMatchObject({kind: "common", wrong: "der Tisch ist"});
  });

  it("never exceeds the slot count and uses no own errors from other lessons", () => {
    const rows = [
      row({id: "a1-02::e1", lessonId: "a1-02", count: 9}),
      row({id: "a1-01::e1", lessonId: "a1-01", count: 1}),
      row({id: "a1-01::e2", lessonId: "a1-01", count: 2}),
      row({id: "a1-01::e3", lessonId: "a1-01", count: 3}),
    ];
    const slots = pickMistakeSlots(rows, "a1-01", common, 2);
    expect(slots).toHaveLength(2);
    expect(slots.every((s) => s.kind === "own")).toBe(true);
    expect(slots.map((s) => s.key)).toEqual(["a1-01::e3", "a1-01::e2"]);
  });

  it("falls back to common mistakes when the device has no record", () => {
    const slots = pickMistakeSlots([], "a1-01", common, 2);
    expect(slots.map((s) => s.kind)).toEqual(["common", "common"]);
  });

  it("returns fewer slots when the lesson has fewer common mistakes and no own record", () => {
    expect(pickMistakeSlots([], "a1-01", common.slice(0, 1), 2)).toHaveLength(1);
    expect(pickMistakeSlots([], "a1-01", [], 2)).toHaveLength(0);
  });
});
