/**
 * حارس حكم الامتحان التشخيصي: سقف المستوى + عتبة الوحدة في B1/B2.
 * يثبت أن A1 لا يُستنتج له B2، وأن وحدة ضعيفة (<60) تُسقط B1/B2 مهما ارتفع المتوسط.
 */
import {describe, expect, it} from "vitest";

import {A1_WRITTEN_MIN, a1WrittenStatus, capToExamLevel, examPassed, failingModules, isInternalEstimate, isModularExam, MODULE_PASS_PCT} from "./verdict";

const s = (skill: string, pct: number) => ({skill, pct});

describe("سقف المستوى المستنتج بمستوى الامتحان", () => {
  it("لا يتجاوز مستوى الامتحان أبداً", () => {
    expect(capToExamLevel("B2", "A1")).toBe("A1");
    expect(capToExamLevel("B2", "A2")).toBe("A2");
  });

  it("يُبقي المستوى الأدنى كما هو", () => {
    expect(capToExamLevel("A1", "B2")).toBe("A1");
    expect(capToExamLevel("B1", "B2")).toBe("B1");
  });

  it("يساوي مستوى الامتحان إذا كان مطابقاً", () => {
    expect(capToExamLevel("B1", "B1")).toBe("B1");
  });
});

describe("امتحان وحداتي (B1/B2): 60 لكل وحدة", () => {
  it("مُعرَّف: B1 وB2 وحداتيان، A1 وA2 لا", () => {
    expect(isModularExam("B1")).toBe(true);
    expect(isModularExam("B2")).toBe(true);
    expect(isModularExam("A1")).toBe(false);
    expect(isModularExam("A2")).toBe(false);
  });

  it("وحدة واحدة دون 60 تُسقط النجاح حتى لو كان المتوسط مرتفعاً", () => {
    // متوسط 80 لكن كتابة 40
    const skills = [s("lesen", 100), s("hören", 100), s("grammatik", 100), s("schreiben", 40), s("sprechen", 100)];
    expect(examPassed("B2", skills)).toBe(false);
    expect(failingModules("B2", skills)).toEqual(["schreiben"]);
  });

  it("كل الوحدات ≥ 60 تنجح", () => {
    const skills = [s("lesen", 60), s("hören", 60), s("grammatik", 60), s("schreiben", 60)];
    expect(examPassed("B1", skills)).toBe(true);
    expect(failingModules("B1", skills)).toEqual([]);
  });

  it("59 تسقط بالضبط (الحد 60 لا 59)", () => {
    expect(MODULE_PASS_PCT).toBe(60);
    expect(examPassed("B1", [s("lesen", 59), s("hören", 100)])).toBe(false);
  });
});

describe("امتحان غير وحداتي (A1/A2): النجاح على المتوسط", () => {
  it("وحدة ضعيفة لا تُسقط A1 إذا بلغ المتوسط 60", () => {
    const skills = [s("lesen", 30), s("hören", 90), s("grammatik", 80)];
    expect(examPassed("A1", skills)).toBe(true);
    expect(failingModules("A1", skills)).toEqual([]);
  });

  it("المتوسط دون 60 يسقط", () => {
    expect(examPassed("A2", [s("lesen", 50), s("hören", 50)])).toBe(false);
  });

  it("بلا وحدات لا نجاح", () => {
    expect(examPassed("A1", [])).toBe(false);
    expect(examPassed("B1", [])).toBe(false);
  });
});

describe("A2 تقدير داخلي", () => {
  it("A2 وحده يُعلَّم تقديراً داخلياً وليس نجاحاً رسمياً", () => {
    expect(isInternalEstimate("A2")).toBe(true);
    expect(isInternalEstimate("A1")).toBe(false);
    expect(isInternalEstimate("B1")).toBe(false);
    expect(isInternalEstimate("B2")).toBe(false);
  });
});

describe("A2 تقدير داخلي: شرط إنجاز كل الأجزاء", () => {
  const done = (skill: string, pct: number) => ({skill, pct, answered: 1});

  it("كل الأجزاء منجزة والمتوسط ≥ 60 → تقدير داخلي بالعتبة", () => {
    const skills = [done("lesen", 60), done("hören", 60), done("grammatik", 60), done("schreiben", 60)];
    expect(examPassed("A2", skills)).toBe(true);
  });

  it("جزء مُتخطّى (لا إجابة فيه) يُسقط التقدير مهما ارتفع المتوسط", () => {
    const skills = [
      done("lesen", 100),
      done("hören", 100),
      done("grammatik", 100),
      {skill: "schreiben", pct: 0, answered: 0},
    ];
    expect(examPassed("A2", skills)).toBe(false);
  });

  it("«القواعد والمفردات» تُنجَز بإجابة في wortschatz وحدها", () => {
    const skills = [done("lesen", 60), done("hören", 60), {skill: "wortschatz", pct: 60, answered: 2}, done("schreiben", 60)];
    expect(examPassed("A2", skills)).toBe(true);
  });

  it("نتيجة بلا عدد إجابات (محفوظة قديماً) لا تُعدّ منجزة", () => {
    const skills = [s("lesen", 60), s("hören", 60), s("grammatik", 60), s("schreiben", 60)];
    expect(examPassed("A2", skills)).toBe(false);
  });

  it("A1 لا يتأثر بعدد الإجابات", () => {
    expect(examPassed("A1", [{skill: "lesen", pct: 60, answered: 0}])).toBe(true);
  });
});

describe("قاعدة الكتابي في A1 (35 من 75)", () => {
  it("غير ممكنة إن كان الاستماع+القراءة+أعلى كتابة (25) دون 35", () => {
    expect(a1WrittenStatus(4, 5, null)).toBe("unreachable"); // 9 + 25 = 34
  });
  it("يحتاج تقييم الكتابة حين يكون الممكن 35 فأكثر ولم تُقيَّم الكتابة", () => {
    expect(a1WrittenStatus(10, 10, null)).toBe("needs-schreiben"); // 20 + 25 = 45
    expect(a1WrittenStatus(10, 0, null)).toBe("needs-schreiben"); // 10 + 25 = 35 بالضبط
  });
  it("دون 35 بعد الكتابة، أو مُستوفاة", () => {
    expect(a1WrittenStatus(15, 10, 9)).toBe("below"); // 34
    expect(a1WrittenStatus(15, 10, 10)).toBe("reached"); // 35
  });
  it("العتبة 35 من 75 بالضبط", () => {
    expect(A1_WRITTEN_MIN).toBe(35);
  });
});
