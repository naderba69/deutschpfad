/**
 * G-05 — اختبار المتصفح لقسم «التفصيل حسب المستوى» في لوحة المؤشرات.
 * نزرع أحداث تمارين معروفة في IndexedDB على الجهاز (بلا حساب ولا خادم)،
 * ثم نتحقق أن الصفحة تعرض الأرقام المحسوبة بالضبط.
 */
import { test, expect, type Page } from "@playwright/test";

async function seedExerciseEvents(page: Page): Promise<void> {
  const base = Date.now() - 60_000;
  const events = [
    // A1: قواعد 3 صحيحة من 4 (تمرين اختيار من متعدد)
    ...[true, true, true, false].map((correct, i) => ({
      type: "exercise-result",
      ts: base + i,
      exerciseId: `e2e-a1-${i}`,
      exerciseType: "multiple-choice",
      correct,
      points: correct ? 1 : 0,
      lessonId: "a1-01",
    })),
    // B1: مفردات 1 من 1 (مطابقة)
    {
      type: "exercise-result",
      ts: base + 10,
      exerciseId: "e2e-b1-0",
      exerciseType: "matching",
      correct: true,
      points: 1,
      lessonId: "b1-03",
    },
    // بلا مستوى (لا معرّف درس): قراءة 0 من 1
    {
      type: "exercise-result",
      ts: base + 20,
      exerciseId: "e2e-none-0",
      exerciseType: "true-false",
      correct: false,
      points: 0,
    },
  ];

  await page.evaluate(
    async (rows) => {
      for (let attempt = 0; attempt < 30; attempt++) {
        const ok = await new Promise<boolean>((resolve) => {
          const req = indexedDB.open("deutschpfad");
          req.onerror = () => resolve(false);
          req.onsuccess = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains("events")) {
              db.close();
              resolve(false);
              return;
            }
            const tx = db.transaction("events", "readwrite");
            const store = tx.objectStore("events");
            for (const row of rows) store.add(row);
            tx.oncomplete = () => {
              db.close();
              resolve(true);
            };
            tx.onerror = () => {
              db.close();
              resolve(false);
            };
          };
        });
        if (ok) return;
        await new Promise((r) => setTimeout(r, 300));
      }
      throw new Error("قاعدة الأحداث لم تُنشأ");
    },
    events,
  );
}

test("G-05: التفصيل حسب المستوى يعرض نسب الأحداث المحفوظة على الجهاز", async ({ page }) => {
  // أول زيارة تُنشئ قاعدة البيانات المحلية
  await page.goto("/dashboard/competencies");
  await seedExerciseEvents(page);
  await page.reload();

  // نحصر الفحص في بطاقة القسم، لأن «A1» و«B1» يظهران أيضاً في روابط الدروس.
  const card = page.locator(".rounded-2xl").filter({ hasText: "التفصيل حسب المستوى" }).first();
  await expect(card).toBeVisible();

  await expect(card.getByText("A1", { exact: true })).toBeVisible();
  await expect(card.getByText("القواعد: 3/4 (75%)")).toBeVisible();

  await expect(card.getByText("B1", { exact: true })).toBeVisible();
  await expect(card.getByText("المفردات: 1/1 (100%)")).toBeVisible();

  await expect(card.getByText("بدون مستوى محدد")).toBeVisible();
  await expect(card.getByText("القراءة: 0/1 (0%)")).toBeVisible();
});

test("G-05: خريطة المهارات عبر الدروس تعرض تفصيل كل درس على الجهاز", async ({ page }) => {
  await page.goto("/dashboard/competencies");
  await seedExerciseEvents(page);
  await page.reload();

  const map = page.getByTestId("skill-lesson-map");
  await expect(map).toBeVisible();

  // القواعد: الدرس a1-01 فيه 3 من 4، والدرس بلا معرّف فيه 0 من 1 في القراءة (ليس هنا)
  await map.locator("summary", { hasText: "القواعد" }).click();
  const grammarRow = map.getByRole("row").filter({ hasText: "a1-01" });
  await expect(grammarRow).toContainText("3/4");
  await expect(grammarRow).toContainText("75%");
  await expect(grammarRow).toContainText("A1");

  // المفردات: الدرس b1-03 فيه 1 من 1
  await map.locator("summary", { hasText: "المفردات" }).click();
  const vocabRow = map.getByRole("row").filter({ hasText: "b1-03" });
  await expect(vocabRow).toContainText("1/1");
  await expect(vocabRow).toContainText("100%");

  // القراءة: الإجابة بلا درس تظهر كعدد منفصل ولا تُنسب إلى درس
  await expect(map.locator("summary", { hasText: "القراءة" })).toContainText("بلا درس");
});
