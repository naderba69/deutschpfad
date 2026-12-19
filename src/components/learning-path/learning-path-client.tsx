"use client";

import * as React from "react";
import Link from "next/link";
import {Eraser, Flag, Info, Sparkles} from "lucide-react";
import {LESSON_META} from "@/data/lessons/meta";

import {LevelSection} from "@/components/learning-path/level-section";
import {PathTools} from "@/components/learning-path/path-tools";
import {SequentialPath} from "@/components/learning-path/sequential-path";
import {TrainingPanel} from "@/components/learning-path/training-stop";
import {useAdaptiveTraining} from "@/components/learning-path/use-adaptive-training";
import {WindingPath} from "@/components/learning-path/winding-path";
import {useProgress} from "@/components/providers/progress-provider";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import {ConfirmDialog} from "@/components/ui/confirm-dialog";
import {Progress} from "@/components/ui/progress";
import {LEVELS, TOTAL_UNITS, getUnitsByLevel} from "@/lib/constants/curriculum";
import {cn} from "@/lib/utils";
import type { LevelCode } from "@/types/curriculum";
import {getActiveLevel, getLevelCompletion, getOverallProgress} from "@/lib/progress-selectors";
import {FilterChip} from "@/components/ui/filter-chip";

/**
 * عميل خارطة الطريق — يحمل كل المنطق التفاعلي
 * (التقدم من مخزن LocalStorage عبر ProgressProvider)
 */
