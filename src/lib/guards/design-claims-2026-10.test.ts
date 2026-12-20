/**
 * حارس بنود P1 المُغلقة في §3 (docs/ALL-OPEN-ITEMS-AR.md، §0.21):
 *  - ص4: لا `tracking-tight` في الواجهة (كان يكسر وصل الحروف العربية في العناوين).
 *  - و1: لا ادعاء بأن محاكي Goethe B2 «رسمي» في واجهته؛ هو محاكاة بنية فقط.
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name)) out.push(full);
  }
  return out;
}

describe("ص4: لا tracking-tight في الواجهة", () => {
  it("لا يرد في src/", () => {
    const hits = walk(path.join(ROOT, "src")).filter((f) => readFileSync(f, "utf8").includes("tracking-tight"));
    expect(hits.map((f) => path.relative(ROOT, f))).toEqual([]);
  });
});

describe("و1: محاكي Goethe B2 لا يدّعي الرسمية", () => {
  it("لا عبارة «الرسمي» بعد اسم الامتحان في النصوص المعروضة", () => {
    const src = readFileSync(path.join(ROOT, "src/components/tests/goethe-b2-exam.tsx"), "utf8");
    expect(src).not.toMatch(/امتحان Goethe-Zertifikat B2 الرسمي/);
    expect(src).not.toMatch(/محرك امتحان Goethe-Zertifikat B2 الرسمي/);
  });
});
