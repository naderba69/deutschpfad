/**
 * اختيار خانات «نقائص تجنّبها» في ملخص الدرس (docs/PATH-DESIGN-A1-01-AR.md، القسم 9).
 *
 * القاعدة: تُملأ الخانات أولاً بأخطاء المتعلم نفسه المسجّلة في هذا الدرس على هذا الجهاز،
 * ثم تُكمَل بالأخطاء الشائعة المكتوبة في الدرس. لا تُعرض أخطاء من دروس أخرى.
 *
 * ملاحظة: سجل الأخطاء محلي على الجهاز (IndexedDB)، ولا يُعد تقييماً لمستوى المتعلم.
 */
import type {NotebookEntry} from "@/lib/storage/error-notebook";

export interface CommonMistakeInput {
  wrong: string;
  right: string;
  whyAr: string;
}

export type MistakeSlot =
  | {
      kind: "own";
      key: string;
      count: number;
      errorType: string;
      explanation: string;
      correctAnswer?: string;
    }
  | {
      kind: "common";
      key: string;
      wrong: string;
      right: string;
      whyAr: string;
    };

/** إدخالات المتعلم المؤهلة لهذا الدرس: مسجّلة فيه، ولها شرح أو تصحيح يُعرض، وغير مُعلَّمة كمُراجَعة. */
export function ownMistakesForLesson(rows: NotebookEntry[], lessonId: string): NotebookEntry[] {
  return rows
    .filter((r) => r.lessonId === lessonId && !r.mastered && Boolean(r.explanation || r.correctAnswer))
    .sort((a, b) => b.count - a.count || b.lastAt - a.lastAt);
}

/** يبني الخانات بعدد ثابت `slots`: أخطاء المتعلم أولاً ثم الشائعة من الدرس. */
export function pickMistakeSlots(
  rows: NotebookEntry[],
  lessonId: string,
  commonMistakes: CommonMistakeInput[],
  slots: number,
): MistakeSlot[] {
  const own = ownMistakesForLesson(rows, lessonId)
    .slice(0, slots)
    .map<MistakeSlot>((r) => ({
      kind: "own",
      key: r.id,
      count: r.count,
      errorType: r.errorType,
      explanation: r.explanation,
      correctAnswer: r.correctAnswer,
    }));
  const remaining = Math.max(0, slots - own.length);
  const common = commonMistakes.slice(0, remaining).map<MistakeSlot>((m, i) => ({
    kind: "common",
    key: `common-${i}`,
    wrong: m.wrong,
    right: m.right,
    whyAr: m.whyAr,
  }));
  return [...own, ...common];
}
