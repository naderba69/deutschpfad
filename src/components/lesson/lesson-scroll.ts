/**
 * التمرير إلى أول محتوى القسم في الدرس (الجولة الثانية عشرة).
 *
 * `scrollIntoView({block:"start"})` يضع البطاقة تحت الأشرطة بفضل
 * `scroll-padding`، لكن ارتفاع الشريط اللاصق يتغيّر بعد أول رندر فتنتقل
 * البطاقة إلى منتصف الشاشة (236px). نحسب الموضع صراحةً من ارتفاع الهيدر،
 * ونعيده بعد استقرار التخطيط. (شريط التقدم أُزيل من الأعلى ويعيش الآن في
 * الشريط السفلي اللاصق، فلم يعد له أثر على هذا الحساب.)
 *
 * تُرجع دالة إلغاء لمؤقّت الانتظار (لتُنظَّف في `useEffect`).
 */
export function scrollToLessonTarget(targetId: string): () => void {
  const run = () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const top = window.scrollY + target.getBoundingClientRect().top - header - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };
  const settle = window.setTimeout(run, 120);
  return () => window.clearTimeout(settle);
}
