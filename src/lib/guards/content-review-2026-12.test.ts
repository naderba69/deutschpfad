/**
 * حارس لتصحيحات المحتوى بالمصادر الرسمية (§0.36، قرار المالك: مراجعة بالمصادر الرسمية كافية).
 * كل اختبار يثبت التصحيح الموجود في الملف.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س139/س140: تغذية راجعة صحيحة عن برلين في a1-02", () => {
  it("لا تدّعي أن برلين ذُكرت في الحوار أو القراءة", () => {
    const src = read("src/data/lessons/a1/a1-02/skills.ts");
    expect(src).not.toMatch(/برلين موضع الحديث/);
    expect(src).not.toMatch(/برلين مكان سكن أميرة/);
    expect(src).toMatch(/برلين لم تُذكر في الحوار/);
  });
});

describe("س48-س50 و س54: تصحيحات المفردات والترجمة", () => {
  it("الترجمة الوداعية هي «أراك قريباً» لا «وإلى القريب»", () => {
    const src = read("src/data/lessons/a1/a1-01/skills.ts");
    expect(src).toContain('"ar": "إلى اللقاء، أراك قريباً!"');
    expect(src).not.toMatch(/"ar":\s*"إلى اللقاء وإلى القريب/);
  });
});

describe("س75: مفتاح الكتابة يقبل الصيغة الصحيحة التي يدرّسها الدرس", () => {
  it("a2-02 w1 يقبل «Ich habe Kopfschmerzen seit gestern.»", () => {
    const src = read("src/data/lessons/a2/a2-02/skills.ts");
    expect(src).toContain('"Ich habe Kopfschmerzen seit gestern."');
  });
});

describe("س167: الأمر لا يرفض صيغة صحيحة", () => {
  it("«Gehe» لا تظهر كخيار خاطئ في a1-11 r3", () => {
    const src = read("src/data/lessons/a1/a1-11/intro.ts");
    expect(src).toContain('options: ["Geh", "Gehst", "Gehend", "Gehen"]');
  });
});
