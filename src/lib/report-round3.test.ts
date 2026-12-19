/**
 * بنود التقرير (الجولة الثالثة): جولة B2 للتحديد (بند 1 من رحلة التلميذ)،
 * روابط الدروس قبل الترطيب (بند 3)، ووقت الدراسة الفعلي (بند 5).
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {addStudySeconds, studySecondsOn, MAX_TICK_SECONDS} from "@/lib/study/study-time";
import {PLACEMENT_BANK} from "@/data/tests/placement-questions";
import {localDayKey} from "@/lib/time/local-day";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");

function memoryStore() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
  };
}

describe("بند رحلة 1: التحديد يصل إلى B2", () => {
  it("السلّم التكيفي يشمل B2", () => {
    expect(read("src/components/placement/placement-test.tsx")).toMatch(/LEVELS = \["a1", "a2", "b1", "b2"\]/);
  });
  it("بنك التحديد فيه 9 أسئلة B2 بشرح ألماني", () => {
    const b2 = PLACEMENT_BANK.filter((q) => q.id.startsWith("pl-b2"));
    expect(b2).toHaveLength(9);
    for (const q of b2) expect(q.explanation).toMatch(/[A-Za-zÄÖÜäöüß]{3,}/);
  });
});

describe("بند رحلة 3: روابط الدروس تُرسم قبل الترطيب", () => {
  it("الواجهة الثابتة تحوي روابط كل الدروس", () => {
    const src = read("src/components/learning-path/learning-path-client.tsx");
    expect(src).toMatch(/aria-label="دروس المسار"/);
    expect(src).toMatch(/href=\{`\/lesson\/\$\{l\.id\}`\}/);
    expect(src).toMatch(/LESSON_META\.map/);
  });
});

describe("بند رحلة 5: وقت الدراسة يُقاس فعلاً", () => {
  it("يتراكم حسب اليوم", () => {
    const s = memoryStore();
    addStudySeconds("2026-10-13", 30, s);
    addStudySeconds("2026-10-13", 45, s);
    addStudySeconds("2026-10-14", 10, s);
    expect(studySecondsOn("2026-10-13", s)).toBe(75);
    expect(studySecondsOn("2026-10-14", s)).toBe(10);
  });
  it("كل نبضة محدودة بحد أقصى (لا تُحسب ساعات عند تعليق التبويب)", () => {
    const s = memoryStore();
    addStudySeconds("2026-10-13", 10_000, s);
    expect(studySecondsOn("2026-10-13", s)).toBe(MAX_TICK_SECONDS);
  });
  it("القيم السالبة أو التالفة لا تُنقص ولا تُفسد", () => {
    const s = memoryStore();
    addStudySeconds("2026-10-13", -5, s);
    expect(studySecondsOn("2026-10-13", s)).toBe(0);
    s.setItem("dp:study-seconds:2026-10-13", "abc");
    expect(studySecondsOn("2026-10-13", s)).toBe(0);
  });
  it("شريط الهدف يعرض الدقائق المدروسة", () => {
    const src = read("src/components/lesson/lesson-nav-parts.tsx");
    expect(src).toMatch(/درسته اليوم/);
    expect(src).toMatch(/addStudySeconds\(/);
  });
  it("اليوم المستعمل هو اليوم المحلي", () => {
    expect(localDayKey(new Date(2026, 9, 13, 23, 30))).toBe("2026-10-13");
  });
});
