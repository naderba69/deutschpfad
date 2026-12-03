import {describe, expect, it} from "vitest";

import {DAILY_DIALOGUES} from "@/data/dialogues";
import {DIKTATE} from "@/data/diktate";
import {CORE_BANK} from "@/data/srs/core-bank";
import {GRAMMAR_REFERENCE} from "@/data/grammar/reference";
import {HOEREN_LIBRARY} from "@/data/hoeren/library";
import {CULTURE_CARDS} from "@/data/landeskunde";
import {LEVEL_MODELS} from "@/data/exams/level-models";
import {PODCASTS} from "@/data/podcasts";
import {READING_LIBRARY} from "@/data/reading/library";
import {REDEMITTEL} from "@/data/redemittel";
import {SATZBAU_PUZZLES} from "@/data/satzbau";
import {INTERACTIVE_STORIES} from "@/data/stories";
import {REDEWENDUNGEN} from "@/data/supplemental/content";
import {TEST_BANK} from "@/data/tests/question-banks";
import {UMSCHREIB_EXERCISES} from "@/data/umschreibungen";
import {STARK_VERBEN} from "@/data/verbs/starke-verben";
import {getLevelVocab} from "@/data/vocabulary";
import {WRITING_TASKS} from "@/data/writing-path";
import {
  PATH_LEVELS,
  type PathLevel,
  allPathTools,
  groupsForLevel,
  toolLevels,
  toolsForLevel,
} from "@/lib/learning-path-tools";

/**
 * يعدّ عناصر البيانات حسب حقل `level` (بالعمق نفسه الذي استُخدم في القياس
 * الأول). لا يعدّ الحقول التي ليست مستوى (مثل gut/sehr-gut).
 */
function countByLevel(value: unknown): Record<PathLevel, number> {
  const c: Record<PathLevel, number> = {A1: 0, A2: 0, B1: 0, B2: 0};
  const seen = new Set<unknown>();
  const walk = (x: unknown, depth: number) => {
    if (!x || typeof x !== "object" || depth > 6 || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) {
      x.forEach((y) => walk(y, depth + 1));
      return;
    }
    const lv = (x as {level?: unknown}).level;
    if (typeof lv === "string" && (PATH_LEVELS as readonly string[]).includes(lv)) {
      c[lv as PathLevel]++;
      return;
    }
    Object.values(x as Record<string, unknown>).forEach((y) => walk(y, depth + 1));
  };
  walk(value, 0);
  return c;
}

const levelsWithData = (c: Record<PathLevel, number>): PathLevel[] => PATH_LEVELS.filter((l) => c[l] > 0);

/**
 * أدوات لها بيانات مستوى مُقاسة من وحدة بيانات يستوردها الـ page.
 * - `general`: الأداة عامة (لا `levels`)، ويجب أن تحوي بيانات لكل المستويات الأربعة.
 * - `explicit`: مستوياتها المحدّدة يجب أن تطابق البيانات تماماً.
 * - `exam`: نموذج امتحاني لمستوى واحد؛ يكفي أن يوجد نموذج لذلك المستوى.
 */
const EVIDENCE: Record<string, {source: () => Record<PathLevel, number>; mode: "general" | "explicit"}> = {
  "/hoeren": {source: () => countByLevel(HOEREN_LIBRARY), mode: "general"},
  "/reading": {source: () => countByLevel(READING_LIBRARY), mode: "general"},
  "/diktate": {source: () => countByLevel(DIKTATE), mode: "general"},
  "/satzbau": {source: () => countByLevel(SATZBAU_PUZZLES), mode: "general"},
  "/writing-path": {source: () => countByLevel(WRITING_TASKS), mode: "general"},
  "/podcasts": {source: () => countByLevel(PODCASTS), mode: "general"},
  "/stories": {source: () => countByLevel(INTERACTIVE_STORIES), mode: "general"},
  "/dialogues": {source: () => countByLevel(DAILY_DIALOGUES), mode: "general"},
  "/landeskunde": {source: () => countByLevel(CULTURE_CARDS), mode: "general"},
  "/verben": {source: () => countByLevel(STARK_VERBEN), mode: "general"},
  "/flashcards": {source: () => countByLevel(CORE_BANK), mode: "general"},
  "/tests/mock": {source: () => countByLevel(TEST_BANK), mode: "general"},
  "/grammatik": {source: () => countByLevel(GRAMMAR_REFERENCE), mode: "general"},
  "/glossar": {
    source: () => {
      const c = {A1: 0, A2: 0, B1: 0, B2: 0} as Record<PathLevel, number>;
      for (const l of PATH_LEVELS) c[l] = getLevelVocab(l).length;
      return c;
    },
    mode: "general",
  },
  "/umschreibungen": {source: () => countByLevel(UMSCHREIB_EXERCISES), mode: "explicit"},
  "/redemittel": {source: () => countByLevel(REDEMITTEL), mode: "explicit"},
  "/redewendungen": {source: () => countByLevel(REDEWENDUNGEN), mode: "explicit"},
};

