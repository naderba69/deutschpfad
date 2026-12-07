/**
 * مفتاح «اليوم» بالتوقيت المحلي للمتعلّم (YYYY-MM-DD).
 *
 * لماذا ليس `toISOString()`: ISO يعطي التاريخ بالتوقيت العالمي، فيتغيّر اليوم
 * عند 00:00 UTC (= 01:00 في تونس). المتعلّم يتوقع أن ينتقل اليوم عند منتصف
 * ليله هو، لذا نقرأ المكوّنات المحلية.
 *
 * لا يُستخدم هذا المفتاح للعدّاد المشترك على الخادم (`llm/server/counter.ts`)
 * لأن الخادم لا يعرف منطقة المتعلّم؛ ذلك العدّاد يبقى UTC ومُعلَن كذلك.
 */
export function localDayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