export function LearningPathClient() {
  const { completedUnits, sealedLevels, isHydrated, resetProgress, completedLessonsSet } =
    useProgress();

  const overallPct = isHydrated ? getOverallProgress(completedUnits) : 0;
  const activeLevel = isHydrated ? getActiveLevel(completedUnits, sealedLevels) : "A1";
  // مستوى الخريطة المتعرجة المحدد (يبدأ من مستوى المستخدم النشط)
  const [mapLevel, setMapLevel] = React.useState<LevelCode>(activeLevel);
  React.useEffect(() => {
    if (isHydrated) setMapLevel(activeLevel as LevelCode);
  }, [isHydrated, activeLevel]);

  const [resetDialogOpen, setResetDialogOpen] = React.useState(false);
  // التدريب الموصى به يُحسب من تقدم المتعلم محلياً (لا يُرسل شيئاً خارج الجهاز)
  const training = useAdaptiveTraining();

  const confirmReset = () => {
    resetProgress();
    // إعادة تعيين كاملة للتقدم: العدادات التراكمية (XP/المستوى) + الملف الشخصي
    // حتى لا تبقى قيم قديمة ظاهرة بعد المسح. (سجل الأحداث يُبقى كسجل نشاط.)
    void import("@/lib/gamification/counters").then(({resetCounters}) => resetCounters());
    void import("@/lib/storage/learner").then(({clearLearnerProfile}) => clearLearnerProfile());
  };

  if (!isHydrated) {
    // G16: قبل الترطيب (وبلا JavaScript) تظهر خريطة المستويات الثابتة بدل هياكل فارغة.
    // لا تعتمد على التقدم المحفوظ محلياً؛ يبقى التقدم الشخصي مخفياً حتى الترطيب.
    return (
      <div className="space-y-6">
        <ul className="grid gap-4 sm:grid-cols-2" aria-label="مستويات المنهج">
          {LEVELS.map((level) => (
            <li key={level.code} className="rounded-2xl border bg-card p-5 shadow-soft">
              <p className="text-xs font-bold text-muted-foreground">{level.titleAr}</p>
              <p className="mt-1 text-xl font-extrabold">
                <span className="font-de">{level.code}</span> · <span className="font-de">{level.titleDe}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {getUnitsByLevel(level.code).length} وحدة
              </p>
            </li>
          ))}
        </ul>
        {/* بند رحلة التلميذ 3: روابط الدروس تُرسَم في HTML الخادم (بلا JavaScript) */}
        <nav aria-label="دروس المسار">
          <ol className="grid gap-2 sm:grid-cols-2">
            {LESSON_META.map((l) => (
              <li key={l.id}>
                <Link href={`/lesson/${l.id}`} className="font-de text-sm font-semibold text-primary hover:underline">
                  {l.id} · {l.titleDe}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <p className="text-sm text-muted-foreground" role="status">
          جارٍ تحميل تقدّمك المحفوظ على هذا الجهاز…
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ملخص التقدم */}
      <Card className="overflow-hidden">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Flag className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="text-lg font-bold">تقدمك في المنهج</h2>
            </div>
            <div className="flex items-center gap-4">
              <Progress
                value={overallPct}
                className="h-3"
                aria-label={`التقدم الإجمالي: ${overallPct}%`}
              />
              <span className="font-de shrink-0 text-xl font-extrabold text-primary">
                {overallPct}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              أكملت{" "}
              <span className="font-de font-semibold text-foreground">
                {completedUnits.length}
              </span>{" "}
              من أصل{" "}
              <span className="font-de font-semibold text-foreground">{TOTAL_UNITS}</span> وحدة.
              مستواك الحالي:{" "}
              <span className="font-de font-semibold text-primary">{activeLevel}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="ghost" size="sm" onClick={() => setResetDialogOpen(true)} className="justify-start text-destructive hover:text-destructive">
              <Eraser className="h-4 w-4" aria-hidden="true" />
              إعادة تعيين التقدم
            </Button>
          </div>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={resetDialogOpen}
        onOpenChange={setResetDialogOpen}
        title="مسح كل التقدم المحفوظ؟"
        description="سيُمسح تقدمك على هذا الجهاز بالكامل. لا يمكن التراجع عن هذا الإجراء."
        confirmLabel="مسح الكل"
        destructive
        onConfirm={confirmReset}
      />

      {/* ═══ الخريطة المتعرجة (Path) — رؤية Duolingo للمسار ═══ */}
      <div className="rounded-2xl border bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-sm font-extrabold">
            خريطة المسار المتعرجة — درساً بدرس
          </h2>
          <div className="flex gap-1 rounded-full border bg-muted/40 p-0.5">
            {LEVELS.map((l) => (
              <FilterChip
                key={l.code}
                onClick={() => setMapLevel(l.code)}
                active={mapLevel === l.code}
              >
                {l.code}
              </FilterChip>
            ))}
          </div>
        </div>
        <WindingPath level={mapLevel} completedLessons={completedLessonsSet} />
      </div>

      {/* تدريبك الآن: محطات مُستخرجة من تقدمك وأخطائك وآخر اختبار */}
      <TrainingPanel items={training.items} ready={training.ready} />

      {/* ═══ المسار الكامل درساً بدرس (المنهجية المرتبة) ═══ */}
      <SequentialPath training={training.items} />

      {/* أدوات المنصة مدمجة في المسار (مصدر واحد: lib/learning-path-tools) */}
      <PathTools />

      {/* قائمة المستويات (نظرة عامة على الوحدات) */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 className="text-sm font-bold text-muted-foreground">
            نظرة عامة على الوحدات (مع تقدمك وامتحان الختم)
          </h2>
        </div>
        <div className="space-y-5">
          {LEVELS.map((level) => (
            <LevelSection
              key={level.code}
              level={level}
              completion={getLevelCompletion(completedUnits, level.code)}
              sealed={sealedLevels ?? []}
              units={getUnitsByLevel(level.code)}
              completed={completedUnits}
              isActive={level.code === activeLevel}
            />
          ))}
        </div>
      </div>

      {/* ملاحظة الحفظ المحلي */}
      <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-gold-strong" aria-hidden="true" />
        تقدمك يُحفظ تلقائياً في متصفحك (LocalStorage) — ويعمل دون اتصال بالإنترنت.
      </p>
    </div>
  );
}
