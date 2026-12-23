import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { LESSONS } from "@/data/lessons";
import { PRODUCTION_TASKS } from "@/data/lessons/production-tasks";
import { isAutoGraded } from "@/lib/lesson/exercise-engine";
import type { ProductionExercise } from "@/types/lesson";

/**
 * §0.63 — الإنتاج الحر (ب1، §0.29 المرحلة 1 والتالية).
 * كل درس من الـ54 يحمل تمريناً إنتاجياً واحداً، لا يُصحَّح آلياً، ويُعرض في قسم الكتابة.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../..", p), "utf8");

describe("تغطية الدروس بتمرين إنتاجي واحد", () => {
  it("كل درس في LESSONS يحوي تمريناً إنتاجياً واحداً بالضبط", () => {
    expect(LESSONS.length).toBe(54);
    for (const lesson of LESSONS) {
      const prod = lesson.practiceBank.filter((e) => e.type === "production");
      expect(prod.length, lesson.id).toBe(1);
      expect(prod[0].id).toBe(`prod-${lesson.id}`);
    }
  });

  it("خريطة المهام تغطي الدروس الـ54 بلا تكرار", () => {
    expect(PRODUCTION_TASKS.size).toBe(54);
    const ids = LESSONS.map((l) => l.id).sort();
    expect([...PRODUCTION_TASKS.keys()].sort()).toEqual(ids);
  });
});

describe("محتوى التمرين", () => {
  const tasks = [...PRODUCTION_TASKS.values()];

  it("المهمة بالألمانية والتعليمة بالعربية والنموذج غير فارغ", () => {
    for (const t of tasks) {
      expect(t.task, t.id).toMatch(/[A-Za-zÄÖÜäöüß]/);
      expect(t.instructionAr, t.id).toMatch(/[\u0621-\u064A]/);
      expect(t.modelAnswer.trim().length, t.id).toBeGreaterThan(10);
      expect(t.modelAnswer, t.id).toMatch(/[A-Za-zÄÖÜäöüß]/);
    }
  });

  it("معايير التقييم الذاتي: معياران بالعربية لكل تمرين", () => {
    for (const t of tasks) {
      expect(t.criteria.length, t.id).toBe(2);
      for (const c of t.criteria) expect(c, t.id).toMatch(/[\u0621-\u064A]/);
    }
  });

  it("لا يحمل أي تمرين إنتاجي حقل correctIndex (لا تصحيح آلي)", () => {
    for (const t of tasks) expect("correctIndex" in t, t.id).toBe(false);
  });
});

describe("لا يدخل دفعة التدريب المُصحَّحة", () => {
  it("isAutoGraded يستثني كل تمرين إنتاجي", () => {
    for (const t of PRODUCTION_TASKS.values()) {
      expect(isAutoGraded(t as ProductionExercise), t.id).toBe(false);
    }
  });

  it("دفعة التدريب المُصحَّحة لكل درس لا تحوي إنتاجاً", () => {
    for (const lesson of LESSONS) {
      const graded = lesson.practiceBank.filter(isAutoGraded);
      expect(graded.some((e) => e.type === "production"), lesson.id).toBe(false);
    }
  });
});

describe("العرض في قسم الكتابة", () => {
  it("SchreibenSection يستقبل production ويعرضه عبر ProductionExerciseView", () => {
    const s = read("components/lesson/sections/schreiben.tsx");
    expect(s).toContain("production?: ProductionExercise[]");
    expect(s).toContain("ProductionExerciseView");
    expect(s).toContain("إنتاج حر (لا يُصحَّح آلياً)");
  });

  it("lesson-section-body يمرّر الإنتاج الحر من بنك الدرس", () => {
    const s = read("components/lesson/lesson-section-body.tsx");
    expect(s).toContain('production={lesson.practiceBank.filter((e): e is ProductionExercise => e.type === "production")}');
  });

  it("الدرس يُدمج عبر withProductionTask في LESSONS", () => {
    const s = read("data/lessons/index.ts");
    expect(s).toContain("RAW_LESSONS.map(withProductionTask)");
  });
});

/**
 * §0.64/§0.65 — مفردات تمارين A1 الإنتاجية تُراجع بقائمة Goethe الرسمية A1 (Start Deutsch 1، PDF من المالك).
 * الكلمات التالية غير موجودة في القائمة، ولها بديل فيها؛ الحارس يمنع عودتها في تمارين A1.
 */
describe("مفردات تمارين A1 الإنتاجية (قائمة Goethe A1)", () => {
  const a1 = [...PRODUCTION_TASKS.values()].filter((t) => t.id.startsWith("prod-a1-"));
  const forbidden = ["Pullover", "Hose", "Ingenieur", "Wohnzimmer", "sonnig", "Lieblingsjahreszeit"];
  it("لا تظهر الكلمات المستبدلة في مهمة أو نموذج إجابة", () => {
    for (const t of a1) {
      const text = `${t.task} ${t.modelAnswer}`;
      for (const w of forbidden) expect(text, t.id).not.toContain(w);
    }
  });
});
