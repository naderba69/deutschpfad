import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import sitemap from "./sitemap";

const root = path.resolve(__dirname, "../..");

describe("نظافة الواجهة والبناء", () => {
  it("تعريف @keyframes fade-up واحد فقط", () => {
    const css = readFileSync(path.join(root, "src/app/globals.css"), "utf8");
    expect(css.split("@keyframes fade-up").length - 1).toBe(1);
  });
  it("خريطة الموقع لا تستخدم تاريخ البناء (new Date) لكل رابط", () => {
    const a = sitemap();
    const b = sitemap();
    expect(a[0].lastModified).toEqual(b[0].lastModified);
    expect(new Date(a[0].lastModified as Date).getFullYear()).toBe(2026);
  });
  it("Dockerfile يحوي فحص حيّة على /api/health", () => {
    const df = readFileSync(path.join(root, "Dockerfile"), "utf8");
    expect(df).toMatch(/HEALTHCHECK[\s\S]*\/api\/health/);
  });
  it("لا يوجد نطاق ثابت لمرجع المزوّد", () => {
    const src = readFileSync(path.join(root, "src/lib/llm/server/providers.ts"), "utf8");
    expect(src).not.toMatch(/"https:\/\/deutschpfad\.app"/);
  });
});

describe("L8: شريط التقدم لا يُمرَّر NaN عند بنك فارغ", () => {
  it("الحساب محمي بحارس للقسمة على صفر", () => {
    const src = readFileSync(path.join(root, "src/components/lesson/sections/interaktive-uebungen.tsx"), "utf8");
    expect(src).toMatch(/batch\.length \? \(solvedCount \/ batch\.length\) \* 100 : 0/);
  });
});
