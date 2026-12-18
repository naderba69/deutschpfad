/**
 * بنود التقرير (الجولة الثانية): البريد (22)، M-5، M-8، L7، وحراس M-1 وM-3 وM-6 وM-7.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {scorePronunciation} from "@/lib/speech/scoring";
import {evaluateExercise} from "@/lib/lesson/exercise-engine";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");

describe("البند 22: لا يظهر بريد غير مملوك في التذييل", () => {
  it("التذييل بلا mailto ولا info@", () => {
    const src = read("src/components/layout/footer.tsx");
    expect(src).not.toMatch(/mailto:/);
    expect(src).not.toMatch(/info@deutschpfad/);
  });
});

describe("M-5: الكلمات الزائدة في النطق تُخصم", () => {
  it("الهدف كما هو يعطي 100%", () => {
    expect(scorePronunciation("Guten Tag heute", "Guten Tag heute").score).toBe(100);
  });
  it("الهدف + كلمة زائدة يخصم وزن كلمة واحدة (67%)", () => {
    expect(scorePronunciation("Guten Tag heute", "Guten Tag heute bitte").score).toBe(67);
  });
  it("الكلمة البديلة لا تُعاقب مرتين (مفقودة + زائدة = كلمة واحدة مستبدلة)", () => {
    // «heute» ← «morgen»: كلمة مفقودة واحدة وزائدة واحدة تُقابلها، فلا خصم إضافي
    expect(scorePronunciation("Guten Tag heute", "Guten Tag morgen").score).toBe(67);
  });
  it("الدرجة لا تنزل تحت صفر", () => {
    expect(scorePronunciation("ja", "ja nein nein nein nein").score).toBeGreaterThanOrEqual(0);
  });
});

describe("L7: مصدر واحد لدرجات التمارين المتعددة الفراغات", () => {
  it("الإجابة الجزئية في Richtig/Falsch تعطي نقاطاً تناسبية لا صفراً", () => {
    const exercise = {
      id: "tf",
      type: "true-false",
      prompt: "x",
      points: 4,
      statements: [
        {id: "a", text: "1", isTrue: true},
        {id: "b", text: "2", isTrue: false},
        {id: "c", text: "3", isTrue: true},
        {id: "d", text: "4", isTrue: false},
      ],
    } as never;
    const r = evaluateExercise(exercise, {a: true, b: true, c: true, d: true});
    expect(r.partial).toBe(true);
    expect(r.pointsEarned).toBe(2); // 2 من 4 عبارات صحيحة من 4 نقاط
  });

  it("المكونات الثلاثة تفوّض الدرجة إلى المحرك", () => {
    for (const f of [
      "src/components/lesson/exercises/true-false.tsx",
      "src/components/lesson/exercises/sentence-gap.tsx",
      "src/components/lesson/exercises/zuordnung.tsx",
    ]) {
      const src = read(f);
      expect(src, f).toMatch(/evaluateExercise\(exercise,/);
      expect(src, f).not.toMatch(/pointsEarned:\s*isCorrect\s*\?/);
    }
  });
});

describe("حراس بنود مغلقة في الكود (M-1، M-3، M-6، M-7)", () => {
  it("M-1: محرك مُجهَض متأخراً لا يمسح المؤشر النشط", () => {
    expect(read("src/lib/speech/speech-recognition.ts")).toMatch(/if \(activeEngine === engineObj\)/);
  });
  it("M-3: شارات المستوى تُحسب من computeLevelFromXp", () => {
    expect(read("src/lib/gamification/badges.ts")).toMatch(/computeLevelFromXp\(xpStats\.stats\.xp\)/);
  });
  it("M-6: الخطأ في الوصل يُسجَّل محاولة خاطئة", () => {
    expect(read("src/components/lesson/exercises/matching.tsx")).toMatch(/setWrongAttempts\(\(w\) => w \+ 1\)/);
  });
  it("M-7: مفتاح خطة اليوم بالتوقيت المحلي", () => {
    const src = read("src/lib/planner/daily-plan.ts");
    expect(src).toMatch(/localDayKey/);
    expect(src).not.toMatch(/toISOString\(\)\.slice\(0, ?10\)/);
  });
});

describe("البند 6: زر الصفحة الرئيسية لا يعد بدرس «تجريبي» قصير", () => {
  it("يفتح الدرس الأول بتسمية صادقة", () => {
    const src = read("src/components/home/hero.tsx");
    expect(src).toMatch(/href="\/lesson\/a1-01">ابدأ الدرس الأول</);
    expect(src).not.toMatch(/درساً تجريبياً/);
  });
});
