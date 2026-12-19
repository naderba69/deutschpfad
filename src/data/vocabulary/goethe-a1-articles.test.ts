/**
 * حارس مقارنة Goethe A1 (Start Deutsch 1): لا يخالف البنك المادة الرسمية (der/die/das)
 * لأي مدخل مطابق في الحروف المُدخلة (A–G حتى «Geschenk»). المرجع: docs/goethe/*.tsv.
 * الإملاء والمطابقة الكاملة: docs/GOETHE-A1-WORD-COMPARISON-AR.md.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

const root = path.resolve(__dirname, "../../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");
const ARTICLES = new Set(["der", "die", "das"]);

function officialEntries() {
  return read("docs/goethe/a1-start-deutsch-1-headwords-A-G.tsv")
    .split("\n")
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const [art, lemma] = l.split("\t");
      return {article: (art ?? "").trim(), lemma: (lemma ?? "").trim()};
    })
    .filter((e) => e.lemma);
}

function bankEntries() {
  const files = ["a1.ts", "a1-extra.ts", "a1-extra2.ts", "a1-goethe-gap.ts"].map((f) => `src/data/vocabulary/${f}`);
  const out: {de: string; article: string; lemmas: string[]}[] = [];
  for (const f of files) {
    const s = read(f);
    const re = /\{\s*de:\s*"((?:[^"\\]|\\.)*)"\s*,\s*ar:\s*"((?:[^"\\]|\\.)*)"\s*,\s*g:\s*"([^"]*)"/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      const de = m[1];
      const first = de.split(/\s+/)[0]?.toLowerCase() ?? "";
      const stripped = de.replace(/\(.*?\)/g, "");
      const lemmas = stripped.split("/").map((p) => {
        const t = p.trim().split(/\s+/);
        if (ARTICLES.has(t[0]?.toLowerCase()) || ["ein", "eine"].includes(t[0]?.toLowerCase())) t.shift();
        return t.join(" ").toLowerCase();
      }).filter(Boolean);
      out.push({de, article: ARTICLES.has(first) ? first : "", lemmas});
    }
  }
  return out;
}

describe("مقارنة Goethe A1 — المادة الرسمية", () => {
  it("ملف المرجع موجود وكامل بما يكفي (لا يُحذف صامتاً)", () => {
    expect(officialEntries().length).toBeGreaterThanOrEqual(300);
  });

  it("لا يخالف البنك المادةَ الرسمية في أي مدخل مطابق", () => {
    const official = officialEntries();
    const byLemma = new Map<string, {article: string; lemma: string}[]>();
    for (const o of official) {
      const k = o.lemma.toLowerCase();
      byLemma.set(k, [...(byLemma.get(k) ?? []), o]);
    }
    const mismatches: string[] = [];
    for (const e of bankEntries()) {
      for (const lem of e.lemmas) {
        for (const o of byLemma.get(lem) ?? []) {
          if (e.article && o.article && e.article !== o.article) {
            mismatches.push(`${e.de} ≠ ${o.article} ${o.lemma}`);
          }
        }
      }
    }
    expect(mismatches).toEqual([]);
  });
});
