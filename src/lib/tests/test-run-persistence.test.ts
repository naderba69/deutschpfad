import {describe, expect, it} from "vitest";

import {
  clearTestRun,
  LONG_TEST_MINUTES,
  parseSavedTestRun,
  readTestRun,
  shouldPersistTestRun,
  testRunStorageKey,
  writeTestRun,
  type SavedTestRun,
} from "./test-run-persistence";

const sample: SavedTestRun = {
  runKey: 2,
  sectionIdx: 1,
  questionIdx: 3,
  left: 412,
  startedAt: 1_700_000_000_000,
  answers: [
    ["q1", "a"],
    ["q2", 3],
    ["q3", null],
  ],
};

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => (m.has(k) ? (m.get(k) as string) : null),
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    raw: m,
  };
}

describe("حفظ تقدّم الاختبارات الطويلة (W1-4)", () => {
  it("الاختبار يُعدّ طويلاً من 20 دقيقة فأكثر فقط", () => {
    expect(LONG_TEST_MINUTES).toBe(20);
    expect(shouldPersistTestRun([15, 15, 10, 10])).toBe(true);
    expect(shouldPersistTestRun([6, 4])).toBe(false);
    expect(shouldPersistTestRun([20])).toBe(true);
  });

  it("المفتاح يختلف حسب إعادة التشغيل والاختبار", () => {
    const a = testRunStorageKey({kind: "weekly", level: "b1", title: "x", resetKey: 0});
    const b = testRunStorageKey({kind: "weekly", level: "b1", title: "x", resetKey: 1});
    const c = testRunStorageKey({kind: "level", level: "b1", title: "x", resetKey: 0});
    expect(new Set([a, b, c]).size).toBe(3);
  });

  it("الكتابة ثم القراءة تُعيد الحالة كما هي", () => {
    const st = memoryStorage();
    writeTestRun("k", sample, st);
    expect(readTestRun("k", 4, st)).toEqual(sample);
  });

  it("لا قيمة محفوظة → null", () => {
    expect(readTestRun("missing", 4, memoryStorage())).toBeNull();
  });

  it("القسم خارج النطاق يُرفض", () => {
    const st = memoryStorage();
    writeTestRun("k", {...sample, sectionIdx: 9}, st);
    expect(readTestRun("k", 4, st)).toBeNull();
  });

  it("JSON تالف أو نسخة إصدار مختلفة تُرفض", () => {
    expect(parseSavedTestRun("{not json", 4)).toBeNull();
    expect(parseSavedTestRun(JSON.stringify({...sample, v: 99}), 4)).toBeNull();
  });

  it("قيم بأنواع خاطئة في الإجابات تُرفض", () => {
    const bad = {v: 1, ...sample, answers: [["q1", {obj: true}]]};
    expect(parseSavedTestRun(JSON.stringify(bad), 4)).toBeNull();
    const notArray = {v: 1, ...sample, answers: "x"};
    expect(parseSavedTestRun(JSON.stringify(notArray), 4)).toBeNull();
  });

  it("الوقت المتبقي السالب أو الكسري يُرفض", () => {
    expect(parseSavedTestRun(JSON.stringify({v: 1, ...sample, left: -5}), 4)).toBeNull();
    expect(parseSavedTestRun(JSON.stringify({v: 1, ...sample, left: 1.5}), 4)).toBeNull();
  });

  it("المسح يزيل المفتاح", () => {
    const st = memoryStorage();
    writeTestRun("k", sample, st);
    clearTestRun("k", st);
    expect(readTestRun("k", 4, st)).toBeNull();
  });

  it("بلا مخزن (خادم) لا يحدث شيء ولا يُرمى خطأ", () => {
    expect(readTestRun("k", 4, null)).toBeNull();
    expect(() => writeTestRun("k", sample, null)).not.toThrow();
    expect(() => clearTestRun("k", null)).not.toThrow();
  });
});
