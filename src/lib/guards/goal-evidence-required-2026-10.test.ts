import {describe, expect, it} from "vitest";

import {LESSONS} from "@/data/lessons";

/**
 * ب9 — هدف الدرس بلا دليل قياس إعلانٌ لا التزام. النوع صار يُلزم كل هدف بحقل evidence،
 * وهذا الحارس يتحقق من البيانات الفعلية: كل هدف له مهمة أداء مربوطة، وكل معرّف مربوط
 * يظهر في بيانات الدرس نفسه. (التحقق "يظهر في بيانات الدرس" فحص نصي وليس فحص وجود
 * في قائمة التمارين؛ لذلك يبقى الفحص الدلالي في اختبارات الدروس الفردية.)
 */
describe("ب9: كل هدف درس له دليل أداء مربوط", () => {
  const allGoals = LESSONS.flatMap((lesson) =>
    (lesson.lernziele ?? []).map((goal) => ({lessonId: lesson.id, json: JSON.stringify(lesson), goal})),
  );

  it("القياس الحالي: 300 هدفاً على الأقل في الدروس", () => {
    expect(allGoals.length).toBeGreaterThanOrEqual(300);
  });

  it("كل درس فيه أهدافه، وكل هدف فيه حقل evidence", () => {
    for (const lesson of LESSONS) {
      expect((lesson.lernziele ?? []).length, lesson.id).toBeGreaterThan(0);
    }
    for (const {lessonId, goal} of allGoals) {
      expect(goal.evidence, `${lessonId}/${goal.id}`).toBeDefined();
    }
  });

  it("الدليل مكتمل: معرّفات تمارين، ووصف عربي، واكتمال صالح", () => {
    for (const {lessonId, goal} of allGoals) {
      const where = `${lessonId}/${goal.id}`;
      const ev = goal.evidence;
      expect(ev.exerciseIds.length, where).toBeGreaterThan(0);
      expect(ev.labelAr.trim().length, where).toBeGreaterThan(0);
      expect(["any-correct", "all-correct"], where).toContain(ev.completion);
      for (const taskId of ev.taskIds ?? []) {
        expect(taskId.trim().length, where).toBeGreaterThan(0);
      }
    }
  });

  it("كل معرّف تمرين مربوط يظهر في بيانات الدرس نفسه", () => {
    for (const {lessonId, json, goal} of allGoals) {
      for (const exerciseId of goal.evidence.exerciseIds) {
        expect(json.includes(`"id":"${exerciseId}"`), `${lessonId}/${goal.id} → ${exerciseId}`).toBe(true);
      }
    }
  });
});
