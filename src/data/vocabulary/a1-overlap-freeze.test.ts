/**
 * تجميد تداخلات مفردات A1 مع بنوك A2/B1/B2 (القرار المالك — §0.19 في docs/ALL-OPEN-ITEMS-AR.md):
 *  - المدخلات المتطابقة تماماً (الألماني + العربي) تبقى في الدفعات المدقَّقة، ويُحرس عددها ومواضعها.
 *  - المدخلات بترجمة عربية مختلفة تبقى كما هي (مستويات مختلفة وسياقات مختلفة)، ويُحرس عددها ومواضعها.
 *  - أي تداخل جديد، أو اختفاء تداخل مسجَّل، يفشل الاختبار: يُحدَّث `a1-overlap-snapshot.json` عمداً مع توثيق السبب.
 * الملف المرجعي: `src/data/vocabulary/a1-overlap-snapshot.json`.
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const DIR = path.resolve(__dirname);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith(".ts") && !name.endsWith(".test.ts")) out.push(full);
  }
  return out;
}

type Row = {file: string; de: string; ar: string; kind: "exact" | "gloss"};

function scan(): Row[] {
  const gap = readFileSync(path.join(DIR, "a1-goethe-gap.ts"), "utf8");
  const gapMap = new Map<string, Set<string>>();
  for (const m of gap.matchAll(/^ {2}\{ de: "([^"]+)", ar: "([^"]*)"/gm)) {
    if (!gapMap.has(m[1])) gapMap.set(m[1], new Set());
    gapMap.get(m[1])!.add(m[2]);
  }
  const rows: Row[] = [];
  for (const f of walk(DIR)) {
    const rel = path.relative(DIR, f);
    if (!/^(a2|b1|b2)/.test(rel)) continue;
    for (const m of readFileSync(f, "utf8").matchAll(/\{ de: "([^"]+)", ar: "([^"]*)"/g)) {
      const [, de, ar] = m;
      if (gapMap.has(de)) rows.push({file: rel, de, ar, kind: gapMap.get(de)!.has(ar) ? "exact" : "gloss"});
    }
  }
  return rows;
}

const key = (r: Row) => `${r.file}‖${r.de}‖${r.ar}`;

describe("تجميد تداخلات A1 مع A2/B1/B2", () => {
  const snapshot: Row[] = JSON.parse(readFileSync(path.join(DIR, "a1-overlap-snapshot.json"), "utf8"));
  const current = scan();

  it("المتطابقة تماماً: المجموعة الحالية = المسجَّلة (24 سطراً، 16 زوجاً مميزاً)", () => {
    const now = current.filter((r) => r.kind === "exact").map(key).sort();
    const was = snapshot.filter((r) => r.kind === "exact").map(key).sort();
    expect(now.length).toBe(24);
    expect(new Set(current.filter((r) => r.kind === "exact").map((r) => r.de)).size).toBe(16);
    expect(now).toEqual(was);
  });

  it("الترجمات المختلفة: المجموعة الحالية = المسجَّلة (55 سطراً)", () => {
    const now = current.filter((r) => r.kind === "gloss").map(key).sort();
    const was = snapshot.filter((r) => r.kind === "gloss").map(key).sort();
    expect(now.length).toBe(55);
    expect(now).toEqual(was);
  });
});
