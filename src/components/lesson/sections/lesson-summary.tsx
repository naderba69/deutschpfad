"use client";

import * as React from "react";
import {AlertTriangle, BookOpen, CheckCircle2, FileText, Lightbulb, ListChecks, Printer, Sparkles} from "lucide-react";

import {LangDe} from "@/components/shared/lang-de";
import {Button} from "@/components/ui/button";
import type { Lesson } from "@/types/lesson";
import {getNotebookResult, ERROR_TYPE_LABELS, type NotebookEntry} from "@/lib/storage/error-notebook";
import {pickMistakeSlots} from "@/lib/lesson-summary-mistakes";

/**
 * ═══════════════════════════════════════════════════════════
 *  ملخص الحصة — بنية ثابتة «٣ / ٢ / ١»، ومحتواها من الدرس نفسه:
 *    • ٣ نقاط «ما تعلمته»: أهداف الدرس (Ich kann…)، ويُكمَل بعناوين الشرح عند الحاجة.
 *    • ٢ نقيصة «تجنّبها»: أول أخطاء شائعة مسجّلة في الدرس، مع تصحيحها.
 *    • ١ تريك «للحفظ»: أول تريك مسجّل في الدرس.
 *  لا نختلق محتوى: إن نقص شيء في الدرس تُعرض الخانة بقدر ما هو موجود.
 *  التصميم: docs/PATH-DESIGN-A1-01-AR.md (القسم 4).
 * ═══════════════════════════════════════════════════════════
 */
const POINTS = 3;
const MISTAKES = 2;
const TRICKS = 1;

