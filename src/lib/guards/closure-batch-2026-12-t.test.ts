import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.62 — س185: «wofür» في b2-03 تُعرض صحيحةً وحيدة دون ذكر الصيغة المكافئة «für das».
 * الإصلاح: الصيغة المكافئة تُذكر في جدول النظرية (t1) وشرح e6 وشرح بطاقة m5.
 * المرجع «das Thema» غير شخصي، لذا «wofür» و«für das» صحيحتان معاً.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");

describe("س185 — wofür مقابل für das في b2-03", () => {
  it("جدول النظرية يذكر الصيغة المكافئة «für das»", () => {
    expect(read("lessons/b2/b2-03/theorie.ts")).toContain("«für das»");
  });
  it("شرح e6 يذكر أن «für das» تعطي المعنى نفسه مع مرجع غير شخصي", () => {
    const s = read("lessons/b2/b2-03/practice.ts");
    expect(s).toContain("«das Thema, für das er sich interessiert»");
    expect(s).toContain("لأن المرجع «das Thema» غير شخصي");
  });
  it("شرح بطاقة m5 يذكر المكافئ «für das»", () => {
    expect(read("lessons/b2/b2-03/cards.ts")).toContain("(أو: das Thema, für das ich mich interessiere)");
  });
});
