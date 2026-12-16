/**
 * اختبارات E2E لنماذج الامتحان التدريبية A1–B1 ولوحة محاكاة Goethe.
 * يغطي البند المفتوح: «فحص امتحانات المحاكاة A1–B1 في المتصفح».
 *
 * يتحقق من:
 *  1) كل ملفات الصوت التي يشير إليها النموذج تُرجع 200 ومحتواها MP3 صالح.
 *  2) مسار الاستماع: الزر يعمل، العدّاد ينقص، وأسئلة الجزء لا تُفعَّل قبل الاستماع.
 *  3) المسار الكامل (استماع → قراءة → كتابة → تحدث → نتيجة) بلا أخطاء صفحة.
 *  4) لوحة /tests/mock لكل مستوى + الوضع التكيفي.
 */
import {test, expect, type Page} from "@playwright/test";

/**
 * ملفات الصوت الرئيسية لكل مستوى — مطابقة لـ `A1_MAIN_AUDIO_FILES` و`A2_MAIN_AUDIO_FILES`
 * و`LEVEL_AUDIO_FILES` في `src/data/exams/level-audio.ts`، ويحرس التطابقَ حارسُ الوحدة
 * `level-audio.test.ts` (المكوّن نفسه لم يبقَ فيه جدول ملفات).
 */
const AUDIO_FILES: Record<string, string[]> = {
  A1: ["hoeren-a1-t1.mp3", "hoeren-a1-t2.mp3", "hoeren-a1-t3.mp3"],
  A2: ["hoeren-a2-t1.mp3", "hoeren-a2-t2.mp3", "hoeren-a2-t3-g1.mp3", "hoeren-a2-t3-g2.mp3", "hoeren-a2-t3-g3.mp3", "hoeren-a2-t3-g4.mp3", "hoeren-a2-t3-g5.mp3", "hoeren-a2-t4.mp3"],
  B1: [
    "hoeren-b1-t1-1.mp3",
    "hoeren-b1-t1-2.mp3",
    "hoeren-b1-t1-3.mp3",
    "hoeren-b1-t1-4.mp3",
    "hoeren-b1-t1-5.mp3",
    "hoeren-b1-t2-g1.mp3",
    "hoeren-b1-t2-g2.mp3",
    "hoeren-b1-t2-g3.mp3",
    "hoeren-b1-t2-g4.mp3",
    "hoeren-b1-t2-g5.mp3",
    "hoeren-b1-t3.mp3",
    "hoeren-b1-t4-a.mp3",
    "hoeren-b1-t4-b.mp3",
  ],
};

const EXAM_LEVELS = [
  {level: "A1", path: "/tests/a1-exam", dir: "exam-a1"},
  {level: "A2", path: "/tests/a2-exam", dir: "exam-a2"},
  {level: "B1", path: "/tests/b1-exam", dir: "exam-b1"},
] as const;

/**
 * يُسرّع تشغيل أي عنصر صوت تنشئه الصفحة (8×) — حتى تنتهي المقاطع الطويلة
 * (الجزء 1 ~20-28 ثانية) بسرعة ويُختبر منطق «فتح الأسئلة بعد الاستماع» فعلياً.
 */
async function fastAudio(page: Page) {
  await page.addInitScript(() => {
    const Orig = window.Audio as unknown as new (src?: string) => HTMLAudioElement;
    const Patched = function (...args: unknown[]) {
      const el = new Orig(...(args as [string?]));
      el.playbackRate = 8;
      return el;
    };
    (window as unknown as {Audio: unknown}).Audio = Patched as unknown as typeof Audio;
  });
}

/** يجمع كل أخطاء الصفحة والطلبات الفاشلة على مسارات الصوت */
function watchPage(page: Page) {
  const pageErrors: string[] = [];
  const failedAudio: string[] = [];
  page.on("pageerror", (e) => pageErrors.push(e.message));
  page.on("response", (r) => {
    const url = r.url();
    if (url.includes("/audio/") && r.status() >= 400) failedAudio.push(`${r.status()} ${url}`);
  });
  return {pageErrors, failedAudio};
}

/**
 * أول زر إجابة داخل الجزء الأول من الاستماع — يعمل مع كل أنواع الأسئلة
 * (اختيار من متعدد في A1/A2، وRichtig/Falsch في B1)، ويستبعد أزرار الصوت نفسها.
 */
function firstPartAnswer(page: Page) {
  return page
    .locator("div.rounded-2xl")
    .filter({has: page.locator("[data-audio-mode]")})
    .first()
    .locator("button:not([data-testid])")
    .first();
}

