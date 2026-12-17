/**
 * اختبارات فحص الاقتباسات لمصحح الكتابة (G-03).
 *
 * تحقق هذه الاختبارات المُحلِّل (parser) والمقارنة فقط، بمخرجات مكتوبة يدوياً
 * بصيغة المطالبة. لا تثبت أن نموذجاً معيناً يلتزم بالصيغة، ولا أن التصحيح صحيح.
 */
import {describe, expect, it} from "vitest";

import {checkCorrectorQuotes, extractCorrectorQuotes} from "@/lib/llm/quote-check";

const LEARNER = "Ich bin gestern nach Berlin gefahren. Das Stadt ist sehr schön.";

describe("extractCorrectorQuotes — استخراج الجزء الأصلي", () => {
  it("يأخذ الجزء قبل السهم من سطر بصيغة المطالبة", () => {
    const out = "«الأخطاء»:\n- (Das Stadt ← Die Stadt — الجنس — المدينة مؤنثة)";
    expect(extractCorrectorQuotes(out)).toEqual(["Das Stadt"]);
  });

  it("يتجاهل الأسطر بلا سهم", () => {
    expect(extractCorrectorQuotes("«الأخطاء»: لا توجد أخطاء ملحوظة")).toEqual([]);
  });

  it("يزيل علامات الاقتباس المحيطة بالجزء", () => {
    expect(extractCorrectorQuotes("- «Ich bin» ← Ich bin — شرح")).toEqual(["Ich bin"]);
  });
});

describe("checkCorrectorQuotes — المقارنة مع نص المتعلم", () => {
  it("ينجح حين تكون كل الاقتباسات موجودة حرفياً", () => {
    const out = "- (Das Stadt ← Die Stadt — الجنس — ...)";
    const r = checkCorrectorQuotes(LEARNER, out);
    expect(r).toEqual({total: 1, missing: [], ok: true});
  });

  it("يكشف اقتباساً مختلقاً لم يكتبه المتعلم", () => {
    const out = "- (Ich bin nach Paris gefahren ← Ich bin nach Paris gefahren — ...)";
    const r = checkCorrectorQuotes(LEARNER, out);
    expect(r.ok).toBe(false);
    expect(r.missing).toEqual(["Ich bin nach Paris gefahren"]);
  });

  it("يتسامح مع اختلاف المسافات بين الاقتباس والنص", () => {
    const learner = "Das   Stadt\nist schön.";
    const r = checkCorrectorQuotes(learner, "- (Das Stadt ← Die Stadt)");
    expect(r.ok).toBe(true);
  });

  it("لا يتسامح مع اختلاف الحروف الكبيرة والصغيرة، لأن الهدف أن يكون الاقتباس حرفياً", () => {
    const r = checkCorrectorQuotes(LEARNER, "- (das Stadt ← Die Stadt)");
    expect(r.ok).toBe(false);
  });

  it("يعامل علامة الاقتباس الذكية كعلامة عادية", () => {
    const learner = "Er sagt ’Hallo’.";
    const r = checkCorrectorQuotes(learner, "- ('Hallo' ← Hallo)");
    expect(r.ok).toBe(true);
  });

  it("ردّ «لا توجد أخطاء» لا يُنتج اقتباسات فيكون مقبولاً شكلياً، وهذا لا يعني أن النص خالٍ من الأخطاء", () => {
    const r = checkCorrectorQuotes(LEARNER, "«الأخطاء»: لا توجد أخطاء ملحوظة");
    expect(r).toEqual({total: 0, missing: [], ok: true});
  });
});
