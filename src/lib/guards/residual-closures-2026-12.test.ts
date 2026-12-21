/**
 * حارس إغلاقات الدفعة الحادية عشرة (§0.47).
 * - E11: تباين حقل الإدخال. الجملة الحرجة هي حدّ الحقل (WCAG 1.4.11، 3:1)، والنص (4.5:1).
 * - س264: الرقم المنسوب للوثيقة («747 من 960») غير موجود فيها، وشرح الفرق (341 مقابل 342) موجود.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf-8");

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}
function lum([r, g, b]: [number, number, number]): number {
  const c = (x: number) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
}
function ratio(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function token(block: string, name: string): [number, number, number] {
  const m = block.match(new RegExp(`--${name}:\\s*([\\d.]+)\\s+([\\d.]+)%\\s+([\\d.]+)%`));
  if (!m) throw new Error(`token ${name} not found`);
  return hslToRgb(+m[1], +m[2] / 100, +m[3] / 100);
}

describe("E11: تباين حدّ الحقل ونصه في الوضعين", () => {
  const rootBlock = css.slice(css.indexOf(":root {"), css.indexOf(".dark {"));
  const darkBlock = css.slice(css.indexOf(".dark {"), css.indexOf(".dark .glass"));
  it("الوضع الفاتح: حدّ الحقل ≥ 3:1، والنص ≥ 4.5:1", () => {
    const bg = token(rootBlock, "background");
    expect(ratio(token(rootBlock, "input"), bg)).toBeGreaterThanOrEqual(3);
    expect(ratio(token(rootBlock, "foreground"), bg)).toBeGreaterThanOrEqual(4.5);
  });
  it("الوضع الداكن: حدّ الحقل ≥ 3:1، والنص ≥ 4.5:1", () => {
    const bg = token(darkBlock, "background");
    expect(ratio(token(darkBlock, "input"), bg)).toBeGreaterThanOrEqual(3);
    expect(ratio(token(darkBlock, "foreground"), bg)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("س264: أرقام وثيقة الصوت", () => {
  const doc = readFileSync(join(process.cwd(), "docs/AUDIO-INDEX-AR.md"), "utf-8");
  it("الرقم المنسوب إليها «747 من 960» غير موجود، والفرق بين 341 و342 مشروح", () => {
    expect(doc).not.toContain("747 من 960");
    expect(doc).toContain("الفرق عن العدد 342");
  });
});
