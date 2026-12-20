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

describe("بند 20: مؤقتات زر النطق منظّمة", () => {
  it("لا setTimeout خام في زر النطق (كل مؤقت يمرّ بمؤقت قابل للإلغاء)", () => {
    const src = readFileSync(path.join(root, "src/components/shared/speak-button.tsx"), "utf8");
    expect(src).not.toMatch(/globalThis\.setTimeout\(\(\) => setNoVoice/);
    expect(src).toMatch(/createFlashTimer\(setNoVoice\)/);
    expect(src).toMatch(/flash\.cancel\(\)/);
  });
});

describe("M-8: مؤشر الأداء لا يدّعي ضبط الجدولة (الجدولة = إبنغهاوس)", () => {
  const read = (f: string) => readFileSync(path.join(root, f), "utf8");
  it("لا تظهر تسمية «معامل النسيان» أو «معامل التباعد» للمستخدم", () => {
    const files = [
      "src/components/flashcards/flashcards-client.tsx",
      "src/components/settings/data-manager.tsx",
      "src/components/dashboard/dashboard-client.tsx",
      "src/app/settings/page.tsx",
      "src/app/flashcards/page.tsx",
    ];
    for (const f of files) {
      expect(read(f), f).not.toMatch(/معامل (النسيان|التباعد|تباعد)/);
    }
  });
  it("لا تدّعي الواجهات أن المؤشر يضبط مواعيد المراجعة", () => {
    for (const f of ["src/components/dashboard/dashboard-client.tsx", "src/components/settings/data-manager.tsx"]) {
      expect(read(f), f).not.toMatch(/يضبط فترات|يُطبَّق تلقائياً على فترات/);
      expect(read(f), f).toMatch(/لا يغيّر مواعيد المراجعة/);
    }
  });
  it("المؤشر موسوم بالاسم الجديد في صفحة البطاقات", () => {
    expect(read("src/components/flashcards/flashcards-client.tsx")).toMatch(/مؤشر الأداء الشخصي/);
  });
});
