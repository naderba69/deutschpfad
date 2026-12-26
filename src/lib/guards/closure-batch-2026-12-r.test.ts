import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.62 — س85 و س102 و س178.
 * س85: «platziert (platzieren)» — الترجمة «يُوجَّه إلى مقعد محدد» مطابقة لمعنى Duden
 *      (an einen bestimmten Platz setzen/zuweisen)، ومثال Duden نفسه: «in diesem Restaurant wird platziert»
 *      = «wird den Gästen ein bestimmter Platz zugewiesen». لم تُغيَّر الترجمة.
 * س102: fc2 وfc4 فيهما ترجمة عربية واحدة متبوعة بتوضيح بين قوسين، لا ازدواج.
 * س178: شرح e23 في a1-14 صار بالعربية (مع الجمل الألمانية كأمثلة) مثل بقية الدورة.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");

describe("س85 — platziert في مفردات a2-03", () => {
  it("الترجمة المطابقة لـ Duden موجودة", () => {
    const s = read("lessons/a2/a2-03/skills.ts");
    expect(s).toContain('de: "platziert (platzieren)",');
    expect(s).toContain('ar: "يُوجَّه إلى مقعد محدد",');
  });
});

describe("س102 — بطاقات b1-08 (fc2 وfc4)", () => {
  it("fc2: ترجمة واحدة مع توضيح بين قوسين", () => {
    const s = read("lessons/b1/b1-08/cards.ts");
    expect(s).toContain('{ id: "fc2", de: "die Zukunft", ar: "المستقبل (الفترة القادمة)"');
  });
  it("fc4: ترجمة واحدة مع توضيح Futur I بين قوسين", () => {
    const s = read("lessons/b1/b1-08/cards.ts");
    expect(s).toContain('{ id: "fc4", de: "das Futur I", ar: "زمن المستقبل (Futur I)"');
  });
});

describe("س178 — شرح e23 في a1-14b بالعربية", () => {
  it("الشرح يبدأ بالعربية ولا يبدأ بجملة ألمانية", () => {
    const s = read("lessons/a1/a1-14b/practice.ts");
    const start = s.indexOf('id: "e23"');
    const end = s.indexOf('id: "e24"');
    const block = s.slice(start, end);
    const expl = block.match(/explanation: "([^"]+)"/);
    expect(expl).not.toBeNull();
    expect(expl![1]).toMatch(/^[^A-Za-z]*[\u0621-\u064A]/);
    expect(expl![1]).not.toMatch(/^Ich /);
  });
});
