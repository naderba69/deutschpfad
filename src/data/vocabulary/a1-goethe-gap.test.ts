/**
 * حارس مدخلات Goethe A1 المضافة (a1-goethe-gap.ts):
 *  - كل مدخل له أصل في القائمة الرسمية (docs/goethe/*.tsv).
 *  - كل مدخل له ترجمة عربية، ومثال ألماني مع ترجمته العربية.
 *  - الجنس (der/die/das) متوافق مع الأداة في النص.
 *  - لا مدخل مكرر لما هو موجود في بنك A1 (بالنص أو بالصيغة الأساسية).
 *  - كل مادة رسمية (A–G) موجودة في بنك A1، أو لها تغطية مصرّح بها (GROUP_HEADINGS).
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {A1_GOETHE_GAP_VOCAB} from "@/data/vocabulary/a1-goethe-gap";
import {A1_VOCAB} from "@/data/vocabulary/a1";
import {A1_EXTRA_VOCAB} from "@/data/vocabulary/a1-extra";
import {A1_EXTRA2_VOCAB} from "@/data/vocabulary/a1-extra2";
import {A2_VOCAB} from "@/data/vocabulary/a2";
import {A2_EXTRA_VOCAB} from "@/data/vocabulary/a2-extra";
import {A2_EXTRA2_VOCAB} from "@/data/vocabulary/a2-extra2";
import {B1_VOCAB} from "@/data/vocabulary/b1";
import {B1_EXTRA_VOCAB} from "@/data/vocabulary/b1-extra";
import {B2_VOCAB} from "@/data/vocabulary/b2";
import {B2_EXTRA_VOCAB} from "@/data/vocabulary/b2-extra";

const root = path.resolve(__dirname, "../../..");
const ARTICLES = new Set(["der", "die", "das", "ein", "eine"]);

/** الصيغ الأساسية لمدخل: بلا أقواس، بلا أداة، بلا «sich»، مقسمة على "/"، بحروف صغيرة. */
function lemmaKeys(de: string): string[] {
  const stripped = de.replace(/\(.*?\)/g, "");
  return stripped
    .split("/")
    .map((p) => {
      const t = p.trim().split(/\s+/);
      if (t[0] && ARTICLES.has(t[0].toLowerCase())) t.shift();
      if (t[0] && t[0].toLowerCase() === "sich") t.shift();
      return t.join(" ").toLowerCase();
    })
    .filter(Boolean);
}

/** المواد الرسمية (A–G) كما هي في الملف المرجعي. */
function officialLemmas(): string[] {
  const text = readFileSync(path.join(root, "docs/goethe/a1-start-deutsch-1-headwords-A-G.tsv"), "utf8");
  return text
    .split("\n")
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => (line.split("\t")[1] ?? "").trim())
    .filter(Boolean);
}

/**
 * عناوين مجموعات في القائمة الرسمية وليست مواد مستقلة؛ كل منها مُغطّى بمداخل محددة.
 * الجذر الرسمي ← المداخل التي تغطّيه.
 */
const GROUP_HEADINGS: Record<string, string[]> = {
  "all-": ["alle", "allein"],
  "ander-": ["andere"],
  "best-": ["beste"],
};

const EXISTING = [...Object.values(A1_VOCAB).flat(), ...A1_EXTRA_VOCAB, ...A1_EXTRA2_VOCAB];

