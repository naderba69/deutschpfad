/**
 * حارس دفعة المحتوى الثانية (§0.38): خيارات التشتيت لا تحوي كلمات غير ألمانية.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س153: تمرين الأفعال الشاذة a1-06 e11", () => {
  it("لا خيار غير ألماني مثل essst أو isstst", () => {
    const src = read("src/data/lessons/a1/a1-06/practice.ts");
    expect(src).not.toMatch(/"essst"|"isstst"/);
    expect(src).toContain('options: ["isst", "esst", "ist", "essen"]');
  });
});

describe("س148: مراجعة الطلب المهذب a1-05 r1", () => {
  it("الخيار الصحيح هو الأول، والمشتتات جملة ألمانية صحيحة أو ترتيب خاطئ فقط", () => {
    const src = read("src/data/lessons/a1/a1-05/intro.ts");
    expect(src).not.toContain("Ich möchte einen Kaffee bin.");
    expect(src).not.toContain("Ich habe gern Kaffee sein.");
    expect(src).toContain('"Gib mir einen Kaffee!"');
    expect(src).toContain('correctIndex: 0');
  });
});
