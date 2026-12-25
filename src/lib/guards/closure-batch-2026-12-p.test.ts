import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * §0.59 — قرارات المالك وإغلاق البنود البرمجية بالتحقق من الكود والاختبارات الموجودة.
 * س9: قراءة آخر عنوان من x-forwarded-for لا أوّله.
 * س14: حد المعدل على نقطة الحالة قبل أي قراءة للعداد المشترك.
 * س10: الاحتفاظ بالأحداث 90 يوماً مع تقليم دوري.
 * س18: رسائل المزوّد ثابتة؛ جسم الاستجابة لا يدخل رسالة الخطأ.
 * س21: HTTP-Referer من نطاق النشر الفعلي لا من نطاق ثابت.
 * س22: لا بريد في التذييل (قرار المالك: لا نطاق ولا بريد للمشروع).
 * س46: قرار المالك: الإفصاح «Im Übungsbeispiel» يبقى كما هو؛ يختبره a2-11.
 */
const root = resolve(__dirname, "../../..");
const read = (p: string) => readFileSync(resolve(root, p), "utf8");

describe("س9 — عنوان IP من x-forwarded-for", () => {
  it("الكود يأخذ آخر عنوان، والاختبار المقابل موجود", () => {
    const src = read("src/lib/llm/server/rate-limit.ts");
    expect(src).toContain("parts[parts.length - 1]");
    expect(read("src/lib/llm/server/rate-limit.test.ts")).toContain("آخر عنوان من x-forwarded-for");
  });
});

describe("س14 — حد المعدل على نقطة الحالة", () => {
  it("يُفحص الحد قبل قراءة العداد المشترك", () => {
    const src = read("src/app/api/llm/status/route.ts");
    expect(src.indexOf("llmLimiter.hit(")).toBeGreaterThan(0);
    expect(src.indexOf("llmLimiter.hit(")).toBeLessThan(src.indexOf("getSharedServerUsage()"));
    expect(read("src/app/api/llm/status/route.test.ts")).toContain("دون قراءة العداد");
  });
});

describe("س10 — الاحتفاظ بسجل الأحداث", () => {
  it("مدة الاحتفاظ 90 يوماً مع تقليم دوري، والاختبار موجود", () => {
    const src = read("src/lib/analytics/events.ts");
    expect(src).toContain("EVENT_RETENTION_DAYS = 90");
    expect(src).toContain("pruneOldEvents().catch");
    expect(existsSync(resolve(root, "src/lib/analytics/events-retention.test.ts"))).toBe(true);
  });
});

describe("س18 — لا يتسرّب جسم استجابة المزوّد", () => {
  it("جسم الاستجابة يُهمل ولا يدخل رسالة الخطأ", () => {
    const src = read("src/lib/llm/server/providers.ts");
    expect(src).toContain('await res.text().catch(() => "");');
    expect(src).not.toMatch(/LLMProviderError\(`[^`]*\$\{(body|text|detail)/);
  });
  it("المسار يعيد رسالة LLMProviderError فقط، لا الخطأ الخام", () => {
    expect(read("src/app/api/llm/route.ts")).toContain("err instanceof LLMProviderError ? err.message");
  });
});

describe("س21 — HTTP-Referer", () => {
  it("يستعمل نطاق النشر الفعلي، لا نطاقاً ثابتاً", () => {
    const src = read("src/lib/llm/server/providers.ts");
    expect(src).toContain('"HTTP-Referer": resolveSiteUrl()');
    expect(src).not.toContain('"https://deutschpfad.app"');
  });
});

describe("س22 — لا بريد غير مملوك في التذييل", () => {
  it("التذييل بلا mailto ولا عنوان المشروع القديم", () => {
    const src = read("src/components/layout/footer.tsx");
    expect(src).not.toMatch(/mailto:/);
    expect(src).not.toMatch(/info@deutschpfad/);
  });
});

describe("س46 — الإفصاح التدريبي في حوار مكتب البريد", () => {
  it("الجملة كما هي (قرار المالك)، واختبار a2-11 يحرسها", () => {
    expect(read("src/data/dialogues/a2/part2.ts")).toContain("Im Übungsbeispiel kostet der Versand 20 Euro");
    expect(read("src/data/lessons/a2/a2-11-test/related-resources.test.ts")).toContain("Im Übungsbeispiel kostet der Versand 20 Euro");
  });
});
