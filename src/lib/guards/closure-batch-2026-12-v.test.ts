import { describe, it, expect } from "vitest";
import { reading } from "@/data/lessons/a1/a1-10/skills";

/**
 * §0.65 — س53: الفقرة 3 من قراءة a1-10 كانت تنتقل إلى ضمير المتكلم «wir» بعد الاقتباس،
 * بينما الراوي بصيغة الغائب في بقية النص. الإصلاح: الجملة صارت بصيغة الغائب في الألمانية والعربية.
 */
describe("س53 — انزياح ضمير الراوي في a1-10", () => {
  const p3 = reading.paragraphs[2];
  const p3Ar = reading.paragraphsAr[2];
  it("الفقرة 3 بصيغة الغائب ولا تحوي «Wir sind»", () => {
    expect(p3).toContain("Dort arbeiten fünf Personen.");
    expect(p3).not.toContain("Wir sind fünf Personen");
  });
  it("الترجمة العربية تطابق الصيغة نفسها", () => {
    expect(p3Ar).toContain("يعمل فيه خمسة أشخاص");
    expect(p3Ar).not.toContain("نحن خمسة أشخاص");
  });
});
