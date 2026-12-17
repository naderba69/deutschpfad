"use client";

import * as React from "react";
import {Award, BookOpen, GraduationCap, Lightbulb, RotateCcw} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Progress} from "@/components/ui/progress";
import {saveTestResult} from "@/lib/storage/test-results-store";
import type { TestResult } from "@/types/test";
import { isInternalEstimate } from "@/lib/tests/verdict";

const SKILL_LABEL: Record<string, string> = {
  grammatik: "القواعد",
  wortschatz: "المفردات",
  lesen: "القراءة",
  hören: "الاستماع",
  schreiben: "الكتابة",
  sprechen: "التحدث",
};

interface ResultsPanelProps {
  result: TestResult;
  onRetry?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  /** يُستدعى بعد حفظ النتيجة (لربط امتحان الختم بفتح المستويات) */
  onComplete?: (result: TestResult) => void;
}

/**
 * لوحة النتائج — النسب لكل مهارة + المستوى المقدر + اقتراحات التقوية
 */
export function ResultsPanel({ result, onRetry, onNext, nextLabel, onComplete }: ResultsPanelProps) {
  const [saveFailed, setSaveFailed] = React.useState(false);
  // حفظ النتيجة تلقائياً (لتغذية تحليل الأخطاء والتقرير الأسبوعي)
  // أحدث onComplete دون أن تُعاد الحفظة عند تغيّر دالة الأب فقط
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;
  React.useEffect(() => {
    let mounted = true;
    setSaveFailed(false);
    void saveTestResult(result).then((saved) => {
      if (mounted) setSaveFailed(!saved);
    });
    onCompleteRef.current?.(result);
    return () => { mounted = false; };
  }, [result]);

  return (
    <div className="space-y-6">
      {/* النتيجة الإجمالية */}
      <div className="rounded-2xl border bg-muted/20 p-6 text-center">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          {result.passed ? (
            <GraduationCap className="h-8 w-8 text-success" aria-hidden="true" />
          ) : (
            <BookOpen className="h-8 w-8 text-primary" aria-hidden="true" />
          )}
        </span>
        <h3 className="mt-4 text-2xl font-extrabold">
          {result.passed
            ? result.kind === "level" && isInternalEstimate(result.level) ? "بلغت عتبة التقدير الداخلي (ليس نجاحاً رسمياً)" : "أحسنت! بلغت عتبة هذا التدريب"
            : "واصل التدريب — نتيجتك دون عتبة هذا التدريب"}
        </h3>
        <p className="font-de mt-2 text-4xl font-extrabold text-primary">{result.overallPct}%</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.kind === "diagnostic"
            ? <>اقتراح نقطة بدء تدريبية من هذه العينة: <span className="font-de font-bold text-primary">{result.estimatedLevel}</span> (ليس تصنيفاً معيارياً)</>
            : result.kind === "level"
              ? `نتيجة عينة أسئلة تدريب مستوى ${result.level}`
              : result.kind === "unit"
                ? "نتيجة أسئلة تدريب هذه الوحدة"
                : "نتيجة نشاط تدريبي"}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          النتيجة تخص عينة التدريب المصححة آلياً فقط؛ لا تُقيّم جودة إجابات الكتابة الحرة ولا تمثل مستوى CEFR رسمياً.
        </p>
        {result.kind === "level" && result.level === "A2" && (
          <p className="mt-3 rounded-lg border border-warning/40 bg-warning/10 p-3 text-right text-sm" role="note">
            <strong>تقدير داخلي وليس نجاحاً رسمياً.</strong> امتحان A2 الرسمي يشترط 60 من 100 إجمالاً، و45 من 75 في المكتوب، و15 من 25 في الشفهي. هذا الاختبار لا يقيس الجزء الشفهي، لذلك لا يطبّق الحاجز الشفهي ولا يعطي شهادة. تُحتسب العتبة فقط إذا أُنجزت الأجزاء الأربعة كلها (أُجيب عن سؤال واحد على الأقل في كل جزء)، والمتوسط على المكتوب يقارب حاجز 45 من 75.
          </p>
        )}
        {result.secondsUsed > 0 && (
          <p className="mt-1 text-xs text-muted-foreground">
            الزمن المستخدم: {Math.floor(result.secondsUsed / 60)} دقيقة و{result.secondsUsed % 60} ثانية
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {onNext && (
            <Button onClick={onNext} className="gap-1.5">
              <Award className="h-4 w-4" aria-hidden="true" />
              {nextLabel ?? "المتابعة"}
            </Button>
          )}
          {onRetry && (
            <Button variant="outline" onClick={onRetry} className="gap-1.5">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              إعادة الاختبار
            </Button>
          )}
        </div>
      </div>
      {saveFailed && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm">
          تعذر حفظ نتيجة الاختبار؛ يمكنك تنزيل بياناتك الاحتياطية لاحقاً والتحقق من التخزين المحلي.
        </p>
      )}

      {/* المهارات */}
      <div>
        <h4 className="mb-3 text-lg font-bold">النتائج حسب المهارة</h4>
        <div className="space-y-3">
          {result.skillResults.map((r) => (
            <div key={r.skill} className="rounded-xl border bg-card p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">{SKILL_LABEL[r.skill] ?? r.skill}</span>
                <span className="font-de font-bold text-primary">
                  {r.pct}%
                </span>
              </div>
              <Progress value={r.pct} className="mt-2 h-2" aria-label={`${SKILL_LABEL[r.skill]}: ${r.pct}%`} />
              <p className="mt-1 text-xs text-muted-foreground">
                {r.correct} من {r.total} صحيحة. تقدير المهارة تقريبي من هذه العينة، وليس تصنيف CEFR رسمياً.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* مراجعة الأدلة — كل سؤالٍ بشاهده */}
      {result.review.length > 0 && (
        <div data-testid="exam-review">
          <h4 className="mb-3 text-lg font-bold">مراجعة الأدلة</h4>
          <div className="space-y-3">
            {result.review.map((item) => {
              // بنود الكتابة لا خيارات لها ولا تُصحَّح آلياً: لا نعرض ✓/✗ ولا «الصحيح: —»
              const isWriting = item.correct === -1 && item.options.length === 0;
              const answered = item.chosen !== null;
              const ok = answered && item.chosen === item.correct;
              return (
                <div key={item.id} data-testid="exam-review-item" className="rounded-xl border bg-card p-3">
                  <p className="text-sm">
                    {isWriting ? (
                      <span aria-hidden className="text-muted-foreground">✎</span>
                    ) : (
                      <span aria-hidden className={ok ? "text-success" : "text-destructive"}>{ok ? "✓" : "✗"}</span>
                    )}{" "}
                    <span dir="ltr" lang="de" className="font-de">{item.questionDe}</span>
                  </p>
                  {item.questionAr && <p className="mt-0.5 text-xs text-muted-foreground">{item.questionAr}</p>}
                  {!isWriting && (
                    <p className="mt-1 text-xs">
                      جوابك: <span dir="ltr" lang="de" className="font-de">{answered ? item.options[item.chosen!] : "— لم تُجب"}</span> ·
                      الصحيح: <span dir="ltr" lang="de" className="font-de">{item.options[item.correct]}</span>
                    </p>
                  )}
                  {item.explanation && (
                    <p className="mt-1 rounded-md bg-muted/40 p-2 text-xs leading-relaxed">
                      <span className="font-bold">الدليل: </span>
                      <span data-testid="exam-review-evidence">{item.explanation}</span>
                    </p>
                  )}
                  {isWriting && (
                    <p className="mt-1 text-xs">
                      إجابتك: <span dir="ltr" lang="de" className="font-de">{item.answerText || "—"}</span>
                      {item.sampleAnswer && <> · نموذج: <span dir="ltr" lang="de" className="font-de">{item.sampleAnswer}</span></>}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* اقتراحات التقوية (تكيفي) */}
      {result.reinforcement.length > 0 && (
        <div className="rounded-xl border border-gold/40 bg-gold/10 p-4">
          <p className="inline-flex items-center gap-2 font-bold">
            <Lightbulb className="h-4 w-4 text-gold-foreground" aria-hidden="true" />
            اقتراحات تقوية (مبنية على أخطائك):
          </p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {result.reinforcement.map((r, i) => (
              <li key={i} className="text-muted-foreground">
                • {r.reason}
              </li>
            ))}
          </ul>
          {/* ربط مباشر بالمسار: أول درس في المستوى */}
          <ReviewLessonsLink level={result.level} />
        </div>
      )}
    </div>
  );
}

/** رابط «راجع دروس هذا المستوى» — يقودك من النتيجة إلى المسار */
function ReviewLessonsLink({ level }: { level: string }) {
  const [firstLesson, setFirstLesson] = React.useState<string | null>(null);
  React.useEffect(() => {
    void import("@/data/lessons/meta").then(({LESSON_META}) => {
      const first = LESSON_META.find((l) => l.level === level);
      if (first) setFirstLesson(first.id);
    });
  }, [level]);
  if (!firstLesson) return null;
  return (
    <a
      href={`/lesson/${firstLesson}`}
      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/5"
    >
      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
      راجع دروس مستوى {level} من جديد
    </a>
  );
}
