/**
 * تجهيز أسئلة نص القراءة قبل العرض: خلط الخيارات مع نقل موضع الإجابة الصحيحة.
 *
 * لماذا؟ بيانات المكتبة كُتبت بالإجابة الصحيحة في الموضع الأول في معظم الأسئلة
 * (45 من 51 في مكتبة القراءة، و37 من 39 في مكتبة B2 الموازية). فكان المتعلم يحصل
 * على نتيجة كاملة باختيار الخيار الأول دائماً. نفس الخلل عولج في الاختبارات
 * (lib/tests/shuffle-questions.ts)، وهذا الملف يطبّق المبدأ نفسه على القراءة.
 */

import {shuffleOptions} from "@/lib/tests/shuffle-questions";

export interface ReadingQuestion {
  q: string;
  qAr: string;
  options: string[];
  correct: number;
}

export function prepareReadingQuestions<T extends ReadingQuestion>(questions: readonly T[]): T[] {
  return questions.map((question) => {
    const shuffled = shuffleOptions(question.options, question.correct);
    return {...question, options: shuffled.options, correct: shuffled.correctIndex};
  });
}