export function LessonSummary({ lesson }: { lesson: Lesson }) {
  // ٣ نقاط: أهداف الدرس أولاً، ثم عناوين الشرح إن لزم
  const goals = (lesson.lernziele ?? []).slice(0, POINTS);
  const theoryTitles = lesson.theory.map((t) => t.titleAr).filter(Boolean);
  const learned = goals.length > 0
    ? goals.map((g) => ({ key: g.id, de: g.de, ar: g.ar }))
    : theoryTitles.slice(0, POINTS).map((t, i) => ({ key: `t${i}`, de: null, ar: t }));

  // أخطاء المتعلم من هذا الدرس (محلية على الجهاز) تملأ الخانات أولاً، ثم الشائعة من الدرس
  const [ownRows, setOwnRows] = React.useState<NotebookEntry[]>([]);
  React.useEffect(() => {
    let alive = true;
    void getNotebookResult().then((r) => {
      if (alive && r.ok) setOwnRows(r.rows);
    });
    return () => {
      alive = false;
    };
  }, []);
  const mistakeSlots = pickMistakeSlots(ownRows, lesson.id, lesson.fehlerUndTipps?.mistakes ?? [], MISTAKES);
  const ownCount = mistakeSlots.filter((m) => m.kind === "own").length;
  const tricks = (lesson.fehlerUndTipps?.eselsbruecken ?? []).slice(0, TRICKS);
  // القائمة الكاملة تحت «تفاصيل الدرس» (لا تُقتطع)
  const tricksAll = lesson.fehlerUndTipps?.eselsbruecken ?? [];
  const mistakesAll = lesson.fehlerUndTipps?.mistakes ?? [];
  const culture = lesson.fehlerUndTipps?.culturalNote;

  return (
    <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-bl from-primary/5 via-card to-gold/5 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold">
          <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
          ملخص الدرس — كل ما تعلمته
        </h3>
        <Button variant="outline" size="sm" className="gap-1.5 print:hidden" onClick={() => window.print()}>
          <Printer className="h-4 w-4" aria-hidden="true" />
          احفظ الملخص PDF
        </Button>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        <LangDe className="font-bold">{lesson.titleDe}</LangDe> — {lesson.titleAr}
      </p>

      {/* ٣ نقاط: ما تعلمته */}
      <section aria-labelledby={`sum-learned-${lesson.id}`} className="mb-4">
        <h4 id={`sum-learned-${lesson.id}`} className="mb-2 flex items-center gap-1.5 text-sm font-bold text-success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ما تعلمته ({learned.length} من {POINTS})
        </h4>
        {learned.length === 0 ? (
          <p className="text-xs text-muted-foreground">لا توجد نقاط مسجّلة لهذا الدرس.</p>
        ) : (
          <ul className="space-y-1.5">
            {learned.map((item) => (
              <li key={item.key} className="rounded-lg border border-success/25 bg-success/5 px-3 py-2 text-sm">
                {item.de && <LangDe className="font-bold">{item.de}</LangDe>}
                <span className={item.de ? "ms-2 text-xs text-muted-foreground" : "font-bold"}>{item.ar}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ٢ نقيصة: تجنّبها */}
      <section aria-labelledby={`sum-mistakes-${lesson.id}`} className="mb-4">
        <h4 id={`sum-mistakes-${lesson.id}`} className="mb-2 flex items-center gap-1.5 text-sm font-bold text-destructive">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          نقائص تجنّبها ({mistakeSlots.length} من {MISTAKES})
        </h4>
        {ownCount > 0 && (
          <p className="mb-1.5 text-xs text-muted-foreground">
            من سجل أخطائك في هذا الدرس على هذا الجهاز (غير مُقيَّم).
          </p>
        )}
        {mistakeSlots.length === 0 ? (
          <p className="text-xs text-muted-foreground">لا توجد أخطاء شائعة مسجّلة لهذا الدرس.</p>
        ) : (
          <ul className="space-y-1.5">
            {mistakeSlots.map((m) =>
              m.kind === "own" ? (
                <li key={m.key} className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm">
                  <span className="text-xs font-bold text-destructive">
                    {ERROR_TYPE_LABELS[m.errorType] ?? "خطأ مسجّل"} · تكرر {m.count} {m.count === 1 ? "مرة" : "مرات"}
                  </span>
                  <span className="mt-0.5 block">{m.explanation}</span>
                  {m.correctAnswer && (
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      الصحيح: <LangDe className="font-bold text-success">{m.correctAnswer}</LangDe>
                    </span>
                  )}
                </li>
              ) : (
                <li key={m.key} className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm">
                  <LangDe className="line-through opacity-60">{m.wrong}</LangDe>
                  {" ← "}
                  <LangDe className="font-bold text-success">{m.right}</LangDe>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    <LangDe>{m.whyAr}</LangDe>
                  </span>
                </li>
              ),
            )}
          </ul>
        )}
      </section>

      {/* ١ تريك: للحفظ */}
      <section aria-labelledby={`sum-trick-${lesson.id}`}>
        <h4 id={`sum-trick-${lesson.id}`} className="mb-2 flex items-center gap-1.5 text-sm font-bold text-gold-strong">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          تريك للحفظ ({tricks.length} من {TRICKS})
        </h4>
        {tricks.length === 0 ? (
          <p className="text-xs text-muted-foreground">لا يوجد تريك مسجّل لهذا الدرس.</p>
        ) : (
          <p className="rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm">
            <LangDe>{tricks[0]}</LangDe>
          </p>
        )}
      </section>

      {/* تفاصيل الدرس الكاملة: القواعد والتريكات والأخطاء والمفردات والثقافة (أُعيدت كما كانت) */}
      <details className="group mt-5 rounded-xl border bg-card/60 p-4 print:block" open>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-primary print:hidden">
          <span>تفاصيل الدرس الكاملة</span>
          <span className="font-de text-xs font-bold text-muted-foreground">
            القواعد {lesson.theory.length} · التريكات {tricksAll.length} · الأخطاء {mistakesAll.length} · المفردات {lesson.flashcards.length}
          </span>
        </summary>

        <div className="mt-4 space-y-5">
          {/* القواعد الأساسية */}
          {lesson.theory.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                القواعد الأساسية
              </h4>
              <ul className="space-y-1.5">
                {lesson.theory.map((t) => (
                  <li key={t.id} className="rounded-lg border border-muted bg-card/60 px-3 py-2 text-sm">
                    <span className="font-bold">{t.titleAr}</span>
                    <span className="ms-2 text-xs text-muted-foreground">
                      <LangDe>{t.titleDe}</LangDe>
                    </span>
                    {t.examples && t.examples[0] && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        مثال: <LangDe>{t.examples[0].de}</LangDe>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* التريكات كاملة */}
          {tricksAll.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-gold-strong">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                التريكات والحيل للحفظ
              </h4>
              <ul className="space-y-1.5">
                {tricksAll.map((tip, i) => (
                  <li key={i} className="rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm">
                    <LangDe>{tip}</LangDe>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* الأخطاء الشائعة كاملة */}
          {mistakesAll.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-destructive">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                الأخطاء الشائعة — تجنّبها
              </h4>
              <ul className="space-y-1.5">
                {mistakesAll.map((m, i) => (
                  <li key={i} className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm">
                    <LangDe className="line-through opacity-60">{m.wrong}</LangDe>
                    {" ← "}
                    <LangDe className="font-bold text-success">{m.right}</LangDe>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      <LangDe>{m.whyAr}</LangDe>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* المفردات (عددها ظاهر، والقائمة كاملة) */}
          {lesson.flashcards.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-success">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                مفردات الدرس ({lesson.flashcards.length})
              </h4>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {lesson.flashcards.map((c) => (
                  <div key={c.id} className="rounded-lg border border-muted bg-card/60 px-3 py-1.5 text-sm">
                    <LangDe className="font-bold">{c.de}</LangDe>
                    <span className="ms-2 text-xs text-muted-foreground">{c.ar}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* لقطة ثقافية */}
          {culture && (
            <div className="rounded-lg bg-muted/40 px-3 py-2">
              <p className="text-[11px] font-bold text-muted-foreground">
                <LangDe>{culture.title}</LangDe>
              </p>
              <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{culture.content}</p>
            </div>
          )}
        </div>
      </details>

      <p className="mt-4 text-[11px] text-muted-foreground print:hidden">
        المفردات كاملة في بطاقات الدرس. هذا الملخص لا يتضمن تقييماً، والتريكات اقتراحات للحفظ لا تضمن نتيجة.
      </p>
    </div>
  );
}
