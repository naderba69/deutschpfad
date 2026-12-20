# أدوات المستودع (scripts/)

أدوات تُشغَّل يدوياً — **ليست جزءاً من CI ولا من زمن تشغيل التطبيق**.
القاعدة المتّبعة هنا: يبقى في هذا المجلد ما **يعمل وقابل لإعادة التشغيل**،
ويُحذف كل ما كان تشخيصاً لمرة واحدة (نتائجه محفوظة في الوثائق أو في الكود).

## الأدوات الباقية

| الأداة | ما تفعله | التشغيل | الحالة |
|---|---|---|---|
| `curriculum-audit.mjs` | جرد المنهاج مقابل Goethe/CEFR (تغطية الدروس A1→B2) | `npm run audit:curriculum` | ✅ يعمل — مخرجات كاملة |
| `content-audit.mjs` | أخطاء ألمانية شائعة · ترجمات فارغة · خيارات MCQ مكرّرة | `npm run audit:content` | ✅ يعمل — النتيجة الحالية: 0 ملاحظة |
| `deep-lesson-audit.mjs` | فحص عميق لحقول كل درس (بنية + جودة) | `npm run audit:lessons` | ✅ يعمل |
| `lessons-inventory.mjs` | جرد بنيوي لكل درس (45 درساً) — عدد الأقسام والتمارين | `npm run audit:inventory` | ✅ يعمل |
| `dom-audit.mjs` | تدقيق DOM: تجاوز أفقي · تداخل · قصّ · خطوط صغيرة · أهداف لمس — 22 صفحة × مقاسين | `npm run audit:dom` (يحتاج خادماً على :3000) | ✅ يعمل — تحقّق 2026-10-13: 44 زيارة في 61 ثانية |
| `audio-signal-audit.py` | فكّ ترميز MP3 وفحص مدة الملف ومستوى الإشارة والصمت الطرفي والقصّ وفق حدود قابلة للضبط؛ لا يقيّم النطق أو طبيعية الصوت أو مطابقة التفريغ | `python3 scripts/audio-signal-audit.py public/audio/lessons/a1-03` (يتطلب ffmpeg) | فحص إشارة آلي مساعد، لا حكماً سمعياً أو لغوياً |
| `screenshots.mjs` | لقطات شاشة (3 مقاسات × الصفحات) + تقرير تجاوز | `npm run shots` (يحتاج خادماً على :3000) | ✅ يعمل |
| `audit-every-page.mjs` | تدقيق **كل** مسار (189) × 4 مقاسات: تباين AA فاتح/داكن مع التدرّجات، تسلسل العناوين، معرّفات، أهداف لمس، `lang`، طول `<title>`، فيضان، قصّ، أخطاء JS | `npm run audit:every-page` (يحتاج خادماً على :3000) | ✅ يعمل — 756 فحصاً، 0 ملاحظة (2026-10-13) |
| `audit-links.mjs` | سلامة كل رابط داخلي في sitemap | `npm run audit:links` | ✅ يعمل — 126 وجهة، 0 مكسور |
| `audit-keyboard.mjs` | لوحة المفاتيح والنماذج لكل مسار: هدف رابط التخطي، المراسي، أسماء الحقول، مؤشر التركيز عبر Tab حقيقي، عناصر مخفية قابلة للتركيز | `npm run audit:keyboard` (يحتاج خادماً + NODE_PATH للحزم) | ✅ يعمل — 189 صفحة، 8491 نقطة تركيز، 0 ملاحظة (2026-10-13) |
| `audit-robustness.mjs` | الجولة الرابعة — متانة التخطيط: CLS لكل مسار · تباعد النص (WCAG 1.4.12) · `prefers-reduced-motion` · مطابقة الهيدرشن · مهام طويلة | `npm run audit:robustness` (يحتاج خادماً + NODE_PATH للحزم) | ✅ يعمل — 189 صفحة، CLS الأقصى 0.094، 0 ملاحظة (2026-10-13) — يكشف CLS · تباعد النص · الحركة · تعارض الهيدرشن |
| `audit-zoom.mjs` | الجولة الخامسة — إعادة التدفّق (WCAG 1.4.10): كل مسار بعرض 320px (تكبير 400%) · تكبير النص 200% (1.4.4): فيضان أفقي، عناصر خارج الشاشة، نص مقصوص، نص يفيض | `npm run audit:zoom` (يحتاج خادماً + NODE_PATH) | ✅ يعمل — 189 صفحة، 0 ملاحظة (2026-10-13) |
| `audit-interactive.mjs` | الجولة السادسة — الحالات **المفتوحة**: يفتح كل مشغّل (`aria-haspopup` · `aria-expanded` · `summary` · `aria-controls`) بنقرة حقيقية، ثم يفحص الدور وانتقال التركيز و`Escape` وعودته وتسريب التركيز خارج النافذة. وفيه وضع `AUDIT_FAULT` للتحكّم السلبي | `npm run audit:interactive` (و`AUDIT_VIEWPORT=390x844` للجوال) | ✅ يعمل — 189 صفحة × مقاسين · 1483 مشغّلاً · 0 ملاحظة (2026-10-13) |
| `audit-forms.mjs` | الجولة السابعة — النماذج ورسائل الحالة: مراجع ARIA/`label[for]` المكسورة · اسم كل حقل · `type` لكل زر داخل `form` · `autocomplete` حسب الغرض (WCAG 1.3.5) · تناقض `required`/`aria-required` · `aria-invalid` بلا شرح · منطقة حيّة مخفية · سلامة `role=radiogroup` (اسم، عدد `radio`، `aria-checked`) · **تنقّل الأسهم فعلياً** (Selection follows focus). وفيه وضع `AUDIT_FAULT=radios` للتحكّم السلبي | `npm run audit:forms` (يحتاج خادماً على :3000 + `NODE_PATH` + `LD_LIBRARY_PATH=/tmp/stublibs`) | ✅ يعمل — 189 مساراً، 0 ملاحظة (2026-10-13) |
| `audit-tables.mjs` | الجولة الثامنة — الجداول والبيانات الكبيرة: اسم كل جدول · `scope` لكل رأس · رأس صف للجداول العريضة · انتظام الشبكة · منطقة تمرير أفقية قابلة للتركيز (WCAG 2.1.1) · `aria-sort` عند الفرز · قوائم بيانات بلا `ul/[role=list]` · عدّاد نتائج بلا منطقة حيّة · مجموعات أزرار تبديل بلا اسم. يفتح الإفصاحات ويضغط تبويبات الشرح ليصل جداول الدروس، وفيه `AUDIT_FAULT=scope|list|count` | `npm run audit:tables` (+`AUDIT_VIEWPORT=360x800`) | ✅ يعمل — 189 مساراً، 0 ملاحظة (2026-10-13) |
| `audit-media.mjs` | الجولة التاسعة — الوسائط والصوت: `audio`/`video` بلا اسم أو `autoplay` بلا `controls` · أزرار أيقونية بلا اسم (`aria-label`/`title`) · زر إفصاح بلا `aria-expanded` · `aria-controls` مكسور · `svg` زخرفي غير صامت (يُستثنى ما داخل زر/رابط أو داخل `aria-hidden`) · رسالة وسائط غير معلَنة (فشل تشغيل/تسجيل/رفض ميكروفون) · منطقة حيّة مخفية. يقفز لتبويب «الاستماع» في الدروس ويفتح المشغّلات في `/podcasts` `/dialogues` `/hoeren`. وفيه `AUDIT_FAULT=expanded|live|icon|svg` | `npm run audit:media` (+`AUDIT_VIEWPORT=360x800` · `AUDIT_ROUTES=/hoeren,/podcasts`) | ✅ يعمل — 189 مساراً، 0 ملاحظة (2026-10-13) |
| `audit-lang.mjs` | الجولة العاشرة — اللغة والاتجاه: مقطع ألماني قائم بذاته بلا `lang="de"` · نص عربي داخل `lang="de"` · نص عربي داخل `dir="ltr"` · رمز `lang` غير صالح · قيمة `dir` غير صالحة · جذر المستند (`lang` + `dir=rtl` لصفحة عربية). ويقيس بلا حكم: `MIXED_NODES` (عربي+ألماني في العقدة نفسها) و`UNMARKED_DIR`. وفيه `AUDIT_FAULT=lang|mixed|code|dir|bidi` | `npm run audit:lang` (+`AUDIT_VIEWPORT=360x800`) | ✅ يعمل — 189 مساراً، 0 ملاحظة (2026-10-13) |
| `setup-audit-browser.sh` | تجهيز متصفح التدقيق خارج تبعيات المشروع: `puppeteer-core` + Chromium + مكتبات كعب NSS/NSPR في Debian | `bash scripts/setup-audit-browser.sh` | ✅ يعمل — أمر واحد بدل وصفة يدوية |
| `probe-first-option.mjs` | مسبار سلوكي (3 جلسات، متوسط): هل يُجتاز اختبار المستوى باختيار «الخيار الأول» دائماً؟ يفشل إن بلغ **متوسط** مهارة حدّ النجاح | `npm run audit:first-option` (يحتاج خادماً على :3000) | ✅ يعمل — قياس 2026-10-16: 23 · 0 · 5 · 13 · 33% (كانت 100% قبل الإصلاح) |
| `apply-depth.py` | ترقية عمق درس واحد انطلاقاً من حمولة JSON (بحقول إلزامية وتحقّق قبل الكتابة) | `python3 scripts/apply-depth.py payload.json` | أداة جراحة نصّية — تُستعمل يدوياً عند الحاجة |
| `insert-theory-block.py` | إدراج كتلة نظرية + تدريبات + بطاقات في درس قائم بثلاثة شروط أمان قبل الكتابة | `python3 scripts/insert-theory-block.py <ملف> <حمولة>` | أداة جراحة نصّية — تُستعمل يدوياً عند الحاجة |
| `lib/lesson-source.mjs` | مساعد القراءة المشترك (ليس أداة مستقلة) | يُستورَد من الأدوات الأخرى | ✅ مُستخدم في الأدوات الأربع |

