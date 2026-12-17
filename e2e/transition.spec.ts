/**
 * اختبارات E2E للانتقال التسلسلي — الإصلاح الجوهري:
 * 1) «إنهاء الدرس» يسجّل الإكمال ويعرض «الدرس التالي» دون انتقال تلقائي
 * 2) وضع الخطوات: لا يمكن القفز لقسم لم يُفتح بعد (تسلسل صارم)
 */
import { test, expect } from "@playwright/test";

import { LESSON_META } from "@/data/lessons/meta";
import { seedLessonCompletions } from "./helpers/session-gate";

test("«إنهاء الدرس» يعرض «الدرس التالي» دون انتقال تلقائي", async ({ page }) => {
  await page.goto("/lesson/a1-01");
  // بيانات نظيفة
  await page.evaluate(async () => {
    try {
        const dbs = await indexedDB.databases();
        for (const db of dbs) {
          const dbName = db.name;
            if (dbName) {
              await new Promise<void>((res) => {
                const req = indexedDB.deleteDatabase(dbName);
                req.onsuccess = () => res();
                req.onerror = () => res();
                req.onblocked = () => res();
              });
            }
        }
      } catch {}
    localStorage.clear();
  });
  await page.reload();
  await page.waitForTimeout(1500);
  await seedLessonCompletions(page, "a1-01");

  // المرور عبر مراحل التدفق حتى الوصول لزر «إنهاء الدرس»
  let reachedFinish = false;
  for (let i = 0; i < 20; i++) {
    if (await page.getByRole("button", { name: "إنهاء الدرس", exact: true }).first().isVisible().catch(() => false)) {
      reachedFinish = true;
      break;
    }
    const nextBtn = page.getByRole("button", { name: /^التالي:/ }).first();
    if (await nextBtn.isVisible().catch(() => false)) {
      await nextBtn.click().catch(() => {});
      await page.waitForTimeout(350);
    } else {
      const alt = page.getByRole("button", { name: /تابع|الرد التالي/ }).first();
      if (await alt.isVisible().catch(() => false)) { await alt.click().catch(() => {}); await page.waitForTimeout(350); }
      else break;
    }
  }
  expect(reachedFinish, "يجب الوصول لزر «إنهاء الدرس»").toBe(true);

  // الضغط — يُسجَّل الإكمال ويظهر رابط «الدرس التالي» بضغطة صريحة
  await page.getByRole("button", { name: "إنهاء الدرس", exact: true }).first().click();
  await expect(page.getByText("أتممت هذا الدرس").first()).toBeVisible({ timeout: 6000 });
  await expect(page.getByRole("link", { name: "الدرس التالي", exact: true }).first()).toBeVisible({ timeout: 6000 });

  // لا انتقال تلقائي: الصفحة تبقى على الدرس الحالي
  await page.waitForTimeout(4000);
  expect(page.url()).toContain("/lesson/a1-01");

  // الرابط يقود للدرس التالي حسب ترتيب الفهرس (a1-01 → a1-01b)
  const idx = LESSON_META.findIndex((l) => l.id === "a1-01");
  const nextId = LESSON_META[idx + 1].id;
  await page.getByRole("link", { name: "الدرس التالي", exact: true }).first().click();
  await page.waitForURL(new RegExp(`/lesson/${nextId}`), { timeout: 8000 });
});

test("وضع الخطوات: تسلسل صارم — يبدأ من الخطوة 1 ولا يظهر «إنهاء الدرس» مبكراً", async ({ page }) => {
  await page.goto("/lesson/a1-01");
  await page.evaluate(async () => {
    try {
        const dbs = await indexedDB.databases();
        for (const db of dbs) {
          const dbName = db.name;
            if (dbName) {
              await new Promise<void>((res) => {
                const req = indexedDB.deleteDatabase(dbName);
                req.onsuccess = () => res();
                req.onerror = () => res();
                req.onblocked = () => res();
              });
            }
        }
      } catch {}
    localStorage.clear();
  });
  await page.reload();
  await page.waitForTimeout(1500);

  // نبدأ من الخطوة 1: الأهداف ظاهرة، والزر السفلي «التالي:» وليس «إنهاء الدرس»
  await expect(page.getByText("الأهداف التعليمية", { exact: false }).first()).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole("button", { name: /^التالي:/ }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "إنهاء الدرس", exact: true }).first()).not.toBeVisible();
});
