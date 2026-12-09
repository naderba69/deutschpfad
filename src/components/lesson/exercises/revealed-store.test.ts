import { describe, expect, it } from "vitest";

import { readRevealed, revealedStorageKey, writeRevealed } from "@/components/lesson/exercises/revealed-store";

function memoryStore() {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    data,
  };
}

describe("حفظ عرض الحل لكل تمرين", () => {
  it("المفتاح يفصل بين الدروس حتى لو تكرّر معرّف التمرين", () => {
    expect(revealedStorageKey("/lesson/a1-01", "e1")).not.toBe(revealedStorageKey("/lesson/a1-02", "e1"));
  });

  it("الكشف يُحفظ ويُقرأ بعد إعادة الفتح", () => {
    const store = memoryStore();
    const key = revealedStorageKey("/lesson/a1-01", "e3");
    expect(readRevealed(store, key)).toBe(false);
    writeRevealed(store, key, true);
    expect(readRevealed(store, key)).toBe(true);
  });

  it("إعادة التعيين تمحو الكشف", () => {
    const store = memoryStore();
    const key = revealedStorageKey("/lesson/a1-01", "e3");
    writeRevealed(store, key, true);
    writeRevealed(store, key, false);
    expect(readRevealed(store, key)).toBe(false);
  });

  it("غياب المخزن أو فشله لا يكسر التمرين", () => {
    expect(readRevealed(null, "k")).toBe(false);
    expect(() => writeRevealed(undefined, "k", true)).not.toThrow();
    const broken = { getItem: () => { throw new Error("quota"); }, setItem: () => { throw new Error("quota"); }, removeItem: () => { throw new Error("x"); } };
    expect(readRevealed(broken, "k")).toBe(false);
    expect(() => writeRevealed(broken, "k", true)).not.toThrow();
  });
});
