import Link from "next/link";
import {ArrowLeft} from "lucide-react";

import {Card, CardContent} from "@/components/ui/card";
import {PATH_TOOL_GROUPS} from "@/lib/learning-path-tools";

/**
 * أدوات المنصة داخل مسار التعلم — مجمّعة حسب الغرض.
 * المصدر: `PATH_TOOL_GROUPS` (ملف واحد). إضافة صفحة جديدة تكون بإضافة سطر هناك.
 */
export function PathTools() {
  return (
    <section aria-labelledby="path-tools-heading" className="space-y-4">
      <div className="space-y-1">
        <h2 id="path-tools-heading" className="text-lg font-extrabold">
          أدوات تكمّل المسار
        </h2>
        <p className="text-sm text-muted-foreground">
          كل الأدوات التدريبية في مكان واحد، مرتبة حسب ما تحتاجه. اختر ما يناسب الخطوة التي تقف عندها.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PATH_TOOL_GROUPS.map((group) => (
          <Card key={group.id} className="h-full">
            <CardContent className="space-y-3 p-5">
              <div className="space-y-1">
                <h3 className="text-base font-bold">{group.label}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{group.description}</p>
              </div>
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="tap-target group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-muted/60 hover:text-primary"
                    >
                      <span className="min-w-0 truncate">{item.title}</span>
                      <ArrowLeft
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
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
