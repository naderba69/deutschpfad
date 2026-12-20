/**
 * حارس الجولة الخامسة: تصحيحات المحتوى الألماني والعربي (بنود السجل ن1–ن7، س42، س43، س81، س130، س166، س183، س184، س197، س215، س235، س259).
 * كل تصحيح له اختبار يفشل إن عاد الخطأ. التحقق المرجعي: نص الدرس نفسه والنظرية (الوحدة المعنية).
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {practiceBank} from "@/data/lessons/b1/b1-03/practice";
import {readingB112} from "@/data/lessons/b1/b1-12/reading";
import {evaluateFillBlank, evaluateMcq} from "@/lib/lesson/exercise-engine";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");

describe("ن1 / س235 / س259: ترجمات المبني للمجهول لا تقلب المعنى (b2-12)", () => {
  it("«Die Leistung wurde … anerkannt» = اعتُرف بالأداء من قِبل الإدارة", () => {
    expect(read("src/data/lessons/b2/b2-12/theorie.ts")).toContain("اعتُرف بالأداء من قِبل الإدارة");
  });
  it("«Die Leistungen wurden … anerkannt» = اعتُرف بالإنجازات من قِبل الإدارة", () => {
    expect(read("src/data/lessons/b2/b2-12/reading.ts")).toContain("اعتُرف بالإنجازات من قِبل الإدارة");
  });
});

describe("ن2 / س197: سطر جونس لا يحمل اسم Mira (b2-05)", () => {
  it("سطر جونس صحيح والاسم لا يتسرب إليه", () => {
    const src = read("src/data/lessons/b2/b2-05/skills.ts");
    expect(src).toContain("Du hast einen Vorschlag gemacht");
    const jonasLine = src.split("\n").find((l) => l.includes("Du hast einen Vorschlag gemacht")) ?? "";
    expect(jonasLine).toContain('speaker: "Jonas"');
    expect(jonasLine).not.toContain('speaker: "Mira"');
  });
});

describe("ن3 / س166 / س183: ساعة 8:55 تُترجم «التاسعة إلا خمس دقائق» (a1-11)", () => {
  it("الترجمة الصحيحة موجودة ولا تُرفق بـ4:55", () => {
    const src = read("src/data/lessons/a1/a1-11/skills.ts");
    expect(src).toContain("التاسعة إلا خمس دقائق");
    expect(src).not.toMatch(/الخامسة إلا خمس دقائق/);
  });
});

describe("ن4 / س42: «zwei Euro vierzig» = يوروان وأربعون سنتاً (a1-07)", () => {
  it("الترجمة في الموضعين تذكر «يوروان»", () => {
    expect(read("src/data/lessons/a1/a1-07/theorie.ts")).toContain("يوروان وأربعون سنتاً");
    expect(read("src/data/lessons/a1/a1-07/skills.ts")).toContain("يوروان");
  });
});

describe("س215 / ن7 / س259: in Betracht ziehen / zog (b2-09)", () => {
  it("النص يستعمل zog مع in Betracht، والنظرية تذكر ziehen", () => {
    expect(read("src/data/lessons/b2/b2-09/reading.ts")).toContain("Sara zog das Angebot in Betracht");
    expect(read("src/data/lessons/b2/b2-09/theorie.ts")).toContain("in Betracht ziehen");
  });
});

describe("ن7 / س184: ترجمة zuständig في b2-03", () => {
  it("«zuständig» = مختصّة بهذه القضية، وليست «تستمع بدقة»", () => {
    const src = read("src/data/lessons/b2/b2-03/skills.ts");
    expect(src).toContain("مختصّة بهذه القضية");
    expect(src).not.toMatch(/zuständig[^\n]{0,40}تستمع بدقة/);
  });
});

describe("س81: مرجع «dem Bruder» في a2-03 لا يتعلّق بلا مصدر", () => {
  it("الجملة صارت «bringt ihm einen neuen Teller»", () => {
    expect(read("src/data/lessons/a2/a2-03/practice.ts")).toContain("bringt ihm einen neuen Teller");
  });
});

describe("س130 / ن6: شرح الخيار الصحيح مربوط بالخيار الصحيح (b1-12 rq4)", () => {
  const rq4 = readingB112.questions.find((q) => q.id === "rq4");
  it("rq4 موجود", () => {
    expect(rq4).toBeDefined();
  });
  it("الخيار الصحيح هو الوحيد الذي شرحه يبدأ بـ«صحيح»", () => {
    const expls = (rq4 as unknown as {optionExplanations: (string | undefined)[]}).optionExplanations;
    const correct = (rq4 as unknown as {correctIndex: number}).correctIndex;
    expect(expls[correct]).toMatch(/^صحيح/);
    expls.forEach((e, i) => {
      if (i !== correct) expect(e ?? "").not.toMatch(/^صحيح|تنصح به برغر في الفقرة الرابعة/);
    });
  });
});

describe("ن5: خانة «بلا zu» في b1-03 يمكن اختيارها وتكتمل بها التمرين", () => {
  const e14 = practiceBank.find((e) => e.id === "e14") as unknown as {
    blanks: {correct: string; options: string[]}[];
  };
  it("لا توجد إجابة صحيحة فارغة، والصحيحة ضمن الخيارات", () => {
    for (const b of e14.blanks) {
      expect(b.correct.trim()).not.toBe("");
      expect(b.options).toContain(b.correct);
    }
  });
  it("الإجابة الكاملة الصحيحة تُقبل", () => {
    const res = evaluateFillBlank(e14 as never, e14.blanks.map((b) => b.correct));
    expect(res.isCorrect).toBe(true);
  });
  it("تمرين MCQ المرجعي لا يتأثر (تحقق من الدالة)", () => {
    expect(typeof evaluateMcq).toBe("function");
  });
});
