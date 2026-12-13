import { expect, test } from "@playwright/test";

/**
 * W1-4: الاختبار الطويل (الأسبوعي: 50 دقيقة) يحفظ إجاباته في المتصفح،
 * فإعادة تحميل الصفحة لا تُسقطها. وهذا هو الإصلاح المعتمد لقرار المالك.
 */
test("الاختبار الأسبوعي: الإجابة تبقى بعد إعادة التحميل", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (e) => pageErrors.push(e.message));

  await page.goto("/tests/weekly", { waitUntil: "networkidle" });
  const firstGroup = page.getByRole("radiogroup").first();
  await expect(firstGroup).toBeVisible({ timeout: 15000 });
  const choice = firstGroup.getByRole("radio").nth(1);
  await choice.click();
  await expect(choice).toBeChecked();
  await page.waitForTimeout(300); // الحفظ يتم بعد التصيير مباشرة

  await page.reload({ waitUntil: "networkidle" });
  // W1-4: قبل الاستعادة يُسأل المتعلم «متابعة الاختبار؟» — نختار المتابعة
  const resume = page.getByRole("button", { name: "متابعة الاختبار" });
  await expect(resume).toBeVisible({ timeout: 15000 });
  await resume.click();
  const restoredGroup = page.getByRole("radiogroup").first();
  await expect(restoredGroup).toBeVisible({ timeout: 15000 });
  await expect(restoredGroup.getByRole("radio").nth(1)).toBeChecked();

  expect(pageErrors, "أخطاء JavaScript في الصفحة").toEqual([]);
});

test("اختبار الوحدة القصير (10 دقائق) لا يحفظ تقدّماً", async ({ page }) => {
  await page.goto("/tests/unit/a1-03", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const radios = page.getByRole("radiogroup").first().getByRole("radio");
  if (await radios.first().isVisible().catch(() => false)) {
    await radios.nth(1).click();
    await page.waitForTimeout(300);
  }
  const keys = await page.evaluate(() =>
    Object.keys(window.localStorage).filter((k) => k.startsWith("dp:test-run:")),
  );
  expect(keys.length).toBe(0);
});
