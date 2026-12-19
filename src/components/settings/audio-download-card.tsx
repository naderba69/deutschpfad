"use client";

import * as React from "react";
import {Download, Check} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {AUDIO_CACHE_NAME, downloadAllAudio} from "@/lib/audio/offline-audio";

type Status = "idle" | "running" | "done" | "error";

/**
 * زر «تحميل كل الصوت» (قرار Q2): الصوت يُحمَّل عند الاستماع افتراضياً،
 * وهذا الزر يحمّل المجموعة كاملة (نحو 38 ميغابايت) لتعمل دون اتصال.
 */
export function AudioDownloadCard() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [progress, setProgress] = React.useState({done: 0, total: 0});
  const [failed, setFailed] = React.useState(0);
  const controller = React.useRef<AbortController | null>(null);

  React.useEffect(() => () => controller.current?.abort(), []);

  const start = async () => {
    if (typeof caches === "undefined") {
      setStatus("error");
      return;
    }
    setStatus("running");
    setFailed(0);
    const ac = new AbortController();
    controller.current = ac;
    try {
      const {default: paths} = await import("@/lib/audio/audio-manifest.json");
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const result = await downloadAllAudio(paths, {
        cache,
        fetcher: (url) => fetch(url),
        signal: ac.signal,
        onProgress: (done, total) => setProgress({done, total}),
      });
      setFailed(result.failed.length);
      setStatus(result.aborted || result.failed.length > 0 ? "error" : "done");
    } catch {
      setStatus("error");
    }
  };

  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">الصوت دون اتصال</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          الصوت يُحفظ تلقائياً عند الاستماع إليه. ويمكنك تحميل المجموعة كاملة (نحو 38 ميغابايت) لتعمل كل
          التسجيلات دون اتصال بالإنترنت.
        </p>
        <Button onClick={start} disabled={status === "running"} variant="outline" className="gap-2">
          {status === "done" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
          {status === "running" ? `جارٍ التحميل… ${pct}%` : "تحميل كل الصوت"}
        </Button>
        <p role="status" aria-live="polite" className="text-xs text-muted-foreground">
          {status === "done" && "تم تحميل كل ملفات الصوت."}
          {status === "error" && (failed > 0
            ? `تعذّر تحميل ${failed} ملفاً. أعد المحاولة عند توفر الاتصال.`
            : "تعذّر التحميل. تأكد من الاتصال وأن المتصفح يدعم التخزين المحلي.")}
        </p>
      </CardContent>
    </Card>
  );
}
