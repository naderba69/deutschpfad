import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

/**
 * §0.58 — س55: إعادة توليد مقطع ميرا ls-b1-04-3-3.mp3 بنص «an meiner Stelle».
 * يتحقق الحارس من أن SHA-256 للمقطع يطابق تقرير الصوت.
 * (س46 لم يُغيَّر: الإفصاح «Im Übungsbeispiel» مقصود ويختبره a2-11، والقرار للمالك.)
 */
const root = resolve(__dirname, "../../..");
const sha = (p: string) => createHash("sha256").update(readFileSync(resolve(root, p))).digest("hex");
const report = JSON.parse(readFileSync(resolve(root, "docs/audit/audio-loudness-2026-10.json"), "utf8"));

describe("س55 — مقطع ميرا وإعادة توليده", () => {
  it("مقطع ls-b1-04-3-3 يطابق تقرير الصوت", () => {
    const p = "public/audio/lessons/b1-04/ls-b1-04-3-3.mp3";
    expect(report.files[p].sha256).toBe(sha(p));
    expect(report.files[p].true_peak_dbfs).toBeLessThanOrEqual(-1);
  });
});
