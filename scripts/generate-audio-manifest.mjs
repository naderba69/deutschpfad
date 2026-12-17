#!/usr/bin/env node
// يولّد قائمة كل ملفات الصوت في public/audio (لزر «تحميل كل الصوت» — Q2).
// تُشغَّل يدوياً بعد إضافة ملفات صوت: node scripts/generate-audio-manifest.mjs
// والاختبار src/lib/audio/audio-manifest.test.ts يفشل إن كانت القائمة متأخرة.
import {readdirSync, statSync, writeFileSync} from "node:fs";
import {join, relative, sep} from "node:path";
import {fileURLToPath} from "node:url";

const root = fileURLToPath(new URL("../public", import.meta.url));

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

export function listAudioPaths() {
  return walk(join(root, "audio"))
    .filter((f) => f.toLowerCase().endsWith(".mp3"))
    .map((f) => "/" + relative(root, f).split(sep).join("/"))
    .sort();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const paths = listAudioPaths();
  writeFileSync(
    new URL("../src/lib/audio/audio-manifest.json", import.meta.url),
    JSON.stringify(paths, null, 0) + "\n",
  );
  console.log(`audio-manifest: ${paths.length} ملفاً`);
}
