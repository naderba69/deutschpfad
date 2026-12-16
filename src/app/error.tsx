"use client";

import * as React from "react";

import {ErrorPanel} from "@/components/errors/error-panel";

/**
 * حدود الأخطاء العامة — تلتقط أي خطأ وقت التشغيل في الصفحات
 * بدل شاشة Next الافتراضية/البيضاء. تُعرض داخل تخطيط الجذر، فلا تحوي html/body.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // سجّل الخطأ للمطوّر فقط
    try {
      console.error("DeutschPfad runtime error:", error);
    } catch {
      /* تجاهل */
    }
  }, [error]);

  return <ErrorPanel error={error} reset={reset} />;
}