const tools = allPathTools();
const byHref = new Map(tools.map((t) => [t.href, t]));

describe("ربط أدوات المسار بالمستويات", () => {
  it("كل قيمة مستوى صحيحة، بلا تكرار، ولا مصفوفة فارغة", () => {
    for (const t of tools) {
      if (t.levels === undefined) continue;
      expect(t.levels.length, t.title).toBeGreaterThan(0);
      expect(new Set(t.levels).size, t.title).toBe(t.levels.length);
      for (const l of t.levels) expect(PATH_LEVELS, `${t.title}: ${l}`).toContain(l);
    }
  });

  it("لا أداة مخصّصة تُذكر فيها كل المستويات الأربعة", () => {
    for (const t of tools) {
      if (t.levels === undefined) continue;
      expect(t.levels.length, `${t.title} يجب ألا يُذكر فيه كل المستويات`).toBeLessThan(PATH_LEVELS.length);
    }
  });

  for (const [href, spec] of Object.entries(EVIDENCE)) {
    it(`${href}: المستويات تطابق بيانات الوحدة`, () => {
      const tool = byHref.get(href);
      expect(tool, `أداة غير موجودة في المسار: ${href}`).toBeDefined();
      if (!tool) return;
      const counts = spec.source();
      const have = levelsWithData(counts);
      if (spec.mode === "general") {
        expect(tool.levels, `${href} عامة يجب ألا تحمل levels`).toBeUndefined();
        expect(have, `${href}: بيانات لا تغطي كل المستويات (${JSON.stringify(counts)})`).toEqual([...PATH_LEVELS]);
      } else {
        expect(toolLevels(tool), `${href} (${JSON.stringify(counts)})`).toEqual(have);
      }
    });
  }

  for (const [href, lv] of [
    ["/tests/a1-exam", "A1"],
    ["/tests/a2-exam", "A2"],
    ["/tests/b1-exam", "B1"],
  ] as const) {
    it(`${href}: يوجد نموذج تدريبي لمستوى ${lv}`, () => {
      const tool = byHref.get(href);
      expect(tool?.levels).toEqual([lv]);
      expect(LEVEL_MODELS[lv].length).toBeGreaterThan(0);
    });
  }

  it("فلتر «الكل» لا يحذف شيئاً، وفلتر المستوى لا يترك مجموعة فارغة", () => {
    expect(groupsForLevel("all").flatMap((g) => g.items).length).toBe(allPathTools().length);
    for (const lv of PATH_LEVELS) {
      const groups = groupsForLevel(lv);
      expect(groups.every((g) => g.items.length > 0), lv).toBe(true);
      expect(groups.flatMap((g) => g.items).map((t) => t.href)).toEqual(toolsForLevel(lv).map((t) => t.href));
    }
  });

  it("فلتر المستوى يعرض العامة وأدوات المستوى فقط", () => {
    const a1 = toolsForLevel("A1").map((t) => t.href);
    expect(a1).toContain("/hoeren");
    expect(a1).toContain("/tests/a1-exam");
    expect(a1).not.toContain("/tests/b1-exam");
    expect(a1).not.toContain("/redemittel"); // لا محتوى A1 فيه
    expect(a1).not.toContain("/umschreibungen");
  });
});
