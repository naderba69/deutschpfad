import {addLessonFlashcards} from "@/lib/srs/flashcard-service";
import type {Flashcard} from "@/types/lesson";

/**
 * جدولة بطاقات القواعد تلقائياً (ב7 / ب6).
 *
 * قبل هذا الملف كانت بطاقات الدرس تدخل جدول المراجعة فقط عند نقرة المتعلم على
 * «أضف إلى المراجعة»، فكانت نقاط التبديل (مثل Perfekt بـsein وhaben) تُنسى بلا جدولة.
 * الآن تُضاف بطاقات «grammar» تلقائياً عند إتمام الدرس. والإضافة idempotent:
 * addLessonFlashcards لا يضيف البطاقة المكرّرة، فإتمام الدرس مرتين لا يكرّرها.
 */

/** بطاقات القواعد فقط من قائمة بطاقات الدرس */
export function grammarCardsOf(cards: readonly Flashcard[] | undefined): Flashcard[] {
  return (cards ?? []).filter((card) => card.kind === "grammar");
}

/** يجدول بطاقات قواعد الدرس في المراجعة المتباعدة. يعيد عدد البطاقات المضافة فعلاً. */
export async function scheduleLessonGrammar(lesson: {flashcards?: readonly Flashcard[]}): Promise<number> {
  const cards = grammarCardsOf(lesson.flashcards);
  if (cards.length === 0) return 0;
  return addLessonFlashcards(cards);
}
