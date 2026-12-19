import {describe, it, expect} from "vitest";
import {LESSON_META} from "@/data/lessons/meta";
import {TOTAL_LESSONS, TOTAL_UNITS, UNITS, getUnitLessonCount} from "@/lib/constants/curriculum";

describe("I5: عدد الوحدات واحد عبر المسار والموقع", () => {
  it("TOTAL_UNITS يساوي عدد الوحدات الفعلية في UNITS", () => {
    expect(TOTAL_UNITS).toBe(UNITS.length);
  });

  it("كل درس ينتمي إلى وحدة معرّفة، وكل وحدة فيها درس واحد على الأقل", () => {
    const ids = new Set(UNITS.map((u) => u.id));
    const orphan = LESSON_META.filter((l) => !ids.has(l.unitId)).map((l) => l.id);
    expect(orphan).toEqual([]);
    const empty = UNITS.filter((u) => getUnitLessonCount(u.id) === 0).map((u) => u.id);
    expect(empty).toEqual([]);
  });

  it("مجموع دروس الوحدات يساوي TOTAL_LESSONS", () => {
    const sum = UNITS.reduce((s, u) => s + getUnitLessonCount(u.id), 0);
    expect(sum).toBe(TOTAL_LESSONS);
  });
});
