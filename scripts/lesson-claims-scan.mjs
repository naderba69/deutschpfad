#!/usr/bin/env node
/**
 * فحص نصّي تقريري لادعاءات الدروس (لا يُعدِّل شيئاً ولا يفشل البناء).
 * node scripts/lesson-claims-scan.mjs
 *
 * ما يفعله:
 *  1) مطلقات في أسطر الأخطاء والشرح (immer / دائماً / مطلقاً / أبداً) — تحتاج قراءة بشرية؛
 *     ليست كلها أخطاء، فكثير منها وصف لسوء فهم شائع أو تحذير مقصود.
 *  2) حيل تستند إلى تشابه عربي بالألماني («مثل كلمة … العربية») — تحتاج تحققاً.
 *  3) عدد الاستشهادات بمصادر خارجية (Duden / Grammis / IDS / Goethe) ومواضعها.
 *  4) استعمال «الماضي التام» — المشروع يستعمله لـ Perfekt في A2/B2 ولـ Plusquamperfekt في B1.
 *
 * حدود: مطابقة نصّية لا تفهم المعنى. لا تثبت صحة لغوية ولا تنفيها.
 */
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join, relative} from "node:path";

const ROOT = join(process.cwd(), "src/data/lessons");

function listTs(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listTs(p));
    else if (name.endsWith(".ts") && !name.endsWith(".test.ts")) out.push(p);
  }
  return out;
}

const files = listTs(ROOT);
const ABSOLUTE = /immer|دائماً|دائما|مطلقاً|مطلقًا|أبداً|أبدًا/;
const CLAIM_LINE = /\b(wrong|whyAr|eselsbruecke|eselsbruecken|mistakes|commonMistakes|explanation|explanationAr)\b/;
const FOLK = /مثل كلمة|تشبه كلمة|كلمة «[^»]+» العربية/;
const SOURCE = /Duden|Grammis|\bIDS\b|Goethe/g;
const TERM = /الماضي التام/g;

const counts = {files: files.length, absolute: 0, folk: 0, sources: 0, term: 0};
const report = {absolute: [], folk: [], term: []};
const sourceFiles = new Map();

for (const f of files) {
  const rel = relative(process.cwd(), f);
  const lines = readFileSync(f, "utf8").split("\n");
  lines.forEach((line, i) => {
    const where = `${rel}:${i + 1}`;
    if (ABSOLUTE.test(line) && CLAIM_LINE.test(line)) {
      counts.absolute++;
      report.absolute.push(`${where}  ${line.trim().slice(0, 160)}`);
    }
    if (FOLK.test(line)) {
      counts.folk++;
      report.folk.push(`${where}  ${line.trim().slice(0, 160)}`);
    }
    const s = line.match(SOURCE);
    if (s) {
      counts.sources += s.length;
      sourceFiles.set(rel, (sourceFiles.get(rel) ?? 0) + s.length);
    }
    if (TERM.test(line)) {
      counts.term++;
      report.term.push(`${where}  ${line.trim().slice(0, 160)}`);
    }
    TERM.lastIndex = 0;
    SOURCE.lastIndex = 0;
  });
}

console.log(`ملفات الدروس المفحوصة: ${counts.files}`);
console.log(`\n[1] مطلقات في أسطر الأخطاء/الشرح: ${counts.absolute} (راجعها يدوياً)`);
for (const l of report.absolute) console.log("  " + l);
console.log(`\n[2] حيل بتشابه عربي-ألماني («مثل كلمة …»): ${counts.folk}`);
for (const l of report.folk) console.log("  " + l);
console.log(`\n[3] استشهادات بمصادر خارجية: ${counts.sources} في ${sourceFiles.size} ملفاً (غير مُتحقَّق منها كلها)`);
const top = [...sourceFiles.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
for (const [f, n] of top) console.log(`  ${n}  ${f}`);
console.log(`\n[4] «الماضي التام» (تعارض المصطلح بين المستويات): ${counts.term}`);
for (const l of report.term) console.log("  " + l);
