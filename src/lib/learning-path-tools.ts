/**
 * أدوات المنصة المعروضة داخل مسار التعلم.
 *
 * مصدر واحد لكل الصفحات التدريبية المساندة: كان الفوتر يعرض ~60 رابطاً
 * بلا تنظيم، فصارت الصفحات بلا مدخل مقصود. الآن تُعرض هذه القائمة داخل
 * صفحة المسار مجمّعة حسب الغرض، ويفحص الاختبار في
 * `learning-path-tools.test.ts` أن كل صفحة مهمة مدرجة ولها ملف صفحة فعلي.
 *
 * التصنيف حسب الغرض تحريري (ليس تصنيفاً حسب المستوى)، ولا يعني أن الأداة
 * تقيس مستوى أو تُعتمد.
 */

/** المستويات الأربعة. */
export type PathLevel = "A1" | "A2" | "B1" | "B2";
export const PATH_LEVELS: readonly PathLevel[] = ["A1", "A2", "B1", "B2"] as const;

export interface PathTool {
  title: string;
  href: string;
  /**
   * المستويات التي فيها محتوى مخصّص لهذه الأداة. إن غاب الحقل، فالأداة عامة
   * (تعمل لكل المستويات أو لا تحمل بيانات مستوى). الحقل يُذكر فقط عند تغطية
   * جزئية؛ وتفحص الاختبارات تطابقه مع البيانات حيث أمكن.
   */
  levels?: readonly PathLevel[];
}

export interface PathToolGroup {
  id: string;
  label: string;
  description: string;
  items: readonly PathTool[];
}

