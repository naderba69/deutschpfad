/**
 * مصدر واحد لروابط التدريب والاختبار في المسار.
 * يستخدمه: منشئ التدريب التكيفي، والمسار (level-hub / level-section / unit-row).
 * أي تغيير في مسار صفحة اختبار يتم هنا فقط؛ وتغطيه اختبارات training-links.test.ts.
 */

/** اختبار المستوى التدريبي (Mock) */
export function mockExamHref(levelCode: string): string {
  return `/tests/mock?level=${levelCode.toLowerCase()}`;
}

/** اختبار التقدم الداخلي للمستوى (Seal) */
export function sealExamHref(levelCode: string): string {
  return `/tests/seal/${levelCode.toLowerCase()}`;
}

/** اختبار الوحدة */
export function unitTestHref(unitId: string): string {
  return `/tests/unit/${unitId}`;
}

/** درس */
export function lessonHref(lessonId: string): string {
  return `/lesson/${lessonId}`;
}
