/**
 * حارس تسمية بودكاست A2 (docs/audit/audio-findings.md البند 12؛ §0.25).
 * كان المعرّف «sonnntag» (بثلاث n) خطأ إملائياً؛ الاسم الصحيح «sonntag».
 */
import {describe, it, expect} from "vitest";
import {existsSync, readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|mjs|json)$/.test(name)) out.push(full);
  }
  return out;
}

describe("تسمية بودكاست A2: sonntag وليس sonnntag", () => {
  it("الملف بالاسم الصحيح موجود، والخاطئ غير موجود", () => {
    expect(existsSync(path.join(ROOT, "public/audio/podcasts/p-a2-sonntag.mp3"))).toBe(true);
    expect(existsSync(path.join(ROOT, "public/audio/podcasts/p-a2-sonnntag.mp3"))).toBe(false);
  });
  it("لا يبقى «sonnntag» في الكود أو البيانات", () => {
    const hits = walk(path.join(ROOT, "src")).concat(walk(path.join(ROOT, "public")))
      .filter((f) => !f.includes("audio-loudness") && !f.endsWith("audio-naming-2026-10.test.ts") && readFileSync(f, "utf8").includes("sonnntag"));
    expect(hits).toEqual([]);
  });
});
