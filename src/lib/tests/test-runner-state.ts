/**
 * منطق حالة مشغّل الاختبار (بلا React) ليكون قابلاً للاختبار.
 */

/** هل أُجيب على السؤال؟ الأسئلة المتداخلة (قراءة/استماع) تُخزَّن بمفتاح `${id}:${i}`. */
export function isQuestionAnswered(answers: Map<string, unknown>, questionId: string): boolean {
  const direct = answers.get(questionId);
  if (direct !== undefined && direct !== null && direct !== "") return true;
  const prefix = `${questionId}:`;
  for (const [key, value] of answers) {
    if (key.startsWith(prefix) && value !== undefined && value !== null && value !== "") return true;
  }
  return false;
}

/**
 * هل يُسمح بالتنقل يدوياً إلى قسم؟
 * لا رجوع إلى قسم سبق فتح مؤقته: إعادة الضبط تمنح وقتاً كاملاً مجدداً (ثغرة الغش بالوقت).
 * التقدم إلى الأمام مسموح.
 */
export function canJumpToSection(currentIdx: number, targetIdx: number): boolean {
  return targetIdx > currentIdx;
}
