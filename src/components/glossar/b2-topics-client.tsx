"use client";

/**
 * مفردات B2 مصنفة في موضوعات تدريبية مختارة من إعداد المنصة
 * — فلترة بالموضوع + بحث + نطق + إضافة للبطاقات (SM-2) —
 *
 * الحالة الافتراضية (بلا موضوع ولا بحث): لا تعرض 256 بطاقة دفعة واحدة. يختار المتعلم
 * موضوعاً من الشريط العلوي (مع عدد كلماته)، أو يكتب في البحث. البحث عبر كل الموضوعات
 * يعرض أول 60 نتيجة مع إشعار بالعدد الكلي.
 */
import * as React from "react";
import {BookMarked, Check, Search} from "lucide-react";

import {SpeakButton} from "@/components/shared/speak-button";
import {Badge} from "@/components/ui/badge";
import {Card, CardContent} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {B2_EXAM_TOPICS, B2_TOPIC_VOCAB, getB2TopicWords, type B2ExamTopic} from "@/data/vocabulary/b2-topics";
import type { VocabEntry } from "@/data/vocabulary/a1";
import {addManualCard} from "@/lib/srs/flashcard-service";
import {cn} from "@/lib/utils";

/** أقصى عدد بطاقات يُعرض دفعة واحدة عند البحث عبر كل الموضوعات */
const SEARCH_LIMIT = 60;

export function B2TopicsClient() {
  const [topic, setTopic] = React.useState<B2ExamTopic | null>(null);
  const [query, setQuery] = React.useState("");
  const [added, setAdded] = React.useState<Set<string>>(new Set());

  const hasFilter = topic !== null || query.trim() !== "";
  const pool = topic ? getB2TopicWords(topic.id) : Object.values(B2_TOPIC_VOCAB).flat();
  const matches = hasFilter
    ? pool.filter(
        (w) =>
          !query.trim() ||
          w.de.toLowerCase().includes(query.toLowerCase()) ||
          w.ar.includes(query.trim()),
      )
    : [];
  const visible = topic ? matches : matches.slice(0, SEARCH_LIMIT);
  const totalWords = Object.values(B2_TOPIC_VOCAB).flat().length;

  const addCard = async (w: VocabEntry) => {
    try {
      await addManualCard({ de: w.de, ar: w.ar, example: w.ex, level: "B2" });
      setAdded((prev) => new Set(prev).add(w.de));
    } catch {
      /* تجاهل */
    }
  };

  const heading = topic
    ? `${topic.icon} ${topic.titleAr} (${topic.titleDe})`
    : hasFilter
      ? "نتائج البحث في كل المواضيع"
      : "ابدأ بموضوع من الأعلى";

  return (
    <div className="space-y-6">
      {/* شريط الموضوعات الـ18 مع عدد كلمات كل موضوع */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6" role="group" aria-label="تصفية بالموضوع">
        {B2_EXAM_TOPICS.map((t) => {
          const count = getB2TopicWords(t.id).length;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={topic?.id === t.id}
              onClick={() => {
                setTopic(topic?.id === t.id ? null : t);
                setQuery("");
              }}
              className={cn(
                "rounded-xl border p-2 text-center text-xs font-bold transition-colors",
                topic?.id === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
              title={t.titleDe}
            >
              <span className="block text-lg" aria-hidden="true">{t.icon}</span>
              <span className="mt-0.5 block leading-tight">{t.titleAr}</span>
              <span className="font-de mt-0.5 block text-[11px] font-semibold">{count} كلمة</span>
            </button>
          );
        })}
      </div>

      {/* البحث */}
      <div className="relative">
        <Search
          className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث: «Wirtschaft»، «التأمين»..."
          className="ps-9"
          aria-label="ابحث في مفردات B2"
        />
      </div>

      {/* العنوان */}
      <div className="flex flex-wrap items-center gap-2">
        <BookMarked className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 className="text-lg font-extrabold">{heading}</h2>
        {hasFilter ? (
          <Badge variant="outline" className="font-de" role="status">
            {matches.length} كلمة
          </Badge>
        ) : (
          <Badge variant="outline" className="font-de" role="status">
            {totalWords} كلمة في {B2_EXAM_TOPICS.length} موضوعاً
          </Badge>
        )}
        {topic && (
          <Badge variant="secondary" className="font-de">
            موضوع {topic.num}/18
          </Badge>
        )}
      </div>

      {!hasFilter ? (
        <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
          اختر موضوعاً من الأعلى لعرض مفرداته، أو اكتب كلمة في البحث لتجدها في كل المواضيع.
        </p>
      ) : (
        <>
          {matches.length > visible.length && (
            <p className="text-sm text-muted-foreground" role="status">
              تُعرض أول {visible.length} من {matches.length} نتيجة — ضيّق البحث أو اختر موضوعاً.
            </p>
          )}

          {/* الكلمات */}
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {visible.map((w) => (
              <li key={w.de}>
                <Card className="overflow-hidden">
                  <CardContent className="flex items-center justify-between gap-2 p-3">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-1.5">
                        <span className="font-de text-sm font-bold" dir="ltr" lang="de">
                          {w.de}
                        </span>
                        {w.g && (w.g === "der" || w.g === "die" || w.g === "das") && (
                          <span
                            className={cn(
                              "rounded px-1 py-0.5 text-[11px] font-bold",
                              w.g === "der"
                                ? "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300"
                                : w.g === "die"
                                  ? "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300"
                                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
                            )}
                            dir="ltr"
                            lang="de"
                          >
                            {w.g}
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-primary">{w.ar}</p>
                      {w.ex && (
                        <p className="font-de mt-1 truncate text-xs text-muted-foreground" dir="ltr" lang="de">
                          {w.ex}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <SpeakButton text={w.de} variant="ghost" size="sm" />
                      <button
                        type="button"
                        onClick={() => void addCard(w)}
                        disabled={added.has(w.de)}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition-colors",
                          added.has(w.de)
                            ? "border-success bg-success/10 text-success"
                            : "text-muted-foreground hover:border-primary/40 hover:text-primary",
                        )}
                        title={added.has(w.de) ? "أُضيفت للبطاقات" : "أضف إلى بطاقات المراجعة (إبنغهاوس)"}
                      >
                        {added.has(w.de) ? <Check className="h-4 w-4" aria-hidden="true" /> : "+"}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
            {matches.length === 0 && (
              <li className="col-span-full rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
                لا نتائج — جرّب كلمة أخرى.
              </li>
            )}
          </ul>
        </>
      )}

      {/* نصيحة */}
      <div className="rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm">
        <p className="font-bold text-gold-strong">تصنيف موضوعي للمراجعة</p>
        <p className="mt-1 text-muted-foreground">
          هذه موضوعات تدريبية مختارة لتنظيم المفردات، ولا تمثل قائمة رسمية أو حصرية لموضوعات امتحان Goethe B2. استخدمها لتحديد مفردات تريد مراجعتها، وأضف الكلمات إلى بطاقاتك لتظهر في جلسات التكرار المتباعد.
        </p>
      </div>
    </div>
  );
}
