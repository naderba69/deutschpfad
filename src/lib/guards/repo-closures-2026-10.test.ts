/**
 * حارس إغلاقات سجل النواقص (docs/ALL-OPEN-ITEMS-AR.md، §0.18):
 *  - F14: لا تعتمد السكربتات ولا الكود على `/tmp` (مسار مؤقت يضيع عند إعادة التشغيل).
 *  - H12: لا توجد روابط إلى `/grammar` (ليس مساراً موجوداً؛ المرجع في `/grammatik`).
 *  - H5: `eslint-disable` في `src` محصور في 4 مواضع مبرَّرة، كلها لقاعدة `react-hooks/exhaustive-deps`.
 *  - H7: لا يعرّف ملف آخر مصفوفة مستويات محلية؛ المصدر `src/lib/constants/level-codes.ts`.
 *  - E10: لا خصائص فيزيائية لليمين/اليسار (pl/pr/ml/mr/text-left/…) في الواجهة، إلا استثناءات موثّقة.
 * كل فحص يقرأ الملفات الفعلية، فإن رجع النمط القديم يفشل الاختبار.
 */
import {describe, it, expect} from "vitest";
import {readdirSync, readFileSync, statSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name.startsWith(".")) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.some((e) => name.endsWith(e)) && !/\.test\.tsx?$/.test(name)) out.push(full);
  }
  return out;
}

const relFiles = (dirs: string[], exts: string[]) =>
  dirs.flatMap((d) => walk(path.join(ROOT, d), exts)).map((f) => path.relative(ROOT, f));

describe("F14: لا اعتماد على /tmp في الكود أو السكربتات", () => {
  it("لا يرد /tmp في scripts/ أو src/ أو e2e/ أو package.json", () => {
    const files = [...relFiles(["scripts", "src", "e2e"], [".ts", ".tsx", ".js", ".mjs", ".sh"]), "package.json"];
    const hits = files.filter((f) => readFileSync(path.join(ROOT, f), "utf8").includes("/tmp/"));
    expect(hits).toEqual([]);
  });
});

describe("H12: لا روابط إلى /grammar (المسار غير موجود)", () => {
  it("لا href أو router.push إلى /grammar", () => {
    const files = relFiles(["src", "e2e"], [".ts", ".tsx"]);
    const pattern = /["'`]\/grammar["'`/?#]/;
    const hits = files.filter((f) => pattern.test(readFileSync(path.join(ROOT, f), "utf8")));
    expect(hits).toEqual([]);
  });
});

describe("H5: eslint-disable محصور ومبرَّر", () => {
  it("4 مواضع فقط، كلها exhaustive-deps", () => {
    const files = relFiles(["src"], [".ts", ".tsx"]);
    const disables: string[] = [];
    for (const f of files) {
      readFileSync(path.join(ROOT, f), "utf8")
        .split("\n")
        .forEach((line) => {
          if (/eslint-disable/.test(line)) disables.push(`${f}: ${line.trim()}`);
        });
    }
    expect(disables).toHaveLength(4);
    for (const d of disables) expect(d).toContain("react-hooks/exhaustive-deps");
  });
});

describe("E10: لا خصائص فيزيائية لليمين/اليسار في الواجهة", () => {
  // استثناءات موثّقة: مكوّنات shadcn لها متغيّرات جانبية (side="left"/"right") — الاتجاه فيها مقصود.
  // وتوسيط الحوار بـ left-1/2 مع translate-x-1/2 متماثل ولا يتأثر بالاتجاه.
  const ALLOWED_FILES = new Set(["src/components/ui/sheet.tsx"]);
  const PHYSICAL = /(?<![\w-])(pl|pr|ml|mr|left|right)-(?!1\/2\b)(?=[\w\[(.])|(?<![\w-])border-[lr](?![\w-])|(?<![\w-])text-(left|right)(?![\w-])|(?<![\w-])rounded-[lr]-/;

  it("لا توجد خصائص فيزيائية خارج الاستثناءات", () => {
    const files = relFiles(["src/components", "src/app"], [".tsx"]).filter((f) => !ALLOWED_FILES.has(f));
    const hits: string[] = [];
    for (const f of files) {
      readFileSync(path.join(ROOT, f), "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (/className=|cn\(|clsx\(|"[^"]*\b(?:pl|pr|ml|mr)-\d/.test(line) && PHYSICAL.test(line)) {
            hits.push(`${f}:${i + 1}`);
          }
        });
    }
    expect(hits).toEqual([]);
  });
});

describe("H7: مصدر واحد لرموز المستويات", () => {
  it("لا تعريف محلي لـ LEVELS كمصفوفة نصية خارج level-codes.ts", () => {
    const files = relFiles(["src"], [".ts", ".tsx"]).filter((f) => !f.endsWith("constants/level-codes.ts"));
    // LevelMeta[] في curriculum.ts مصفوفة كائنات (لا نصوص) فلا تُطابَق؛ placement-test يستعمل a1…b2 بحروف صغيرة عمداً.
    const pattern = /const LEVELS\b[^=\n]*=\s*\[\s*"(all|A1|A2|B1|B2)"/;
    const hits = files.filter((f) => pattern.test(readFileSync(path.join(ROOT, f), "utf8")));
    expect(hits).toEqual([]);
  });

  it("المصدر يحوي المستويات الأربعة بالترتيب", async () => {
    const {LEVEL_CODES, LEVEL_FILTER_OPTIONS} = await import("@/lib/constants/level-codes");
    expect([...LEVEL_CODES]).toEqual(["A1", "A2", "B1", "B2"]);
    expect([...LEVEL_FILTER_OPTIONS]).toEqual(["all", "A1", "A2", "B1", "B2"]);
  });
});
