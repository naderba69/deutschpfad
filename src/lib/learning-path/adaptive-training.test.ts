import fs from "node:fs";
import path from "node:path";

import {describe, expect, it} from "vitest";

import {LESSON_META} from "@/data/lessons/meta";
import {getUnitsByLevel} from "@/lib/constants/curriculum";
import {
  MAX_TRAINING_ITEMS,
  SKILL_WEAK_PCT,
  SRS_DUE_MIN,
  WEEK_MIN_ANSWERS,
  buildAdaptiveTraining,
  topTraining,
  trainingForLevel,
  type AdaptiveTrainingInput,
} from "@/lib/learning-path/adaptive-training";
import type {SkillResult} from "@/types/test";

const a1Unit = getUnitsByLevel("A1")[0];
const a1UnitLessons = LESSON_META.filter((l) => l.unitId === a1Unit.id).map((l) => l.id);

const base: AdaptiveTrainingInput = {
  activeLevel: "A1",
  completedLessons: [],
  completedUnits: [],
  sealedLevels: [],
};

const skill = (s: SkillResult["skill"], pct: number): SkillResult => ({
  skill: s,
  total: 10,
  correct: Math.round(pct / 10),
  pct,
  level: "A1",
});

/** يحوّل المسار (/tests/seal/a1) إلى ملف صفحة فعلي، مع المقاطع الديناميكية */
function pageExists(href: string): boolean {
  const clean = href.split("?")[0].replace(/^\//, "");
  const segs = clean.split("/").filter(Boolean);
  const walk = (dir: string, i: number): boolean => {
    if (i === segs.length) return ["page.tsx", "page.ts"].some((f) => fs.existsSync(path.join(dir, f)));
    if (fs.existsSync(path.join(dir, segs[i]))) {
      if (walk(path.join(dir, segs[i]), i + 1)) return true;
    }
    return fs
      .readdirSync(dir, {withFileTypes: true})
      .some((d) => d.isDirectory() && /^\[.+\]$/.test(d.name) && walk(path.join(dir, d.name), i + 1));
  };
  return walk("src/app", 0);
}

describe("التدريب الموصى به داخل المسار", () => {
  it("متعلم جديد بلا إشارات: الدرس التالي فقط", () => {
    const items = buildAdaptiveTraining(base);
    expect(items).toHaveLength(1);
    expect(items[0].kind).toBe("lesson");
    expect(items[0].href).toMatch(/^\/lesson\//);
  });

  it("اكتمال دروس الوحدة دون اختبارها يقترح اختبار الوحدة بأولوية قصوى", () => {
    const items = buildAdaptiveTraining({...base, completedLessons: a1UnitLessons});
    const unit = items.find((i) => i.kind === "unit");
    expect(unit?.href).toBe(`/tests/unit/${a1Unit.id}`);
    expect(unit?.priority).toBe(0);
    expect(items[0].kind).toBe("unit");
  });

  it("وحدة اكتمل اختبارها لا تُقترح مرة أخرى", () => {
    const items = buildAdaptiveTraining({
      ...base,
      completedLessons: a1UnitLessons,
      completedUnits: [a1Unit.id],
    });
    expect(items.some((i) => i.kind === "unit")).toBe(false);
  });

  it("مهارة دون العتبة في آخر اختبار للمستوى النشط تُقترح تمارينها", () => {
    const items = buildAdaptiveTraining({
      ...base,
      lastTest: {level: "A1", skillResults: [skill("hören", SKILL_WEAK_PCT - 10), skill("lesen", 90)], reinforcement: []},
    });
    const weak = items.filter((i) => i.kind === "skill");
    expect(weak.map((i) => i.href)).toEqual(["/hoeren"]);
    expect(weak[0].reason).toContain(`${SKILL_WEAK_PCT - 10}%`);
  });

  it("نتيجة اختبار لمستوى آخر لا تؤثر على المستوى النشط", () => {
    const items = buildAdaptiveTraining({
      ...base,
      lastTest: {level: "B2", skillResults: [skill("grammatik", 10)], reinforcement: []},
    });
    expect(items.some((i) => i.kind === "skill")).toBe(false);
  });

  it("درس التقوية المقترح يظهر إن لم يكتمل، ويُتجاهل إن اكتمل", () => {
    const target = LESSON_META.find((l) => l.level === "A1")!;
    const open = buildAdaptiveTraining({
      ...base,
      completedLessons: ["x"],
      lastTest: {level: "A1", skillResults: [], reinforcement: [{lessonId: target.id, reason: "سبب"}]},
    });
    expect(open.find((i) => i.kind === "lesson" && i.href === `/lesson/${target.id}`)?.reason).toBe("سبب");
    const closed = buildAdaptiveTraining({
      ...base,
      completedLessons: [target.id],
      lastTest: {level: "A1", skillResults: [], reinforcement: [{lessonId: target.id, reason: "سبب"}]},
    });
    expect(closed.some((i) => i.href === `/lesson/${target.id}`)).toBe(false);
  });

  it("خطأ متكرر يقترح صفحة علاجه، والخطأ المفرد لا يُقترح", () => {
    const items = buildAdaptiveTraining({
      ...base,
      mistakes: [
        {errorType: "word-order", count: 4},
        {errorType: "spelling", count: 1},
      ],
    });
    const m = items.filter((i) => i.kind === "mistake");
    expect(m.map((i) => i.href)).toEqual(["/satzbau"]);
    expect(m[0].reason).toContain("4 مرات");
    expect(items.some((i) => i.href === "/error-notebook")).toBe(true);
  });

  it("جاهزية امتحان الختم تظهر فقط حين تبلغ العتبة ولم يُختم المستوى", () => {
    const allA1 = getUnitsByLevel("A1").map((u) => u.id);
    const ready = buildAdaptiveTraining({...base, completedUnits: allA1});
    expect(ready.some((i) => i.href === "/tests/seal/a1")).toBe(true);
    const sealed = buildAdaptiveTraining({...base, completedUnits: allA1, sealedLevels: ["A1"]});
    expect(sealed.some((i) => i.href === "/tests/seal/a1")).toBe(false);
  });

  it("النموذج التدريبي يظهر بعد نصف المستوى تقريباً", () => {
    const units = getUnitsByLevel("A1").map((u) => u.id);
    const half = units.slice(0, Math.ceil(units.length / 2));
    const items = buildAdaptiveTraining({...base, completedUnits: half});
    expect(items.some((i) => i.href === "/tests/mock?level=a1")).toBe(true);
    expect(buildAdaptiveTraining(base).some((i) => i.href.startsWith("/tests/mock"))).toBe(false);
  });

  it("الترتيب حسب الأولوية وتوزيع المحطات على المستويات", () => {
    const items = buildAdaptiveTraining({
      ...base,
      completedLessons: a1UnitLessons,
      lastTest: {level: "A1", skillResults: [skill("sprechen", 20)], reinforcement: []},
      mistakes: [{errorType: "grammar", count: 3}],
    });
    const prios = items.map((i) => i.priority);
    expect(prios).toEqual([...prios].sort((a, b) => a - b));
    expect(trainingForLevel(items, "A1").length).toBe(items.length);
    expect(trainingForLevel(items, "B2")).toEqual([]);
  });

  it("القائمة العامة محدودة، والمحطات الكاملة لا تُحذف", () => {
    const items = buildAdaptiveTraining({
      ...base,
      completedLessons: a1UnitLessons,
      lastTest: {
        level: "A1",
        skillResults: [skill("grammatik", 0), skill("wortschatz", 0), skill("lesen", 0), skill("hören", 0), skill("schreiben", 0), skill("sprechen", 0)],
        reinforcement: [],
      },
      mistakes: [
        {errorType: "grammar", count: 5},
        {errorType: "vocabulary", count: 4},
        {errorType: "spelling", count: 3},
      ],
    });
    expect(topTraining(items).length).toBeLessThanOrEqual(MAX_TRAINING_ITEMS);
    expect(items.length).toBeGreaterThan(MAX_TRAINING_ITEMS);
  });

  it("كل رابط يشير إلى صفحة فعلية", () => {
    const units = getUnitsByLevel("A1").map((u) => u.id);
    const items = buildAdaptiveTraining({
      ...base,
      completedLessons: a1UnitLessons,
      completedUnits: units.slice(0, Math.ceil(units.length / 2)),
      lastTest: {
        level: "A1",
        skillResults: [skill("grammatik", 0), skill("wortschatz", 0), skill("lesen", 0), skill("hören", 0), skill("schreiben", 0), skill("sprechen", 0)],
        reinforcement: [],
      },
      mistakes: [
        {errorType: "grammar", count: 5},
        {errorType: "vocabulary", count: 4},
        {errorType: "spelling", count: 3},
        {errorType: "word-order", count: 2},
        {errorType: "comprehension", count: 2},
      ],
    });
    const dead = items.filter((i) => !pageExists(i.href)).map((i) => i.href);
    expect(dead).toEqual([]);
  });
});

describe("إشارات SRS والأسبوع", () => {
  it("بطاقات مستحقة كثيرة في المستوى النشط تقترح المراجعة، والقليلة لا تُقترح", () => {
    const many = buildAdaptiveTraining({...base, srsDue: SRS_DUE_MIN});
    expect(many.some((i) => i.id === "srs-due" && i.href === "/flashcards")).toBe(true);
    const few = buildAdaptiveTraining({...base, srsDue: SRS_DUE_MIN - 1});
    expect(few.some((i) => i.id === "srs-due")).toBe(false);
  });

  it("دقة أسبوعية منخفضة على عينة كافية تقترح مراجعة الأسبوع", () => {
    const weak = buildAdaptiveTraining({...base, week: {answered: WEEK_MIN_ANSWERS, correct: 3}});
    expect(weak.some((i) => i.id === "week-accuracy" && i.href === "/review/weekly")).toBe(true);
  });

  it("عينة صغيرة أو دقة جيدة لا تقترح مراجعة الأسبوع", () => {
    const small = buildAdaptiveTraining({...base, week: {answered: WEEK_MIN_ANSWERS - 1, correct: 0}});
    expect(small.some((i) => i.id === "week-accuracy")).toBe(false);
    const good = buildAdaptiveTraining({...base, week: {answered: WEEK_MIN_ANSWERS, correct: WEEK_MIN_ANSWERS}});
    expect(good.some((i) => i.id === "week-accuracy")).toBe(false);
  });
});

