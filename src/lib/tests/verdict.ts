/**
 * ═══════════════════════════════════════════════════════════
 *  حكم الامتحان: سقف المستوى المستنتج + عتبة النجاح — دوال نقية
 *
 *  - المستوى المستنتج لا يتجاوز مستوى الامتحان نفسه. طالب A1 لا يُعطى B2 حتى لو
 *    أجاب إجابات صحيحة كلها (السقف يمنع استنتاجاً أعلى من الاختبار الذي أُجري).
 *  - في B1 وB2 كل وحدة تُقاس منفردة وتحتاج 60 نقطة (من 100). وحدة واحدة قوية
 *    لا تعوّض وحدة ضعيفة، وهذا ما تنص عليه صفحة نتائج Goethe-Institut لـB2 (الوحدة ناجحة عند 60 من 100 نقطة).
 *  - في A1 قاعدة الكتابي (35 من 75) تُحسب بـ a1WrittenStatus وتُعرض في الملخص الرسمي، ولا تدخل examPassed (وهو تقدير داخلي).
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
 * قاعدة الكتابي في A1 (Start Deutsch 1): إن كان الكتابي (استماع + قراءة + كتابة) أقل من 35 من 75،
 * فالتحدث «غير sinnvoll» لأن 60 لم تعد ممكنة حتى بأعلى درجة فيه (الحد الأعلى للتحدث 25).
 * المصدر الرسمي: Durchführungsbestimmungen A1 (1 سبتمبر 2025)، §6.3 من goethe.de (النص الألماني هو المعتمد). النص مُراجَع، والمنطق لم يتغيّر.
 * الكتابة عندنا تُقيَّم ذاتياً ولا رقم لها، فالدالة تُرجع «يحتاج تقييم الكتابة» بدل أن تخترع درجة.
 */
export const A1_WRITTEN_MIN = 35;

export type A1WrittenStatus = "unreachable" | "needs-schreiben" | "below" | "reached";

/**
 * @param hoerenPts  نقاط الاستماع الرسمية المحوّلة (من officialModulePoints)
 * @param lesenPts   نقاط القراءة الرسمية المحوّلة
 * @param schreibenPts نقاط الكتابة الذاتية، أو null إن لم تُقيَّم بعد
 * @param schreibenMax سقف الكتابة الرسمي (25)
 */
export function a1WrittenStatus(
  hoerenPts: number,
  lesenPts: number,
  schreibenPts: number | null,
  schreibenMax = 25,
): A1WrittenStatus {
  const measured = hoerenPts + lesenPts;
  if (measured + schreibenMax < A1_WRITTEN_MIN) return "unreachable";
  if (schreibenPts === null) return "needs-schreiben";
  return measured + schreibenPts >= A1_WRITTEN_MIN ? "reached" : "below";
}

/**
 * A2 الداخلي لا يقيس الشفهي، فحكمه تقدير داخلي على متوسط الأجزاء (تقريب للحاجز المكتوب 45/75)
 * وليس نجاحاً رسمياً. يُعرض للمتعلم بهذه الصفة، ولا يُخترع له درجة شفهية.
 */
export function isInternalEstimate(exam: TestLevel): boolean {
  return exam === "A2";
}

/**
 * أجزاء A2 الداخلي. «القواعد والمفردات» جزء واحد في الإعدادات، ويضم مهارتي grammatik وwortschatz.
 */
export const A2_PARTS: Readonly<Record<string, readonly string[]>> = {
  lesen: ["lesen"],
  hören: ["hören"],
  grammatik: ["grammatik", "wortschatz"],
  schreiben: ["schreiben"],
};

export interface VerdictSkill {
  skill?: string;
  pct: number;
  answered?: number;
}

/**
 * هل أُنجز كل جزء من أجزاء A2 (أُجيب عن سؤال واحد على الأقل فيه)؟
 * الجزء الذي لا يُعرف عدد إجاباته يُعدّ غير منجز: لا نفترض الإنجاز.
 */
export function a2PartsCompleted(skills: readonly VerdictSkill[]): boolean {
  return Object.values(A2_PARTS).every((names) =>
    skills.some((s) => s.skill !== undefined && names.includes(s.skill) && (s.answered ?? 0) > 0),
  );
}

/**
 * النجاح: منفرداً لكل وحدة في B1/B2، وعلى المتوسط في A1.
 * A2: المتوسط نفسه، مع شرط إنجاز كل الأجزاء. المتوسط على المكتوب يقارب الحاجز المكتوب
 * (45 من 75 = 60%)، أما الحاجز الشفهي (15 من 25) والمجموع (60 من 100) فلا يُقاسان هنا.
 * لذلك يبقى الحكم «تقدير داخلي» وليس نجاحاً رسمياً.
 */
export function examPassed(exam: TestLevel, skills: readonly VerdictSkill[]): boolean {
  if (skills.length === 0) return false;
  if (isModularExam(exam)) return skills.every((s) => s.pct >= MODULE_PASS_PCT);
  if (isInternalEstimate(exam) && !a2PartsCompleted(skills)) return false;
  const avg = skills.reduce((sum, s) => sum + s.pct, 0) / skills.length;
  return Math.round(avg) >= MODULE_PASS_PCT;
}
