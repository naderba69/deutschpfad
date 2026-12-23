import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.57 — س211 و س252 و س254.
 * س211: اقتباسات الفقرات الألمانية في b2-08/reading.ts (الأسطر 16–20) تستعمل „…“ لا «…».
 * س252: مصطلح Akkusativ في شرح b2-13/practice.ts هو «حالة المفعول به»، لا «حالة اتهام».
 * س254: الفعل مع «الانتباه» (مذكّر) يُصرَّف مذكّراً في b2-13/reading.ts.
 */
const read = (p: string) => readFileSync(resolve(__dirname, "../../data", p), "utf8");
const b208 = read("lessons/b2/b2-08/reading.ts").split("\n");

describe("س211 — علامات الاقتباس الألمانية في b2-08 reading", () => {
  it("الأسطر 16–20 بلا «» وفيها „…“", () => {
    for (const n of [16, 17, 18, 19, 20]) {
      expect(b208[n - 1]).not.toMatch(/[«»]/);
      expect(b208[n - 1]).toMatch(/„[^“]+“/);
    }
  });
  it("الترجمات العربية (الأسطر 24–28) ما تزال بـ«»", () => {
    expect(b208[23]).toContain("«");
  });
});

describe("س252 — مصطلح Akkusativ في b2-13 practice", () => {
  it("يستعمل «حالة المفعول به (Akkusativ)»", () => {
    expect(read("lessons/b2/b2-13/practice.ts")).toContain("«den» حالة المفعول به (Akkusativ)، وليست جنساً للمرفوع.");
  });
  it("لا يبقى «حالة اتهام»", () => {
    expect(read("lessons/b2/b2-13/practice.ts")).not.toContain("حالة اتهام");
  });
});

describe("س254 — تطابق الفعل مع الانتباه في b2-13 reading", () => {
  it("«يزداد الانتباه» بدل «تزداد الانتباه»", () => {
    const s = read("lessons/b2/b2-13/reading.ts");
    expect(s).toContain("يزداد الانتباه");
    expect(s).not.toContain("تزداد الانتباه");
  });
});
