/**
 * حارس دفعة الإغلاق (§0.53).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س98: «markiert» تُترجم بـ«يُؤشّر» لا «يعلّم» (المعلّم يدرّس)", () => {
  it("النص ومنطق الشرح يستعملان يُؤشّر", () => {
    const src = read("src/data/lessons/b1/b1-08/reading.ts");
    expect(src).toContain("يُؤشّر البرنامج على الأخطاء المحتملة");
    expect(src).toContain("يُؤشّر البرنامج على أخطاء إملائية محتملة");
    expect(src).not.toContain("يعلّم البرنامج");
  });
});

describe("س199: مثال «Beschwerde» في المعجم يستعمل تعبيراً صحيحاً", () => {
  it("«Die Zahl der Beschwerden geht zurück» بدل «eine Beschwerde zurückgehen»", () => {
    const src = read("src/data/lessons/b2/b2-05/reading.ts");
    expect(src).toContain("Die Zahl der Beschwerden geht zurück");
    expect(src).not.toContain("eine Beschwerde zurückgehen");
  });
});

describe("س238: عنوان b2-12 العربي يطابق الألماني Karriereentwicklung", () => {
  it("titleAr = التطور المهني", () => {
    const src = read("src/data/lessons/b2/b2-12.ts");
    expect(src).toContain('titleDe: "Karriereentwicklung"');
    expect(src).toContain('titleAr: "التطور المهني"');
    expect(src).not.toContain('titleAr: "المهن المتقدمة"');
  });
});

describe("س237: تفسير مشتتات e1 في b2-12 صحيح لغوياً", () => {
  it("المشتتات مفسّرة: مضارع، ومصدر، وترتيب خاطئ", () => {
    const src = read("src/data/lessons/b2/b2-12/practice.ts");
    expect(src).toContain("«bekomme» مضارع، ولا يناسب الفرضية غير الواقعية.");
    expect(src).toContain("«bekommen» مصدر، ولا يناسب الشرط.");
    expect(src).toContain("«bekommen würde» ترتيب خاطئ؛ الفعل في الشرط وحده.");
  });
});
