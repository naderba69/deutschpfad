import {describe, it, expect} from "vitest";
import {buildTestResult, recommendReinforcement} from "./test-engine";
import type {SkillResult, TestQuestion, TestSkill} from "@/types/test";

const sr = (skill: SkillResult["skill"], pct: number): SkillResult => ({
  skill, total: 5, correct: Math.round(pct / 20), pct,
  level: pct >= 85 ? "B2" : pct >= 70 ? "B1" : pct >= 50 ? "A2" : "A1", answered: 5,
});

const mcq = (id: string, skill: TestQuestion["skill"], correctIndex: number): TestQuestion =>
  ({id, skill, kind: "mcq", questionDe: "Q", questionAr: "س", options: ["a", "b", "c", "d"], correctIndex} as unknown as TestQuestion);

describe("إصلاحات محرك الاختبارات", () => {
  it("التشخيص: الإجابات الكاملة تعطي مستوى أعلى من A1 (لم يعد يُسقَط إلى A1)", async () => {
    const skills: TestSkill[] = ["grammatik", "wortschatz", "lesen", "hören", "schreiben"];
    const questions = skills.map((s) => mcq(`${s}-1`, s, 0));
    const answers = new Map<string, number>(skills.map((s) => [`${s}-1`, 0]));
    const r = await buildTestResult({kind: "diagnostic", level: "A1", startedAt: 0, finishedAt: 60000, questions, answers});
    expect(r.estimatedLevel).not.toBe("A1");
  });

  it("امتحان المستوى ما زال يُسقَف بمستوى الامتحان", async () => {
    const skills: TestSkill[] = ["grammatik", "wortschatz", "lesen", "hören", "schreiben"];
    const questions = skills.map((s) => mcq(`${s}-1`, s, 0));
    const answers = new Map<string, number>(skills.map((s) => [`${s}-1`, 0]));
    const r = await buildTestResult({kind: "level", level: "A1", startedAt: 0, finishedAt: 60000, questions, answers});
    expect(r.estimatedLevel).toBe("A1");
  });

  it("التعزيز يقترح درساً من المستوى المُختبَر، لا دروس A1 دائماً", () => {
    const out = recommendReinforcement([sr("grammatik", 30)], "A2");
    expect(out.length).toBe(1);
    expect(out[0].lessonId.startsWith("a2-")).toBe(true);
  });

  it("التعزيز لا يقترح شيئاً للمهارات القوية", () => {
    expect(recommendReinforcement([sr("grammatik", 90)], "B1")).toEqual([]);
  });

  it("كل مستوى وكل مهارة لها درس تقوية من المستوى نفسه", () => {
    for (const lvl of ["A1", "A2", "B1", "B2"] as const) {
      for (const skill of ["grammatik", "wortschatz", "lesen", "hören", "schreiben", "sprechen"] as const) {
        const [pick] = recommendReinforcement([sr(skill, 10)], lvl);
        expect(pick, `${lvl}/${skill}`).toBeTruthy();
        expect(pick.lessonId.startsWith(lvl.toLowerCase() + "-")).toBe(true);
      }
    }
  });

  it("بند الكتابة غير المُجاب يُعرض بنص فارغ لا كإجابة خاطئة (answerText ليس undefined)", async () => {
    const q = {id: "w1", skill: "schreiben", kind: "writing", questionDe: "Schreiben Sie.", questionAr: "اكتب", sampleAnswer: "Ich lebe in Tunis."} as unknown as TestQuestion;
    const r = await buildTestResult({kind: "level", level: "A1", startedAt: 0, finishedAt: 1000, questions: [q], answers: new Map()});
    const item = r.review.find((x) => x.id === "w1");
    expect(item?.correct).toBe(-1);
    expect(item?.options).toEqual([]);
    expect(item?.answerText).toBe("");
  });
});
