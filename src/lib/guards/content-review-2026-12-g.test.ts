/**
 * حارس دفعة المحتوى السابعة (§0.43).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س111: تفسير n-Deklination في b1-09 fehlerUndTipps", () => {
  it("التفسير يشرح القاعدة بدل جملة مختصرة مبتورة", () => {
    const src = read("src/data/lessons/b1/b1-09/practice.ts");
    expect(src).not.toContain('whyAr: "n-Deklination."');
    expect(src).toContain("يأخذ -en في كل الحالات ما عدا المرفوع: den Studenten.");
  });
});
