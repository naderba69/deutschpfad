/**
 * حارس وثيقة صوتيات النماذج الثانية (docs/EXAM-AUDIO-MODEL2-PRODUCTION.md؛ §0.26 البند 6).
 * كانت الوثيقة تذكر 14/17/15 مقطعاً و62/74/82 ثانية، بينما خطة الكود (MODEL2_FILE_PLAN)
 * ومجلدات الملفات تحوي 19/8/13 ملفاً. هذا الاختبار يقيس الملفات الفعلية ويطابقها بالوثيقة.
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync} from "fs";
import path from "path";
import {MODEL2_FILE_PLAN, MODEL2_AUDIO_BASE} from "./level-audio";
import {mp3DurationSeconds} from "../../lib/audio/mp3-duration";

const ROOT = path.resolve(__dirname, "../../..");
const PUBLIC = path.join(ROOT, "public");
const doc = readFileSync(path.join(ROOT, "docs/EXAM-AUDIO-MODEL2-PRODUCTION.md"), "utf8");
const LEVELS = ["A1", "A2", "B1"] as const;

function measure(level: (typeof LEVELS)[number]) {
  const files = Object.values(MODEL2_FILE_PLAN[level]).flat();
  let total = 0;
  for (const f of files) {
    const d = mp3DurationSeconds(readFileSync(path.join(PUBLIC, MODEL2_AUDIO_BASE[level], f)));
    if (d === null) throw new Error(`MP3 غير قابل للقراءة: ${f}`);
    total += d;
  }
  return {count: files.length, total: Math.round(total * 10) / 10};
}

describe("وثيقة صوتيات النموذج الثاني تطابق الملفات الفعلية", () => {
  LEVELS.forEach((level) => {
    it(`${level}: خطة الكود = ملفات المجلد`, () => {
      const planned = new Set(Object.values(MODEL2_FILE_PLAN[level]).flat());
      const onDisk = readdirSync(path.join(PUBLIC, MODEL2_AUDIO_BASE[level])).filter((f) => f.endsWith(".mp3"));
      expect(onDisk.filter((f) => !planned.has(f))).toEqual([]);
      expect([...planned].filter((f) => !onDisk.includes(f))).toEqual([]);
    });

    it(`${level}: عدد الملفات ومجموع المدة في الوثيقة مطابقان للقياس`, () => {
      const m = measure(level);
      expect(doc).toContain(`${m.count}/${m.count}`);
      expect(doc).toContain(`${m.total.toFixed(1)}ث`);
    });
  });
});
