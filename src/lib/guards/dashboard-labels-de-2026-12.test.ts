/**
 * حارس عناوين لوحة المتابعة بالألمانية (docs/ALL-OPEN-ITEMS-AR.md §0.69).
 * عناوين «كبسولة سريعة» و«مراجعة سريعة» و«تحدي!» تُعرض في بنوك تمارين داخل
 * المكوّنات. كل تمرين فيها يجب أن يحمل `instructionDe` بالترجمة المعتمدة
 * مباشرة بعد `instructionAr`، ولا يبقى تمرين بعنوان عربي فقط.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../../..");

const APPROVED: Record<string, string> = {
  "كبسولة سريعة:": "Kurze Übung:",
  "مراجعة سريعة:": "Kurze Wiederholung:",
  "تحدي!": "Herausforderung!",
};

const FILES = [
  "src/components/dashboard/five-minutes.tsx",
  "src/components/dashboard/review-daily.tsx",
  "src/components/gamification/challenge-mode.tsx",
];

describe("§0.69: عناوين لوحة المتابعة بالألمانية", () => {
  it("كل تمرين يحمل instructionDe بالترجمة المعتمدة بعد instructionAr مباشرة", () => {
    const problems: string[] = [];
    let covered = 0;
    for (const rel of FILES) {
      const lines = readFileSync(path.join(ROOT, rel), "utf8").split("\n");
      lines.forEach((line, i) => {
        const m = line.match(/^\s*instructionAr: "((?:[^"\\]|\\.)*)",\s*$/);
        if (!m) return;
        const ar = m[1];
        const next = lines[i + 1] ?? "";
        const d = next.match(/^\s*instructionDe: "((?:[^"\\]|\\.)*)",\s*$/);
        if (!(ar in APPROVED)) problems.push(`${rel}:${i + 1} عنوان غير معتمد: ${ar}`);
        else if (!d) problems.push(`${rel}:${i + 1} بلا instructionDe`);
        else if (d[1] !== APPROVED[ar]) problems.push(`${rel}:${i + 1} ترجمة غير مطابقة: ${d[1]}`);
        else covered += 1;
      });
    }
    expect(problems).toEqual([]);
    expect(covered).toBe(18);
  });

  it("الترجمات الألمانية لا تحتوي على حروف عربية", () => {
    for (const de of Object.values(APPROVED)) {
      expect(de).not.toMatch(/[\u0600-\u06FF]/);
    }
  });
});
