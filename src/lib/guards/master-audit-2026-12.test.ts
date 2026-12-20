/**
 * حارس لبنود تقرير 6 ديسمبر (AUDIT-2026-12-06-MASTER-AR.md) §2 و§3.2.
 * كل اختبار يثبت أن الإصلاح موجود في الكود، لا أن التقرير قاله.
 */
import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const root = process.cwd();
const read = (rel: string) => readFileSync(join(root, rel), "utf-8");

describe("§2.1 إتمام الدرس مرة واحدة", () => {
  it("الجواهر والأحداث تُمنح عبر claimLessonCompletionReward فقط", () => {
    const src = read("src/components/lesson/lesson-client.tsx");
    expect(src).toContain("claimLessonCompletionReward(lesson.id)");
    // لا تستدعي addGems مباشرة خارج الحارس
    const direct = src.split("\n").filter((l) => /addGems\(/.test(l) && !/GEM_REWARDS/.test(l));
    expect(direct).toEqual([]);
  });
});

describe("§2.2 لا انتقال قسري بعد الإتمام", () => {
  it("لا عدّاد تلقائي ولا router.push مؤقّت في مكوّن الدرس", () => {
    const src = read("src/components/lesson/lesson-client.tsx");
    expect(src).not.toMatch(/setAutoCount\(/);
    expect(src).not.toMatch(/autoCount\s*<=\s*0/);
  });
});

describe("§2.3 خطوة الإنتاج الشفهي لا تظهر فارغة", () => {
  it("القسم يُخفى عند غياب المهام", async () => {
    const {visibleSectionIds} = await import("@/lib/session/visible-sections");
    const base = {level: "A1", reviewAvailable: false, hasMediation: false, hasInteraction: false,
      hasWortschatz: false, hasLandeskunde: false, hasRelatedResources: false} as const;
    expect(visibleSectionIds({...base, hasOralProduction: false})).not.toContain("oral-production");
    expect(visibleSectionIds({...base, hasOralProduction: true})).toContain("oral-production");
  });
});

describe("§2.4 التركيز ينتقل إلى عنوان الخطوة", () => {
  it("عنوان الخطوة قابل للتركيز ويُركَّز عند تغيّر القسم", () => {
    const src = read("src/components/lesson/lesson-client.tsx");
    expect(src).toMatch(/ref=\{stepHeadingRef\}\s+tabIndex=\{-1\}/);
    expect(src).toMatch(/stepHeadingRef\.current\?\.focus\(\{ preventScroll: true \}\)/);
  });
});

describe("§3.2 جدول الأفعال الشاذة لا يُكرَّر كاملاً في كل درس", () => {
  it("قسم verben في الدرس يحيل إلى /verben ولا يضمّن الجدول", () => {
    const src = read("src/components/lesson/lesson-section-body.tsx");
    expect(src).not.toMatch(/<StarkeVerbenTable/);
    expect(src).toContain('href="/verben"');
  });
});

describe("§2.5 ترتيب الأقسام: قرار موثَّق لا تغيير", () => {
  it("الترتيب الحالي مطابق لـ stages.ts (المراجعة قبل التمهيد، والتقييم قبل التثبيت)", async () => {
    const {LESSON_SECTIONS} = await import("@/components/lesson/lesson-sections");
    const ids = LESSON_SECTIONS.map((s) => s.id);
    expect(ids.indexOf("review")).toBeLessThan(ids.indexOf("einfuehrung"));
    expect(ids.indexOf("minitest")).toBeLessThan(ids.indexOf("fehler"));
  });
});
