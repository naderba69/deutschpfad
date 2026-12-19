"use client";

import * as React from "react";

import {markSectionCompleted} from "@/lib/session/section-completion";
import {countSolvedRequired, isSectionSolved} from "@/lib/session/solved";
import {clearSolvedKeys, readSolvedKeys, writeSolvedKeys} from "@/lib/session/solved-store";

export interface ExerciseSectionCompletion {
  /** يُستدعى مع كل نتيجة تمرين داخل القسم */
  report: (key: string, correct: boolean) => void;
  /** كم مفتاحاً مطلوباً أُجيب صحيحاً (هذه الزيارة أو سابقتها)، ومجموع المطلوب */
  progress: {solved: number; total: number};
}

function localStore(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

/**
 * يعيد `report(key, correct)` تُستدعى مع كل نتيجة تمرين داخل القسم، وعدّاد التقدم.
 * الإجابات الصحيحة تُحفظ محلياً، فلا تضيع عند مغادرة القسم.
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

  // استعادة الإجابات الصحيحة من زيارة سابقة. بعد الرندر (لا أثناءه) لتفادي اختلاف الخادم والمتصفح.
  React.useEffect(() => {
    const store = localStore();
    for (const key of readSolvedKeys(store, lessonId, sectionId)) solved.current.add(key);
    setSolvedCount(countSolvedRequired(required.current, solved.current));
    if (isSectionSolved(required.current, solved.current)) {
      // الإنجاز مُسجَّل عادةً؛ الاستدعاء هنا idempotent ويُصلح حالة تعذّر التسجيل سابقاً
      finished.current = true;
      void markSectionCompleted(lessonId, sectionId).catch(() => undefined);
      clearSolvedKeys(store, lessonId, sectionId);
    }
  }, [lessonId, sectionId]);

  const report = React.useCallback(
    (key: string, correct: boolean) => {
      if (!correct || finished.current) return;
      solved.current.add(key);
      setSolvedCount(countSolvedRequired(required.current, solved.current));
      const store = localStore();
      if (isSectionSolved(required.current, solved.current)) {
        finished.current = true;
        void markSectionCompleted(lessonId, sectionId).catch(() => undefined);
        clearSolvedKeys(store, lessonId, sectionId);
      } else {
        writeSolvedKeys(store, lessonId, sectionId, [...solved.current]);
      }
    },
    [lessonId, sectionId],
  );

  return {report, progress: {solved: solvedCount, total: new Set(requiredKeys).size}};
}
