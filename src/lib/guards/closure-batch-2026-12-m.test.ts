import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.56 — س60: ترجمة مثال Konjunktiv I في مفردات b2 (vocabulary/b2.ts:23)
 * كانت «صيغة الشرط الأولى»، وهي تسمية الشرط (Konditional I) لا Konjunktiv I. صُحّحت.
 */
const src = readFileSync(resolve(__dirname, "../../data/vocabulary/b2.ts"), "utf8");

describe("س60 — مثال Konjunktiv I في مفردات b2", () => {
  it("المثال يستعمل اسم Konjunktiv I", () => {
    expect(src).toContain('exAr: "تُستعمل صيغة Konjunktiv I لنقل أقوال الآخرين."');
  });
  it("لا يبقى «صيغة الشرط الأولى» للمثال", () => {
    expect(src).not.toContain("صيغة الشرط الأولى");
  });
});
