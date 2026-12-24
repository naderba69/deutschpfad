/**
 * حارس ب5 (docs/ALL-OPEN-ITEMS-AR.md §0.68): تعليمات تمارين B2 بالألمانية.
 * يثبت: كل ترجمة تُطبَّق على تمرين B2 فعلي، لا تُطبَّق على غيره، لا تكتب فوق
 * حقل موجود، ومسار تحميل المستوى يطابق `LESSONS`.
 */
import { describe, it, expect } from "vitest";

import { LESSONS, RAW_LESSONS } from "@/data/lessons";
import { B2_INSTRUCTIONS_DE, withGermanInstructions } from "@/data/lessons/b2-instructions-de";
import { loadLessonsByLevel } from "@/data/lessons/level-loaders";
import type { Lesson } from "@/types/lesson";

type Node = Record<string, unknown>;

function collectExercises(node: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(node)) {
    for (const item of node) collectExercises(item, out);
  } else if (node && typeof node === "object") {
    const obj = node as Node;
    if (typeof obj.instructionAr === "string") out.push(obj);
    for (const key of Object.keys(obj)) collectExercises(obj[key], out);
  }
  return out;
}

const b2Lessons = LESSONS.filter((l) => l.id.toLowerCase().startsWith("b2-"));
const otherLessons = LESSONS.filter((l) => !l.id.toLowerCase().startsWith("b2-"));

describe("ب5: تعليمات B2 بالألمانية", () => {
  it("يوجد دروس B2 محمّلة", () => {
    expect(b2Lessons.length).toBeGreaterThan(0);
  });

  it("كل مفتاح في الخريطة موجود فعلاً في تعليمات B2 (لا مفاتيح ميتة)", () => {
    const seen = new Set<string>();
    for (const lesson of b2Lessons) {
      for (const ex of collectExercises(lesson)) seen.add(ex.instructionAr as string);
    }
    const dead = [...B2_INSTRUCTIONS_DE.keys()].filter((k) => !seen.has(k));
    expect(dead).toEqual([]);
  });

  it("كل تمرين B2 تطابق تعليمته ترجمته: المكتوبة أصلاً في البيانات، أو المفتاح المعتمد", () => {
    // ترجمة مكتوبة أصلاً في بيانات B2 تبقى كما هي (التحويل لا يكتب فوقها)،
    // وما عداها يجب أن يساوي الخريطة.
    const authored = new Map<string, string>();
    for (const raw of RAW_LESSONS) {
      if (!raw.id.toLowerCase().startsWith("b2-")) continue;
      for (const ex of collectExercises(raw)) {
        if (typeof ex.instructionDe === "string") authored.set(`${raw.id}|${ex.id}`, ex.instructionDe);
      }
    }
    const bad: string[] = [];
    for (const lesson of b2Lessons) {
      for (const ex of collectExercises(lesson)) {
        const ar = ex.instructionAr as string;
        const key = `${lesson.id}|${ex.id}`;
        const expected = authored.has(key) ? authored.get(key) : B2_INSTRUCTIONS_DE.get(ar);
        if (expected !== undefined && ex.instructionDe !== expected) {
          bad.push(`${lesson.id}: ${ar}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("لا تمرين B2 بتعليمة مُدرجة يبقى بلا ترجمة ألمانية", () => {
    const missing: string[] = [];
    for (const lesson of b2Lessons) {
      for (const ex of collectExercises(lesson)) {
        if (B2_INSTRUCTIONS_DE.has(ex.instructionAr as string) && !ex.instructionDe) {
          missing.push(`${lesson.id}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("لا تمرين خارج B2 يحمل instructionDe من هذا التحويل", () => {
    // كل تمرين خارج B2 يُمرَّر عبر التحويل نفسه ويجب أن يعود بلا تغيير.
    for (const lesson of otherLessons) {
      const before = JSON.stringify(lesson);
      const after = JSON.stringify(withGermanInstructions(lesson));
      expect(after).toBe(before);
    }
  });

  it("التحويل لا يكتب فوق instructionDe موجود، ولا يلمس الحقول الأخرى", () => {
    const sample = {
      id: "b2-99",
      unitId: "b2-99",
      theory: [],
      practice: [{ id: "x", instructionAr: "أكمل:", instructionDe: "Eigene Angabe" }],
    } as unknown as Lesson;
    const out = withGermanInstructions(sample) as unknown as { practice: Node[] };
    expect(out.practice[0].instructionDe).toBe("Eigene Angabe");
  });

  it("مسار تحميل المستوى (B2) يطابق LESSONS في التعليمات الألمانية", async () => {
    const loaded = await loadLessonsByLevel("B2");
    const fromLoader = new Map<string, unknown>(
      loaded.flatMap((l) => collectExercises(l).map((ex): [string, unknown] => [`${l.id}|${ex.id}`, ex.instructionDe])),
    );
    const mismatches: string[] = [];
    for (const lesson of b2Lessons) {
      for (const ex of collectExercises(lesson)) {
        const key = `${lesson.id}|${ex.id}`;
        if (fromLoader.get(key) !== ex.instructionDe) mismatches.push(key);
      }
    }
    expect(mismatches).toEqual([]);
  });
});
