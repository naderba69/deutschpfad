/**
 * ═══════════════════════════════════════════════════════════
 *  كل جزء في الاستماع والقراءة (A1/A2/B1) قابل للإجابة في العارض المدمج
 *
 *  الحارس لعيب حقيقي كان موجوداً: أجزاء `zuordnung` (مثل A2 استماع الجزء 2 و
 *  A2 قراءة الجزء 4 وB1 قراءة الجزء 3) لا تحمل `questions`، فكان العارض
 *  يعرض قائمة فارغة ولا يُسجَّل جواب، والتصحيح يحتسبها بلا إجابة.
 *  هنا يُفحص لكل جزء: محتوى يناسب نوعه، ومراجع فئات صحيحة، ومعرّفات
 *  إجابات فريدة داخل القائمة نفسها (لأن الإجابات تُخزَّن بالمعرّف).
 * ═══════════════════════════════════════════════════════════
 */
import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import path from "node:path";

import { LEVEL_MODELS } from "@/data/exams/level-models";
import { examInputKind } from "@/lib/tests/exam-input-kind";
import type { ExamHoerenTeil, ExamLesenTeil } from "@/types/exam";

type AnyPart = ExamHoerenTeil | ExamLesenTeil;

function answerIds(part: AnyPart): string[] {
  if (part.kind === "rf") return (part.statements ?? []).map((s) => s.id);
  if (part.kind === "zuordnung") return (part.items ?? []).map((it) => it.id);
  return (part.questions ?? []).map((q) => q.id);
}

function checkPart(part: AnyPart): string[] {
  const problems: string[] = [];
  const label = `الجزء ${part.teil} (${part.kind})`;
  if (!["rf", "mcq", "zuordnung"].includes(part.kind)) {
    problems.push(`${label}: نوع غير مدعوم في العارض المدمج`);
    return problems;
  }
  const ids = answerIds(part);
  if (ids.length === 0) problems.push(`${label}: لا توجد عناصر قابلة للإجابة`);
  if (new Set(ids).size !== ids.length) problems.push(`${label}: معرّفات إجابات مكررة`);

  if (part.kind === "rf" && (part.statements ?? []).length === 0) {
    problems.push(`${label}: لا توجد عبارات`);
  }
  if (part.kind === "mcq") {
    for (const q of part.questions ?? []) {
      if (q.options.length < 2) problems.push(`${label}: ${q.id} بخيارات أقل من 2`);
      if (q.correct < 0 || q.correct >= q.options.length) problems.push(`${label}: ${q.id} الصحيح خارج النطاق`);
      if (q.optionImages && q.optionImages.length !== q.options.length) {
        problems.push(`${label}: ${q.id} عدد صور الخيارات لا يطابق الخيارات`);
      }
    }
  }
  if (part.kind === "zuordnung") {
    const categories = part.categories ?? [];
    const catIds = new Set(categories.map((c) => c.id));
    if (categories.length === 0) problems.push(`${label}: لا توجد فئات`);
    if (new Set(categories.map((c) => c.id)).size !== categories.length) problems.push(`${label}: معرّفات فئات مكررة`);
    for (const it of part.items ?? []) {
      if (!catIds.has(it.categoryId)) problems.push(`${label}: ${it.id} يشير إلى فئة غير موجودة (${it.categoryId})`);
    }
  }
  return problems;
}

describe("أجزاء الاستماع والقراءة قابلة للإجابة في كل نموذج (A1/A2/B1)", () => {
  for (const level of ["A1", "A2", "B1"] as const) {
    for (const model of LEVEL_MODELS[level]) {
      it(`${level} ${model.id}: كل جزء استماع صالح للعرض والتصحيح`, () => {
        const problems = model.hoeren.flatMap(checkPart);
        expect(problems).toEqual([]);
      });
      it(`${level} ${model.id}: كل جزء قراءة صالح للعرض والتصحيح`, () => {
        const problems = model.lesen.flatMap(checkPart);
        expect(problems).toEqual([]);
      });
    }
  }

  it("الشاشة تختار عارض الإجابة من examInputKind للاستماع والقراءة معاً", () => {
    const source = readFileSync(path.join(process.cwd(), "src/components/tests/goethe-a1-exam.tsx"), "utf8");
    expect(source.match(/examInputKind\(t\) === "zuordnung"/g)?.length).toBe(2);
    expect(source.match(/examInputKind\(t\) === "statements"/g)?.length).toBe(2);
  });

  it("كل جزء zuordnung يُعرض كتوصيل، لا كاختيار متعدد فارغ", () => {
    for (const level of ["A1", "A2", "B1"] as const) {
      for (const model of LEVEL_MODELS[level]) {
        for (const part of [...model.hoeren, ...model.lesen]) {
          expect(examInputKind(part), `${level} ${model.id} ${part.kind} ${part.teil}`).toBe(
            part.kind === "rf" ? "statements" : part.kind === "zuordnung" ? "zuordnung" : "mcq",
          );
        }
      }
    }
  });

  it("نموذج A2 الأساسي: جزء الاستماع 2 ترتيب فئات، وليس فارغاً", () => {
    const part = LEVEL_MODELS.A2[0].hoeren.find((p) => p.teil === 2);
    expect(part?.kind).toBe("zuordnung");
    expect(part?.categories?.length).toBeGreaterThan(0);
    expect(part?.items?.length).toBeGreaterThan(0);
  });
});
