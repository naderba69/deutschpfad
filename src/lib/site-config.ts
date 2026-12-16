/**
 * الإعدادات العامة للموقع
 * — اسم المنتج وروابط التنقل والبيانات الوصفية —
 */
/** نطاق الإنتاج المعروف، ويُستعمل احتياطاً فقط حين لا تتوفر أي متغيرات نشر. */
export const PRODUCTION_FALLBACK_URL = "https://deutschpfad-kappa.vercel.app";

export const siteConfig = {
  name: "درب الألمانية",
  nameLatin: "DeutschPfad",
  tagline: "تدريب على الألمانية ضمن نطاقات A1–B2",
  description:
    "مواد تعليمية عربية للتدرب على الألمانية ضمن نطاقات A1–B2، تستلهم بعض الموضوعات وأنواع المهام المرتبطة بـCEFR وGoethe دون ادعاء تغطية كاملة أو اعتماد أو مطابقة رسمية.",
  // ═══ P1-06: لا ننشر localhost أبداً ═══
  // 1) NEXT_PUBLIC_APP_URL إن وُضع
  // 2) VERCEL_URL تلقائياً على Vercel (نحوّله https)
  // 3) افتراضياً: نطاق النشر الفعلي (كان fallback إلى localhost
  //    فيتسرب إلى OG/robots/sitemap في الإنتاج — خطأ صامت)
  url: resolveSiteUrl(),
  keywords: [
    "تعلم الألمانية",
    "اللغة الألمانية للعرب",
    "A1",
    "A2",
    "B1",
    "B2",
    "معهد غوته",
    "CEFR",
    "دويتش",
    "Deutsch lernen",
    "قواعد الألمانية",
  ],
  navItems: [
    { title: "الرئيسية", href: "/" },
    { title: "لوحة التحكم", href: "/dashboard" },
    { title: "مسار التعلم", href: "/learning-path" },
    { title: "التحفيز", href: "/gamification" },
    { title: "الاختبارات", href: "/tests" },
    { title: "اختبار التقدم الداخلي", href: "/tests/seal/b2" },
    { title: "بطاقاتي", href: "/flashcards" },
    { title: "المفضلة", href: "/favorites" },
    { title: "الأدوات الذكية", href: "/ai-tools" },
    { title: "المعلّم الذكي", href: "/assistant" },
    { title: "المرجع النحوي", href: "/grammatik" },
    { title: "القاموس", href: "/glossar" },
    { title: "القراءة المتدرجة", href: "/reading" },
    { title: "الحياة اليومية", href: "/alltag" },
    { title: "التعابير", href: "/redewendungen" },
    { title: "السيناريوهات", href: "/dialogues" },
    { title: "الاستمارات", href: "/forms" },
    { title: "الاستراتيجيات", href: "/strategien" },
    { title: "بنك العبارات", href: "/redemittel" },
    { title: "نماذج الكتابة B2", href: "/schreibmodelle" },
    { title: "ملاحظات آلية للكتابة", href: "/schreib-bewertung" },
    { title: "مفردات B2 بالمواضيع", href: "/wortschatz-b2" },
    { title: "تحويل الجمل B2", href: "/umschreibungen" },
    { title: "تدريب التحدث", href: "/sprechtraining" },
    { title: "الإملاء", href: "/diktate" },
    { title: "لعبة تركيب الجمل", href: "/satzbau" },
    { title: "مراجعة دون إنترنت", href: "/offline-review" },
    { title: "الأسئلة الشائعة", href: "/faq" },
    { title: "مكتبة الاستماع", href: "/hoeren" },
    { title: "الأفعال الشاذة", href: "/verben" },
    { title: "نظام التصميم", href: "/design-system" },
  ],
  levelsNav: [
    { code: "A1", href: "/learning-path#a1" },
    { code: "A2", href: "/learning-path#a2" },
    { code: "B1", href: "/learning-path#b1" },
    { code: "B2", href: "/learning-path#b2" },
  ],
  /* ═══ التنقل المنظم (المجموعات المنسدلة) — الشكل الاحترافي ═══ */
  navGroups: [
    {
      label: "تعلّم",
      items: [
        { title: "مسار التعلم", href: "/learning-path" },
        { title: "مركز A1", href: "/level/a1" },
        { title: "مركز A2", href: "/level/a2" },
        { title: "مركز B1", href: "/level/b1" },
        { title: "مركز B2", href: "/level/b2" },
        { title: "القصص التفاعلية 📖", href: "/stories" },
        { title: "مسار الكتابة المتدرج ✍️", href: "/writing-path" },
        { title: "الثقافة الألمانية 🏰", href: "/landeskunde" },
      ],
    },
    {
      label: "تدرب",
      items: [
        { title: "بطاقاتي (مراجعة ذكية)", href: "/flashcards" },
        { title: "المفضلة ⭐", href: "/favorites" },
        { title: "مراجعة الجمل (SRS) 🧠", href: "/sentence-review" },
        { title: "المراجعة الأسبوعية 📅", href: "/review/weekly" },
        { title: "المراجعة الشهرية 📆", href: "/review/monthly" },
        { title: "دفتر أخطائي 📖", href: "/error-notebook" },
        { title: "البودكاست التعليمي 🎧", href: "/podcasts" },
        { title: "تدريب التحدث", href: "/sprechtraining" },
        { title: "ملاحظات آلية للكتابة", href: "/schreib-bewertung" },
        { title: "تدريب الإملاء", href: "/diktate" },
        { title: "لعبة تركيب الجمل", href: "/satzbau" },
      ],
    },
    {
      label: "اختبر",
      items: [
        { title: "مركز الاختبارات", href: "/tests" },
        { title: "مؤشرات التمارين 📊", href: "/dashboard/competencies" },
        { title: "تحديد نقطة البداية", href: "/placement" },
        { title: "اختبار مستوى تدريبي", href: "/tests/mock" },
        { title: "اختبار التقدم الداخلي", href: "/tests/seal/b2" },
        { title: "الامتحان الكامل بالترتيب", href: "/tests/vollpruefung" },
      ],
    },
    {
      label: "مراجع",
      items: [
        { title: "القاموس الشامل", href: "/glossar" },
        { title: "المرجع النحوي", href: "/grammatik" },
        { title: "القراءة المتدرجة", href: "/reading" },
        { title: "مكتبة الاستماع", href: "/hoeren" },
        { title: "الأفعال الشاذة", href: "/verben" },
        { title: "بنك العبارات", href: "/redemittel" },
      ],
    },
  ],
  /* الفوتر يعرض روابط قليلة فقط؛ بقية الأدوات داخل مسار التعلم (lib/learning-path-tools) */
  footerLinks: {
    منصة: [
      { title: "مسار التعلم", href: "/learning-path" },
      { title: "الأسئلة الشائعة", href: "/faq" },
      { title: "الخصوصية والشفافية", href: "/privacy" },
      { title: "عن المنصة", href: "/about" },
      { title: "الإعدادات والبيانات", href: "/settings" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;


/** حلّ رابط الموقع الموثوق (P1-06) */
/**
 * عنوان الموقع العام (للخريطة والروابط المطلقة). دالة نقية تستقبل البيئة للاختبار.
 * الترتيب:
 *  1) NEXT_PUBLIC_APP_URL إن وُضع (المصدر الصريح).
 *  2) VERCEL_PROJECT_PRODUCTION_URL: نطاق الإنتاج العام، وليس عنوان النشر المحمي.
 *     (كانت الخريطة تخرج بـVERCEL_URL فقط، وهو عنوان النشر المحمي، فتفشل الروابط العامة.)
 *  3) VERCEL_URL: عنوان النشر الحالي (معاينة).
 *  4) التطوير المحلي فقط: localhost.
 *  5) الإنتاج بلا متغيرات: نطاق النشر الفعلي، لا localhost أبداً.
 */
export function resolveSiteUrl(env: Partial<NodeJS.ProcessEnv> = process.env): string {
  const explicit = env.NEXT_PUBLIC_APP_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const production = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  const vercelUrl = env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  if (env.NODE_ENV === "development") return "http://localhost:3000";

  // لا يوجد مصدر صريح للعنوان: الاحتياط نطاق الإنتاج المعروف. أي نشر آخر يجب أن يضبط
  // NEXT_PUBLIC_APP_URL، وإلا تُنسخ هذه الروابط إليه بصمت (P1 [11]).
  return PRODUCTION_FALLBACK_URL;
}
