/**
 * G-04 — ردّ المتعلم بنفسه في التفاعل والوساطة (على الجهاز فقط).
 * 1) التفاعل: يكتب المتعلم ردّه، يُحفظ حدث interaction-reply، ثم تظهر الخيارات
 * 2) الوساطة: يُحفظ نص الوساطة كحدث mediation-reply
 * 3) الحذف: يُزال الرد من الجهاز ولا يبقى له أثر في مخزن الأحداث
 * لا نفحص جودة الرد: الاختبار يتحقق من الحفظ والقراءة والحذف فقط.
 */
import { test, expect, type Page } from "@playwright/test";
import { seedLessonCompletions } from "./helpers/session-gate";

async function clearData(page: Page) {
  await page.evaluate(async () => {
    try {
      const dbs = await indexedDB.databases();
      for (const db of dbs) {
        if (db.name) {
          await new Promise<void>((res) => {
            const req = indexedDB.deleteDatabase(db.name as string);
            req.onsuccess = () => res();
            req.onerror = () => res();
            req.onblocked = () => res();
          });
        }
      }
    } catch {}
    localStorage.clear();
  });
}

/** يقرأ من IndexedDB كل أحداث الردود (نوع الحدث ونصه) */
async function readReplyEvents(page: Page): Promise<{ type: string; text: string; mode: string }[]> {
  return page.evaluate(
    () =>
      new Promise<{ type: string; text: string; mode: string }[]>((resolve) => {
        const req = indexedDB.open("deutschpfad");
        req.onerror = () => resolve([]);
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("events")) {
            db.close();
            resolve([]);
            return;
          }
          const all = db.transaction("events", "readonly").objectStore("events").getAll();
          all.onsuccess = () => {
            const rows = (all.result as { type: string; text?: string; mode?: string }[])
              .filter((e) => e.type === "interaction-reply" || e.type === "mediation-reply")
              .map((e) => ({ type: e.type, text: e.text ?? "", mode: e.mode ?? "" }));
            db.close();
            resolve(rows);
          };
          all.onerror = () => {
            db.close();
            resolve([]);
          };
        };
      }),
  );
}

async function openSection(page: Page, lessonId: string, sectionId: string) {
  await page.goto(`/lesson/${lessonId}`);
  await clearData(page);
  await page.reload();
  await page.waitForTimeout(1800);
  await seedLessonCompletions(page, lessonId);
  await page.goto(`/lesson/${lessonId}?section=${sectionId}`);
  await page.waitForTimeout(1200);
}

test("G-04: التفاعل يحفظ ردّ المتعلم ثم يعرض الخيارات، ويمكن حذفه", async ({ page }) => {
  await openSection(page, "a1-01", "interaction");

  const textarea = page.getByLabel(/اكتب ردّك بالألمانية أولاً/);
  await expect(textarea).toBeVisible({ timeout: 8000 });
  // الخيارات لا تظهر قبل الحفظ أو التخطي
  await expect(page.getByText("اختر الرد الأنسب في هذا السياق النصي:", { exact: false })).toHaveCount(0);

  const reply = "Hallo, ich heiße Lisa. Freut mich!";
  await textarea.fill(reply);
  await page.getByRole("button", { name: "احفظ ردّي على هذا الجهاز" }).click();
  await expect(page.getByRole("status").filter({ hasText: "حُفظ الرد" })).toBeVisible({ timeout: 6000 });

  // الحدث محفوظ بنوعه الصريح، مكتوباً لا منطوقاً
  await expect.poll(async () => (await readReplyEvents(page)).find((e) => e.text === reply)?.type).toBe("interaction-reply");
  const saved = (await readReplyEvents(page)).find((e) => e.text === reply);
  expect(saved?.mode).toBe("typed");

  // الرد يظهر في قائمة ردود المهمة، ثم تظهر الخيارات بعد الحفظ
  await expect(page.getByText(reply, { exact: true }).first()).toBeVisible();
  await expect(page.getByText("اختر الرد الأنسب في هذا السياق النصي:", { exact: false }).first()).toBeVisible({ timeout: 8000 });

  // الحذف يزيل الرد من الجهاز
  await page.getByRole("button", { name: "احذف هذا الرد من الجهاز" }).first().click();
  await expect.poll(async () => (await readReplyEvents(page)).some((e) => e.text === reply)).toBe(false);
});

test("G-04: الوساطة تحفظ نص المتعلم كحدث منفصل", async ({ page }) => {
  await openSection(page, "a1-01", "mediation");

  const textarea = page.getByLabel(/اكتب وساطتك/).first();
  await expect(textarea).toBeVisible({ timeout: 8000 });

  const text = "Der Termin ist morgen um neun Uhr im Büro.";
  await textarea.fill(text);
  await page.getByRole("button", { name: "احفظ ردّي على هذا الجهاز" }).first().click();
  await expect(page.getByRole("status").filter({ hasText: "حُفظ الرد" }).first()).toBeVisible({ timeout: 6000 });

  await expect.poll(async () => (await readReplyEvents(page)).find((e) => e.text === text)?.type).toBe("mediation-reply");
});
