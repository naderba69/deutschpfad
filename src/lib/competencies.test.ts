import {describe, expect, it} from "vitest";

import {UNLEVELLED_KEY, aggregateConceptMastery, aggregateSkillLessonMap, aggregateSkillStats, aggregateSkillStatsByLevel, levelOfLesson} from "@/lib/competencies";
import type {AnalyticsEvent} from "@/types/analytics";

describe("aggregateConceptMastery", () => {
  it("يتجاهل الإجابات غير الموسومة ويحتفظ بتصنيف الفهم منفصلاً عن القواعد", () => {
    const events: AnalyticsEvent[] = [
      {type: "exercise-result", ts: 1, exerciseId: "e1", exerciseType: "multiple-choice", correct: true, points: 1},
      {type: "exercise-result", ts: 2, exerciseId: "e2", exerciseType: "multiple-choice", correct: true, points: 1, errorType: "comprehension"},
      {type: "exercise-result", ts: 3, exerciseId: "e3", exerciseType: "multiple-choice", correct: false, points: 0, errorType: "article"},
    ];

    expect(aggregateConceptMastery(events)).toEqual([
      {concept: "أدوات التعريف", attempts: 1, correct: 0, pct: 0, aboveInternalThreshold: false},
      {concept: "الفهم القرائي/السمعي", attempts: 1, correct: 1, pct: 100, aboveInternalThreshold: true},
    ]);
  });
});

describe("aggregateSkillStats", () => {
  it("يحسب إجابات التمارين ولا يحول المراجعة أو النطق إلى إجابات صحيحة", () => {
    const events: AnalyticsEvent[] = [
      {type: "exercise-result", ts: 1, exerciseId: "e1", exerciseType: "multiple-choice", correct: true, points: 1},
      {type: "exercise-result", ts: 2, exerciseId: "e2", exerciseType: "multiple-choice", correct: false, points: 0},
      {type: "review", ts: 3, cardId: "c1", quality: 5},
      {type: "pronunciation-score", ts: 4, target: "Guten Tag", score: 100},
    ];

    const grammar = aggregateSkillStats(events).find((skill) => skill.key === "القواعد");
    const vocabulary = aggregateSkillStats(events).find((skill) => skill.key === "المفردات");
    const speaking = aggregateSkillStats(events).find((skill) => skill.key === "التحدث");

    expect(grammar).toMatchObject({total: 2, correct: 1, pct: 50});
    expect(vocabulary).toMatchObject({total: 0, correct: 0, pct: 0});
    expect(speaking).toMatchObject({total: 0, correct: 0, pct: 0});
  });

  it("يتجاهل اسم المهارة المجهول بدلاً من تصنيفه قواعد", () => {
    const events: AnalyticsEvent[] = [
      {type: "skill-result", ts: 1, skill: "غير معروفة", correct: true},
    ];

    expect(aggregateSkillStats(events).every((skill) => skill.total === 0)).toBe(true);
  });
});

describe("levelOfLesson", () => {
  it("يستخرج المستوى من معرّف الدرس، ويعيد undefined لغير المعروف", () => {
    expect(levelOfLesson("a1-02")).toBe("A1");
    expect(levelOfLesson("a1-01b")).toBe("A1");
    expect(levelOfLesson("b2-14")).toBe("B2");
    expect(levelOfLesson("story-xyz")).toBeUndefined();
    expect(levelOfLesson(undefined)).toBeUndefined();
  });
});

