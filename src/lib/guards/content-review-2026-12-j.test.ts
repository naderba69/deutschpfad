/**
 * حارس دفعة المحتوى العاشرة (§0.46).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س85: ترجمة platziert في a2-03", () => {
  it("الترجمة الواضحة «يُوجَّه إلى مقعد محدد» بدل الصياغة الركيكة", () => {
    const src = read("src/data/lessons/a2/a2-03/skills.ts");
    expect(src).toContain('ar: "يُوجَّه إلى مقعد محدد"');
    expect(src).not.toContain("يُجلس، يُنزل في مكان");
  });
});
