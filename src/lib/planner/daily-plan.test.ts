import {describe, expect, it} from "vitest";

import {MAX_PLAN_TRAINING, buildDailyPlan, targetedActivities, type DailyPlan} from "@/lib/planner/daily-plan";
import type {TrainingItem} from "@/lib/learning-path/adaptive-training";

const item = (over: Partial<TrainingItem> & Pick<TrainingItem, "id" | "kind" | "href">): TrainingItem => ({
  level: "A1",
  title: `عنوان ${over.id}`,
  reason: `سبب ${over.id}`,
  priority: 1,
  ...over,
});

const NEXT = {id: "a1-02", titleDe: "Lektion 2", titleAr: "الدرس 2"};

describe("محطات التدريب في خطة اليوم", () => {
  it("بلا محطات: الخطة كما كانت (نشاط عام إضافي)", async () => {
    const plan = await buildDailyPlan({level: "A1", completedLessons: 0, nextLesson: NEXT, dueCards: 0});
    expect(plan.activities.some((a) => a.kind === "training")).toBe(false);
    expect(plan.activities.length).toBeGreaterThanOrEqual(3);
  });

  it("المحطات تحل محل النشاط العام وتُضاف بعد الدرس", async () => {
    const plan = await buildDailyPlan({
      level: "A1",
      completedLessons: 0,
      nextLesson: NEXT,
      dueCards: 0,
      training: [
        item({id: "skill-hören", kind: "skill", href: "/hoeren"}),
        item({id: "mistake-x", kind: "mistake", href: "/satzbau"}),
      ],
    });
    const kinds = plan.activities.map((a) => a.kind);
    expect(kinds[0]).toBe("lesson");
    expect(kinds[1]).toBe("training");
    expect(kinds.filter((k) => k === "training")).toHaveLength(2);
    // المحطات تحل محل النشاط العام: لا تكرار (مراجعة/اختبار/أخطاء عامة)
    expect(plan.activities.length).toBe(4);
  });

  it("لا تتجاوز المحطات الحد الأقصى ولا تكرر رابطاً", () => {
    const acts = targetedActivities(
      [
        item({id: "a", kind: "skill", href: "/hoeren"}),
        item({id: "b", kind: "skill", href: "/hoeren"}),
        item({id: "c", kind: "exam", href: "/tests/mock?level=a1"}),
        item({id: "d", kind: "mistake", href: "/satzbau"}),
      ],
      [],
    );
    expect(acts).toHaveLength(MAX_PLAN_TRAINING);
    expect(new Set(acts.map((a) => a.href)).size).toBe(acts.length);
  });

  it("الرابط المأخوذ مسبقاً (الدرس التالي) يُستبعد", () => {
    const acts = targetedActivities(
      [item({id: "lesson-next", kind: "lesson", href: `/lesson/${NEXT.id}`}), item({id: "s", kind: "skill", href: "/reading"})],
      [`/lesson/${NEXT.id}`],
    );
    expect(acts.map((a) => a.href)).toEqual(["/reading"]);
  });

  it("الدقائق والرموز تتبع النوع", () => {
    const [unit] = targetedActivities([item({id: "u", kind: "unit", href: "/tests/unit/a1-01"})], []);
    expect(unit.minutes).toBe(20);
    expect(unit.emoji).toBe("🏁");
    expect(unit.kind).toBe("training");
  });

  it("يحمل سبب الاقتراح إلى نص النشاط", () => {
    const [act] = targetedActivities([item({id: "s", kind: "skill", href: "/hoeren", reason: "سبب واضح"})], []);
    expect(act.sub).toBe("سبب واضح");
  });
});

describe("تذكير قاعدة آخر درس أُنجز (ب6)", () => {
  const LAST = {id: "a1-01", titleDe: "Lektion 1", titleAr: "الدرس 1"};
  const onLast = (plan: DailyPlan) => plan.activities.filter((a) => a.href === "/lesson/a1-01");

  it("بلا آخر درس: لا تذكير", async () => {
    const plan = await buildDailyPlan({level: "A1", completedLessons: 1, nextLesson: NEXT, dueCards: 0});
    expect(onLast(plan)).toHaveLength(0);
  });

  it("مع آخر درس: تذكير بقاعدته بالعنوان الألماني والعربي", async () => {
    const plan = await buildDailyPlan({
      level: "A1",
      completedLessons: 1,
      nextLesson: NEXT,
      lastCompletedLesson: LAST,
      dueCards: 0,
    });
    const [r] = onLast(plan);
    expect(r).toBeDefined();
    expect(r.title).toContain("Lektion 1");
    expect(r.sub).toContain("الدرس 1");
    expect(r.kind).toBe("review");
    expect(r.minutes).toBe(5);
  });

  it("إن كان آخر درس هو الدرس التالي لا يتكرر", async () => {
    const plan = await buildDailyPlan({
      level: "A1",
      completedLessons: 1,
      nextLesson: LAST,
      lastCompletedLesson: LAST,
      dueCards: 0,
    });
    expect(onLast(plan)).toHaveLength(1);
    expect(onLast(plan)[0]).toMatchObject({kind: "lesson"});
  });

  it("يُضاف وقته إلى مجموع الدقائق", async () => {
    const without = await buildDailyPlan({level: "A1", completedLessons: 1, nextLesson: NEXT, dueCards: 0});
    const withLast = await buildDailyPlan({
      level: "A1",
      completedLessons: 1,
      nextLesson: NEXT,
      lastCompletedLesson: LAST,
      dueCards: 0,
    });
    expect(withLast.totalMinutes - without.totalMinutes).toBe(5);
  });
});
