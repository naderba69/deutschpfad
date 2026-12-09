import { describe, expect, it } from "vitest";

import { downloadAllAudio, type AudioCacheLike } from "@/lib/audio/offline-audio";

function fakeCache(initial: string[] = []): AudioCacheLike & { stored: Set<string> } {
  const stored = new Set(initial);
  return {
    stored,
    async match(url) {
      return stored.has(url) ? {} : undefined;
    },
    async put(url) {
      stored.add(url);
    },
  };
}

const ok = () => Promise.resolve(new Response("x", { status: 200 }));

describe("تحميل كل الصوت دون اتصال", () => {
  it("يحمّل الناقص ويتخطى الموجود", async () => {
    const cache = fakeCache(["/audio/a.mp3"]);
    const r = await downloadAllAudio(["/audio/a.mp3", "/audio/b.mp3", "/audio/c.mp3"], {
      cache,
      fetcher: ok,
    });
    expect(r).toEqual({ downloaded: 2, alreadyCached: 1, failed: [], aborted: false });
    expect(cache.stored.has("/audio/c.mp3")).toBe(true);
  });

  it("الفشل لملف واحد لا يوقف الباقي، ويُسجَّل", async () => {
    const cache = fakeCache();
    const r = await downloadAllAudio(["/audio/a.mp3", "/audio/missing.mp3", "/audio/c.mp3"], {
      cache,
      fetcher: async (url) =>
        new Response("", { status: url.includes("missing") ? 404 : 200 }),
    });
    expect(r.failed).toEqual(["/audio/missing.mp3"]);
    expect(r.downloaded).toBe(2);
    expect(cache.stored.has("/audio/missing.mp3")).toBe(false);
  });

  it("التقدم يُبلَّغ حتى الإكمال", async () => {
    const seen: number[] = [];
    await downloadAllAudio(["/a.mp3", "/b.mp3", "/c.mp3"], {
      cache: fakeCache(),
      fetcher: ok,
      onProgress: (done, total) => {
        expect(total).toBe(3);
        seen.push(done);
      },
    });
    expect(seen.sort()).toEqual([1, 2, 3]);
  });

  it("الإلغاء يوقف الطلبات الجديدة", async () => {
    const controller = new AbortController();
    controller.abort();
    const cache = fakeCache();
    const r = await downloadAllAudio(["/a.mp3", "/b.mp3"], { cache, fetcher: ok, signal: controller.signal });
    expect(r.aborted).toBe(true);
    expect(cache.stored.size).toBe(0);
  });

  it("قائمة فارغة لا تُنتج شيئاً", async () => {
    const r = await downloadAllAudio([], { cache: fakeCache(), fetcher: ok });
    expect(r).toEqual({ downloaded: 0, alreadyCached: 0, failed: [], aborted: false });
  });
});
