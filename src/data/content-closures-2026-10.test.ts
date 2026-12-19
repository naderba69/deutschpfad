/**
 * حارس الإغلاقات الموثّقة في سجل النواقص (docs/ALL-OPEN-ITEMS-AR.md، §0.17):
 *  - س41: زوج الخطأ/الصواب في بطاقة الأخطاء اليومية: wissen لمعرفة معلومة، لا kennen.
 *  - س183: الترجمة العربية لـ «Es ist erst fünf vor neun» صحيحة (8:55)، لا تُعدَّل.
 *  - س259: الجملة المُوصى بها في نص B2 «Sara zog das Angebot in Betracht» موجودة فعلاً.
 * كل فحص يقرأ الملف الفعلي، فإن رجع الخطأ القديم يفشل الاختبار.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {DAILY_MISTAKES} from "@/data/supplemental/content";

const read = (f: string) => readFileSync(path.resolve(__dirname, "../..", f), "utf8");

describe("إغلاقات سجل النواقص (§0.17)", () => {
  it("س41: بطاقة الخطأ «wissen/kennen» تصحّح kennen إلى weiß", () => {
    const hit = DAILY_MISTAKES.find((m) => m.wrong === "Ich kenne die Antwort nicht.");
    expect(hit?.right).toBe("Ich weiß die Antwort nicht.");
  });

  it("س183: الترجمة العربية لـ «fünf vor neun» هي «التاسعة إلا خمس دقائق»", () => {
    const src = read("src/data/lessons/a1/a1-11/skills.ts");
    expect(src).toContain("Es ist erst fünf vor neun");
    expect(src).toContain("ما زال الوقت التاسعة إلا خمس دقائق");
  });

  it("س259: الجملة الموصى بها «Sara zog das Angebot in Betracht» موجودة في نص b2-09", () => {
    expect(read("src/data/lessons/b2/b2-09/reading.ts")).toContain("Sara zog das Angebot in Betracht");
  });
});
