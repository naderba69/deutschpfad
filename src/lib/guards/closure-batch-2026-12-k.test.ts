import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.56 — س55: في استماع b1-04 l3 يسأل مِيرا يوناس «ماذا كنت ستغيّر لو كنت مكاني؟»،
 * فالصيغة الصحيحة an meiner Stelle (مكاني)، لا an deiner Stelle (مكانك).
 */
const src = readFileSync(resolve(__dirname, "../../data/lessons/b1/b1-04/skills.ts"), "utf8");

describe("س55 — دور ميرا في b1-04 استماع l3", () => {
  it("السطر يستعمل an meiner Stelle", () => {
    expect(src).toContain('de: "Was würdest du an meiner Stelle ändern?"');
  });
  it("لا توجد صيغة an deiner Stelle في الملف", () => {
    expect(src).not.toContain("an deiner Stelle");
  });
  it("الترجمة العربية ما تزال «لو كنت مكاني»", () => {
    expect(src).toContain('ar: "ماذا كنت ستغيّر لو كنت مكاني؟"');
  });
});
