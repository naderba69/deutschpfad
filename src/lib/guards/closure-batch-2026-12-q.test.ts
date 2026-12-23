import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.61 — س80 و س89 و س104 و س110.
 * س80: «ينقه» (فصيحة نادرة) حُذفت من ترجمة بطاقة a2-02/cards.ts:161 فصارت «يتعافى».
 * س89: «das Treppenhaus» = «درج العمارة» (مُصلح سابقاً؛ حارس content-review-2026-12-i).
 * س104: «aufgeben» بلا «يُوكل» (مُصلح سابقاً؛ حارس content-review-2026-12-f).
 * س110: «seinem eigenen Leben» = «حياته الخاصة»، وDuden: eigen = jemandem selbst gehörend. الترجمة صحيحة.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");

describe("س80 — «ينقه» في بطاقة a2-02", () => {
  it("البطاقة تترجم بـ«يتعافى» فقط", () => {
    const s = read("lessons/a2/a2-02/cards.ts");
    expect(s).toContain('ar: "يتعافى",');
    expect(s).not.toContain("ينقه");
  });
});

describe("س89 — ترجمة Treppenhaus", () => {
  it("«درج العمارة» وليس «بيت الدرج»", () => {
    const s = read("lessons/a2/a2-04/skills.ts");
    expect(s).toContain('de: "das Treppenhaus", ar: "درج العمارة"');
    expect(s).not.toContain("بيت الدرج");
  });
});

describe("س104 — aufgeben في قراءة b1-08", () => {
  it("لا توجد ترجمة «يُوكل»", () => {
    expect(read("lessons/b1/b1-08/reading.ts")).not.toContain("يُوكل");
  });
});

describe("س110 — eigenes في قراءة b1-09", () => {
  it("الترجمة «حياته الخاصة» تقابل seinem eigenen Leben", () => {
    const s = read("lessons/b1/b1-09/reading.ts");
    expect(s).toContain("seinem eigenen Leben");
    expect(s).toContain("حياته الخاصة");
  });
});
