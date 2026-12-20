import {describe, it, expect} from "vitest";
import {shuffleUnbiased} from "./review-generator";

function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe("خلط غير منحاز", () => {
  it("يحتفظ بالعناصر كلها دون تكرار أو فقد، ولا يغيّر الأصل", () => {
    const src = [1, 2, 3, 4, 5];
    const out = shuffleUnbiased(src, lcg(7));
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
    expect(src).toEqual([1, 2, 3, 4, 5]);
  });
  it("يُنتج كل التباديل الستة لثلاثة عناصر بتوزيع متقارب (لا يفضّل ترتيباً)", () => {
    const rnd = lcg(42);
    const counts = new Map<string, number>();
    const N = 60000;
    for (let i = 0; i < N; i++) {
      const key = shuffleUnbiased(["a", "b", "c"], rnd).join("");
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    expect(counts.size).toBe(6);
    for (const c of counts.values()) expect(Math.abs(c / N - 1 / 6)).toBeLessThan(0.02);
  });
});
