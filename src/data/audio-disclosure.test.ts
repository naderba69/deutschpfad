/**
 * حارس إفصاح الصوت المولّد (A9–A11، D1، D3، D4 في docs/ALL-OPEN-ITEMS-AR.md، §0.18):
 *  - كل عنصر فيه `audioSrc` (في الدروس والحوارات والامتحانات) يجب أن يحمل `audioNoteAr`
 *    في عنصره أو أحد أسلافه المباشرين، ليظهر الإفصاح بجواره.
 *  - قسم الاستماع يعرض إفصاحاً عاماً بأن المقاطع مولّدة آلياً ولم يراجعها بشر (A12/D9).
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../..");

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith(".ts") && !/\.test\.ts$/.test(name)) out.push(full);
  }
  return out;
}

/** يعيد [بداية، نص] للكائن أو المصفوفة المحيطة بالموضع */
function enclosing(src: string, pos: number): [number, string] | null {
  let depth = 0;
  let i = pos;
  for (; i >= 0; i--) {
    const c = src[i];
    if (c === "}" || c === "]") depth++;
    else if (c === "{" || c === "[") {
      if (depth === 0) break;
      depth--;
    }
  }
  if (i < 0) return null;
  const start = i;
  depth = 0;
  for (let j = start; j < src.length; j++) {
    const c = src[j];
    if (c === "{" || c === "[") depth++;
    else if (c === "}" || c === "]") {
      depth--;
      if (depth === 0) return [start, src.slice(start, j + 1)];
    }
  }
  return null;
}

/** الخصائص المباشرة للكائن فقط (بلا محتوى الكائنات المتداخلة) */
function topLevel(text: string): string {
  let depth = 0;
  let out = "";
  for (const ch of text) {
    if ("{[(".includes(ch)) depth++;
    if (depth === 1) out += ch;
    if ("})]".includes(ch)) depth--;
  }
  return out;
}

function hasDisclosure(src: string, pos: number): boolean {
  let cur = pos;
  for (let k = 0; k < 6; k++) {
    const hit = enclosing(src, cur);
    if (!hit) return false;
    const [start, obj] = hit;
    if (obj.startsWith("{") && topLevel(obj).includes("audioNoteAr")) return true;
    cur = start - 1;
  }
  return false;
}

describe("A9–A11، D1، D3، D4: كل صوت مولّد له إفصاح بجواره", () => {
  it("كل audioSrc في src/data له audioNoteAr في العنصر أو أحد أسلافه", () => {
    const files = walk(path.join(ROOT, "src/data"));
    const missing: string[] = [];
    let total = 0;
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      const re = /\baudioSrc:\s*(?!null|undefined)/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(src))) {
        total++;
        if (!hasDisclosure(src, m.index)) {
          missing.push(`${path.relative(ROOT, f)}:${src.slice(0, m.index).split("\n").length}`);
        }
      }
    }
    expect(total).toBeGreaterThan(300); // حارس ضد اختبار فارغ
    expect(missing).toEqual([]);
  });

  it("B2-12 يحمل الإفصاح «مولّد آلياً (TTS)» كما يُعرض للمتعلم", () => {
    const src = readFileSync(path.join(ROOT, "src/data/lessons/b2/b2-12/skills.ts"), "utf8");
    expect(src).toContain("الصوت مولّد آلياً (TTS)، وليس تسجيلاً بشرياً.");
  });
});

describe("A12/D9: قسم الاستماع يصرّح بعدم مراجعة بشرية", () => {
  it("hoerverstehen يعرض الإفصاح العام", () => {
    const src = readFileSync(path.join(ROOT, "src/components/lesson/sections/hoerverstehen.tsx"), "utf8");
    expect(src).toContain('data-testid="listening-review-note"');
    expect(src).toContain("لم يستمع إليها مراجع بشري قبل النشر");
  });
});
