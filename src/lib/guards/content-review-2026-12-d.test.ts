/**
 * حارس دفعة المحتوى الرابعة (§0.40).
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س131: شرح خيار um zu في b1-12 e2", () => {
  it("لا يدّعي أن um تصلح بعد الفاصلة، ويذكر شرط الفاعل نفسه", () => {
    const src = read("src/data/lessons/b1/b1-12/practice.ts");
    expect(src).not.toContain("«um» هنا تصلح لجملة الغاية");
    expect(src).toContain("«um zu» تتطلب الفاعل نفسه");
  });
});
