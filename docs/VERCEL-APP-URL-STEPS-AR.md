# خطوات ضبط `NEXT_PUBLIC_APP_URL` في Vercel (G1 / سؤال 18)

**الغرض:** إصلاح فشل `sitemap.xml` والرابط القانوني (canonical) في الإنتاج، كما يُبيّنه `docs/PRODUCTION-CHECK-2026-10-13.md` §4.
**من ينفّذ:** أنت، من لوحة Vercel. لم يُعدَّل أي إعداد Vercel من المستودع أو من الجلسة.
**المدة المتوقعة:** بضع دقائق، ثم دقيقتان إلى خمس دقائق للنشر.

## لماذا هذه الخطوة؟

- الخريطة والروابط المطلقة تُبنى من `resolveSiteUrl()` في `src/lib/site-config.ts`، بهذا الترتيب:
  1. `NEXT_PUBLIC_APP_URL` إن وُضع (المصدر الصريح، وهذا ما نضبطه).
  2. `VERCEL_PROJECT_PRODUCTION_URL` (نطاق الإنتاج العام).
  3. `VERCEL_URL` (عنوان النشر الحالي، وقد يكون محمياً بـSSO فيتسرب إلى الخريطة).
  4. `https://deutschpfad.vercel.app` افتراضياً.
- في الفحص السابق خرجت الخريطة بعنوان النشر المحمي `deutschpfad-6u3604nkm-…vercel.app` بدل `deutschpfad-kappa.vercel.app`.
- `NEXT_PUBLIC_*` تُدمَج في وقت البناء، لذلك **يلزم إعادة النشر** بعد الحفظ، وإلا لا يتغير شيء.

## الخطوات

1. افتح لوحة Vercel، ثم المشروع **deutschpfad** (الذي يعرض `deutschpfad-kappa.vercel.app`، وليس مشروع `deutschpfad.vercel.app` الذي يعرض موقعاً آخر).
2. **Settings** ← **Environment Variables**.
3. أضف متغيراً جديداً:
   - **Key:** `NEXT_PUBLIC_APP_URL`
   - **Value:** `https://deutschpfad-kappa.vercel.app`
   - **Environments:** فعّل **Production** فقط. (ويمكن إضافة Preview إن أردت الروابط نفسها في المعاينات، لكنه ليس شرطاً.)
   - احفظ.
4. اذهب إلى **Deployments**، وافتح آخر نشر للفرع الرئيسي (Production).
5. اضغط **⋯ ← Redeploy**. **ألغِ تحديد** «Use existing Build Cache»، حتى يُعاد البناء بالمتغير الجديد.
6. انتظر حتى تظهر الحالة **Ready**.

## التحقق بعد النشر (من جهازك، لا من الـsandbox)

الـsandbox لا يصل إلى الرابط العام (فشل TLS سابقاً)، لذلك التحقق من جهازك:

1. افتح `https://deutschpfad-kappa.vercel.app/sitemap.xml`. يجب أن تكون كل الروابط بالشكل `https://deutschpfad-kappa.vercel.app/...`، ولا يظهر أي `…-balinader-2671s-projects.vercel.app`.
2. افتح الصفحة الرئيسية، ثم اعرض مصدر الصفحة (View Source)، وابحث عن `rel="canonical"`. يجب أن يشير إلى `https://deutschpfad-kappa.vercel.app/`.
3. تأكد أن الرابط `https://deutschpfad-kappa.vercel.app/robots.txt` يشير إلى الخريطة نفسها.

إن ظهر أي رابط محمي بعد إعادة النشر، فالتغيير لم يُطبَّق: تحقّق أن المتغير في **Production** وأن النشر الذي أعدته هو الأحدث.

## ملاحظات مهمة

- **لا تضع المتغير بقيمة `localhost`** في Production.
- **لا تستعمل عنوان النشر المحمي** (`…-balinader-2671s-projects.vercel.app`) في القيمة، فهو محمي بـSSO.
- **الافتراضي في الكود** (`https://deutschpfad.vercel.app`) يشير إلى مشروع آخر. لا يُستعمل عملياً على Vercel لأن `VERCEL_PROJECT_PRODUCTION_URL` يكون موجوداً، لكن إن أردت أن يكون الافتراضي هو مشروعك فهذا قرار منفصل يحتاج موافقتك.
- بعد النجاح، حدّث جدول النتائج في `docs/PRODUCTION-CHECK-2026-10-13.md` (البند §4 من FAIL إلى PASS)، ثم أغلق G1.

## ما لم يُتحقق منه

- الخطوات لم تُنفَّذ بعد، ولم يُعَد فحص الإنتاج.
- ملاحظة منفصلة في تقرير الفحص: تاريخ `lastmod` في الخريطة (2026-11-19) بعد تاريخ اليوم. السبب لم يُحدَّد، وقد يكون ساعة البناء.
