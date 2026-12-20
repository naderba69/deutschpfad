import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { describe, expect, it } from "vitest";

import manifest from "@/lib/audio/audio-manifest.json";

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

describe("قائمة ملفات الصوت (Q2)", () => {
  it("مطابقة لمجلد public/audio — إن فشلت شغّل: node scripts/generate-audio-manifest.mjs", () => {
    const publicDir = join(process.cwd(), "public");
    const actual = walk(join(publicDir, "audio"))
      .filter((f) => f.toLowerCase().endsWith(".mp3"))
      .map((f) => "/" + relative(publicDir, f).split(sep).join("/"))
      .sort();
    expect([...manifest].sort()).toEqual(actual);
  });

  it("كل مسار يبدأ بـ /audio/ وينتهي بـ .mp3", () => {
    for (const p of manifest) {
      expect(p.startsWith("/audio/")).toBe(true);
      expect(p.endsWith(".mp3")).toBe(true);
    }
  });
});