describe("aggregateSkillStatsByLevel", () => {
  it("يفصل الإجابات حسب المستوى، ويضع الأحداث بلا مستوى في مفتاح منفصل", () => {
    const events: AnalyticsEvent[] = [
      {type: "exercise-result", ts: 1, exerciseId: "e1", exerciseType: "fill-blank", correct: true, points: 1, lessonId: "a1-02"},
      {type: "exercise-result", ts: 2, exerciseId: "e2", exerciseType: "fill-blank", correct: false, points: 0, lessonId: "a1-03"},
      {type: "exercise-result", ts: 3, exerciseId: "e3", exerciseType: "fill-blank", correct: true, points: 1, lessonId: "b1-05"},
      {type: "exercise-result", ts: 4, exerciseId: "e4", exerciseType: "fill-blank", correct: true, points: 1},
    ];

    const byLevel = aggregateSkillStatsByLevel(events);
    const grammarOf = (key: string) => byLevel[key]?.find((skill) => skill.key === "القواعد");

    expect(grammarOf("A1")).toMatchObject({total: 2, correct: 1, pct: 50});
    expect(grammarOf("B1")).toMatchObject({total: 1, correct: 1, pct: 100});
    expect(grammarOf(UNLEVELLED_KEY)).toMatchObject({total: 1, correct: 1});
    expect(byLevel.A2).toBeUndefined();
  });

  it("لا يحوّل المراجعة إلى إجابة في أي مستوى", () => {
    const events: AnalyticsEvent[] = [
      {type: "review", ts: 1, cardId: "c1", quality: 5},
    ];
    const byLevel = aggregateSkillStatsByLevel(events);
    expect(Object.values(byLevel).flat().every((skill) => skill.total === 0)).toBe(true);
  });
});

describe("aggregateSkillLessonMap (G-05)", () => {
  const events: AnalyticsEvent[] = [
    {type: "exercise-result", ts: 1, exerciseId: "e1", exerciseType: "fill-blank", correct: true, points: 1, lessonId: "a1-02"},
    {type: "exercise-result", ts: 2, exerciseId: "e2", exerciseType: "fill-blank", correct: false, points: 0, lessonId: "a1-02"},
    {type: "exercise-result", ts: 3, exerciseId: "e3", exerciseType: "fill-blank", correct: true, points: 1, lessonId: "a1-10"},
    {type: "exercise-result", ts: 4, exerciseId: "e4", exerciseType: "dictation", correct: true, points: 1, lessonId: "b1-05"},
    {type: "exercise-result", ts: 5, exerciseId: "e5", exerciseType: "fill-blank", correct: true, points: 1},
    {type: "skill-result", ts: 6, skill: "الاستماع", correct: false},
    {type: "skill-result", ts: 7, skill: "مجهولة", correct: true},
    {type: "review", ts: 8, cardId: "c1", quality: 5},
    {type: "pronunciation-score", ts: 9, target: "Haus", score: 90, lessonId: "a1-02"},
  ];

  it("يفصل كل مهارة حسب الدرس ويرتب الدروس بترتيب رقمي", () => {
    const map = aggregateSkillLessonMap(events);
    const grammar = map.find((s) => s.key === "القواعد")!;
    expect(grammar.lessons.map((l) => l.lessonId)).toEqual(["a1-02", "a1-10"]);
    expect(grammar.lessons[0]).toMatchObject({total: 2, correct: 1, pct: 50, level: "A1"});
    expect(grammar.lessons[1]).toMatchObject({total: 1, correct: 1, pct: 100});
    expect(grammar.unlinked).toMatchObject({total: 1, correct: 1, pct: 100});
  });

  it("مجموع الدروس وغير المرتبط يطابق إحصاء المهارة العام (تطابق لا انجراف)", () => {
    const map = aggregateSkillLessonMap(events);
    const flat = aggregateSkillStats(events);
    for (const skill of map) {
      const lessonTotal = skill.lessons.reduce((n, l) => n + l.total, 0) + skill.unlinked.total;
      const lessonCorrect = skill.lessons.reduce((n, l) => n + l.correct, 0) + skill.unlinked.correct;
      expect(lessonTotal).toBe(skill.total);
      expect(lessonCorrect).toBe(skill.correct);
      expect(flat.find((x) => x.key === skill.key)).toMatchObject({total: skill.total, correct: skill.correct, pct: skill.pct});
    }
  });

  it("لا يحسب المراجعة ولا النطق، ويتجاهل المهارات المجهولة", () => {
    const map = aggregateSkillLessonMap(events);
    expect(map.reduce((n, s) => n + s.total, 0)).toBe(6); // 5 تمارين + مهارة معروفة واحدة
    const listening = map.find((s) => s.key === "الاستماع")!;
    expect(listening).toMatchObject({total: 1, correct: 0, pct: 0});
    expect(listening.lessons).toHaveLength(0);
  });

  it("يعيد كل المهارات الست حتى بلا بيانات", () => {
    const map = aggregateSkillLessonMap([]);
    expect(map).toHaveLength(6);
    expect(map.every((s) => s.total === 0 && s.lessons.length === 0 && s.pct === 0)).toBe(true);
  });
});
