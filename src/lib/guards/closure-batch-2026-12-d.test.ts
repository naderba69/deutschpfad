/**
 * حارس دفعة الإغلاق (§0.50): كل بند مُغلق له اختبار يثبت الحالة المصحَّحة.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س99: شرح Futur I يذكر المصرّف werde لا werden", () => {
  it("الشرح الصحيح موجود والخطأ السابق غير موجود", () => {
    const src = read("src/data/lessons/b1/b1-08/theorie.ts");
    expect(src).toContain("يأتي المصرّف werde في الموضع الثاني");
    expect(src).not.toContain("يأتي المصرّف werden");
  });
});

describe("س154: خيار Park لا يُسمّى حديقة في شرح الاستماع", () => {
  it("شرح الخيار الرابع يقول المتنزّه (Park)", () => {
    const src = read("src/data/lessons/a1/a1-06/skills.ts");
    expect(src).toContain("أما ركوب الدراجة ففي المتنزّه (Park).");
    expect(src).not.toContain("أما ركوب الدراجة ففي الحديقة.");
  });
  it("ترجمة الجملة «im Park» تقول المتنزّه", () => {
    const src = read("src/data/lessons/a1/a1-06/skills.ts");
    expect(src).toContain('ar: "أحب ركوب الدراجة في المتنزّه."');
    expect(src).not.toContain('ar: "أحب ركوب الدراجة في الحديقة."');
  });
});

describe("س192: «Erzählerin» لا تظهر إلا في شرح التمييز لا في النص أو العنوان", () => {
  it("العنوان والنص يستعملان Autorin، وErzählerin في ملاحظة التمييز فقط", () => {
    const src = read("src/data/lessons/b2/b2-04/reading.ts");
    expect(src).toContain('titleDe: "Fiktives Porträt: Die spät entdeckte Autorin"');
    const lines = src.split("\n");
    const withErz = lines.filter((l) => l.includes("Erzählerin"));
    expect(withErz.length).toBe(1);
    expect(withErz[0]).toContain("noteAr");
  });
});

describe("س198: النبر في Missverständnis على المقطع الأول (Duden: Mịssverständnis)", () => {
  it("تلميح النطق يضع النبر على Miss", () => {
    const src = read("src/data/lessons/b2/b2-05/skills.ts");
    expect(src).toContain("يقع النبر الرئيسي على المقطع الأول Miss (Duden: Mịssverständnis)");
    expect(src).not.toMatch(/النبر الرئيسي على المقطع الأخير[^"]*Missverständnis/);
  });
});

describe("س112: شرح je…desto يصف موضع الفعل الصحيح", () => {
  it("الجملة الصحيحة تضع الفعل المصرّف في الموضع الثاني بعد desto والصفة", () => {
    const src = read("src/data/lessons/b1/b1-10/practice.ts");
    expect(src).toContain("ثم الفعل المصرّف في الموضع الثاني: Je mehr ich lerne, desto besser verstehe ich.");
  });
});

describe("س100: قالب w2 يحمل الفاصلة قبل sondern auch", () => {
  it("القالب يحتوي «Deutsch, ___ Englisch»", () => {
    const src = read("src/data/lessons/b1/b1-08/skills.ts");
    expect(src).toContain("Er spricht ___ Deutsch, ___ Englisch.");
  });
});
