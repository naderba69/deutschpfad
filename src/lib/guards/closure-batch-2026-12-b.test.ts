/**
 * حارس دفعة الإغلاق بالفحص (§0.48). كل اختبار يثبت حالة الكود عند الإغلاق.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {readdirSync, statSync} from "node:fs";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

function walk(dir: string, out: string[] = []): string[] {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    if (statSync(f).isDirectory()) walk(f, out);
    else out.push(f);
  }
  return out;
}

describe("س59: الإملاء في b2-07 theorie", () => {
  it("لا يوجد «ووتعرض» وتصحيحها «وتعرض»", () => {
    const src = read("src/data/lessons/b2/b2-07/theorie.ts");
    expect(src).not.toContain("ووتعرض");
    expect(src).toContain("وتعرض IDS Grammis");
  });
});

describe("س58: تصحيح Futur I في b1-08 (قائم من §0.39)", () => {
  it("شرح الخطأ الأول لا يحوي الصياغة المشوّهة", () => {
    const src = read("src/data/lessons/b1/b1-08/theorie.ts");
    expect(src).not.toContain("ولا تُكرَّرة");
  });
});

describe("س120: عبارة weil ich will بحذف المفعول", () => {
  it("لا تظهر العبارة في دروس b1-10 (لا وجود للخطأ الموصوف)", () => {
    for (const f of walk(join(process.cwd(), "src/data/lessons/b1/b1-10"))) {
      if (!f.endsWith(".ts")) continue;
      expect(readFileSync(f, "utf-8"), f).not.toContain("weil ich will");
    }
  });
});

describe("س96: شرح weil في a2-13 e12", () => {
  it("الشرح لا يحوي «krank/الفعل المساعد» المبتورة", () => {
    const src = readFileSync(join(process.cwd(), "src/data/lessons/a2/a2-13/practice.ts"), "utf-8");
    expect(src).not.toContain("krank/الفعل المساعد");
    expect(src).toContain("ويتقدّم عليه الفاعل: weil ich Fieber habe.");
  });
});
