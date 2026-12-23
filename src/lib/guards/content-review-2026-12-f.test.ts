/**
 * حارس دفعة المحتوى السادسة (§0.42).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س102: ترجمة Zukunft وFutur I مختلفتان في b1-08", () => {
  it("fc4 تترجم Futur I بزمن المستقبل، وfc2 لا تكرر الترجمة نفسها", () => {
    const src = read("src/data/lessons/b1/b1-08/cards.ts");
    expect(src).toContain('{ id: "fc4", de: "das Futur I", ar: "زمن المستقبل (Futur I)"');
    expect(src).toContain('{ id: "fc2", de: "die Zukunft", ar: "المستقبل (الفترة القادمة)"');
  });
});

describe("س104: شرح aufgeben في b1-08", () => {
  it("لا يحوي الترجمة المضللة «يُوكل»", () => {
    const src = read("src/data/lessons/b1/b1-08/reading.ts");
    expect(src).not.toContain("يتخلّى / يُوكل");
    expect(src).toContain("يودع شيئاً مثل طرد بريدي");
  });
});
