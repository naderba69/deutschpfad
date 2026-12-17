import {expect, test} from "@playwright/test";

/**
 * ملخص الحصة بالبنية الثابتة ٣ / ٢ / ١ (docs/PATH-DESIGN-A1-01-AR.md، القسم 4).
 * يتحقق من أن الخانات الثلاث تظهر بعددها الأقصى، وأن لا يتجاوز أي منها الحد.
 */
test("ملخص A1-01 يعرض خانات ٣ / ٢ / ١ بحدودها", async ({page}) => {
  await page.goto("/lesson/a1-01", {waitUntil: "domcontentloaded"});
  await expect(page.getByText("ملخص الدرس — كل ما تعلمته").first()).toBeVisible();
  const learned = page.getByRole("heading", {name: /ما تعلمته \(\d+ من 3\)/});
  const mistakes = page.getByRole("heading", {name: /نقائص تجنّبها \(\d+ من 2\)/});
  const trick = page.getByRole("heading", {name: /تريك للحفظ \(\d+ من 1\)/});
  await expect(learned).toBeVisible();
  await expect(mistakes).toBeVisible();
  await expect(trick).toBeVisible();
  const count = async (h: ReturnType<typeof page.getByRole>) => {
    const t = (await h.first().textContent()) ?? "";
    return Number(t.match(/\((\d+) من/)?.[1] ?? "NaN");
  };
  expect(await count(learned)).toBeLessThanOrEqual(3);
  expect(await count(mistakes)).toBeLessThanOrEqual(2);
  expect(await count(trick)).toBeLessThanOrEqual(1);
});

test("ملخص A1-01 يحتفظ بالتفاصيل الكاملة: القواعد والمفردات والثقافة", async ({page}) => {
  await page.goto("/lesson/a1-01", {waitUntil: "domcontentloaded"});
  await expect(page.getByText("تفاصيل الدرس الكاملة").first()).toBeVisible();
  await expect(page.getByRole("heading", {name: "القواعد الأساسية"})).toBeVisible();
  await expect(page.getByRole("heading", {name: /مفردات الدرس \(\d+\)/})).toBeVisible();
  await expect(page.getByRole("heading", {name: "التريكات والحيل للحفظ"})).toBeVisible();
});
