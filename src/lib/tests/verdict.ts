/**
 * ═══════════════════════════════════════════════════════════
 *  حكم الامتحان: سقف المستوى المستنتج + عتبة النجاح — دوال نقية
 *
 *  - المستوى المستنتج لا يتجاوز مستوى الامتحان نفسه. طالب A1 لا يُعطى B2 حتى لو
 *    أجاب إجابات صحيحة كلها (السقف يمنع استنتاجاً أعلى من الاختبار الذي أُجري).
 *  - في B1 وB2 كل وحدة تُقاس منفردة وتحتاج 60 نقطة (من 100). وحدة واحدة قوية
 *    لا تعوّض وحدة ضعيفة، وهذا ما تنص عليه صفحة نتائج Goethe-Institut لـB2 (الوحدة ناجحة عند 60 من 100 نقطة).
 *  - في A1 النجاح على الإجمالي (متوسط الوحدات الأربع، كل منها 15 نقطة خام، وهو مكافئ لـ 60 من 100 بعد المعامل 1.66)،
 *    وهذا وفق Durchführungsbestimmungen A1 المعمول بها من 1 سبتمبر 2025 (§ 6.3: 100 نقطة، 75 كتابي و25 شفهي، والنجاح 60 فأكثر).
 *  - A2: الاختبار الرسمي يشترط 60 من 100، و45 من 75 في المكتوب، و15 من 25 في الشفهي، مع إكمال كل الأجزاء (Durchführungsbestimmungen A2، الإصدار 1 سبتمبر 2025، § 6.3؛ النسخة الألمانية معتمدة وفق § 8).
 *    هذا الاختبار الداخلي لا يقيس الشفهي، فلا يطبّق الحاجزين؛ والحكم هنا تقدير داخلي وليس نتيجة رسمية.
 * ═══════════════════════════════════════════════════════════
 */

import type {TestLevel} from "@/types/test";

export const MODULE_PASS_PCT = 60;

const ORDER: readonly TestLevel[] = ["A1", "A2", "B1", "B2"];

/** المستوى المستنتج مقيّداً بمستوى الامتحان (لا أعلى منه أبداً) */
export function capToExamLevel(estimated: TestLevel, exam: TestLevel): TestLevel {
  return ORDER[Math.min(ORDER.indexOf(estimated), ORDER.indexOf(exam))];
}

/** هل مستوى الامتحان مُقسّم إلى وحدات تُنجح منفردة؟ */
export function isModularExam(exam: TestLevel): boolean {
  return exam === "B1" || exam === "B2";
}

/** الوحدات التي لم تبلغ 60 (في B1/B2 فقط) */
export function failingModules(exam: TestLevel, skills: readonly {skill: string; pct: number}[]): string[] {
  if (!isModularExam(exam)) return [];
  return skills.filter((s) => s.pct < MODULE_PASS_PCT).map((s) => s.skill);
}

/**
 * A2 الداخلي لا يقيس الشفهي، فحكمه تقدير داخلي على متوسط الأجزاء (تقريب للحاجز المكتوب 45/75)
 * وليس نجاحاً رسمياً. يُعرض للمتعلم بهذه الصفة، ولا يُخترع له درجة شفهية.
 */
export function isInternalEstimate(exam: TestLevel): boolean {
  return exam === "A2";
}

/** النجاح: منفرداً لكل وحدة في B1/B2، وعلى المتوسط في A1/A2 */
export function examPassed(exam: TestLevel, skills: readonly {pct: number}[]): boolean {
  if (skills.length === 0) return false;
  if (isModularExam(exam)) return skills.every((s) => s.pct >= MODULE_PASS_PCT);
  const avg = skills.reduce((sum, s) => sum + s.pct, 0) / skills.length;
  return Math.round(avg) >= MODULE_PASS_PCT;
}