## أدوات المتصفح (dom-audit · screenshots · audit-every-page · audit-robustness · audit-zoom · audit-interactive)

`audit-every-page.mjs` و`audit-links.mjs` يحتاجان `puppeteer-core` و`@sparticuz/chromium`
خارج اعتماديات المشروع. في Debian بلا `libnss3`/`libnspr4` تُبنى مكتبات كعب —
الوصفة الكاملة في `docs/AUDIT-EVERY-PAGE-ROUND2-2026-10-13.md` §4.

- تحتاج نسخة إنتاجية عاملة: `npm run build && npm run start` (المنفذ 3000 افتراضياً).
- العنوان قابل للتغيير: `BASE_URL=http://localhost:3100 npm run audit:dom`.
- مجلد المخرجات قابل للتغيير: `OUT_DIR=audit-output/dom npm run audit:dom`
  (الافتراضي `audit-report/` و`screenshots/` وكلاهما مُستبعَد من Git).
- داخل بيئة بلا متصفح مثبَّت: `npx playwright install chromium` أولاً.

## قراءة الدروس (مهم بعد المرحلة 4)

لم يعد درس واحد = ملف واحد: الملف الرئيسي `src/data/lessons/<level>/<id>.ts`
يحمل البيانات الوصفية والتجميع، والأجزاء في مجلد بنفس الاسم
(`intro.ts` · `theorie.ts` · `skills.ts` · `practice.ts` · `cards.ts`).

