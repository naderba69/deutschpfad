import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.62 — س236: «اعتُرفت بـ…» في بطاقات b2-12.
 * «الإنجاز» مذكّر في العربية، فالفعل المجهول يكون «اعتُرف»، لا «اعتُرفت» (تأنيث مأخوذ من الألمانية die Leistung).
 * «الإنجازات» جمع مؤنث فـ«اعتُرفت بإنجازاتها» تبقى صحيحة. الحارس يثبت الإصلاح ولا يمس صيغ الجمع.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");

describe("س236 — المطابقة في بطاقات b2-12 (المجهول)", () => {
  const s = read("lessons/b2/b2-12/cards.ts");

  it("fc8: المثال «اعتُرف بالإنجاز» (مذكّر مفرد)", () => {
    expect(s).toContain('{ id: "fc8", de: "die Leistung", ar: "الإنجاز/الأداء", example: "Die Leistung wurde anerkannt.", exampleAr: "اعتُرف بالإنجاز."');
  });

  it("fc14: «اعتُرف به من الإدارة» بدل «اعتُرفت به»", () => {
    expect(s).toContain('ar: "اعتُرف به من الإدارة"');
    expect(s).not.toContain("اعتُرفت به من الإدارة");
  });

  it("لا يبقى «اعتُرفت بالإنجاز» (المفرد المذكّر) في بطاقات b2-12", () => {
    expect(s).not.toContain("اعتُرفت بالإنجاز.");
  });

  it("صيغة الجمع المؤنث «اعتُرفت بإنجازاتها» تبقى كما هي", () => {
    expect(s).toContain("اعتُرفت بإنجازاتها");
  });
});
