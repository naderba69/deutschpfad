/**
 * ═══════════════════════════════════════════════════════════
 *  تحميل كل ملفات الصوت للاستماع دون اتصال (قرار المالك Q2: عند الطلب + زر «تحميل كل الصوت»)
 *
 *  الكاش نفسه الذي يستخدمه Service Worker لقاعدة الصوت في next.config.mjs
 *  (cacheName: "audio-files")، فالملفات المحمّلة هنا تُقرأ دون اتصال مباشرة.
 *  الدالة تأخذ الكاش والجالب كمعاملين، حتى تُختبر دون متصفح.
 * ═══════════════════════════════════════════════════════════
 */

export const AUDIO_CACHE_NAME = "audio-files";

export interface AudioCacheLike {
  match(url: string): Promise<unknown>;
  put(url: string, response: Response): Promise<void>;
}

export interface DownloadAudioOptions {
  cache: AudioCacheLike;
  fetcher: (url: string) => Promise<Response>;
  onProgress?: (done: number, total: number) => void;
  /** عدد الطلبات المتوازية؛ الافتراضي 4 حتى لا نُغرق الشبكة على الجوال */
  concurrency?: number;
  signal?: AbortSignal;
}

export interface DownloadAudioResult {
  downloaded: number;
  alreadyCached: number;
  failed: string[];
  aborted: boolean;
}

/** يحمّل الملفات الناقصة فقط (الموجودة في الكاش تُتخطّى)، ويجمع الفاشل منها دون أن يوقف الباقي */
export async function downloadAllAudio(
  paths: readonly string[],
  options: DownloadAudioOptions,
): Promise<DownloadAudioResult> {
  const { cache, fetcher, onProgress, signal } = options;
  const concurrency = Math.max(1, options.concurrency ?? 4);
  const result: DownloadAudioResult = { downloaded: 0, alreadyCached: 0, failed: [], aborted: false };
  let next = 0;
  let done = 0;

  const worker = async () => {
    while (next < paths.length) {
      if (signal?.aborted) {
        result.aborted = true;
        return;
      }
      const path = paths[next++];
      try {
        if (await cache.match(path)) {
          result.alreadyCached += 1;
        } else {
          const response = await fetcher(path);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          await cache.put(path, response);
          result.downloaded += 1;
        }
      } catch {
        result.failed.push(path);
      }
      done += 1;
      onProgress?.(done, paths.length);
    }
  };

  await Promise.all(Array.from({ length: Math.min(concurrency, paths.length) }, () => worker()));
  return result;
}
