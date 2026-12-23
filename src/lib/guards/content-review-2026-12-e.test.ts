/**
 * حارس دفعة المحتوى الخامسة (§0.41).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س100: الفاصلة قبل sondern في b1-08 w2", () => {
  it("القالب يحوي فاصلة قبل sondern auch", () => {
    const src = read("src/data/lessons/b1/b1-08/skills.ts");
    expect(src).toContain("Er spricht ___ Deutsch, ___ Englisch.");
  });
});

describe("س112: شرح desto في b1-10 e9", () => {
  it("الشرح يصف ترتيب je/desto بدل العبارة المبتورة", () => {
    const src = read("src/data/lessons/b1/b1-10/practice.ts");
    expect(src).not.toContain("الفعل بعد desto مباشرة — صحيحة!");
    expect(src).toContain("Je mehr ich lerne, desto besser verstehe ich.");
  });
});
