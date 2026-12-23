/**
 * حارس دفعة الإغلاق (§0.55): س44 — علامة الاستفهام العربية «؟» داخل الجمل الألمانية.
 * القاعدة: «؟» تأتي مباشرةً بعد كلمة لاتينية، ولا يسبقها نص عربي حتى أقرب «« أو „ أو " أو : أو ( أو بداية السطر.
 */
import {describe, expect, it} from "vitest";
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join} from "node:path";

const AR = /[\u0621-\u064A]/; // حروف عربية فقط (لا علامات الترقيم)
const LAT = /[A-Za-zÄÖÜäöüß]/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith(".ts") ? [full] : [];
  });
}

function germanStyleQuestionMarks(file: string): string[] {
  const found: string[] = [];
  readFileSync(file, "utf-8").split("\n").forEach((line, idx) => {
    for (let col = 0; col < line.length; col++) {
      if (line[col] !== "؟") continue;
      const pre = line.slice(0, col);
      const prev = pre.trimEnd().slice(-1);
      if (!prev || !LAT.test(prev)) continue;
      const boundary = Math.max(...["«", "„", '"', "“", ":", "(", "\n"].map((c) => pre.lastIndexOf(c)));
      const frag = pre.slice(boundary + 1);
      if (!AR.test(frag) && LAT.test(frag)) found.push(`${file}:${idx + 1}`);
    }
  });
  return found;
}

describe("س44: لا «؟» عربية بعد كلمة ألمانية في الدروس والمحتوى", () => {
  it("لا يوجد موضع ألماني بعلامة استفهام عربية (a1/a2 وما يتبعها من محتوى)", () => {
    const roots = ["src/data/lessons/a1", "src/data/lessons/a2", "src/data/stories", "src/data/vocabulary", "src/data/reading", "src/data/dialogues"];
    const hits = roots.flatMap((r) => walk(join(process.cwd(), r)).flatMap(germanStyleQuestionMarks));
    expect(hits).toEqual([]);
  });

  it("الجمل الألمانية المصحّحة تنتهي بعلامة لاتينية «?»", () => {
    const src = readFileSync(join(process.cwd(), "src/data/lessons/a1/a1-01/practice.ts"), "utf-8");
    expect(src).toContain("«Wie heißt du?»");
    expect(src).not.toContain("«Wie heißt du؟»");
  });
});
