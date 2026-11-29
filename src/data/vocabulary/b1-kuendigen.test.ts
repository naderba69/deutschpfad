import {describe, expect, it} from "vitest";

import {B1_VOCAB} from "@/data/vocabulary/b1";

// المرجع: PONS — kündigen: «ألغى/أخطر بترك العمل» (Vertrag kündigen = إنهاء عقد).
describe("kündigen في B1", () => {
  it("الإدخال يغطي معنى إنهاء العقد إلى جانب الاستقالة والفصل", () => {
    const entry = Object.values(B1_VOCAB).flat().find((e) => e.de === "kündigen");
    expect(entry?.ar).toBe("يستقيل/يفصل/ينهي عقداً");
  });
});
