import { describe, expect, it } from "vitest";
import { B1_HOEREN } from "./b1-hoeren";
import { B1_LESEN } from "./b1-lesen";
import { B1_SCHREIBEN } from "./b1-schreiben";
import { B1_SPRECHEN } from "./b1-sprechen";
import { B1_MODEL2_HOEREN } from "./b1-model2-hoeren";
import { B1_MODEL3_HOEREN } from "./b1-model3-hoeren";

describe("نموذج B1 التدريبي — الاستماع", () => {
  it("مجموع النقاط 100 والأجزاء مرقّمة 1..4", () => {
    expect(B1_HOEREN.map((t) => t.teil)).toEqual([1, 2, 3, 4]);
    expect(B1_HOEREN.reduce((s, t) => s + t.points, 0)).toBe(100);
  });
  it("كل نموذج استماع B1 (الثلاثة) 4 أجزاء و30 عنصراً و100 نقطة", () => {
    for (const parts of [B1_HOEREN, B1_MODEL2_HOEREN, B1_MODEL3_HOEREN]) {
      expect(parts.map((t) => t.teil)).toEqual([1, 2, 3, 4]);
      const items = parts.reduce(
        (s, t) => s + (t.kind === "rf" ? (t.statements?.length ?? 0) : (t.questions?.length ?? 0)),
        0,
      );
      expect(items).toBe(30);
      expect(parts.reduce((s, t) => s + t.points, 0)).toBe(100);
    }
  });

  it("كل إجابة صحيحة ضمن الخيارات، ولكل عبارة سبب بالعربية", () => {
    for (const t of B1_HOEREN) {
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

describe("نموذج B1 التدريبي — القراءة", () => {
  it("5 أجزاء مرقّمة 1..5 بالبنية الرسمية (30 عنصراً، 100 نقطة)", () => {
    expect(B1_LESEN.map((t) => t.teil)).toEqual([1, 2, 3, 4, 5]);
    expect(B1_LESEN.reduce((s, t) => s + t.points, 0)).toBe(100);
    const items = B1_LESEN.reduce(
      (s, t) => s + (t.kind === "zuordnung" ? (t.items?.length ?? 0) : t.kind === "rf" ? (t.statements?.length ?? 0) : (t.questions?.length ?? 0)),
      0,
    );
    expect(items).toBe(30);
  });
  it("كل إجابة صحيحة ضمن الخيارات", () => {
    for (const t of B1_LESEN) {
      for (const q of t.questions ?? []) {
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
      }
    }
  });
});

describe("نموذج B1 التدريبي — الكتابة", () => {
  it("تصوغ طلب الشكوى إلى Hausverwaltung بترجمة عربية طبيعية", () => {
    const task = B1_SCHREIBEN.find((item) => item.teil === 3)!;
    expect(task.aufgabeDe).toContain("an die Hausverwaltung");
    expect(task.aufgabeAr).toContain("ووضّح أثرها عليك");
    expect(task.aufgabeAr).not.toContain("نتائجها عليك");
  });

  it("ثلاث مهام بالدرجات 33/33/34 وحد أدنى 80 كلمة (40 للرسمية)", () => {
    expect(B1_SCHREIBEN.map((t) => t.teil)).toEqual([1, 2, 3]);
    expect(B1_SCHREIBEN.map((t) => t.points)).toEqual([33, 33, 34]);
    expect(B1_SCHREIBEN.reduce((s, t) => s + t.points, 0)).toBe(100);
    expect(B1_SCHREIBEN.map((t) => t.minWords)).toEqual([80, 80, 40]);
    for (const t of B1_SCHREIBEN) {
      expect(t.requires.length).toBeGreaterThanOrEqual(3);
      expect(t.aufgabeAr.length).toBeGreaterThan(10);
    }
  });
});

describe("نموذج B1 التدريبي — التحدث", () => {
  it("3 أجزاء، ولكل جزء أدوار وقائمة تحقق", () => {
    expect(B1_SPRECHEN.map((p) => p.teil)).toEqual([1, 2, 3]);
    for (const p of B1_SPRECHEN) {
      expect(p.turns.length).toBeGreaterThanOrEqual(1);
      expect(p.checklistAr.length).toBeGreaterThanOrEqual(2);
      for (const t of p.turns) {
        expect(t.partnerDe.length).toBeGreaterThan(3);
        expect(t.modelDe.length).toBeGreaterThan(3);
      }
    }
  });
});
