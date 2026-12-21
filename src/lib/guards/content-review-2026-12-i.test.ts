/**
 * حارس دفعة المحتوى التاسعة (§0.45).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س89: ترجمة das Treppenhaus في a2-04", () => {
  it("تُترجم «درج العمارة» لا «بيت الدرج»", () => {
    const src = read("src/data/lessons/a2/a2-04/skills.ts");
    expect(src).toContain('{ de: "das Treppenhaus", ar: "درج العمارة"');
    expect(src).not.toContain("بيت الدرج");
  });
});

describe("س80: كلمة عربية نادرة في a2-02", () => {
  it("لا تظهر «نقِه» في ترجمة الكلمة", () => {
    const src = read("src/data/lessons/a2/a2-02/skills.ts");
    expect(src).not.toContain("نقِه");
    expect(src).toContain('ar: "تعافى، تحسّن"');
  });
});