const isMp3 = (body: Buffer) =>
  body.length > 2000 &&
  (body.subarray(0, 3).toString("latin1") === "ID3" || (body[0] === 0xff && (body[1] & 0xe0) === 0xe0));

for (const {level, path, dir} of EXAM_LEVELS) {
  test(`${level}: كل ملفات صوت الاستماع موجودة و MP3 صالح`, async ({request}) => {
    for (const file of AUDIO_FILES[level]) {
      const res = await request.get(`/audio/${dir}/${file}`);
      expect(res.status(), `${dir}/${file}`).toBe(200);
      expect(isMp3(await res.body()), `${dir}/${file} ليس MP3 صالحاً`).toBe(true);
    }
  });

  test(`${level}: الاستماع يُشغَّل ويفتح الأسئلة بلا طلبات صوت فاشلة`, async ({page}) => {
    const {pageErrors, failedAudio} = watchPage(page);
    await fastAudio(page);
    await page.goto(path);

    await expect(page.getByRole("heading", {level: 1})).toContainText(`نموذج تدريبي — ${level}`);
    await page.getByRole("button", {name: "ابدأ الاستماع"}).click();

    // الجزء 1 ظاهر (عناوين الأجزاء تختلف بين المستويات)
    await expect(page.getByRole("heading", {name: /الجزء 1 —/})).toBeVisible();

    // قبل الاستماع: أزرار الإجابة معطّلة (لا يمكن الغش قبل السماع)
    const firstAns = firstPartAnswer(page);
    await expect(firstAns).toBeDisabled();

    // تشغيل الجزء 1 (يُسمح بمرتين) — ينتهي بتشغيل ملف واحد
    const playBtn = page.getByRole("button", {name: "▶ استمع"}).first();
    await playBtn.click();
    await expect(page.getByText(/المتبقي من التشغيل: 1 من 2/).first()).toBeVisible({timeout: 10_000});

    // بعد انتهاء التشغيل تُفعَّل الأسئلة
    await expect(firstAns).toBeEnabled({timeout: 20_000});
    await firstAns.click();

    // الانتقال للقراءة ثم الكتابة
    await page.getByRole("button", {name: "إلى القراءة"}).click();
    await expect(page.getByRole("button", {name: "إلى الكتابة"})).toBeVisible();
    await page.getByRole("button", {name: "إلى الكتابة"}).click();
    await expect(page.getByRole("button", {name: "إلى التحدث"})).toBeVisible();

    expect(failedAudio, "طلبات صوت فاشلة").toEqual([]);
    expect(pageErrors, "أخطاء JavaScript في الصفحة").toEqual([]);
  });
}

