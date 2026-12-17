"use client";

import * as React from "react";

import {ErrorPanel} from "@/components/errors/error-panel";

/**
 * خطأ الجذر: يُعرض حين يفشل تخطيط الجذر نفسه، فهو الوحيد الذي يحق له
 * أن يحوي <html> و<body> (Next.js يستبدل التخطيط كله).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    try {
      console.error("DeutschPfad root error:", error);
    } catch {
      /* تجاهل */
    }
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <body>
        <ErrorPanel error={error} reset={reset} />
      </body>
    </html>
  );
}
