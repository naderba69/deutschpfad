"use client";

import * as React from "react";
import Link from "next/link";
import {ArrowLeft, CheckCircle2} from "lucide-react";
import {LESSON_META} from "@/data/lessons/meta";
import {useProgress} from "@/components/providers/progress-provider";
import {isLevelLessonsDone} from "@/lib/progress-selectors";
import {claimLessonCompletionReward} from "@/lib/gamification/lesson-completion-reward";
import {Button} from "@/components/ui/button";
import {Lesson} from "@/types/lesson";

export const LEVEL_LABEL: Record<string, string> = {
  A1: "المبتدئ",
  A2: "ما قبل المتوسط",
  B1: "المتوسط",
  B2: "المتقدم",
};

/**
 * بطاقة إكمال الدرس — زر «أتممت هذا الدرس» (يُحفظ في التقدم)
 * + انتقال تلقائي للدرس التالي بعد 3 ثوانٍ (يمكن إلغاؤه)
 * + اقتراح امتحان الختم عند إتمام آخر درس في المستوى.
 */
export function LessonCompletion({ lesson }: { lesson: Lesson }) {
  const { completedLessonsSet, completeLesson, uncompleteLesson } = useProgress();
  const [teacherWord, setTeacherWord] = React.useState<string | null>(null);
  const done = completedLessonsSet.has(lesson.id);
  const level = lesson.level as "A1" | "A2" | "B1" | "B2";
  const index = LESSON_META.findIndex((l) => l.id === lesson.id);
  const next = index >= 0 && index < LESSON_META.length - 1 ? LESSON_META[index + 1] : undefined;

  // كلمة الأستاذ بعد الدرس (حسب شخصية المعلّم) — تُحمَّل عند الإتمام
  React.useEffect(() => {
    if (!done) return;
    void (async () => {
      try {
        const {getPersonality, motivationalByPersonality} = await import("@/lib/storage/teacher-personality");
        const p = await getPersonality();
        const core = motivationalByPersonality(p, "success");
        const nextPart = next ? ` \nالدرس القادم: «${next.titleAr}» — سنبني عليه مباشرة.` : " \nأتممت وحدات المسار. يمكنك تجربة اختبار التقدم الداخلي لمراجعة أدائك؛ لا يثبت ذلك مستوى CEFR أو الجاهزية الرسمية.";
        setTeacherWord(`${core}${nextPart}`);
      } catch {
        setTeacherWord(next ? `أحسنت! الدرس القادم: «${next.titleAr}».` : "أحسنت! أتممت المسار الكامل!");
      }
    })();
  }, [done, next]);

  return (
    <div className="mt-10 rounded-2xl border bg-muted/10 p-5">
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-start">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
              done ? "bg-success/15 text-success" : "bg-primary/10 text-primary"
            }`}
          >
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold">
              {done ? "أتممت هذا الدرس — أحسنت!" : "هل أتممت هذا الدرس؟"}
            </p>
            <p className="text-xs text-muted-foreground">
              {done
                ? "يُحفظ إنجازك في مسارك، ويمكنك الانتقال إلى «الدرس التالي» متى شئت."
                : "اضغط للإشارة إلى إتمامه — سيُحفظ في مسارك وتتقدّم السلسلة."}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center gap-2 sm:items-end">
          {done ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => uncompleteLesson(lesson.id)}>
                تراجع عن الإكمال
              </Button>
              {next ? (
                <Button asChild size="sm" className="gap-1.5">
                  <Link href={`/lesson/${next.id}`}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    الدرس التالي
                  </Link>
                </Button>
              ) : null}
            </div>
          ) : (
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => {
                completeLesson(lesson.id);
                // بطاقات القواعد تدخل المراجعة المتباعدة تلقائياً (ב7)؛ الإضافة idempotent
                void import("@/lib/srs/grammar-schedule").then(({scheduleLessonGrammar}) => scheduleLessonGrammar(lesson));
                // المكافأة (جواهر، نجوم، حدث) مرة واحدة لكل درس؛ التراجع ثم الإعادة لا تمنحها مجدداً
                if (claimLessonCompletionReward(lesson.id)) {
                  void import("@/lib/analytics/events").then(({recordEvent}) =>
                    recordEvent({ type: "lesson-completed", lessonId: lesson.id, unitId: lesson.unitId, ts: Date.now() }),
                  );
                  void import("@/lib/gamification/gems").then(({addGems, GEM_REWARDS}) =>
                    addGems(GEM_REWARDS.LESSON_COMPLETED),
                  );
                  // نجوم الإتقان: نجمة للإتمام + نجمة إن بلا أخطاء في هذا الدرس
                  void import("@/lib/gamification/mastery").then(({awardLessonStars}) =>
                    awardLessonStars(lesson.id),
                  );
                }
              }}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              أتممت هذا الدرس
            </Button>
          )}

          {done && teacherWord && (
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <div>
                <p className="text-[11px] font-bold text-primary">كلمة أستاذك بعد الدرس</p>
                <p className="mt-0.5 whitespace-pre-line text-sm leading-relaxed text-foreground">{teacherWord}</p>
              </div>
            </div>
          )}

          {done && (
            <div className="mt-3 grid grid-cols-1 w-full gap-2 rounded-xl bg-card/60 p-3 sm:grid-cols-3">
              <div className="text-center">
                <p className="font-de text-lg font-extrabold text-primary">{lesson.theory.length}</p>
                <p className="text-[11px] font-bold text-muted-foreground">كتل نظرية (قواعد + تريكات)</p>
              </div>
              <div className="text-center">
                <p className="font-de text-lg font-extrabold text-primary">{lesson.practiceBank.length + lesson.writing.length}</p>
                <p className="text-[11px] font-bold text-muted-foreground">تمريناً تفاعلياً</p>
              </div>
              <div className="text-center">
                <p className="font-de text-lg font-extrabold text-success">{lesson.flashcards.length}</p>
                <p className="text-[11px] font-bold text-muted-foreground">بطاقة مراجعة</p>
              </div>
            </div>
          )}

          {/* اقتراح امتحان الختم عند إتمام كل دروس المستوى */}
          {done && isLevelLessonsDone([...completedLessonsSet], level) && (
            <div className="mt-1 flex items-center gap-2 rounded-lg bg-gold/15 px-3 py-1.5 text-xs font-bold text-gold-strong">
              أتممت كل دروس {level}
              <Link href={`/tests/seal/${level.toLowerCase()}`} className="underline hover:opacity-80">
                امتحان الختم
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
