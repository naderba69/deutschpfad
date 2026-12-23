/**
 * حارس دفعة المحتوى الثالثة (§0.39).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س192: بقايا Erzählerin بعد تغيير العنوان إلى Autorin", () => {
  it("عبارة الاستدلال في b2-04 تستعمل Autorin", () => {
    const src = read("src/data/lessons/b2/b2-04/reading.ts");
    expect(src).toContain("Die spät entdeckte Autorin zählt heute zu");
    expect(src).not.toContain("Die spät entdeckte Erzählerin");
  });
});

describe("س198: نبر Missverständnis", () => {
  it("النبر على المقطع الأول Miss وفق Duden، لا على ständ", () => {
    const src = read("src/data/lessons/b2/b2-05/skills.ts");
    expect(src).toContain("يقع النبر الرئيسي على المقطع الأول Miss");
    expect(src).not.toContain("يظهر المقطع المشدّد في ständ");
    expect(src).toContain("النبر الرئيسي على الأول: ميس-فير-شتندنيس");
  });
});

describe("س99: شرح خطأ المستقبل في b1-08", () => {
  it("الشرح لا يحوي الصياغة المشوّهة السابقة", () => {
    const src = read("src/data/lessons/b1/b1-08/theorie.ts");
    expect(src).not.toContain("ولا تُكرَّرة");
    expect(src).toContain("لا يُكرَّر werde في النهاية");
  });
});
