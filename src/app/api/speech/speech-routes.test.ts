import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST as ttsPOST } from "@/app/api/speech/tts/route";
import { POST as asrPOST } from "@/app/api/speech/asr/route";
import { POST as assessPOST } from "@/app/api/speech/assess/route";

const ENV_KEYS = ["AUDIO_SERVICE_URL", "AUDIO_SERVICE_TOKEN"] as const;

function jsonReq(path: string, body: unknown, ip = "10.1.1.1"): Request {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

/** يبني multipart كما يرسله المتصفح، مع Content-Length صريح */
async function formReq(path: string, fields: Record<string, string | Blob>): Promise<Request> {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  const serialized = new Response(fd);
  const buf = await serialized.arrayBuffer();
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: {
      "content-type": serialized.headers.get("content-type") ?? "multipart/form-data",
      "content-length": String(buf.byteLength),
      "x-forwarded-for": "10.5.0.1",
    },
    body: buf,
  });
}

const wav = () => new Blob([new Uint8Array(64)], { type: "audio/wav" });

describe("/api/speech — الإغلاق الافتراضي", () => {
  beforeEach(() => {
    for (const k of ENV_KEYS) vi.stubEnv(k, "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("tts: بلا إعداد الخدمة يعيد not-configured دون استدعاء أي شيء", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const res = await ttsPOST(jsonReq("/api/speech/tts", { text: "Hallo" }, "10.2.0.1"));
    expect(await res.json()).toEqual({ ok: false, status: "not-configured" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("asr و assess: بلا إعداد الخدمة يعيدان not-configured", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const a = await asrPOST(await formReq("/api/speech/asr", { audio: wav() }));
    const b = await assessPOST(await formReq("/api/speech/assess", { audio: wav(), text: "Hallo" }));
    expect((await a.json()).status).toBe("not-configured");
    expect((await b.json()).status).toBe("not-configured");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("/api/speech/tts — التحقق من الطلب", () => {
  beforeEach(() => {
    vi.stubEnv("AUDIO_SERVICE_URL", "http://audio.internal:8081");
    vi.stubEnv("AUDIO_SERVICE_TOKEN", "secret-token");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("يرفض جسماً أكبر من 4 KB", async () => {
    const res = await ttsPOST(jsonReq("/api/speech/tts", { text: "a".repeat(5000) }, "10.3.0.1"));
    expect(res.status).toBe(413);
  });

  it("يرفض JSON غير صالح أو نصاً فارغاً أو أطول من 300 حرف", async () => {
    const bad = new Request("http://localhost/api/speech/tts", {
      method: "POST",
      headers: { "x-forwarded-for": "10.3.0.2" },
      body: "{not json",
    });
    expect((await ttsPOST(bad)).status).toBe(400);
    expect((await ttsPOST(jsonReq("/api/speech/tts", { text: "   " }, "10.3.0.3"))).status).toBe(400);
    expect((await ttsPOST(jsonReq("/api/speech/tts", { text: "a".repeat(301) }, "10.3.0.4"))).status).toBe(400);
  });

  it("يعيد WAV من الخدمة ويرسل النص فقط إليها", async () => {
    const fetchSpy = vi.fn(async () => new Response(new Uint8Array([82, 73, 70, 70]), { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);
    const res = await ttsPOST(jsonReq("/api/speech/tts", { text: "Guten Tag" }, "10.3.0.5"));
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("audio/wav");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("http://audio.internal:8081/v1/tts");
    expect(JSON.parse(init.body as string)).toEqual({ text: "Guten Tag" });
  });

  it("فشل الخدمة يُعاد كرمز قصير بلا تفاصيل داخلية", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>secret path /opt/x</html>", { status: 500 })));
    const res = await ttsPOST(jsonReq("/api/speech/tts", { text: "Hallo" }, "10.3.0.6"));
    const data = (await res.json()) as { status: string; error: string };
    expect(res.status).toBe(502);
    expect(data.status).toBe("upstream-error");
    expect(JSON.stringify(data)).not.toContain("/opt/x");
  });
});

describe("/api/speech/asr و assess — التحقق من الملف", () => {
  beforeEach(() => {
    vi.stubEnv("AUDIO_SERVICE_URL", "http://audio.internal:8081");
    vi.stubEnv("AUDIO_SERVICE_TOKEN", "secret-token");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("asr يرفض طلباً بلا ملف صوت", async () => {
    const res = await asrPOST(await formReq("/api/speech/asr", { other: "x" }));
    expect(res.status).toBe(400);
  });

  it("asr يعيد النص المتعرَّف عليه", async () => {
    const fetchSpy = vi.fn(async () => new Response(JSON.stringify({ text: "guten tag" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);
    const res = await asrPOST(await formReq("/api/speech/asr", { audio: wav() }));
    expect(await res.json()).toEqual({ ok: true, text: "guten tag" });
    expect((fetchSpy.mock.calls[0] as unknown as [string, RequestInit])[0]).toBe("http://audio.internal:8081/v1/asr");
  });

  it("assess يرفض نصاً متوقعاً فارغاً", async () => {
    const res = await assessPOST(await formReq("/api/speech/assess", { audio: wav(), text: "  " }));
    expect(res.status).toBe(400);
  });

  it("assess يمرّر نتيجة التقييم كما هي", async () => {
    const payload = { lang: "de", text: "Hallo", score: 0.9, words: [] };
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(payload), { status: 200 })));
    const res = await assessPOST(await formReq("/api/speech/assess", { audio: wav(), text: "Hallo" }));
    expect(await res.json()).toEqual({ ok: true, result: payload });
  });

  it("يرفض multipart بلا Content-Length (لا يمكن تطبيق الحد قبل القراءة)", async () => {
    const serialized = new Response(await (async () => {
      const fd = new FormData();
      fd.append("audio", wav(), "a.wav");
      return fd;
    })());
    const type = serialized.headers.get("content-type") ?? "multipart/form-data";
    const bytes = new Uint8Array(await serialized.arrayBuffer());
    // جسم متدفّق بلا طول معلوم: لا ترويسة Content-Length
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes);
        controller.close();
      },
    });
    const req = new Request("http://localhost/api/speech/asr", {
      method: "POST",
      headers: { "content-type": type, "x-forwarded-for": "10.4.0.5" },
      body: stream,
      duplex: "half",
    } as RequestInit);
    expect(req.headers.get("content-length")).toBeNull();
    expect((await asrPOST(req)).status).toBe(413);
  });

  it("يرفض ملفاً أكبر من الحد من ترويسة الطول قبل قراءته", async () => {
    const req = new Request("http://localhost/api/speech/asr", {
      method: "POST",
      headers: { "content-length": String(10 * 1024 * 1024), "x-forwarded-for": "10.4.0.1" },
      body: "x",
    });
    expect((await asrPOST(req)).status).toBe(413);
  });
});

describe("حد المعدل", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("يعيد 429 بعد 30 طلباً من المتصل نفسه في الدقيقة", async () => {
    vi.resetModules();
    const { POST } = await import("@/app/api/speech/tts/route");
    let last: Response | null = null;
    for (let i = 0; i < 31; i += 1) {
      last = await POST(jsonReq("/api/speech/tts", { text: "Hallo" }, "10.9.9.9"));
    }
    expect(last?.status).toBe(429);
    expect(last?.headers.get("Retry-After")).toBeTruthy();
  });
});
