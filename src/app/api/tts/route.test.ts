import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/tts/route";

function req(body: unknown): Request {
  return new Request("http://localhost/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `10.0.${Math.floor(Math.random() * 200)}.1` },
    body: JSON.stringify(body),
  });
}

describe("/api/tts — الإغلاق الافتراضي", () => {
  const fetchSpy = vi.fn(async () => new Response("{}", { status: 200 }));
  afterEach(() => {
    vi.unstubAllGlobals();
    fetchSpy.mockClear();
  });

  it("لا يستدعي المزود دون تفعيل الخادم (LLM_SERVER_MODE غير مضبوط)", async () => {
    vi.stubGlobal("fetch", fetchSpy);
    const res = await POST(req({ text: "Guten Tag" }));
    const data = (await res.json()) as { status: string };
    expect(data.status).toBe("not-configured");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("يرفض الطلب غير الصالح قبل أي شيء", async () => {
    vi.stubGlobal("fetch", fetchSpy);
    const res = await POST(req(["not", "an", "object"]));
    expect(res.status).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

/** W1-8: حدود الحجم والمعدل — الدليل على أن الحماية القائمة تعمل فعلاً */
describe("/api/tts — حدود الحجم والمعدل (W1-8)", () => {
  it("يرفض جسماً أكبر من 4 KB بـ413 قبل قراءته كاملاً", async () => {
    const res = await POST(req({ text: "a".repeat(5000) }));
    expect(res.status).toBe(413);
  });

  it("يقيّد المعدل: الطلب ما بعد 45 في الدقيقة يُرفض بـ429 مع Retry-After", async () => {
    // وحدة نظيفة كي لا يتأثر العدّاد بالاختبارات السابقة في الملف
    vi.resetModules();
    const fresh = await import("@/app/api/tts/route");
    const flood = () =>
      new Request("http://localhost/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.9.9.9" },
        body: JSON.stringify({ text: "Guten Tag" }),
      });
    for (let i = 0; i < 45; i++) {
      const ok = await fresh.POST(flood());
      expect(ok.status).not.toBe(429);
    }
    const blocked = await fresh.POST(flood());
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
  });
});