describe("مدخلات Goethe A1 المضافة (a1-goethe-gap)", () => {
  it("كل مدخل له أصل في القائمة الرسمية", () => {
    const official = new Set(officialLemmas().flatMap((l) => lemmaKeys(l)));
    const groupTargets = new Set(Object.values(GROUP_HEADINGS).flat());
    const unknown = A1_GOETHE_GAP_VOCAB.filter((e) => {
      if (groupTargets.has(e.de)) return false; // أهداف عناوين المجموعات تُحرس في الاختبار الثالث
      return !lemmaKeys(e.de).some((k) => official.has(k));
    }).map((e) => e.de);
    expect(unknown).toEqual([]);
  });

  it("كل مدخل له ترجمة عربية ومثال ألماني مع ترجمته العربية", () => {
    const bad: string[] = [];
    for (const e of A1_GOETHE_GAP_VOCAB) {
      if (!/[\u0600-\u06FF]/.test(e.ar)) bad.push(`ar: ${e.de}`);
      if (!e.ex?.trim()) bad.push(`ex: ${e.de}`);
      if (!e.exAr || !/[\u0600-\u06FF]/.test(e.exAr)) bad.push(`exAr: ${e.de}`);
    }
    expect(bad).toEqual([]);
  });

  it("الجنس متوافق مع الأداة في النص", () => {
    const bad = A1_GOETHE_GAP_VOCAB.filter((e) => {
      if (e.g !== "der" && e.g !== "die" && e.g !== "das") return false;
      return !e.de.startsWith(`${e.g} `);
    }).map((e) => `${e.g} ≠ ${e.de}`);
    expect(bad).toEqual([]);
  });

  it("لا مدخل مكرر لما في بنك A1 (بالنص أو بالصيغة الأساسية)", () => {
    const existingExact = new Set(EXISTING.map((e) => e.de.trim()));
    const existingKeys = new Set(EXISTING.flatMap((e) => lemmaKeys(e.de)));
    const dup = A1_GOETHE_GAP_VOCAB.filter(
      (e) => existingExact.has(e.de.trim()) || lemmaKeys(e.de).some((k) => existingKeys.has(k)),
    ).map((e) => e.de);
    expect(dup).toEqual([]);
  });

  it("لا تكرار داخل الملف نفسه", () => {
    const seen = new Set<string>();
    const dup: string[] = [];
    for (const e of A1_GOETHE_GAP_VOCAB) {
      if (seen.has(e.de)) dup.push(e.de);
      seen.add(e.de);
    }
    expect(dup).toEqual([]);
  });

  it("لا مدخل A1 مُضاف يتكرر بالنص والترجمة معاً في بنوك A2/B1/B2 الدروس (القرار: يبقى في A1 فقط)", () => {
    // استثناء موثّق: دفعات B1-extra2 وB2-extra2 المُدقَّقة مرجعياً، وقائمتا b2-top500/b2-topics:
    // لا تُحذف منها (تحرسها اختبارات الدفعات)، وتُستبعد من القوائم المسطّحة بقاعدة «الأدنى مستوى».
    const higher = [
      ...Object.values(A2_VOCAB).flat(), ...A2_EXTRA_VOCAB, ...A2_EXTRA2_VOCAB,
      ...Object.values(B1_VOCAB).flat(), ...B1_EXTRA_VOCAB,
      ...Object.values(B2_VOCAB).flat(), ...B2_EXTRA_VOCAB,
    ];
    const higherPairs = new Set(higher.map((e) => `${e.de.trim()}‖${e.ar.trim()}`));
    const dup = A1_GOETHE_GAP_VOCAB.filter((e) => higherPairs.has(`${e.de.trim()}‖${e.ar.trim()}`)).map((e) => e.de);
    expect(dup).toEqual([]);
  });

  it("كل مادة رسمية A–G موجودة في بنك A1 أو لها تغطية مصرّح بها", () => {
    const bank = new Set([...EXISTING, ...A1_GOETHE_GAP_VOCAB].flatMap((e) => lemmaKeys(e.de)));
    const uncovered: string[] = [];
    for (const raw of officialLemmas()) {
      if (GROUP_HEADINGS[raw]) {
        for (const target of GROUP_HEADINGS[raw]) {
          if (!bank.has(target)) uncovered.push(`${raw} → ${target}`);
        }
        continue;
      }
      if (!lemmaKeys(raw).some((k) => bank.has(k))) uncovered.push(raw);
    }
    expect(uncovered).toEqual([]);
  });
});
