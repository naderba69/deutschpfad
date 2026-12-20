import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

import {getLessonStars, setLessonStars} from "@/lib/gamification/mastery";

let values: Map<string, string>;
let storage: Storage;

describe("نجوم الإتقان: لا تنقص أبداً", () => {
  beforeEach(() => {
    values = new Map();
    storage = {
      get length() { return values.size; },
      clear: () => values.clear(),
      getItem: (key) => values.get(key) ?? null,
      key: (index) => [...values.keys()][index] ?? null,
      removeItem: (key) => { values.delete(key); },
      setItem: (key, value) => { values.set(key, String(value)); },
    } as Storage;
    vi.stubGlobal("window", {localStorage: storage});
    vi.stubGlobal("localStorage", storage);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("نجمتان ثم تسجيل خطأ لاحقاً (نجمة واحدة) تُبقي النجمتين", () => {
    setLessonStars("a1-01", 2);
    setLessonStars("a1-01", 1);
    expect(getLessonStars("a1-01")).toBe(2);
  });

  it("الزيادة تُحفظ", () => {
    setLessonStars("a1-01", 1);
    setLessonStars("a1-01", 2);
    expect(getLessonStars("a1-01")).toBe(2);
  });

  it("القيم خارج النطاق تُقصّ إلى 0..3 ولا تُخفض نجوماً محفوظة", () => {
    setLessonStars("a1-02", 9);
    expect(getLessonStars("a1-02")).toBe(3);
    setLessonStars("a1-02", -4);
    expect(getLessonStars("a1-02")).toBe(3);
  });

  it("كل درس مستقل", () => {
    setLessonStars("a1-03", 2);
    setLessonStars("a1-04", 1);
    expect(getLessonStars("a1-03")).toBe(2);
    expect(getLessonStars("a1-04")).toBe(1);
  });
});
