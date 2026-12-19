/**
 * حارس جهارة ملفات الصوت (§0.23 — س261).
 * القياس الأصلي في السجل («57 ملفاً تحت -34dB») لم يُعَد إنتاجه: القياس الفعلي
 * (EBU R128) أظهر 4 ملفات تحت -34 LUFS فقط. بعد التطبيع صار كل الملفات في النطاق.
 * المصدر: docs/audit/audio-loudness-2026-10.json، وتوليده: scripts/measure-audio-loudness.py.
 * ثلاثة ملفات امتحان أصلية (exam-b1/hoeren-b1-t1-1، exam-b1/m3/hoeren-b1-t3، exam-b2/b/hoeren-t3)
 * ذروتها -0.6 إلى -0.8 dBTP: لا قص، وتركت كما هي.
 * هذا الاختبار لا يحتاج ffmpeg؛ يتحقق من أن الملف الحالي هو نفسه الذي قيس (SHA-256).
 */
import {describe, it, expect} from "vitest";
import {createHash} from "crypto";
import {readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../..");
const MANIFEST = JSON.parse(
  readFileSync(path.join(ROOT, "docs/audit/audio-loudness-2026-10.json"), "utf8"),
) as {
  band_lufs: [number, number];
  max_true_peak_dbfs: number;
  files: Record<string, {lufs: number; true_peak_dbfs: number; sha256: string}>;
};

function walkMp3(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walkMp3(full, out);
    else if (name.endsWith(".mp3")) out.push(path.relative(ROOT, full).split(path.sep).join("/"));
  }
  return out;
}

const ON_DISK = walkMp3(path.join(ROOT, "public/audio")).sort();
const ENTRIES = Object.entries(MANIFEST.files);

describe("جهارة ملفات الصوت (س261)", () => {
  it("كل ملف mp3 في public/audio مُقاس ومسجّل", () => {
    expect(ON_DISK.filter((f) => !(f in MANIFEST.files))).toEqual([]);
  });

  it("لا يوجد في السجل ملف غير موجود", () => {
    expect(ENTRIES.map(([f]) => f).filter((f) => !ON_DISK.includes(f))).toEqual([]);
  });

  it("كل الملفات ضمن نطاق الجهارة [-24, -17] LUFS", () => {
    const [lo, hi] = MANIFEST.band_lufs;
    const bad = ENTRIES.filter(([, e]) => e.lufs < lo || e.lufs > hi);
    expect(bad).toEqual([]);
  });

  it("ذروة الحقيقية لكل ملف ≤ 0 dBTP (لا قص)", () => {
    const bad = ENTRIES.filter(([, e]) => e.true_peak_dbfs > MANIFEST.max_true_peak_dbfs);
    expect(bad).toEqual([]);
  });

  it("المحتوى الحالي مطابق للقياس المسجّل (SHA-256)", () => {
    const mismatched = ENTRIES.filter(([f, e]) => {
      const hash = createHash("sha256").update(readFileSync(path.join(ROOT, f))).digest("hex");
      return hash !== e.sha256;
    }).map(([f]) => f);
    expect(mismatched).toEqual([]);
  });

  it("الملفات الثمانية التي طُبّعت صارت ضمن النطاق", () => {
    const fixed = [
      "public/audio/dialogues-a1/a1-16-bahnhof-5.mp3",
      "public/audio/dialogues-a2/a2-03-zug-2.mp3",
      "public/audio/dialogues-a2/a2-07-bank-6.mp3",
      "public/audio/dialogues-b1/b1-04-terminal-6.mp3",
      "public/audio/dialogues-b1/b1-12-geld-4.mp3",
      "public/audio/lessons/a2-11/ls-a2-11-4-4.mp3",
      "public/audio/lessons/b1-02/ls-b1-02-3-4.mp3",
      "public/audio/speaking-a2/t1-3.mp3",
    ];
    for (const f of fixed) {
      expect(MANIFEST.files[f], f).toBeDefined();
      expect(MANIFEST.files[f].lufs, f).toBeGreaterThanOrEqual(MANIFEST.band_lufs[0]);
    }
  });
});
