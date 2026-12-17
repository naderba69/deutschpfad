import {describe, expect, it} from "vitest";
import {visibleSectionDefs} from "./visible-sections";

const lesson = {id: "x-01", level: "B2", mediation: [], interaction: []};

describe("visibleSectionDefs — الإنتاج الشفهي حسب بيانات الدرس", () => {
  it("درس بلا oralProduction لا يعرض الخطوة", () => {
    const ids = visibleSectionDefs(lesson, false, false).map((d) => d.id);
    expect(ids).not.toContain("oral-production");
  });

  it("درس بمهام oralProduction يعرض الخطوة", () => {
    const withTasks = {...lesson, oralProduction: [{id: "t1"}]};
    const ids = visibleSectionDefs(withTasks, false, false).map((d) => d.id);
    expect(ids).toContain("oral-production");
  });

  it("مصفوفة فارغة كمصفوفة غائبة", () => {
    const ids = visibleSectionDefs({...lesson, oralProduction: []}, false, false).map((d) => d.id);
    expect(ids).not.toContain("oral-production");
  });

  it("درس بموضوع شفهي معرَّف (ORAL_PROMPTS_BY_LESSON) يعرض الخطوة حتى بلا مهام خاصة", () => {
    const topicLesson = {...lesson, id: "a1-13", level: "A1"};
    const ids = visibleSectionDefs(topicLesson, false, false).map((d) => d.id);
    expect(ids).toContain("oral-production");
  });
});
