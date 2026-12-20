/**
 * حارس F1 (docs/ALL-OPEN-ITEMS-AR.md، §0.30): عنوان الموقع لا يشير إلى مضيف محمي ولا إلى localhost.
 * التحقق الإنتاجي: خريطة الموقع على https://deutschpfad-kappa.vercel.app/sitemap.xml تستعمل النطاق نفسه
 * (2026-12-20)، و`NEXT_PUBLIC_APP_URL` مضبوط في Vercel لكل البيئات.
 */
import { describe, expect, it } from "vitest";

import { PRODUCTION_FALLBACK_URL, siteConfig } from "@/lib/site-config";

describe("F1: عنوان الموقع", () => {
  it("نطاق الإنتاج الاحتياطي هو النطاق الذي تستعمله خريطة الموقع المنشورة", () => {
    expect(PRODUCTION_FALLBACK_URL).toBe("https://deutschpfad-kappa.vercel.app");
  });

  it("العنوان المستعمل في البيانات الوصفية والروابط مطلق و https ولا يشير إلى localhost", () => {
    expect(siteConfig.url).toMatch(/^https:\/\//);
    expect(siteConfig.url).not.toMatch(/localhost|127\.0\.0\.1/);
  });
});
