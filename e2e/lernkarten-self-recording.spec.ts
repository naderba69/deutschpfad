import { expect, test } from "@playwright/test";
import { seedLessonCompletions } from "./helpers/session-gate";

/**
 * ب10 — فحص المتصفح لزر «سجّل نطقك واستمع لنفسك» على بطاقات النطق.
 * الحارس النصي وحده لا يثبت التخطيط؛ هذا الاختبار يفتح قسم البطاقات في درس فعلي
 * (a1-14) ويتحقق من: ظهور الزر داخل منطقة العرض، وفتح لوحة التسجيل عند النقر.
 */
test("ب10: بطاقات النطق تعرض زر التسجيل الذاتي وتفتح لوحة التسجيل", async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem("lesson-step:a1-14"));
  await page.goto("/lesson/a1-14");
  await seedLessonCompletions(page, "a1-14");
  await page.getByRole("button", { name: "عرض الكل" }).click();

  const section = page.locator("#lesson-section-lernkarten");
  await section.scrollIntoViewIfNeeded();

  // الاسم يتغيّر بعد النقر (من «سجّل نطقك…» إلى «إخفاء التسجيل»)، فنطابق الحالتين معاً.
  const selfRecord = section
    .locator("button[aria-expanded]", { hasText: /سجّل نطقك واستمع لنفسك|إخفاء التسجيل/ })
    .first();
  await expect(selfRecord).toBeVisible();
  await expect(selfRecord).toHaveText("سجّل نطقك واستمع لنفسك");

  const box = await selfRecord.boundingBox();
  const viewport = page.viewportSize();
  expect(box, "زر التسجيل الذاتي يجب أن يكون له مستطيل مرئي").not.toBeNull();
  expect(box!.x, "الزر لا يخرج من الحافة اليسرى").toBeGreaterThanOrEqual(0);
  expect(
    box!.x + box!.width,
    "الزر لا يخرج من الحافة اليمنى",
  ).toBeLessThanOrEqual((viewport?.width ?? 1280) + 1);

  await selfRecord.click();
  await expect(selfRecord).toHaveAttribute("aria-expanded", "true");
  await expect(selfRecord).toHaveText("− إخفاء التسجيل");
});
