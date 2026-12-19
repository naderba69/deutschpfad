/**
 * حارس البنود البيداغوجية المُغلقة بالتوصية (docs/ALL-OPEN-ITEMS-AR.md، §0.18):
 *  - A14: أي ذكر لـ«offiziell»/«Goethe-Prüfung» في الدروس مقرون بنفي أو توضيح، لا ادعاء رسمي.
 *  - A15: ردود المتعلم الحرة لا تُصحَّح ولا تُقيَّم آلياً (نص الواجهة ثابت).
 *  - A16: لا تظهر في الواجهة أي ادعاءات بقياس سرعة القراءة أو الكتابة للمتعلم.
 *  - C16: «die Deflation» تُترجم «الانكماش».
 *  - C1: لا يُعلن أي درس معتمداً (ACCREDITED = false)، ويحرسه accreditation.test.ts.
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync, statSync} from "fs";
import path from "path";
import {ACCREDITED} from "@/lib/accreditation";

const ROOT = path.resolve(__dirname, "../..");

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.some((e) => name.endsWith(e)) && !/\.test\.tsx?$/.test(name)) out.push(full);
  }
  return out;
}

describe("A14: استشهاد الدروس بنماذج Goethe مقرون بالتحفظ", () => {
  it("كل سطر فيه offiziell أو Goethe-Prüfung ينفي الرسمية أو يوضحها", () => {
    const lines = walk(path.join(ROOT, "src/data/lessons"), [".ts"]).flatMap((f) =>
      readFileSync(f, "utf8").split("\n").filter((l) => /offiziell|Goethe-Prüfung/.test(l)).map((l) => `${path.relative(ROOT, f)}: ${l.trim()}`),
    );
    expect(lines.length).toBeGreaterThan(0);
    const unqualified = lines.filter((l) => !/keine offizielle|kein reales|fiktiv|Fiktiv|Bis zur Goethe-Prüfung/.test(l));
    expect(unqualified).toEqual([]);
  });
});

describe("A15: لا تقييم آلي لردود المتعلم الحرة", () => {
  it("نص الواجهة يصرّح بذلك في صندوق الرد", () => {
    const src = readFileSync(path.join(ROOT, "src/components/lesson/sections/reply-box.tsx"), "utf8");
    expect(src).toContain("لا يُصحَّح الرد آلياً ولا يُعطى له تقييم");
  });
});

describe("A16: لا ادعاء بقياس سرعة القراءة أو الكتابة", () => {
  it("لا نص في الواجهة يدّعي قياس سرعة المتعلم", () => {
    const files = walk(path.join(ROOT, "src/components"), [".tsx"]);
    const claim = /(كلمات|كلمة) (في|لكل) الدقيقة|سرعة (القراءة|الكتابة|المتعلم)/;
    const hits = files.filter((f) => claim.test(readFileSync(f, "utf8")));
    expect(hits.map((f) => path.relative(ROOT, f))).toEqual([]);
  });
});

describe("C16: die Deflation = الانكماش", () => {
  it("المفردة في بنك b2-extra2 بالترجمة المعتمدة", () => {
    const src = readFileSync(path.join(ROOT, "src/data/vocabulary/b2-extra2/part1.ts"), "utf8");
    expect(src).toContain('{ de: "die Deflation", ar: "الانكماش", g: "die" }');
  });
});

describe("C1: لا اعتماد معلن للدروس", () => {
  it("ACCREDITED = false", () => {
    expect(ACCREDITED).toBe(false);
  });
});
