/**
 * حارس الإنتاج الحر (ب1، docs/ALL-OPEN-ITEMS-AR.md §0.29 المرحلة 1):
 *  - التمرين الإنتاجي لا يُصحَّح آلياً: لا صحيح ولا خاطئ ولا نقاط.
 *  - لا يدخل دفعة التدريب المُصحَّحة آلياً.
 *  - الواجهة تعرض النوع وتُحيل إلى العارض الصحيح.
 */
import { readFileSync } from "fs";
import path from "path";
import { describe, expect, it } from "vitest";

import { evaluateExercise, isAutoGraded } from "@/lib/lesson/exercise-engine";
import type { Exercise, ProductionExercise } from "@/types/lesson";

const production: ProductionExercise = {
  id: "t-prod-1",
  type: "production",
  instructionAr: "اكتب جملة عن يومك.",
  explanation: "",
  errorType: "grammar",
  task: "Schreiben Sie einen Satz über Ihren Morgen.",
  modelAnswer: "Ich stehe um sieben Uhr auf.",
  criteria: ["الفعل في الموضع الثاني", "ذكرت الساعة بصيغة Uhr"],
};

const mcq: Exercise = {
  id: "t-mcq-1",
  type: "multiple-choice",
  instructionAr: "اختر.",
  explanation: "",
  errorType: "grammar",
  question: "Q?",
  options: ["a", "b"],
  correct: 0,
} as unknown as Exercise;

describe("الإنتاج الحر لا يُصحَّح آلياً", () => {
  it("evaluateExercise يعيد نتيجة غير مُحتسبة: لا صحيح ولا نقاط", () => {
    const r = evaluateExercise(production, "أي نص");
    expect(r.ungraded).toBe(true);
    expect(r.isCorrect).toBe(false);
    expect(r.pointsEarned).toBe(0);
  });

  it("isAutoGraded يستثني الإنتاج الحر ويُبقي الأنواع المُصحَّحة", () => {
    expect(isAutoGraded(production)).toBe(false);
    expect(isAutoGraded(mcq)).toBe(true);
  });

  it("دفعة التدريب المُصحَّحة لا تحوي أي تمرين إنتاجي", () => {
    const bank: Exercise[] = [mcq, production, { ...mcq, id: "t-mcq-2" }];
    const graded = bank.filter(isAutoGraded);
    expect(graded.some((e) => e.type === "production")).toBe(false);
    expect(graded.length).toBe(2);
  });
});

describe("ربط النوع بالواجهة", () => {
  const root = process.cwd();
  const renderer = readFileSync(
    path.join(root, "src/components/lesson/exercises/exercise-renderer.tsx"),
    "utf8",
  );
  const section = readFileSync(
    path.join(root, "src/components/lesson/sections/interaktive-uebungen.tsx"),
    "utf8",
  );

  it("العارض يعالج النوع production ولا يستدعي onResult", () => {
    expect(renderer).toContain('exercise.type === "production"');
    expect(renderer).toContain("ProductionExerciseView");
    const view = readFileSync(
      path.join(root, "src/components/lesson/exercises/production.tsx"),
      "utf8",
    );
    expect(view).not.toMatch(/onResult/);
  });

  it("قسم التدريبات يصفّي البنك قبل بناء الدفعة", () => {
    expect(section).toContain("bank.filter(isAutoGraded)");
    expect(section).not.toMatch(/startBatch\(bank\)/);
  });
});
