/**
 * حارس مدة مقاطع امتحانات الاستماع (docs/audit/audio-findings.md البند 7؛ §0.26).
 * يقارن مدة كل ملف بالمدة المتوقعة من نص مقطعه نفسه (`audioSegments[i]` ↔ `files[i]`)،
 * بنفس نطاق الحارس العام (0.5× إلى 2.0×) وبنفس القياس (`mp3-duration.ts`).
 * يغطي: امتحان A1/A2/B1 الرئيسي، والنموذج الثاني لكل مستوى. الملفات بلا نص مقطع مُعلَن
 * (مثل الجزء بلا `audioSegments`) لا تدخل، ويُعدّ عددها ليظهر في الاختبار.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {LEVEL_AUDIO, modelTracks, MODEL2_FILE_PLAN} from "./level-audio";
import {A1_MODEL2_HOEREN} from "./a1-model2-hoeren";
import {A2_MODEL2_HOEREN} from "./a2-model2-hoeren";
import {B1_MODEL2_HOEREN} from "./b1-model2-hoeren";
import {expectedSeconds, mp3DurationSeconds} from "../../lib/audio/mp3-duration";

const PUBLIC = path.resolve(__dirname, "../../../public");
const MIN_RATIO = 0.5;
const MAX_RATIO = 2.0;
const LEVELS = ["A1", "A2", "B1"] as const;
// المسارات المعروفة بلا نص مقطع: تُسجَّل هنا بعددها كي لا تتسع الفجوة بصمت.
const UNCHECKED_EXPECTED: string[] = ["main A1", "main A1", "main A1"];
const MODEL2_PARTS = {A1: A1_MODEL2_HOEREN, A2: A2_MODEL2_HOEREN, B1: B1_MODEL2_HOEREN} as const;

type Sample = {file: string; text: string; label: string};

function collect(tracks: {base: string; files: string[]; texts?: string[]}[], label: string): Sample[] {
  const out: Sample[] = [];
  for (const t of tracks) {
    if (!t.texts) continue;
    t.files.forEach((f, i) => {
      const text = t.texts?.[i];
      if (text) out.push({file: path.join(PUBLIC, t.base, f), text, label: `${label} ${f}`});
    });
  }
  return out;
}

const samples: Sample[] = [
  ...LEVELS.flatMap((lv) => collect(LEVEL_AUDIO[lv], `main ${lv}`)),
  ...LEVELS.flatMap((lv) => {
    const recorded = Object.keys(MODEL2_FILE_PLAN[lv]).map(Number).filter((t) => MODEL2_FILE_PLAN[lv][t].length > 0);
    return collect(modelTracks(lv, MODEL2_PARTS[lv], recorded), `model2 ${lv}`);
  }),
];

describe("مدة مقاطع امتحانات الاستماع مقابل نصوصها", () => {
  it("عدد العينات كافٍ (لا نجاح بالفراغ)", () => {
    expect(samples.length).toBeGreaterThanOrEqual(61);
  });

  it("كل مقطع ضمن نطاق [0.5×, 2.0×] من المدة المتوقعة لنصه", () => {
    const bad: string[] = [];
    for (const s of samples) {
      const actual = mp3DurationSeconds(readFileSync(s.file));
      if (actual === null) {
        bad.push(`${s.label}: غير قابل للقراءة`);
        continue;
      }
      const expected = expectedSeconds(s.text);
      if (expected < 1) continue; // النص القصير جداً لا يُقاس بالأحرف
      const ratio = actual / expected;
      if (ratio < MIN_RATIO || ratio > MAX_RATIO) bad.push(`${s.label}: ${ratio.toFixed(2)}×`);
    }
    expect(bad).toEqual([]);
  });

  it("المسارات ذات الملفات بلا نصوص مقاطع مُعدّة (لا تُفحص)", () => {
    const unchecked = [
      ...LEVELS.flatMap((lv) => LEVEL_AUDIO[lv].filter((t) => t.files.length > 0 && !t.texts).map(() => `main ${lv}`)),
      ...LEVELS.flatMap((lv) => {
        const recorded = Object.keys(MODEL2_FILE_PLAN[lv]).map(Number).filter((t) => MODEL2_FILE_PLAN[lv][t].length > 0);
        return modelTracks(lv, MODEL2_PARTS[lv], recorded).filter((t) => t.files.length > 0 && !t.texts).map(() => `model2 ${lv}`);
      }),
    ];
    expect(unchecked).toEqual(UNCHECKED_EXPECTED);
  });
});
