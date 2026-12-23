import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.56 — س49 و س51.
 * س49: مدخل der Samstag صحيح (Duden: Samstag, der — اسم مذكّر)، والوصف «ظرف غير قياسي» غير صحيح.
 * س51: «الحركة» في شرح النطق تعني المصوّت؛ صُحّحت العبارة إلى «المصوّت (الحركة)» لتقليل اللبس.
 */
const vocab = readFileSync(resolve(__dirname, "../../data/vocabulary/a1.ts"), "utf8");
const theorie = readFileSync(resolve(__dirname, "../../data/lessons/a1/a1-01/theorie.ts"), "utf8");

describe("س49 — مدخل der Samstag", () => {
  it("المدخل اسم مذكّر مع der وما يزال «السبت»", () => {
    expect(vocab).toContain('{ de: "der Samstag", ar: "السبت", g: "der"');
  });
});

describe("س51 — مصطلح الحركة في شرح النطق", () => {
  it("العبارة تستعمل «المصوّت (الحركة)»", () => {
    expect(theorie).toContain("تُنطق s في بداية المقطع قبل المصوّت (الحركة) بصوت مجهور");
  });
  it("لم تبقَ «قبل الحركة بصوت مجهور» بلا توضيح", () => {
    expect(theorie).not.toContain("قبل الحركة بصوت مجهور");
  });
});
