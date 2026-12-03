#!/usr/bin/env node
/**
 * يقرأ ملفات مفردات B2 ويكتب تقريراً بالكلمات التي تظهر بترجمات مختلفة
 * في أكثر من موضع. لا يعدّل أي ملف؛ الناتج للمراجعة فقط.
 *
 * الاستعمال: node scripts/vocab-gloss-conflicts.mjs [--out docs/B2-GLOSS-CONFLICTS-AR.md]
 */
import {readdirSync, readFileSync, writeFileSync} from "node:fs";
import {join, basename} from "node:path";

const DIR = "src/data/vocabulary";
const outArg = process.argv.indexOf("--out");
const OUT = outArg > -1 ? process.argv[outArg + 1] : "docs/B2-GLOSS-CONFLICTS-AR.md";

// ملفات B2 في المجلد نفسه، وأجزاء المجلدات الفرعية (مثل b2-extra2/part1.ts)
const isB2 = (f) => /^b2.*\.ts$/.test(f) && !f.endsWith(".test.ts");
const files = [
  ...readdirSync(DIR).filter(isB2).map((f) => join(DIR, f)),
  ...readdirSync(DIR, {withFileTypes: true})
    .filter((d) => d.isDirectory() && /^b2/.test(d.name))
    .flatMap((d) => readdirSync(join(DIR, d.name)).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).map((f) => join(DIR, d.name, f))),
];

// كل كائن مفردة بلا أقواس متداخلة: { de: "...", ar: "...", ... }
const OBJ = /\{[^{}]*\}/g;
const DE = /\bde:\s*"((?:[^"\\]|\\.)*)"/;
const AR = /\bar:\s*"((?:[^"\\]|\\.)*)"/;

const byDe = new Map();
let entries = 0;
for (const file of files) {
  const src = readFileSync(file, "utf-8");
  for (const m of src.matchAll(OBJ)) {
    const de = m[0].match(DE)?.[1];
    const ar = m[0].match(AR)?.[1];
    if (!de || !ar) continue;
    entries++;
    const line = src.slice(0, m.index).split("\n").length;
    if (!byDe.has(de)) byDe.set(de, []);
    byDe.get(de).push({file: file.slice(DIR.length + 1), line, ar});
  }
}

const conflicts = [...byDe.entries()].filter(([, list]) => new Set(list.map((x) => x.ar)).size > 1);
const duplicated = [...byDe.values()].filter((list) => list.length > 1).length;

const esc = (s) => s.replace(/\|/g, "\\|");
const rows = conflicts.map(
  ([de, list]) =>
    `| \`${esc(de)}\` | ${list.map((x) => `${esc(x.ar)} (${x.file}:${x.line})`).join("<br>")} | |`,
);

const report = `# تعارض ترجمات B2 بين الملفات

> **مُولَّد آلياً** بالأمر: \`node scripts/vocab-gloss-conflicts.mjs\`. لا يعدّل أي ملف.
> الغرض: قائمة للمراجعة. العمود الأخير فارغ عمداً؛ القرار (أي صياغة تُعتمد) يحتاج قاعدة من المستخدم أو مختص، ولم يُتخذ بعد.

## الأرقام

- ملفات B2 المفحوصة: ${files.length}
- مفردات مُلتقطة: ${entries}
- كلمات تظهر أكثر من مرة: ${duplicated}
- **كلمات لها ترجمات مختلفة: ${conflicts.length}**

## القائمة

| الكلمة الألمانية | الترجمات (الملف:السطر) | القرار |
|---|---|---|
${rows.join("\n")}

## ملاحظات

- المسح يلتقط الكائنات بلا أقواس متداخلة. أي مفردة بتركيب أعقد لن تظهر هنا.
- الاختلاف ليس بالضرورة خطأ: كثير منه مرادفات أو معانٍ متقاربة. الخطر هو أن يرى المتعلم الكلمة بترجمتين متعارضتين في دروس مختلفة.
- لم يُفحص أي من هذه الكلمات مع PONS في هذه الوثيقة، إلا ما ذُكر في \`docs/VOCABULARY-B1-BATCH-2026-10-13-AR.md\` (قسم 8).
`;

writeFileSync(OUT, report, "utf-8");
console.log(`wrote ${OUT}: ${conflicts.length} conflicts over ${entries} entries in ${files.length} files`);
