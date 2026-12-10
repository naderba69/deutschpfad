/**
 * ═══════════════════════════════════════════════════════════
 *  نوع إدخال الجزء في العارض المدمج (A1/A2/B1) — مصدر واحد
 *
 *  الشاشة تختار عارض الإجابة من هذه الدالة فقط: الصح/الخطأ يُعرض بعبارات،
 *  والتوصيل (zuordnung) بقائمة فئات، وكل ما عداهما بأسئلة اختيار متعدد.
 *  هذا الفصل يمنع تكرار العيب: جزء zuordnung يُعرض كاختيار متعدد فارغ.
 * ═══════════════════════════════════════════════════════════
 */

export type ExamInputKind = "statements" | "zuordnung" | "mcq";

export function examInputKind(part: { kind: string }): ExamInputKind {
  if (part.kind === "rf") return "statements";
  if (part.kind === "zuordnung") return "zuordnung";
  return "mcq";
}