لذلك **أي أداة تقرأ درساً تستعمل `scripts/lib/lesson-source.mjs`**:

| الدالة | ماذا تعطي |
|---|---|
| `listLessonFiles(dir)` | ملفات الدروس فقط (تتجاهل مجلدات الأجزاء وملفات الاختبار) |
| `readLessonSource(file)` | نصّ الدرس كاملاً: الرئيسي + كل الأجزاء (للتدقيق النصّي) |
| `bundleLessonSource(file)` | مصدر واحد يضمّ الأجزاء ويحذف الاستيرادات (للتحويل إلى JS ثم `require`) |

السبب موثّق في `docs/REFACTOR-PLAN.md` (المرحلة 4): أداة تقرأ الملف الرئيسي وحده
تطبع «0 ملاحظة» **كذباً** لأن المحتوى انتقل إلى الأجزاء.

## سياسة الحذف

حُذفت في المرحلة 3 من `docs/REFACTOR-PLAN.md` **19 أداة تشخيص لمرة واحدة**
(`diag-*` · `quick-overflow1..4` · `fix-grid-cols` · `verify-unit1..2` · `verify-numbers`)
بعد التأكد أن **لا مرجع لها** في `package.json` ولا في CI ولا في `src/` ولا في `e2e/`
ولا في وثيقة نشطة — ونتائجها محفوظة في الوثائق (`docs/archive/DESIGN-AUDIT-v7.md`)
وفي الكود نفسه (إصلاح الشبكات الـ80 مطبَّق في الملفات). التاريخ يحفظها إن احتيج إليها.

**للأدوات الجديدة:** سكربت التشخيص المؤقّت يُكتب ويُشغَّل خارج المستودع (مثل `/tmp`)
أو يُحذف بعد استخدامه؛ لا يُضاف إلى `scripts/` إلا ما سيُعاد تشغيله فعلاً — عندها
يُسجَّل في الجدول أعلاه مع أمر تشغيله.
