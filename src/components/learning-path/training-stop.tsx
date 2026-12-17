"use client";

import Link from "next/link";
import {Award, BookOpen, ClipboardCheck, Dumbbell, RotateCcw, Target} from "lucide-react";
import type {LucideIcon} from "lucide-react";

import {Card, CardContent} from "@/components/ui/card";
import type {TrainingItem, TrainingKind} from "@/lib/learning-path/adaptive-training";
import {topTraining, trainingForLevel} from "@/lib/learning-path/adaptive-training";
import type {LevelCode} from "@/types/curriculum";

const KIND_META: Record<TrainingKind, {label: string; icon: LucideIcon}> = {
  unit: {label: "اختبار وحدة", icon: ClipboardCheck},
  exam: {label: "امتحان", icon: Target},
  skill: {label: "تمرين مهارة", icon: Dumbbell},
  mistake: {label: "علاج خطأ", icon: Dumbbell},
  lesson: {label: "درس", icon: BookOpen},
  review: {label: "مراجعة", icon: RotateCcw},
};

function TrainingLink({item}: {item: TrainingItem}) {
  const meta = KIND_META[item.kind];
  const Icon = meta.icon;
  return (
    <Link
      href={item.href}
      className="group flex min-w-0 items-start gap-3 rounded-xl border bg-card px-3.5 py-3 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
    >
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold-strong">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold text-muted-foreground">{meta.label}</span>
        <span className="block break-words text-sm font-bold [overflow-wrap:anywhere]">{item.title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{item.reason}</span>
      </span>
    </Link>
  );
}

/** اللوحة العامة أعلى المسار: أهم المحطات الموصى بها الآن. */
export function TrainingPanel({items, ready}: {items: TrainingItem[]; ready: boolean}) {
  if (!ready) return null;
  const top = topTraining(items);
  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-4 p-6">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold">تدريبك الآن</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          محطات تدريب تُختار من تقدّمك وآخر اختبار وأخطائك المحفوظة على هذا الجهاز فقط. تُعرض أيضاً داخل
          مستواها في المسار أدناه، ولا تدّعي إتقاناً ولا اعتماداً.
        </p>
        {top.length === 0 ? (
          <p className="text-sm text-muted-foreground" role="status">
            لا توجد محطات مقترحة الآن.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {top.map((item) => (
              <TrainingLink key={item.id} item={item} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** محطات تدريب داخل قسم مستوى معيّن في المسار التسلسلي. */
export function TrainingStop({items, level}: {items: TrainingItem[]; level: LevelCode}) {
  const stops = trainingForLevel(items, level).slice(0, 3);
  if (stops.length === 0) return null;
  return (
    <div className="border-t bg-gold/[0.04] px-4 py-4 sm:px-6" aria-label={`محطات التدريب في ${level}`}>
      <p className="mb-2 text-xs font-extrabold text-gold-strong">محطات تدريب مقترحة لك في {level}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {stops.map((item) => (
          <TrainingLink key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
