import Link from "next/link";

import {type PathLevel, PATH_TOOL_GROUPS, toolLevels} from "@/lib/learning-path-tools";

/**
 * أدوات مخصّصة لهذا المستوى فقط (المحدّدة صراحةً بحقل `levels`).
 * الأدوات العامة (الاستماع والقراءة والإملاء… وغيرها) لا تُكرَّر هنا؛
 * تجدها كاملةً في «أدوات تكمّل المسار».
 */
export function LevelTools({ code }: { code: PathLevel }) {
  const items = PATH_TOOL_GROUPS.flatMap((g) => g.items).filter(
    (t) => t.levels !== undefined && toolLevels(t).includes(code),
  );

  return (
    <section aria-labelledby="level-tools-heading" className="mt-8 space-y-3">
      <div className="space-y-1">
        <h2 id="level-tools-heading" className="text-lg font-extrabold">
          أدوات مخصّصة لمستوى <span dir="ltr">{code}</span>
        </h2>
        <p className="text-sm text-muted-foreground">
          هذه الأدوات لها محتوى مخصّص لهذا المستوى. الأدوات العامة متاحة لكل المستويات من{" "}
          <Link href="/learning-path#path-tools" className="font-bold text-primary underline-offset-2 hover:underline">
            صفحة المسار
          </Link>
          .
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              className="tap-target flex items-center justify-between rounded-xl border bg-card px-4 py-3 text-sm font-bold transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span className="min-w-0 truncate">{t.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
