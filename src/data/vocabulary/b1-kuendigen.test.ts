import {describe, expect, it} from "vitest";

import {B1_EXTRA_VOCAB} from "@/data/vocabulary/b1-extra";
import {B1_VOCAB} from "@/data/vocabulary/b1";

// المرجع: PONS — kündigen: «ألغى/أخطر بترك العمل» (Vertrag kündigen = إنهاء عقد).
describe("kündigen في B1", () => {
  it("الإدخال يغطي معنى إنهاء العقد إلى جانب الاستقالة والفصل", () => {
    const entry = Object.values(B1_VOCAB).flat().find((e) => e.de === "kündigen");
    expect(entry?.ar).toBe("يستقيل/يفصل/ينهي عقداً");
  });
});

// المرجع: PONS — Kündigung: «إلغاء»، «إنهاء»، «إخطار (بإلغاء / بترك العمل)».
// Zensur: 1) «رقابة» (Kontrolle)؛ 2) «علامة/درجة/تقدير» (Note).
describe("مفردات الدفعة الثالثة من PONS", () => {
  const all = [...Object.values(B1_VOCAB).flat(), ...B1_EXTRA_VOCAB];
  const find = (de: string) => all.find((e) => e.de === de);

  it("Kündigung تغطي الإنهاء والإلغاء والإخطار", () => {
    expect(find("die Kündigung")?.ar).toBe("الإنهاء/الإلغاء؛ والإخطار بترك العمل");
  });

  it("Zensur تفصل بين معنى المدرسة ومعنى الرقابة دون «بحسب السياق»", () => {
    const ar = find("die Zensur")?.ar ?? "";
    expect(ar).toContain("العلامة/الدرجة");
    expect(ar).toContain("الرقابة");
    expect(ar).not.toContain("بحسب السياق");
  });
});

// المرجع: PONS — beeinflussen: «أثر (في/على)»؛ Arbeitsstelle: «وظيفة» مع مرادف Arbeitsplatz.
describe("مفردات B2 بعد فحص PONS", () => {
  it("beeinflussen يذكر الحرفين «في» و«على» بصيغة واحدة في الملفين", async () => {
    const {B2_EXTRA_VOCAB} = await import("@/data/vocabulary/b2-extra");
    const {B2_TOP500} = await import("@/data/vocabulary/b2-top500");
    expect(B2_EXTRA_VOCAB.find((e) => e.de === "beeinflussen")?.ar).toBe("يؤثر في/على");
    expect(B2_TOP500.find((e) => e.de === "beeinflussen")?.ar).toBe("يؤثر في/على");
  });
});
