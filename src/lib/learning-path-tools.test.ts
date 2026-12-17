import fs from "node:fs";
import path from "node:path";

import {describe, expect, it} from "vitest";

import {
  PATH_TOOL_EXCLUDED_HREFS,
  PATH_TOOL_GROUPS,
  allPathTools,
} from "@/lib/learning-path-tools";
import {siteConfig} from "@/lib/site-config";

/**
 * يحوّل المسار (/tests/seal/b2) إلى ملف الصفحة الفعلي، مع دعم المقاطع
 * الديناميكية مثل [level]. يعيد null إن لم توجد صفحة.
 */
function resolvePage(href: string): string | null {
  const segs = href.replace(/^\//, "").split("/").filter(Boolean);
  const walk = (dir: string, i: number): string | null => {
    if (i === segs.length) {
      for (const f of ["page.tsx", "page.ts"]) {
        const p = path.join(dir, f);
        if (fs.existsSync(p)) return p;
      }
      return null;
    }
    const literal = path.join(dir, segs[i]);
    if (fs.existsSync(literal) && fs.statSync(literal).isDirectory()) {
      const found = walk(literal, i + 1);
      if (found) return found;
    }
    for (const d of fs.readdirSync(dir, {withFileTypes: true})) {
      if (d.isDirectory() && /^\[.+\]$/.test(d.name)) {
        const found = walk(path.join(dir, d.name), i + 1);
        if (found) return found;
      }
    }
    return null;
  };
  return walk("src/app", 0);
}

const tools = allPathTools();
const excluded = new Set<string>(PATH_TOOL_EXCLUDED_HREFS);

describe("أدوات مسار التعلم", () => {
  it("كل رابط أداة يشير إلى صفحة فعلية (لا روابط ميتة)", () => {
    const dead = tools.filter((t) => !resolvePage(t.href)).map((t) => `${t.title}: ${t.href}`);
    expect(dead, `روابط بلا صفحة: ${dead.join("، ")}`).toEqual([]);
  });

  it("لا وجهة مكررة بين كل المجموعات", () => {
    const seen = new Map<string, number>();
    for (const t of tools) seen.set(t.href, (seen.get(t.href) ?? 0) + 1);
    const dups = [...seen].filter(([, n]) => n > 1).map(([h]) => h);
    expect(dups, `وجهات مكررة: ${dups.join("، ")}`).toEqual([]);
  });

  it("لا عنوان مكرر (لا يربك المتعلم)", () => {
    const seen = new Set<string>();
    const dups: string[] = [];
    for (const t of tools) {
      if (seen.has(t.title)) dups.push(t.title);
      seen.add(t.title);
    }
    expect(dups, `عناوين مكررة: ${dups.join("، ")}`).toEqual([]);
  });

  it("كل مجموعة تحوي أداة واحدة على الأقل ووصفاً", () => {
    for (const g of PATH_TOOL_GROUPS) {
      expect(g.items.length, g.label).toBeGreaterThan(0);
      expect(g.description.length, g.label).toBeGreaterThan(10);
    }
  });

  it("المجموعات المستبعدة لا تظهر داخل المسار", () => {
    const leaked = tools.filter((t) => excluded.has(t.href)).map((t) => t.href);
    expect(leaked, `روابط مستبعدة ظهرت: ${leaked.join("، ")}`).toEqual([]);
  });

  it("كل صفحة في قائمة التنقل أو الفوتر مدرجة في المسار أو مستبعدة صراحة", () => {
    const navHrefs = [
      ...siteConfig.navItems.map((i) => i.href),
      ...siteConfig.navGroups.flatMap((g) => g.items.map((i) => i.href)),
      ...Object.values(siteConfig.footerLinks).flatMap((g) => g.map((i) => i.href)),
    ];
    const toolHrefs = new Set(tools.map((t) => t.href));
    const missing = [...new Set(navHrefs)].filter((h) => !toolHrefs.has(h) && !excluded.has(h));
    expect(missing, `صفحات تنقل غير مدرجة في المسار: ${missing.join("، ")}`).toEqual([]);
  });
});

describe("الفوتر بعد التبسيط", () => {
  it("لا يزيد عن خمسة روابط منصة، ولا توجد مجموعة «مراجع سريعة»", () => {
    expect(siteConfig.footerLinks["منصة"].length).toBeLessThanOrEqual(5);
    expect(Object.keys(siteConfig.footerLinks)).toEqual(["منصة"]);
  });

  it("كل رابط فوتر يشير إلى صفحة موجودة", () => {
    const dead = siteConfig.footerLinks["منصة"].filter((l) => !resolvePage(l.href)).map((l) => l.href);
    expect(dead).toEqual([]);
  });
});
