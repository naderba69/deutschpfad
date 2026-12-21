/**
 * حارس دفعة الإغلاق (§0.52).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س113: عبارة المقارنة العربية في b1-10 واضحة", () => {
  it("الجملة المعدَّلة موجودة والعبارة المشوَّهة غير موجودة", () => {
    const src = read("src/data/lessons/b1/b1-10/theorie.ts");
    expect(src).toContain("والفكرة أن الجملتين تتشابكان بوضوح في ذهنه");
    expect(src).not.toContain("تتشابك واضحة في ذهنه");
  });
});

describe("س251: إحالة السبب في b2-13 تشير إلى الوحدة الصحيحة", () => {
  it("«weil» تُحال إلى a2-10 لا إلى b2-06 (الاشتقاق الاسمي)", () => {
    const src = read("src/data/lessons/b2/b2-13/theorie.ts");
    expect(src).toContain("السبب (a2-10) يفسّر");
    expect(src).not.toContain("السبب (b2-06)");
    const a210 = read("src/data/lessons/a2/a2-10/theorie.ts");
    expect(a210).toContain("روابط الجمل الثانوية: weil");
    const b206 = read("src/data/lessons/b2/b2-06/theorie.ts");
    expect(b206).toContain("الاشتقاق الاسمي");
  });
});

describe("س206: الاقتباس في شرح المشتت الثاني موجود في نص القراءة", () => {
  it("«zumal dort einige Regeln nicht aufgeschrieben sind» مذكور في reading.ts", () => {
    const src = read("src/data/lessons/b2/b2-06/reading.ts");
    expect(src).toContain("zumal dort einige Regeln nicht aufgeschrieben sind");
  });
});

describe("س148: مشتتات مراجعة a1-05 ليست الجمل المذكورة في البند", () => {
  it("الجمل «Ich möchte einen Kaffee bin.» و«Ich habe gern Kaffee sein.» غير موجودة في الدرس", () => {
    const src = read("src/data/lessons/a1/a1-05/intro.ts");
    expect(src).not.toContain("möchte einen Kaffee bin");
    expect(src).not.toContain("habe gern Kaffee sein");
  });
});

describe("س153: خيارات الفراغ في a1-06 e11 كلمات ألمانية فعلاً", () => {
  it("لا توجد الصيغتان غير الألمانيتين «essst» و«isstst»", () => {
    const src = read("src/data/lessons/a1/a1-06/practice.ts");
    expect(src).not.toContain('"essst"');
    expect(src).not.toContain('"isstst"');
    expect(src).toContain('options: ["isst", "esst", "ist", "essen"]');
  });
});

describe("س131: شرح الخيار «um zu» في b1-12 e2 متسق مع الفاعل المختلف", () => {
  it("الشرح يقول إن «um zu» تتطلب الفاعل نفسه وأن الجواب damit", () => {
    const src = read("src/data/lessons/b1/b1-12/practice.ts");
    expect(src).toContain("«um zu» تتطلب الفاعل نفسه");
    expect(src).toContain("الفاعل مختلف (الأم تعمل، الأطفال يدرسون) ⇒ damit.");
  });
});
