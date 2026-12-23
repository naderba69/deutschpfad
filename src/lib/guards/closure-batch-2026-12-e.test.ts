/**
 * حارس دفعة الإغلاق (§0.51): س86 — التناقض neben/gegenuber في حوار a2-04 l4.
 */
import {describe, expect, it} from "vitest";
import {readFileSync, existsSync, statSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س86: حوار a2-04 l4 يستعمل كل حرف جر مكاني لعلاقة مختلفة", () => {
  it("قبو الدراجات «gegenüber» الغسيل، والمصعد «neben» ولا تناقض", () => {
    const src = read("src/data/lessons/a2/a2-04/skills.ts");
    expect(src).toContain('de: "Im Fahrradkeller, gegenüber der Waschküche."');
    expect(src).toContain('de: "Ist der Keller neben dem Aufzug?"');
    expect(src).toContain('de: "Ja, genau. Er ist gleich daneben."');
    expect(src).not.toContain("neben der Waschküche");
    expect(src).not.toContain("Die Tür ist gleich gegenüber");
  });

  it("الملفات الثلاثة موجودة وسطحها مطابق لتجزئة السجل (SHA-256)", () => {
    const loud = JSON.parse(read("docs/audit/audio-loudness-2026-10.json")).files;
    for (const n of [4, 5, 6]) {
      const rel = `public/audio/lessons/a2-04/ls-a2-04-4-${n}.mp3`;
      expect(existsSync(join(process.cwd(), rel))).toBe(true);
      expect(statSync(join(process.cwd(), rel)).size).toBeGreaterThan(1000);
      const hash = createHash("sha256").update(readFileSync(join(process.cwd(), rel))).digest("hex");
      expect(loud[rel].sha256).toBe(hash);
      expect(loud[rel].lufs).toBeGreaterThanOrEqual(-24);
      expect(loud[rel].lufs).toBeLessThanOrEqual(-17);
      expect(loud[rel].true_peak_dbfs).toBeLessThanOrEqual(0);
    }
  });
});
