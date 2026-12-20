"use client";

import * as React from "react";
import Link from "next/link";
import {ArrowLeft, ArrowRight} from "lucide-react";
import {LESSON_META} from "@/data/lessons/meta";
import {LangDe} from "@/components/shared/lang-de";
import {localDayKey as localDayKeyNow} from "@/lib/time/local-day";

/**
 * مؤشر موضع الدرس في المسار الكامل؛ العدد مشتق من فهرس الدروس الحالي.
 */
export function LessonPosition({ lessonId }: { lessonId: string }) {
  const index = LESSON_META.findIndex((l) => l.id === lessonId);
  if (index === -1) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 font-de text-[11px] font-bold text-muted-foreground">
      {index + 1} / {LESSON_META.length}
    </span>
  );
}

/**
 * شريط هدف اليوم — يذكّر المتعلم بهدفه اليومي ويظهر تقدّم إكمال الدرس.
 */
export function DailyGoalBar() {
  // القيم الافتراضية تُرسَم في HTML الخادمي أيضاً: كان الشريط يُضاف بعد التحميل فيدفع الدرس 62px (CLS 0.17).
  const [profile, setProfile] = React.useState<{ dailyGoalMinutes?: number; studyHour?: number }>({dailyGoalMinutes: 20});
  const [minutesToday, setMinutesToday] = React.useState(0);

  React.useEffect(() => {
    void import("@/lib/storage/learner").then(({getLearnerProfile}) => getLearnerProfile().then(setProfile));
  }, []);

  // وقت فعلي: كل 15 ثانية تُضاف المدة إن كان التبويب مرئياً (بند رحلة التلميذ 5)
  React.useEffect(() => {
    let last = Date.now();
    const tick = () => {
      const now = Date.now();
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        void import("@/lib/study/study-time").then(({addStudySeconds, studyMinutesToday}) => {
          addStudySeconds(localDayKeyNow(), Math.round((now - last) / 1000));
          setMinutesToday(studyMinutesToday());
        });
      }
      last = now;
    };
    setMinutesToday(0);
    void import("@/lib/study/study-time").then(({studyMinutesToday}) => setMinutesToday(studyMinutesToday()));
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const goal = profile.dailyGoalMinutes ?? 20;
  const studyHour = profile.studyHour;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-4 py-2.5 text-sm">
      <p className="text-sm font-semibold">
        هدف اليوم: <span className="font-de font-extrabold text-gold-strong">{goal} دقيقة</span>
        <span className="ms-2 text-muted-foreground">
          · درسته اليوم: <span className="font-de font-bold">{minutesToday}</span> دقيقة
        </span>
        {studyHour !== undefined && (
          <span className="ms-2 text-muted-foreground">
            · وقتك المفضل: <span className="font-de font-bold">{String(studyHour).padStart(2, "0")}:00</span>
          </span>
        )}
      </p>
    </div>
  );
}

/**
 * شريط التنقل بين الدروس — يجد الدرس الحالي في المسار الكامل
 * ويعرض «الدرس السابق / التالي» للانتقال المباشر (من a1-00 حتى b2-10).
 */
export function LessonPrevNext({ lessonId }: { lessonId: string }) {
  const index = LESSON_META.findIndex((l) => l.id === lessonId);
  if (index === -1) return null;
  const prev = index > 0 ? LESSON_META[index - 1] : undefined;
  const next = index < LESSON_META.length - 1 ? LESSON_META[index + 1] : undefined;

  return (
    <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/lesson/${prev.id}`}
          className="group flex items-center gap-3 rounded-xl border border-muted bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
        >
          <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-muted-foreground">الدرس السابق</p>
            <p className="break-words text-sm font-bold [overflow-wrap:anywhere]">
              <LangDe className="font-bold">{prev.titleDe}</LangDe>
            </p>
            <p className="break-words text-xs text-muted-foreground [overflow-wrap:anywhere]">{prev.titleAr}</p>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/lesson/${next.id}`}
          className="group flex items-center justify-end gap-3 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 text-start transition-colors hover:bg-primary/[0.08]"
        >
          <div className="min-w-0 text-end">
            <p className="text-[11px] font-bold text-primary">الدرس التالي — تابع المسار</p>
            <p className="break-words text-sm font-bold [overflow-wrap:anywhere]">
              <LangDe className="font-bold">{next.titleDe}</LangDe>
            </p>
            <p className="break-words text-xs text-muted-foreground [overflow-wrap:anywhere]">{next.titleAr}</p>
          </div>
          <ArrowLeft className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        </Link>
      ) : (
        <div className="flex items-center justify-end">
          <Link
            href="/learning-path#path-b2"
            className="inline-flex items-center gap-1.5 rounded-xl border border-success/40 bg-success/10 px-4 py-3 text-sm font-bold text-success transition-colors hover:bg-success/15"
          >
            أتممت المسار الكامل — عد لخارطة الطريق
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