test("A1: المسار الكامل حتى شاشة النتيجة ثم إعادة النموذج", async ({page}) => {
  const {pageErrors, failedAudio} = watchPage(page);
  await fastAudio(page);
  await page.goto("/tests/a1-exam");
  await page.getByRole("button", {name: "ابدأ الاستماع"}).click();

  // استماع: شغّل الجزء 1 وانتظر تفعيل أسئلته، ثم أجب
  await page.getByRole("button", {name: "▶ استمع"}).first().click();
  const r1 = firstPartAnswer(page);
  await expect(r1).toBeEnabled({timeout: 20_000});
  await r1.click();
  await page.getByRole("button", {name: "إلى القراءة"}).click();

  // قراءة: أجب على أول سؤال (اختيار من متعدد) إن وُجد
  const firstOption = page.locator('[role="radiogroup"] button, [role="radio"]').first();
  if (await firstOption.isVisible().catch(() => false)) await firstOption.click();
  await page.getByRole("button", {name: "إلى الكتابة"}).click();

  // كتابة: املأ المهمة الأولى
  await page.locator("textarea").first().fill("Liebe Anna, ich lade dich zu meiner Party ein. Viele Grüße, Karim");
  await page.getByRole("button", {name: "إلى التحدث"}).click();

  // تحدث: مرّ على كل الجولات حتى «إنهاء التحدث»، مع الاستماع لتسجيل الشريك مرة واحدة
  await expect(page.getByText(/الجزء 1 من 3/)).toBeVisible();
  await page.getByRole("button", {name: "🔊 استمع لشريكك"}).first().click();
  for (let i = 0; i < 30; i++) {
    const done = page.getByRole("button", {name: "إنهاء التحدث"});
    if (await done.isVisible().catch(() => false)) {
      await done.click();
      break;
    }
    const reveal = page.getByRole("button", {name: "أظهر العبارة النموذجية"});
    if (await reveal.isVisible().catch(() => false)) {
      await reveal.click();
      await page.waitForTimeout(60);
      continue;
    }
    const nextTurn = page.getByRole("button", {name: /الجملة التالية|الجزء التالي/}).first();
    if (await nextTurn.isVisible().catch(() => false)) {
      await nextTurn.click();
      await page.waitForTimeout(60);
      continue;
    }
    break;
  }

  // النتيجة (شاشة النموذج نفسها) — الصفّان يحملان اسم المكوّن الألماني أيضاً
  await expect(page.getByRole("heading", {name: "النتيجة"})).toBeVisible({timeout: 15_000});
  await expect(page.getByText(/الاستماع \(Hören\): \d+ من \d+/)).toBeVisible();
  await expect(page.getByText(/القراءة \(Lesen\): \d+ من \d+/)).toBeVisible();

  // صدق الشاشة: النقاط الرسمية · قيمة السؤال الدقيقة · حدّ النجاح صريحاً ·
  // (صدق الشاشة) سقف النقاط وحدّ النجاح معلنان؛ عدد الأسئلة مطابق للرسمي فلا تحويل
  const official = page.getByTestId("official-summary");
  await expect(official).toBeVisible();
  await expect(official).toContainText(/النقاط الرسمية: \d+ من 25/);
  await expect(official).toContainText("≈ 1.67");
  await expect(official).toContainText("النجاح الرسمي: 60 من 100");
  // A1 بالبنية الرسمية (15 سؤالاً لكل جزء): لا تحويل تناسبي، فلا تظهر ملاحظة «عدد أسئلتنا … مقابل»
  await expect(official).not.toContainText(/عدد أسئلتنا \d+ مقابل/);
  await expect(official).toContainText("محاكاة تدريبية لا امتحان رسمي");

  // مراجعة الأدلة (الدفعة 117): كل سؤالٍ يعرض جوابَه والصحيح وشاهدَه الألماني —
  // فكانت 414 شاهداً مكتوبةً في البيانات ولا تُعرض في أي مسار
  const review = page.getByTestId("exam-review");
  await expect(review).toBeVisible();
  await expect(review).toContainText("مراجعة الأدلة");
  await expect(page.getByTestId("exam-review-item").first()).toBeVisible();
  const evidence = page.getByTestId("exam-review-evidence").first();
  await expect(evidence).toBeVisible();
  // الشاهد اقتباسٌ ألماني حقيقي (القاعدة نفسها المستعملة في حارس البيانات)
  await expect(evidence).toContainText(/[A-Za-zÄÖÜäöüß]{3,}/);

  // إعادة النموذج تعود للمقدمة
  await page.getByRole("button", {name: "إعادة النموذج"}).click();
  await expect(page.getByRole("button", {name: "ابدأ الاستماع"})).toBeVisible();

  expect(failedAudio, "طلبات صوت فاشلة").toEqual([]);
  expect(pageErrors, "أخطاء JavaScript في الصفحة").toEqual([]);
});

