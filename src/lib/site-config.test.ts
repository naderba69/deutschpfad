import fs from "node:fs";
import path from "node:path";

import {describe, expect, it} from "vitest";

import {resolveSiteUrl, siteConfig} from "@/lib/site-config";

/**
 * سلامة روابط الفوتر.
 *
 * كانت مجموعة «منصة» تضم 60 رابطاً بـ40 وجهة فقط: أُلحقت بها ثلاث دفعات
 * متتالية دون فحص التكرار، فتكرر «/faq» أربع مرات و«/diktate» ثلاثاً.
 * ولأن مفتاح React هو `link.href`، كان كل تكرار يُطلق تحذير
 * «two children with the same key» — 20 تحذيراً في كل صفحة من صفحات الموقع.
 */

const links: [string, readonly {readonly title: string; readonly href: string}[]][] =
  Object.entries(siteConfig.footerLinks);

describe("البيانات العامة وروابط التنقل", () => {
  it("لا تنسب المنصة إلى منهج Goethe أو اعتماد CEFR ولا تسوّق محاكاة رسمية", () => {
    expect(siteConfig.description).toMatch(/دون ادعاء.*مطابقة رسمية/);
    expect(siteConfig.description).not.toMatch(/وفق منهجية معهد غوته|معايير.*CEFR/);
    const titles = [
      ...siteConfig.navItems.map((item) => item.title),
      ...siteConfig.navGroups.flatMap((group) => group.items.map((item) => item.title)),
      ...Object.values(siteConfig.footerLinks).flatMap((group) => group.map((item) => item.title)),
    ];
    expect(titles).not.toContain("محاكاة Goethe");
    expect(titles).not.toContain("محاكاة B2 الكاملة");
    expect(titles).not.toContain("كفاياتك CEFR 📊");
    expect(titles).not.toContain("مقيّم الكتابة بمعايير غوته");
    expect(titles.join(" | ")).not.toMatch(/محاكاة.*(?:كاملة|Goethe|الامتحان الشفهي)|كفاياتك CEFR|مقيّم الكتابة بمعايير غوته/);
  });
});

describe("روابط الفوتر", () => {
  it("لا وجهة مكررة داخل أي مجموعة (مفتاح React = href)", () => {
    const dups: string[] = [];
    for (const [group, group_links] of links) {
      const seen = new Map<string, string[]>();
      for (const l of group_links) seen.set(l.href, [...(seen.get(l.href) ?? []), l.title]);
      for (const [href, titles] of seen) {
        if (titles.length > 1) dups.push(`${group}: ${href} ×${titles.length} (${titles.join(" | ")})`);
      }
    }
    expect(dups, `وجهات مكررة: ${dups.join(" ⁄ ")}`).toEqual([]);
  });

  it("لا عنوان مكرر داخل أي مجموعة (لا يربك المتعلم)", () => {
    const dups: string[] = [];
    for (const [group, group_links] of links) {
      const seen = new Set<string>();
      for (const l of group_links) {
        if (seen.has(l.title)) dups.push(`${group}: «${l.title}»`);
        seen.add(l.title);
      }
    }
    expect(dups, `عناوين مكررة: ${dups.join(" ⁄ ")}`).toEqual([]);
  });

  it("كل رابط فوتر يشير إلى صفحة موجودة فعلاً (لا روابط ميتة)", () => {
    const dead: string[] = [];
    for (const [group, group_links] of links) {
      for (const l of group_links) {
        if (l.href === "/") continue;
        const seg = l.href.replace(/^\//, "");
        const exists = ["page.tsx", "page.ts"].some((f) =>
          fs.existsSync(path.join("src/app", seg, f)),
        );
        if (!exists) dead.push(`${group}: ${l.href}`);
      }
    }
    expect(dead, `روابط بلا صفحة: ${dead.join("، ")}`).toEqual([]);
  });
});

describe("عنوان الموقع العام لخريطة الموقع", () => {
  it("المتغيّر الصريح يغلب على كل شيء", () => {
    expect(
      resolveSiteUrl({NEXT_PUBLIC_APP_URL: "https://example.com/", VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app"}),
    ).toBe("https://example.com");
  });

  it("على Vercel يُستعمل نطاق الإنتاج العام لا عنوان النشر المحمي", () => {
    expect(
      resolveSiteUrl({
        VERCEL_PROJECT_PRODUCTION_URL: "deutschpfad-kappa.vercel.app",
        VERCEL_URL: "deutschpfad-abc123-team.vercel.app",
      }),
    ).toBe("https://deutschpfad-kappa.vercel.app");
  });

  it("بلا نطاق إنتاج يعود إلى عنوان النشر الحالي", () => {
    expect(resolveSiteUrl({VERCEL_URL: "preview-x.vercel.app"})).toBe("https://preview-x.vercel.app");
  });

  it("التطوير المحلي فقط يستعمل localhost، والإنتاج بلا متغيرات لا يستعمله أبداً", () => {
    expect(resolveSiteUrl({NODE_ENV: "development"})).toBe("http://localhost:3000");
    expect(resolveSiteUrl({NODE_ENV: "production"})).toBe("https://deutschpfad-kappa.vercel.app");
    expect(resolveSiteUrl({})).not.toMatch(/localhost/);
  });

  it("المسار الافتراضي للموقع مُحدَّد (لا فارغ)", () => {
    expect(siteConfig.url).toMatch(/^https:\/\//);
  });
});

describe("الاحتياط لا يُحمّل الإعدادات قبل تهيئته", () => {
  it("استيراد الوحدة بلا متغيرات نشر لا يرمي خطأ (TDZ) ويعطي الاحتياط", async () => {
    const mod = await import("@/lib/site-config");
    expect(mod.siteConfig.url).toMatch(/^https:\/\//);
    expect(mod.PRODUCTION_FALLBACK_URL).toBe("https://deutschpfad-kappa.vercel.app");
  });
});
