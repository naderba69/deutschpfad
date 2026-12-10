import { describe, expect, it } from "vitest";
import { A2_HOEREN } from "./a2-hoeren";
import { A2_MODEL2_HOEREN } from "./a2-model2-hoeren";
import { A2_LESEN } from "./a2-lesen";
import { A2_SCHREIBEN } from "./a2-schreiben";

describe("نموذج A2 التدريبي — الاستماع", () => {
  it("مجموع النقاط 100 والأجزاء مرقّمة 1..4", () => {
    expect(A2_HOEREN.map((t) => t.teil)).toEqual([1, 2, 3, 4]);
    expect(A2_HOEREN.reduce((s, t) => s + t.points, 0)).toBe(100);
  });
  it("يحفظ دلالة neben dem Ausgang Süd بوصفها مجاورة مكانية (النموذج 2 · جزء 1)", () => {
    const part = A2_MODEL2_HOEREN.find((item) => item.teil === 1)!;
    const question = part.questions?.find((item) => item.id === "m2h1-q3");
    expect(part.audioText).toContain("neben dem Ausgang Süd");
    expect(question?.options[question.correct]).toBe("Neben dem Ausgang Süd");
    expect(question?.whyAr).toContain("neben dem Ausgang Süd");
  });

  it("كل إجابة صحيحة ضمن الخيارات، ولكل عبارة سبب بالعربية", () => {
    for (const t of A2_HOEREN) {
      if (t.kind === "rf") {
        for (const s of t.statements ?? []) expect(s.whyAr.length).toBeGreaterThan(5);
      } else {
        for (const q of t.questions ?? []) {
          expect(q.correct).toBeGreaterThanOrEqual(0);
          expect(q.correct).toBeLessThan(q.options.length);
        }
      }
    }
  });
});

describe("نموذج A2 التدريبي — القراءة (البنية الرسمية)", () => {
  it("الجزء 2 (دليل الطوابق): كل سؤال يحمل c = anderer Stock، والجزء 4 يحوي X", () => {
    const teil2 = A2_LESEN.find((item) => item.teil === 2)!;
    for (const q of teil2.questions ?? []) {
      expect(q.options[2]).toBe("anderer Stock");
    }
    const teil4 = A2_LESEN.find((item) => item.teil === 4)!;
    expect(teil4.kind).toBe("zuordnung");
    expect(teil4.categories?.some((c) => c.id === "x")).toBe(true);
  });
  it("مجموع النقاط 100 والأجزاء مرقّمة 1..4", () => {
    expect(A2_LESEN.map((t) => t.teil)).toEqual([1, 2, 3, 4]);
    expect(A2_LESEN.reduce((s, t) => s + t.points, 0)).toBe(100);
  });
  it("كل إجابة صحيحة ضمن الخيارات، ولكل سؤال سبب بالعربية", () => {
    for (const t of A2_LESEN) {
      if (t.kind === "zuordnung") continue;
      for (const q of t.questions ?? []) {
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
        expect((q.whyAr ?? "").length).toBeGreaterThan(5);
      }
    }
  });
});

describe("نموذج A2 التدريبي — الكتابة", () => {
  it("مهمتان مرقّمتان، ولكل مهمة حد أدنى للكلمات ونقاط مطلوبة", () => {
    expect(A2_SCHREIBEN.map((t) => t.teil)).toEqual([1, 2]);
    for (const t of A2_SCHREIBEN) {
      expect(t.minWords).toBeGreaterThan(0);
      expect(t.requires.length).toBeGreaterThanOrEqual(2);
    }
  });
});

import { A2_SPRECHEN } from "./a2-sprechen";

describe("نموذج A2 التدريبي — التحدث", () => {
  it("ثلاثة أجزاء مرقّمة، ولكل جزء جمل للشريك وعبارات نموذجية وقائمة فحص", () => {
    expect(A2_SPRECHEN.map((t) => t.teil)).toEqual([1, 2, 3]);
    for (const part of A2_SPRECHEN) {
      expect(part.turns.length).toBeGreaterThan(0);
      expect(part.checklistAr.length).toBeGreaterThanOrEqual(2);
      for (const turn of part.turns) {
        expect(turn.partnerDe.length).toBeGreaterThan(3);
        expect(turn.modelDe.length).toBeGreaterThan(3);
      }
    }
  });
});
