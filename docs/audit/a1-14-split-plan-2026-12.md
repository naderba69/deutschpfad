# ب8: خطة تقسيم a1-14 إلى درسين مرتبطين (تجربة واحدة، 2026-12)

**الهدف:** تقسيم a1-14 (74.4 KB، الأكبر في A1) إلى درسين: `a1-14` و`a1-14b`، لكل منهما حدّ الحجم 50 KB. القرار: خيار (أ) من §0.75.

**المرجع الهيكلي:** `a1-01b` (جزء ثانٍ من a1-01، `src/data/lessons/a1/a1-01b.test.ts`). الاختلاف: `a1-01b` مُصمَّم كاملاً؛ هنا الجزء الثاني يأتي من محتوى a1-14 نفسه جزئياً، ويحتاج تأليفاً محدداً أدناه.

## 1. الحجم القياسي (بايت، 2026-12)

| الملف | الحجم | ملاحظة |
|---|---|---|
| theorie.ts | 35,155 | t1 9,163 · t2 9,268 · t3 7,836 · t4 8,527 |
| practice.ts | 22,880 | 26 تمريناً، 22,094 بايت منها |
| skills.ts | 28,664 | reading وlistening وpronunciation وwriting (لم تُقس الأجزاء) |
| cards.ts | 14,075 | 28 بطاقة مفردات/قواعد (5,159 بايت) + miniTest + mediation + interaction |
| intro.ts | 9,851 | lernziele (7 أهداف، z1–z7) + einfuehrung + review |

## 2. التوزيع المقترح

**الجزء الأول — a1-14 (haben-Perfekt والأساس):**
- theory: t1 (Perfekt: haben/sein + Partizip II) وt2 (haben oder sein؟) — 18,431 بايت.
- practice: e1، e2، e3، e4، e5، e6، e11، e12، e13، e14 (أساس Partizip II القوي والضعيف، والمساعد، والتحويل الأساسي).
- cards: fc1 إلى fc8 وgr1 وgr2 (الماضي المحكيّ والـ haben/sein)، وmediation وinteraction.
- skills: reading (rq1–rq6)، وlistening (ls-a1-14-1 وls-a1-14-2)، وpronunciation، وwriting (wr-a1-14-1 وwr-a1-14-2).
- intro: الأهداف z1 وz2 وz3 فقط، وeinfuehrung، وreview.

**الجزء الثاني — a1-14b (الأفعال المنفصلة، و-ieren، وwollen/sollen):**
- theory: t3 (Partizip II للأفعال المنفصلة وغير المنفصلة وـieren) وt4 (wollen وsollen) — 16,363 بايت.
- practice: e7، e8، e9، e10، e15 إلى e26 (16 تمريناً).
- cards: fc9 إلى fc25 وgr3، والـminiTest الخاص بالجزء الثاني.
- skills: listening (ls-a1-14-3 وlsq-a1-14-7 إلى lsq-a1-14-9)، وwriting (wr-a1-14-3). لا reading (الحقل اختياري).
- intro: **مؤلَّف جديد**: lernziele (2–3 أهداف، كلٌّ بـ`evidence` يشير إلى تمارين الجزء الثاني)، وeinfuehrung جديدة (عربي وألماني قصيران)، وreview (يُولَّد تلقائياً لأن الدرس ليس الأول في المنهج).
- pronunciation: **مؤلَّف جديد** (نص قصير لمجموعة أصوات الجزء الثاني: -ieren، وtrennbare Betonung).
- fehlerUndTipps: **مؤلَّف جديد** (أخطاء الجزء الثاني: getrennt/trennbar، gestudiert، Wollen/Sollen).

## 3. ما يتطلبه التنفيذ (ترتيب)

1. تحويل a1-14 إلى الجزء الأول بالنقل حسب المعرّفات أعلاه (نقل نصّي، بلا تعديل محتوى).
2. إنشاء `src/data/lessons/a1/a1-14b/` بالملفات نفسها (intro، theorie، practice، cards، skills) والتأليف الجديد أعلاه.
3. تسجيل `a1-14b` في `meta.ts` (unitId = a1-07، order بين 2 و3) وفي `lessons-order.config.ts` وفي `index.ts` وفي `a1-level.ts`.
4. تحديث `production-tasks.ts` وdialogue/landeskunde/related-resources المرتبطة بالمعرّف a1-14.
5. تحديث الاختبارات المثبتة: `a1-14.test.ts` (عدد التمارين والبطاقات، وpin الـ28 بطاقة)، و`a1-14-grammar-cards-2026-10.test.ts`، و`lesson-size-ceiling-2026-10.test.ts`، و`goal-evidence-required-2026-10.test.ts` (أهداف الدرس الجديد لها دليل مكتمل)، و`lessons-order.config.test.ts`، و`consistency.test.ts`.
6. الصوت: مقاطع `ls-a1-14-3` تُشير إلى `/audio/lessons/a1-14/…`، فيبقى المسار كما هو. لا توليد صوت جديد لهذه الخطوة.

## 4. المخاطر والحدود

- **تقدم المتعلم:** مَن أكمل a1-14 سابقاً لا يملك تقدماً في a1-14b. يحتاج تحديد هل يُعرض الجزء الثاني تلقائياً، وهذا قرار منتج.
- **الجزء الثاني يحتاج تأليفاً ألمانياً:** الشرح والتمهيد والنطق وأخطاء الجزء الثاني. يُراجَع بالمصادر الرسمية (Duden وGoethe) وفق §0.36، مع الإفصاح بأنه ليس مراجعة بشرية.
- **حجم الجزء الثاني:** 16 KB تقريباً من النقل وحده، والتأليف يضيف نحو 6–8 KB. الحجم النهائي المتوقع أقل من 50 KB لكل جزء.

## 5. الحالة

الخطة مكتوبة والقياسات مُنفَّذة. لم يُنفَّذ التقسيم. ب8 ما زال مفتوحاً.
