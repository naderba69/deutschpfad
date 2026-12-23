/**
 * حارس دفعة الإغلاق (§0.56).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س191: شرح e7 في b2-04 يذكر الفعل المعني (arbeiten)", () => {
  it("لا يذكر lesen في شرح تمرين Der Mann, der arbeitet", () => {
    const src = read("src/data/lessons/b2/b2-04/practice.ts");
    expect(src).toContain("يصبح الفعل arbeiten بصيغة Partizip I (arbeitend)");
    expect(src).not.toContain("الاسم هو فاعل lesen");
  });
});

describe("س230: تفسير المشتت «der» في b2-11 e1 صحيح نحوياً", () => {
  it("«der» مذكّر في الرفع أو مؤنث في الجر، لا «مؤنث في الرفع»", () => {
    const src = read("src/data/lessons/b2/b2-11/practice.ts");
    expect(src).toContain("«der» مذكّر في الرفع (أو مؤنث في الجر)");
    expect(src).not.toContain("«der» مذكر أو مؤنث في الرفع");
  });
});

describe("س47: فقرة 6 في قصة Im Restaurant نصّ سردي لا لغة وصفية", () => {
  it("لا توجد عبارات «in dieser Szene» و«Ende» في الفقرة", () => {
    const src = read("src/data/stories/a2.ts");
    expect(src).toContain('de: "Sie zahlen. Mark gibt dem Kellner freiwillig Trinkgeld."');
    expect(src).not.toContain("Mark gibt in dieser Szene freiwillig Trinkgeld. Ende.");
  });
});

describe("س124 و س132: الشروح تقيّد القاعدة بشرطها ولا تعممها", () => {
  it("س124: الشرح يذكر أن um قبل مصدر مع zu، وdamit قبل جملة كاملة بفاعل وفعل مصرّف", () => {
    const src = read("src/data/lessons/b1/b1-11/cards.ts");
    expect(src).toContain("ما بعد الفراغ مصدر مع zu ⇒ um؛ لأن damit يليها جملة كاملة بفاعل وفعل مصرّف.");
  });
  it("س132: شرح rq3 يقيّد damit بشرط اختلاف الفاعل", () => {
    const src = read("src/data/lessons/b1/b1-12/reading.ts");
    expect(src).toContain("فاعلان مختلفان (هو يعمل، والأطفال يدرسون)، فوجب damit لا um … zu.");
  });
});
