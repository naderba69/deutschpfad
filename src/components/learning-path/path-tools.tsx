"use client";

import * as React from "react";
import Link from "next/link";
import {ArrowLeft} from "lucide-react";

import {Card, CardContent} from "@/components/ui/card";
import {
  PATH_LEVELS,
  type PathLevel,
  type PathTool,
  groupsForLevel,
  toolLevels,
} from "@/lib/learning-path-tools";

/**
 * أدوات المنصة داخل مسار التعلم — مجمّعة حسب الغرض، مع فلتر للمستوى.
 * المصدر: `PATH_TOOL_GROUPS` (ملف واحد). إضافة صفحة جديدة تكون بإضافة سطر هناك.
 *
 * الفلتر: «الكل» يعرض كل الأدوات. اختيار مستوى يعرض الأدوات العامة وأدوات
 * ذلك المستوى فقط. الأداة المخصّصة لمستويات محددة تُوسَم بتلك المستويات.
 */
export function PathTools() {
  const [level, setLevel] = React.useState<PathLevel | "all">("all");

  const visibleGroups = groupsForLevel(level);

  const visibleCount = visibleGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="path-tools" aria-labelledby="path-tools-heading" className="space-y-4">
      <div className="space-y-1">
        <h2 id="path-tools-heading" className="text-lg font-extrabold">
          أدوات تكمّل المسار
        </h2>
        <p className="text-sm text-muted-foreground">
          كل الأدوات التدريبية في مكان واحد، مرتبة حسب ما تحتاجه. اختر ما يناسب الخطوة التي تقف عندها.
        </p>
      </div>

      <div role="group" aria-label="تصفية حسب المستوى" className="flex flex-wrap items-center gap-2">
        <LevelChip active={level === "all"} onClick={() => setLevel("all")} label="الكل" />
        {PATH_LEVELS.map((lv) => (
          <LevelChip key={lv} active={level === lv} onClick={() => setLevel(lv)} label={lv} />
        ))}
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {visibleCount} أداة
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleGroups.map((group) => (
          <Card key={group.id} className="h-full">
            <CardContent className="space-y-3 p-5">
              <div className="space-y-1">
                <h3 className="text-base font-bold">{group.label}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{group.description}</p>
              </div>
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <ToolLink item={item} />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ToolLink({ item }: { item: PathTool }) {
  const explicit = item.levels;
  return (
    <Link
      href={item.href}
      className="tap-target group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-muted/60 hover:text-primary"
    >
      <span className="min-w-0 truncate">
        {item.title}
        {explicit ? (
          <span className="ms-1 text-xs text-muted-foreground" dir="ltr">
            ({explicit.join(" · ")})
          </span>
        ) : null}
      </span>
      <ArrowLeft
        className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
    </Link>
  );
}

function LevelChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`tap-target rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
        active ? "border-primary bg-primary text-primary-foreground" : "border-muted bg-card text-foreground hover:border-primary/50"
      }`}
    >
      <span dir="ltr">{label}</span>
    </button>
  );
}
