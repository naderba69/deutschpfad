"use client";

import * as React from "react";

import {useProgress} from "@/components/providers/progress-provider";
import {getMistakeStatsResult} from "@/lib/storage/mistake-dictionary";
import {getLastTestResultResult} from "@/lib/storage/test-results-store";
import {buildAdaptiveTraining, type MistakeCount, type TrainingItem} from "@/lib/learning-path/adaptive-training";
import {getActiveLevel} from "@/lib/progress-selectors";

/**
 * يجمع إشارات المتعلم المحلية (التقدم + آخر اختبار + أنماط الأخطاء)
 * ويحسب محطات التدريب الموصى بها. لا يُرسل شيئاً خارج الجهاز.
 * قبل الترطيب تكون القائمة فارغة و ready=false لتفادي عرض اقتراحات خاطئة.
 */
export function useAdaptiveTraining(): {items: TrainingItem[]; ready: boolean; activeLevel: TrainingItem["level"]} {
  const {isHydrated, completedUnits: unitsRaw, sealedLevels: sealedRaw, completedLessons: lessonsRaw} = useProgress();
  // قد تغيب الحقول في بيانات قديمة؛ القيم الافتراضية تحمي الحساب
  const completedUnits = React.useMemo(() => unitsRaw ?? [], [unitsRaw]);
  const sealedLevels = React.useMemo(() => sealedRaw ?? [], [sealedRaw]);
  const completedLessons = React.useMemo(() => lessonsRaw ?? [], [lessonsRaw]);
  const activeLevel = getActiveLevel(completedUnits, sealedLevels);
  const [signals, setSignals] = React.useState<{
    lastTest: Parameters<typeof buildAdaptiveTraining>[0]["lastTest"];
    mistakes: MistakeCount[];
  } | null>(null);

  // الإشارات تُقرأ من التخزين المحلي، ويُعاد قراءتها كلما تغيّر التقدم
  const progressKey = `${completedLessons.length}|${completedUnits.length}|${sealedLevels.join(",")}`;
  React.useEffect(() => {
    if (!isHydrated) return;
    let cancelled = false;
    void (async () => {
      const [testRead, mistakeRead] = await Promise.all([getLastTestResultResult(), getMistakeStatsResult()]);
      if (cancelled) return;
      const test = testRead.ok ? testRead.value : null;
      setSignals({
        lastTest: test
          ? {level: test.level, skillResults: test.skillResults, reinforcement: test.reinforcement}
          : null,
        mistakes: mistakeRead.ok
          ? mistakeRead.stats.map((s) => ({errorType: s.errorType, count: s.count}))
          : [],
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [isHydrated, progressKey]);

  const items = React.useMemo(() => {
    if (!isHydrated || !signals) return [];
    return buildAdaptiveTraining({
      activeLevel,
      completedLessons,
      completedUnits,
      sealedLevels,
      lastTest: signals.lastTest,
      mistakes: signals.mistakes,
    });
  }, [isHydrated, signals, activeLevel, completedLessons, completedUnits, sealedLevels]);

  return {items, ready: isHydrated && signals !== null, activeLevel};
}
