import type { Exercise, Lesson } from "@/types/lesson";
import {LESSON_META} from "@/data/lessons/meta";

/**
 * ═══════════════════════════════════════════════════════════
 *  مولّد المراجعة التراكمية (Interleaving Review Generator)
 *  — يضمن أن كل درس يملك مراجعة تراكمية —
 *  · إن كان الدرس يملك review محدداً → يستخدمه
 *  · وإلا يولّد 3 أسئلة MCQ من الدروس السابقة (نفس المستوى
 *    بترتيب أدنى + كل دروس المستويات السابقة) — تطبيق حقيقي
 *    لمبدأ «التكرار المتداخل»: إعادة تنشيط القديم قبل الجديد.
 * ═══════════════════════════════════════════════════════════
 */

const LEVEL_ORDER: Record<string, number> = { A1: 0, A2: 1, B1: 2, B2: 3 };

/** ترتيب المستويات كسلسلة تقدم (لكل مستوى ما قبله) */
export const PREVIOUS_LEVEL_LABEL: Record<string, string> = {
  A1: "المستوى",
  A2: "A1",
  B1: "A2",
  B2: "B1",
};

/**
 * عنوان المراجعة كما يجب أن يُعرض فعلاً — مشتقّاً من *محتوى* البنود لا من
 * مستوى الدرس وحده.
 *
 * كان العنوان يُقرأ من `PREVIOUS_LEVEL_LABEL[lesson.level]`، أي أنه يفترض أن
 * كل بنود المراجعة تأتي من المستوى السابق مباشرةً. لكن المراجعة التراكمية
 * الحقيقية تخلط المستويات عمداً: `b1-03` يراجع A1 وB1 معاً، و`b2-10` يراجع
 * B2 نفسه. فكان العنوان يقول «مراجعة تراكمية من A2» فوق سؤال نصُّه «مراجعة من
 * A1» — تناقض ظاهر للمتعلّم في أكثر من أربعين بنداً.
 *
 * الحل: نستخرج وسوم المستويات من نصوص التعليمات ونبني العنوان منها.
 */
export function reviewLevelLabel(review: Exercise[], lessonLevel: string): string {
  const found: string[] = [];
  for (const ex of review) {
    const ins = (ex as { instructionAr?: string }).instructionAr ?? "";
    // نتجنّب مطابقة معرّفات الدروس (a1-03) فنشترط ألّا يتبع الوسمَ شَرطةٌ ورقم
    for (const m of ins.matchAll(/(?<![a-zA-Z-])(A1|A2|B1|B2)(?![-\d])/g)) {
      if (!found.includes(m[1])) found.push(m[1]);
    }
  }
  if (found.length === 0) return PREVIOUS_LEVEL_LABEL[lessonLevel] ?? "مستوى سابق";
  const ordered = found.sort((a, b) => (LEVEL_ORDER[a] ?? 0) - (LEVEL_ORDER[b] ?? 0));
  if (ordered.length === 1) return ordered[0];
  return `${ordered.slice(0, -1).join(" و")} و${ordered[ordered.length - 1]}`;
}

/**
 * هل يُتوقَّع لهذا الدرس قسم «مراجعة تراكمية» قبل تحميل الأسئلة؟
 *
 * حالة متزامنة تُستعمل في التصيير الأول (خادم + عميل): مراجعة مكتوبة يدوياً،
 * أو درس ليس الأول في المنهج (تُولَّد أسئلته من الدروس السابقة). بلا هذا
 * الشرط كان القسم يُلحق بعد التحميل، فيلتفّ شريط الأقسام من صفّ إلى صفّين
 * ويهتزّ الدرس كله — CLS 0.192 في /lesson/b2-03. النتيجة النهائية تُصحَّح
 * بعد وصول الأسئلة عبر `reviewLoaded`.
 */
export function likelyHasInterleavedReview(lesson: Pick<Lesson, "id" | "review">): boolean {
  if (Array.isArray(lesson.review) && lesson.review.length > 0) return true;
  return LESSON_META.findIndex((l) => l.id === lesson.id) > 0;
}

/** هل يملك الدرس مراجعة مكتوبة يدوياً؟ */
function hasManualReview(lesson: Lesson): boolean {
  return Array.isArray(lesson.review) && lesson.review.length > 0;
}

/** بناء مراجعة تراكمية للدرس (يدوية أو مولّدة) */
export async function buildInterleavedReview(lesson: Lesson): Promise<Exercise[]> {
  // 1) مراجعة يدوية إن وُجدت
  if (hasManualReview(lesson)) return lesson.review as Exercise[];

  // 2) توليد من الدروس السابقة (تحميل كسول حتى لا يثقل الحزمة)
  try {
    const { LESSONS } = await import("@/data/lessons");
    const currentLevelIdx = LEVEL_ORDER[lesson.level] ?? 0;
    // الدروس السابقة = ما يسبق الدرس في تسلسل المنهج نفسه (لا حقل order، لأنه غير متمايز بين الدروس)
    const seqNum = (id: string) => Number(id.split("-")[1] ?? 0);
    const sequence = [...LESSONS].sort(
      (a, b) =>
        (LEVEL_ORDER[a.level] ?? 0) - (LEVEL_ORDER[b.level] ?? 0) || seqNum(a.id) - seqNum(b.id),
    );
    const position = sequence.findIndex((l) => l.id === lesson.id);
    const previousLessons = position > 0 ? sequence.slice(0, position) : [];

    // نجمع أسئلة MCQ من الدروس السابقة (اختيار متنوع)
    const mcqs = previousLessons.flatMap((sourceLesson) =>
      sourceLesson.miniTest
        .filter((question): question is Extract<Exercise, { type: "multiple-choice" }> => question.type === "multiple-choice")
        .map((question) => ({sourceLessonId: sourceLesson.id, question})),
    );

    // خلط بسيط واختيار 3 (أو كل ما توفر)
    const shuffled = shuffleUnbiased(mcqs);
    const picked = shuffled.slice(0, 3);

    if (picked.length === 0) return [];

    // تضمين مصدر السؤال في المعرف كي لا يندمج سؤالان عشوائيان في إدخال خطأ واحد.
    return picked.map(({sourceLessonId, question}) => ({
      ...question,
      id: `review-${lesson.id}-${sourceLessonId}-${question.id}`,
      instructionAr: `مراجعة تراكمية من مستوى سابق: ${question.questionAr ?? question.instructionAr ?? ""}`,
    }));
  } catch {
    return [];
  }
}


/** خلط غير منحاز (Fisher–Yates) على نسخة؛ الأصل لا يتغيّر. */
export function shuffleUnbiased<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
