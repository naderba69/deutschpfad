/**
 * حارس A13 (docs/ALL-OPEN-ITEMS-AR.md، §0.25): أرشيف `.audit-tools/` غير موجود، وقُبل فقدانه.
 * يتحقق من أن الكود لا يعتمد عليه، وأن الوثيقتين اللتين تذكرانه تحملان الإفصاح.
 */
import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync, statSync, existsSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");
const DISCLOSED = [
  "docs/A1-02-AUDIO-REVIEW-AR.md",
  "docs/A1-EXAM-MODEL1-AUDIO-REVIEW-AR.md",
];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (["node_modules", ".git", ".next", "audit-output"].includes(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|mjs|cjs)$/.test(name) && !/\.test\.[tj]sx?$/.test(name)) out.push(full);
  }
  return out;
}

describe("A13: أرشيف .audit-tools/ قُبل فقدانه", () => {
  it("المجلد غير موجود في المستودع", () => {
    expect(existsSync(path.join(ROOT, ".audit-tools"))).toBe(false);
  });

  it("لا يوجد كود تطبيقي يعتمد على .audit-tools", () => {
    const offenders = walk(path.join(ROOT, "src")).concat(walk(path.join(ROOT, "scripts")))
      .filter((f) => readFileSync(f, "utf8").includes(".audit-tools"))
      .map((f) => path.relative(ROOT, f));
    expect(offenders).toEqual([]);
  });

  DISCLOSED.forEach((doc) => {
    it(`${doc} يحمل إفصاح الفقدان`, () => {
      expect(readFileSync(path.join(ROOT, doc), "utf8")).toContain("إفصاح (§0.25)");
    });
  });
});
