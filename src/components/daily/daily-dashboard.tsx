"use client";

import * as React from "react";
import {AlertCircle, CalendarDays, Landmark, Lightbulb} from "lucide-react";

import {LangDe} from "@/components/shared/lang-de";
import {SpeakButton} from "@/components/shared/speak-button";
import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {CULTURAL_FACTS, DAILY_MISTAKES, DID_YOU_KNOW, dailyMistakePool, type DailyMistake} from "@/data/supplemental/content";
import {VocabKindBadge} from "@/components/shared/vocab-kind";
import {getA1VocabAll, type VocabEntry} from "@/data/vocabulary/a1";

/** اختيار ثابت حسب يوم السنة */
function byDay<T>(arr: T[]): T {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return arr[day % arr.length];
}

/**
 * «كبسولة اليوم» في لوحة التحكم (اقتراح المرحلة 14):
 * كلمة اليوم + خطأ اليوم + هل تعلم؟ + لقطة ثقافية
 */
/** `level`: مستوى الدرس التالي للمتعلم؛ بلا قيمة (زائر جديد) تُعرض أخطاء A1 */
export function DailyDashboard({ level }: { level?: DailyMistake["level"] } = {}) {
  // الاختيار اليومي يعتمد على التاريخ المحلي، لذا يُحسب بعد الـ mount فقط
  // (تجنباً لعدم تطابق الخادم والمتصفح). القيم الأولية حتمية.
  const [picks, setPicks] = React.useState<{
    word: VocabEntry | null;
    mistake: (typeof DAILY_MISTAKES)[number];
    fact: (typeof DID_YOU_KNOW)[number];
    culture: (typeof CULTURAL_FACTS)[number];
  }>({
    word: null,
    mistake: DAILY_MISTAKES[0],
    fact: DID_YOU_KNOW[0],
    culture: CULTURAL_FACTS[0],
  });

  React.useEffect(() => {
    setPicks({
      word: byDay(getA1VocabAll()),
      mistake: byDay(dailyMistakePool(level)),
      fact: byDay(DID_YOU_KNOW),
      culture: byDay(CULTURAL_FACTS),
    });
  }, [level]);

  const { word, mistake, fact, culture } = picks;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* كلمة اليوم */}
      <Card>
        <CardHeader className="border-b bg-muted/20 py-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
            كلمة اليوم
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          {word && (
            <div className="flex items-center justify-between gap-3">
              <div>
                <VocabKindBadge g={word.g} className="me-1" />
                <span className="font-de text-xl font-bold" dir="ltr" lang="de">
                  {word.de}
                </span>
                <p className="text-sm text-muted-foreground">= {word.ar}</p>
                {word.ex && (
                  <p className="font-de mt-1 text-xs text-muted-foreground" dir="ltr" lang="de">
                    {word.ex}
                  </p>
                )}
              </div>
              <SpeakButton text={word.de} variant="outline" size="sm" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* خطأ اليوم */}
      <Card>
        <CardHeader className="border-b bg-muted/20 py-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertCircle className="h-4 w-4 text-destructive" aria-hidden="true" />
            خطأ اليوم — تجنبه
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm">
            <LangDe className="rounded bg-destructive/10 px-1.5 py-0.5 line-through decoration-2">
              {mistake.wrong}
            </LangDe>{" "}
            ←{" "}
            <LangDe className="rounded bg-success/10 px-1.5 py-0.5 font-semibold">
              {mistake.right}
            </LangDe>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{mistake.why}</p>
          <Badge variant="outline" className="font-de mt-2 text-[11px]">
            {mistake.level}
          </Badge>
        </CardContent>
      </Card>

      {/* هل تعلم؟ */}
      <Card>
        <CardHeader className="border-b bg-muted/20 py-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="h-4 w-4 text-gold-strong" aria-hidden="true" />
            هل تعلم؟
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm font-bold">{fact.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{fact.content}</p>
        </CardContent>
      </Card>

      {/* لقطة ثقافية */}
      <Card>
        <CardHeader className="border-b bg-muted/20 py-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Landmark className="h-4 w-4 text-primary" aria-hidden="true" />
            لقطة ثقافية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm font-bold">
            {culture.emoji} {culture.title}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{culture.content}</p>
        </CardContent>
      </Card>
    </div>
  );
}
