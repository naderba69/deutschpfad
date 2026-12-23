/**
 * حارس دفعة المحتوى الثامنة (§0.44).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س135: علامة الاستفهام داخل الجملة الألمانية في b1-12", () => {
  it("الجملة الألمانية المقتبسة تنتهي بعلامة استفهام لاتينية", () => {
    const src = read("src/data/lessons/b1/b1-12/practice.ts");
    expect(src).toContain("Warum möchten Sie hier arbeiten? الإجابة");
    expect(src).not.toContain("arbeiten؟");
  });
});

describe("س133: هدف z1 في b1-12 يطابق الشرط العربي", () => {
  it("الصياغة الألمانية تذكر شرط الفاعل الواحد", () => {
    const src = read("src/data/lessons/b1/b1-12/intro.ts");
    expect(src).toContain("wenn das Subjekt gleich bleibt");
  });
});
