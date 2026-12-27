import {addLessonFlashcards} from "@/lib/srs/flashcard-service";
import type {Flashcard} from "@/types/lesson";

/**
 * جدولة بطاقات القواعد تلقائياً (ב7 / ب6 / ب7).
 *
 * قبل هذا الملف كانت بطاقات الدرس تدخل جدول المراجعة فقط عند نقرة المتعلم على
 * «أضف إلى المراجعة»، فكانت نقاط التبديل (مثل Perfekt بـsein وhaben) تُنسى بلا جدولة.
 *
 * - بطاقات «grammar» من الدرس تدخل المراجعة تلقائياً عند إتمامه.
 * - بطاقات نقاط التبديل (transition: true) من مستوى أدنى تدخل المراجعة تلقائياً عند
 *   إتمام أي درس من مستوى أعلى (ب7، §0.83). لا يُضيفها المتعلم ولا الوكيل يدوياً.
 * والإضافة idempotent: addLessonFlashcards لا يكرّر بطاقة موجودة.
 */

const LEVEL_ORDER = ["A1", "A2", "B1", "B2"] as const;

/** بطاقات القواعد فقط من قائمة بطاقات الدرس */
export function grammarCardsOf(cards: readonly Flashcard[] | undefined): Flashcard[] {
  return (cards ?? []).filter((card) => card.kind === "grammar");
}

/**
 * نقاط التبديل من المستويات الأدنى من `level`. لا شيء للمستوى الأول.
 * يعيد بطاقات فريدة المعرّف.
 */
export function transitionCardsBefore(
  level: string | undefined,
  lessons: readonly {level?: string; flashcards?: readonly Flashcard[]}[],
): Flashcard[] {
  const rank = LEVEL_ORDER.indexOf(level as (typeof LEVEL_ORDER)[number]);
  if (rank <= 0) return [];
  const seen = new Set<string>();
  const out: Flashcard[] = [];
  for (const lesson of lessons) {
    const lessonRank = LEVEL_ORDER.indexOf(lesson.level as (typeof LEVEL_ORDER)[number]);
    if (lessonRank < 0 || lessonRank >= rank) continue;
    for (const card of lesson.flashcards ?? []) {
      if (card.kind !== "grammar" || !card.transition || seen.has(card.id)) continue;
      seen.add(card.id);
      out.push(card);
    }
  }
  return out;
}

/** يجدول بطاقات قواعد الدرس ونقاط التبديل من المستويات الأدنى. يعيد عدد البطاقات المضافة فعلاً. */
export async function scheduleLessonGrammar(lesson: {
  level?: string;
  flashcards?: readonly Flashcard[];
}): Promise<number> {
  const own = grammarCardsOf(lesson.flashcards);
  const {LESSONS} = await import("@/data/lessons");
  const transition = transitionCardsBefore(lesson.level, LESSONS);
  const merged = new Map<string, Flashcard>();
  for (const card of [...own, ...transition]) merged.set(card.id, card);
  const cards = [...merged.values()];
  if (cards.length === 0) return 0;
  return addLessonFlashcards(cards);
}
