/**
 * حارس دفعة الإغلاقات (docs/ALL-OPEN-ITEMS-AR.md، §0.20):
 *  - F5: الحزمة `vite` في package-lock.json ليست في النطاق المعطوب 8.3.0–8.3.6 (ثغرة RCE حرجة في خادم التطوير).
 *  - B3/B18: امتحان B1 الكتابة 60 دقيقة = 3 مهام × 20 دقيقة (المدد من البيانات، لا من الترويسة).
 *  - I4: مجلد docs/archive مُصنَّف تاريخياً بملف README.
 *  - F8: نطاق 'unsafe-inline' للأنماط فقط يحرسه src/lib/security/csp.test.ts (لا يُكرَّر هنا).
 */
import {describe, it, expect} from "vitest";
import {readFileSync, existsSync} from "fs";
import path from "path";
import {B1_SCHREIBEN} from "@/data/exams/b1-schreiben";

const ROOT = path.resolve(__dirname, "../../..");

describe("F5: خادم التطوير لا يحمل ثغرة vite الحرجة", () => {
  it("vite في package-lock.json خارج 8.3.0–8.3.6", () => {
    const lock = JSON.parse(readFileSync(path.join(ROOT, "package-lock.json"), "utf8"));
    const version: string = lock.packages["node_modules/vite"].version;
    const [maj, min, pat] = version.split(".").map((x) => parseInt(x, 10));
    const vulnerable = maj === 8 && min === 3 && pat <= 6;
    expect(vulnerable, `vite ${version}`).toBe(false);
  });
});

describe("B3/B18: مدة امتحان B1 الكتابة 60 دقيقة", () => {
  it("مدد المهام الرسمية 20 + 25 + 15 = 60 (B1 Modellsatz، Arbeitszeit لكل Aufgabe)", () => {
    expect(B1_SCHREIBEN.map((t) => t.minutes)).toEqual([20, 25, 15]);
    expect(B1_SCHREIBEN.reduce((s, t) => s + t.minutes, 0)).toBe(60);
  });
});

describe("I4: الأرشيف مُصنَّف تاريخياً", () => {
  it("docs/archive/README.md يصرّح بأنه تاريخي", () => {
    const f = path.join(ROOT, "docs/archive/README.md");
    expect(existsSync(f)).toBe(true);
    expect(readFileSync(f, "utf8")).toContain("تاريخي");
  });
});