test("النموذج الثالث: النماذج الثلاثة مسجّلة بالكامل من مجلّد m3", async ({page}) => {
  const m3Reqs: {file: string; status: number}[] = [];
  page.on("response", (r) => {
    // ملفات الصوت فقط (الصفحة تحمّل صوراً من المجلّد نفسه)
    if (r.url().includes("/m3/") && /\.mp3(\?|$)/.test(r.url())) m3Reqs.push({file: r.url().split("/").pop() ?? "", status: r.status()});
  });
  await fastAudio(page);
  // المتصفح يطلب الملف الواحد على دفعات (Range) فنعدّ الملفات المتميّزة لا الاستجابات
  const distinctFiles = () => [...new Set(m3Reqs.map((r) => r.file))];

  // ── A1-3: مسجّل بالكامل — الإعلان يذكر 18 مقطعاً، والجزء 3 (الرسائل الهاتفية) يطلب مقاطعه الخمسة ──
  await page.goto("/tests/a1-exam");
  await page.getByRole("button", {name: "النموذج 3 (مسجّل بالكامل)"}).click();
  await expect(page.getByText(/18 مقطعاً/)).toBeVisible();
  await page.getByRole("button", {name: "ابدأ الاستماع"}).click();
  await page.locator("[data-audio-mode]").nth(2).getByRole("button", {name: /استمع/}).first().click();
  await expect.poll(() => distinctFiles().length, {timeout: 20_000}).toBe(5);
  expect(distinctFiles()).toEqual([
    "hoeren-t3.mp3",
    "hoeren-t3-n1.mp3",
    "hoeren-t3-n2.mp3",
    "hoeren-t3-n3.mp3",
    "hoeren-t3-n4.mp3",
  ]);
  // 206 نجاح النطاق أيضاً (المتصفح يطلب أجزاء من الملف)
  expect(m3Reqs.every((r) => r.status === 200 || r.status === 206), "طلب صوت فاشل").toBe(true);

  // ── A2-3: مسجّل بالكامل — الإعلان يذكر 8 مقاطع (ملف لكل مقطع) والجزء 2 يطلب ملفه ──
  await page.goto("/tests/a2-exam");
  await page.getByRole("button", {name: "النموذج 3 (مسجّل بالكامل)"}).click();
  await expect(page.getByText(/8 مقاطع/)).toBeVisible();
  const t2Before = distinctFiles().length;
  await page.getByRole("button", {name: "ابدأ الاستماع"}).click();
  await page.locator("[data-audio-mode]").nth(1).getByRole("button", {name: /استمع/}).first().click();
  await expect.poll(() => distinctFiles().length, {timeout: 20_000}).toBe(t2Before + 1);
  expect(distinctFiles().slice(-1)).toEqual(["hoeren-a2-t2.mp3"]);

  // ── B1-3: مسجّل بالكامل — 13 مقطعاً، والجزء 2 يطلب حواراته الخمسة (ملف لكل حوار) ──
  await page.goto("/tests/b1-exam");
  await page.getByRole("button", {name: "النموذج 3 (مسجّل بالكامل)"}).click();
  await expect(page.getByText(/13 مقطعاً/)).toBeVisible();
  const b1T2Before = distinctFiles().length;
  await page.getByRole("button", {name: "ابدأ الاستماع"}).click();
  await page.locator("[data-audio-mode]").nth(1).getByRole("button", {name: /استمع/}).first().click();
  await expect.poll(() => distinctFiles().length, {timeout: 20_000}).toBe(b1T2Before + 5);
  expect(distinctFiles().slice(-5)).toEqual([
    "hoeren-b1-t2-g1.mp3",
    "hoeren-b1-t2-g2.mp3",
    "hoeren-b1-t2-g3.mp3",
    "hoeren-b1-t2-g4.mp3",
    "hoeren-b1-t2-g5.mp3",
  ]);
});

test("اختبار المستوى التدريبي: لوحة المستويات والتبديل", async ({page}) => {
  const {pageErrors} = watchPage(page);

  await page.goto("/tests/mock?level=A1");
  await expect(page.getByRole("heading", {level: 1})).toContainText("اختبار تدريبي للمستوى A1");
  await expect(page.getByText(/اختبار مستوى A1/).first()).toBeVisible({timeout: 15_000});

  // تبديل المستوى عبر الرابط
  await page.getByRole("link", {name: /^B1 ·/}).click();
  await expect(page.getByRole("heading", {level: 1})).toContainText("اختبار تدريبي للمستوى B1");
  await expect(page.getByText(/اختبار مستوى B1/).first()).toBeVisible({timeout: 15_000});

  expect(pageErrors, "أخطاء JavaScript في الصفحة").toEqual([]);
});

test("محاكاة Goethe: الإجابة والتسليم يظهران لوحة النتيجة", async ({page}) => {
  const {pageErrors} = watchPage(page);
  await page.goto("/tests/mock?level=A1");
  await expect(page.getByText(/اختبار مستوى A1/).first()).toBeVisible({timeout: 15_000});

  // امضِ على كل الأسئلة: اختر خياراً إن وُجد، وإلا اكتب نصاً، ثم «التالي»
  for (let i = 0; i < 40; i++) {
    const submit = page.getByRole("button", {name: /تسليم الاختبار/});
    if (await submit.isVisible().catch(() => false)) {
      await submit.click();
      break;
    }
    const radio = page.getByRole("radio").first();
    if (await radio.isVisible().catch(() => false)) {
      await radio.click();
    } else {
      const writing = page.getByLabel("إجابتك الكتابية");
      if (await writing.isVisible().catch(() => false)) {
        await writing.fill("Ich schreibe eine kurze Antwort auf Deutsch.");
      }
    }
    const next = page.getByRole("button", {name: /^(التالي|القسم التالي)/}).first();
    if (await next.isVisible().catch(() => false)) {
      await next.click();
      await page.waitForTimeout(40);
    } else {
      break;
    }
  }

  // لوحة النتيجة
  await expect(page.getByText(/نتيجة عينة أسئلة تدريب مستوى/)).toBeVisible({timeout: 15_000});
  await expect(page.getByText("النتائج حسب المهارة")).toBeVisible();
  await expect(page.getByText(/الزمن المستخدم/)).toBeVisible();
  expect(pageErrors, "أخطاء JavaScript في الصفحة").toEqual([]);
});