export const PATH_TOOL_GROUPS: readonly PathToolGroup[] = [
  {
    id: "practice",
    label: "تدرّب على المهارات",
    description: "الاستماع والقراءة والكلام والكتابة والنطق في تمارين قصيرة.",
    items: [
      { title: "مكتبة الاستماع", href: "/hoeren" },
      { title: "القراءة المتدرجة", href: "/reading" },
      { title: "تدريب التحدث الصوتي", href: "/sprechtraining" },
      { title: "تدريب النطق", href: "/aussprache" },
      { title: "فحص الميكروفون والصوت", href: "/sound-check" },
      { title: "تدريب الإملاء", href: "/diktate" },
      { title: "لعبة تركيب الجمل", href: "/satzbau" },
      { title: "تحويل الأزمنة", href: "/umformung", levels: ["A2", "B1", "B2"] },
      { title: "تحويل الجمل (B1–B2)", href: "/umschreibungen", levels: ["B1", "B2"] },
      { title: "محادثة تفاعلية", href: "/conversations", levels: ["A1", "A2", "B1"] },
      { title: "مسار الكتابة المتدرج", href: "/writing-path" },
      { title: "نماذج الكتابة B2", href: "/schreibmodelle", levels: ["B2"] },
      { title: "ملاحظات آلية محدودة للكتابة", href: "/schreib-bewertung" },
      { title: "البودكاست التعليمي", href: "/podcasts" },
      { title: "السيناريوهات المتفرعة", href: "/dialogues" },
      { title: "القصص التفاعلية", href: "/stories" },
    ],
  },
  {
    id: "review",
    label: "راجع ما تعلمته",
    description: "المراجعة المتكررة وبطاقات المفردات ودفتر الأخطاء.",
    items: [
      { title: "بطاقاتي (المراجعة الذكية)", href: "/flashcards" },
      { title: "المراجعة اليومية", href: "/dashboard/review" },
      { title: "وضع 5 دقائق", href: "/dashboard/five-minutes" },
      { title: "مراجعة الجمل (SRS)", href: "/sentence-review" },
      { title: "المراجعة الأسبوعية", href: "/review/weekly" },
      { title: "المراجعة الشهرية", href: "/review/monthly" },
      { title: "دفتر أخطائي", href: "/error-notebook" },
      { title: "المفضلة", href: "/favorites" },
      { title: "المراجعة دون إنترنت", href: "/offline-review" },
      { title: "كبسولة اليوم", href: "/tageskapsel" },
    ],
  },
  {
    id: "test",
    label: "اختبر نفسك",
    description: "اختبارات قصيرة وتجارب امتحانية. نتائجها تدريبية ولا تُعد شهادة أو اعتماداً.",
    items: [
      { title: "الاختبارات", href: "/tests" },
      { title: "الاختبار الأسبوعي", href: "/tests/weekly" },
      { title: "حدّد مستواك", href: "/placement" },
      { title: "اختبار مستوى تدريبي", href: "/tests/mock" },
      { title: "تدريب شفهي داخلي", href: "/tests/sprechen" },
      { title: "اختبار التقدم الداخلي B2", href: "/tests/seal/b2", levels: ["B2"] },
      { title: "نموذج تدريبي A1", href: "/tests/a1-exam", levels: ["A1"] },
      { title: "نموذج تدريبي A2", href: "/tests/a2-exam", levels: ["A2"] },
      { title: "نموذج تدريبي B1", href: "/tests/b1-exam", levels: ["B1"] },
      { title: "الامتحان الكامل بالترتيب", href: "/tests/vollpruefung" },
      { title: "بنك العبارات الامتحانية", href: "/redemittel", levels: ["A2", "B1", "B2"] },
      { title: "الاستراتيجيات", href: "/strategien" },
    ],
  },
  {
    id: "reference",
    label: "مراجع وأدوات",
    description: "قواميس ومراجع نحوية وأدوات مساعدة عند الحاجة.",
    items: [
      { title: "القاموس الشامل", href: "/glossar" },
      { title: "المرجع النحوي", href: "/grammatik" },
      { title: "الأفعال الشاذة", href: "/verben" },
      { title: "المعجم المصوّر", href: "/picture-dictionary" },
      { title: "مفردات B2 بالمواضيع", href: "/wortschatz-b2", levels: ["B2"] },
      { title: "الأدوات الذكية", href: "/ai-tools" },
      { title: "المعلّم الذكي", href: "/assistant" },
    ],
  },
  {
    id: "culture",
    label: "الحياة والثقافة",
    description: "لغة يومية وأمثال واستمارات رسمية وسياق ثقافي.",
    items: [
      { title: "الحياة اليومية", href: "/alltag" },
      { title: "التعابير والأمثال", href: "/redewendungen", levels: ["A2", "B1", "B2"] },
      { title: "الاستمارات الرسمية", href: "/forms" },
      { title: "الثقافة الألمانية", href: "/landeskunde" },
    ],
  },
  {
    id: "progress",
    label: "تتبّع تقدمك",
    description: "لوحة التقدم والتقارير ومؤشرات التمارين. تُحفظ بياناتها على جهازك فقط.",
    items: [
      { title: "لوحة التحكم", href: "/dashboard" },
      { title: "مؤشرات التمارين", href: "/dashboard/competencies" },
      { title: "تقرير التقدم (PDF)", href: "/dashboard/report" },
      { title: "مركز التحفيز", href: "/gamification" },
      { title: "الإعدادات والبيانات", href: "/settings" },
    ],
  },
] as const;

/** صفحات عامة تبقى خارج المسار لأنها ليست أدوات تدريب (تُعرض في الفوتر أو الهيدر). */
export const PATH_TOOL_EXCLUDED_HREFS = [
  "/",
  "/learning-path",
  "/faq",
  "/privacy",
  "/about",
  "/design-system",
  "/tests/placement",
  "/level/a1",
  "/level/a2",
  "/level/b1",
  "/level/b2",
] as const;

export function allPathTools(): PathTool[] {
  return PATH_TOOL_GROUPS.flatMap((g) => [...g.items]);
}

/** مستويات الأداة الفعلية: المحدّد صراحة، وإلا كل المستويات. */
export function toolLevels(tool: PathTool): readonly PathLevel[] {
  return tool.levels ?? PATH_LEVELS;
}

/** الأدوات المتاحة لمستوى معيّن: العامة + المخصّصة لهذا المستوى. */
export function toolsForLevel(level: PathLevel): PathTool[] {
  return allPathTools().filter((t) => toolLevels(t).includes(level));
}

/**
 * المجموعات بعد تصفية المستوى: «all» يُرجع كل شيء، وغيره يُبقي الأدوات
 * العامة وأدوات ذلك المستوى. تُحذف المجموعات الفارغة بعد التصفية.
 */
export function groupsForLevel(level: PathLevel | "all"): PathToolGroup[] {
  return PATH_TOOL_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((t) => level === "all" || toolLevels(t).includes(level)),
  })).filter((g) => g.items.length > 0);
}
