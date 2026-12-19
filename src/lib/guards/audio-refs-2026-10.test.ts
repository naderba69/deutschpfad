/**
 * حارس ملفات صوت حوارات B2 (docs/ALL-OPEN-ITEMS-AR.md، §0.22 — س260):
 * كان السجل يعدّها «يتيمة». التحقق بالكود أثبت أنها مستعملة في src/data/dialogues/b2،
 * فلا تُحذف. هذا الحارس يفشل إن حُذفت أو انقطع ربطها.
 */
import {describe, it, expect} from "vitest";
import {existsSync, readFileSync, readdirSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");
const FILES = [
  "b2-05-pass-verloren-3.mp3",
  "b2-05-pass-verloren-4.mp3",
  "b2-05-pass-verloren-5.mp3",
  "b2-07-bewerbung-vertrag-5.mp3",
  "b2-09-wohnungsvertrag-3.mp3",
  "b2-09-wohnungsvertrag-5.mp3",
];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.ts$/.test(name) && !/\.test\.ts$/.test(name)) out.push(full);
  }
  return out;
}

describe("س260: ملفات حوارات B2 المُشار إليها لا تُحذف", () => {
  const dataSrc = walk(path.join(ROOT, "src/data/dialogues/b2")).map((f) => readFileSync(f, "utf8")).join("\n");

  FILES.forEach((f) => {
    it(`${f} موجود ومُشار إليه من البيانات`, () => {
      expect(existsSync(path.join(ROOT, "public/audio/dialogues-b2/ai", f))).toBe(true);
      expect(dataSrc).toContain(`/audio/dialogues-b2/ai/${f}`);
    });
  });
});
