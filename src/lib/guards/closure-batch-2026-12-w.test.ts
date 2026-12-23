import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.66 — س173: «regnerisch» غير موجودة في قائمة Goethe A1 الرسمية (Start Deutsch 1، المصدر في §0.65)،
 * فاستُبدلت في درس الطقس a1-12 بعبارات من القائمة: «es regnet» و«kalt».
 * الحارس يمنع عودتها في ملفات a1-12 (الاستماع والاختيار والبطاقات).
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");

describe("س173 — regnerisch في درس الطقس a1-12", () => {
  for (const f of [
    "lessons/a1/a1-12/skills.ts",
    "lessons/a1/a1-12/cards.ts",
  ]) {
    it(`${f} لا تحوي «regnerisch»`, () => {
      expect(read(f)).not.toContain("regnerisch");
    });
  }
  it("العبارة البديلة في الخيارات والبطاقة", () => {
    expect(read("lessons/a1/a1-12/skills.ts")).toContain('"kalt, und es regnet"');
    expect(read("lessons/a1/a1-12/cards.ts")).toContain("Heute ist es kalt, und es regnet.");
  });
});
