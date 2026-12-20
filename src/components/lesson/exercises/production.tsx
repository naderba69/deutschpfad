"use client";

import * as React from "react";

import {Button} from "@/components/ui/button";
import type {ProductionExercise} from "@/types/lesson";

/**
 * إنتاج حر (ب1): يكتب المتعلم إجابته، ثم يكشف النموذج ويقيّم نفسه بقائمة المعايير.
 * لا يُرسل أي نتيجة صحيح/خطأ، فلا يدخل سجل الأخطاء ولا الدرجات.
 */
export function ProductionExerciseView({exercise}: {exercise: ProductionExercise}) {
  const [draft, setDraft] = React.useState("");
  const [revealed, setRevealed] = React.useState(false);
  const [checked, setChecked] = React.useState<boolean[]>(() => exercise.criteria.map(() => false));

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{exercise.instructionAr}</p>
      <p className="font-medium" dir="ltr" lang="de">
        {exercise.task}
      </p>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        dir="ltr"
        lang="de"
        rows={4}
        aria-label="إجابتك"
        className="w-full rounded-md border bg-background p-3 text-sm"
      />
      {!revealed ? (
        <Button type="button" onClick={() => setRevealed(true)}>
          أظهر النموذج وقيّم نفسك
        </Button>
      ) : (
        <div className="space-y-3">
          <div className="rounded-md bg-muted/40 p-3 text-sm" dir="ltr" lang="de">
            {exercise.modelAnswer}
          </div>
          <ul className="space-y-2">
            {exercise.criteria.map((c, i) => (
              <li key={c}>
                <label className="flex items-start gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={checked[i]}
                    onChange={() => toggle(i)}
                    className="mt-1"
                  />
                  <span>{c}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            {checked.filter(Boolean).length} من {exercise.criteria.length} معايير متحققة
          </p>
        </div>
      )}
    </div>
  );
}
