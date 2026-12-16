/**
 * يتحقق أن كل نموذج تدريبي (A1 / A2 / B1) يعرض للمتعلم ملاحظة أنه تدريب داخلي
 * وليس امتحاناً رسمياً، قبل أي محتوى آخر.
 */
import { test, expect } from "@playwright/test";

for (const path of ["/tests/a1-exam", "/tests/a2-exam", "/tests/b1-exam"]) {
  test(`الملاحظة تظهر في ${path}`, async ({ page }) => {
    await page.goto(path);
    const note = page.getByRole("note");
    await expect(note).toBeVisible();
    await expect(note).toContainText("ليست نسخة رسمية من الامتحان");
    await expect(note).toContainText("لا تمنح شهادة ولا تقديراً رسمياً");
  });
}
