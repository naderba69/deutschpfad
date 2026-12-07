/**
 * اختبار E2E: الإجابة الصحيحة في الاختيار من متعدد لا تُكشف بعد الخطأ الأول.
 *
 * القاعدة (قرار المالك): بعد الخطأ الأول لا تظهر الإجابة الصحيحة (لا سطر
 * «الإجابة الصحيحة» ولا تلوين أخضر). تظهر بعد الخطأ الثاني، أو عند طلب الحل.
 *
 * لا نفترض ترتيب الخيارات ولا الإجابة الصحيحة: نجرّب الخيارات بالتتابع
 * ونتحقق من القاعدة عند كل خطأ. بعد 3 أخطاء متتالية يظهر وضع عدم الإحباط
 * ويعرض «الحل:» بدل «الإجابة الصحيحة:» (سلوك قائم، لم يُغيَّر).
 */
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 800 } });

test("الاختيار من متعدد: لا كشف للإجابة الصحيحة بعد الخطأ الأول", async ({ page }) => {
  // الكشف: سطر «الإجابة الصحيحة:» (الخطأ الثاني) أو «الحل:» (وضع عدم الإحباط بعد 3 أخطاء متتالية)
  const revealed = async () =>
    (await page.getByText("الإجابة الصحيحة:", { exact: false }).isVisible().catch(() => false)) ||
    (await page.getByText("الحل:", { exact: false }).isVisible().catch(() => false));
  const correct = () => page.getByText("إجابة صحيحة!");
  // زر المحاولة: «حاول مجدداً» عادةً، و«جرّب مجدداً» في وضع عدم الإحباط
  const retry = () => page.getByRole("button", { name: /حاول مجدداً|جرّب مجدداً/ });

  let sawSecondWrong = false;

  for (let start = 0; start < 4; start++) {
    await page.goto("/dashboard/five-minutes");
    const group = page.getByRole("radiogroup").first();
    await expect(group.getByRole("radio").first()).toBeVisible({ timeout: 20_000 });
    const radios = group.getByRole("radio");
    const count = await radios.count();
    if (start >= count) break;

    let wrongs = 0;
    for (let step = 0; step < count; step++) {
      const k = (start + step) % count;
      await radios.nth(k).click();
      await page.waitForTimeout(150);

      if (await correct().isVisible().catch(() => false)) break;

      wrongs++;
      // القاعدة: الكشف يبدأ مع الخطأ الثاني فقط
      const isRevealed = await revealed();
      expect(isRevealed, `الخطأ رقم ${wrongs}: الإجابة الصحيحة يجب أن تكون ${wrongs >= 2 ? "ظاهرة" : "مخفية"}`).toBe(wrongs >= 2);
      if (wrongs >= 2) sawSecondWrong = true;

      await retry().click();
      await page.waitForTimeout(100);
    }
  }

  expect(sawSecondWrong, "لم يُختبر الخطأ الثاني في أي ترتيب").toBe(true);
});
