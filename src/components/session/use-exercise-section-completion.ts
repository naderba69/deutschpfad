"use client";

import * as React from "react";

import {markSectionCompleted} from "@/lib/session/section-completion";
import {countSolvedRequired, isSectionSolved} from "@/lib/session/solved";

export interface ExerciseSectionCompletion {
  /** يُستدعى مع كل نتيجة تمرين داخل القسم */
  report: (key: string, correct: boolean) => void;
  /** كم مفتاحاً مطلوباً أُجيب صحيحاً في هذه الزيارة، ومجموع المطلوب */
  progress: {solved: number; total: number};
}

/**
 * يعيد `report(key, correct)` تُستدعى مع كل نتيجة تمرين داخل القسم، وعدّاد التقدم.
 * عند اكتمال كل المفاتيح المطلوبة إجابةً صحيحة يُسجَّل إنجاز القسم مرة واحدة.
 */
export function useExerciseSectionCompletion(
  lessonId: string,
  sectionId: string,
  requiredKeys: readonly string[],
): ExerciseSectionCompletion {
  const solved = React.useRef(new Set<string>());
  const required = React.useRef(requiredKeys);
  const finished = React.useRef(false);
  const [solvedCount, setSolvedCount] = React.useState(0);
  required.current = requiredKeys;

  const report = React.useCallback(
    (key: string, correct: boolean) => {
      if (!correct || finished.current) return;
      solved.current.add(key);
      setSolvedCount(countSolvedRequired(required.current, solved.current));
      if (isSectionSolved(required.current, solved.current)) {
        finished.current = true;
        void markSectionCompleted(lessonId, sectionId).catch(() => undefined);
      }
    },
    [lessonId, sectionId],
  );

  return {report, progress: {solved: solvedCount, total: new Set(requiredKeys).size}};
}
