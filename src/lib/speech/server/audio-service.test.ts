import { describe, expect, it, vi } from "vitest";

import { callAudioService, readAudioServiceConfig } from "@/lib/speech/server/audio-service";

const CFG = { baseUrl: "http://audio.internal:8081", token: "secret-token" };

describe("readAudioServiceConfig", () => {
  it("يعيد null دون URL أو رمز (الإغلاق الافتراضي)", () => {
    expect(readAudioServiceConfig({})).toBeNull();
    expect(readAudioServiceConfig({ AUDIO_SERVICE_URL: "http://x" })).toBeNull();
    expect(readAudioServiceConfig({ AUDIO_SERVICE_TOKEN: "t" })).toBeNull();
  });
  it("يرفض URL بغير http(s)", () => {
    expect(readAudioServiceConfig({ AUDIO_SERVICE_URL: "ftp://x", AUDIO_SERVICE_TOKEN: "t" })).toBeNull();
  });
  it("رمز Hugging Face اختياري: يُقرأ إن وُجد ولا يظهر إن غاب", () => {
    expect(
      readAudioServiceConfig({ AUDIO_SERVICE_URL: "https://o-s.hf.space", AUDIO_SERVICE_TOKEN: "t", AUDIO_SERVICE_HF_TOKEN: " hf_x " }),
    ).toStrictEqual({ baseUrl: "https://o-s.hf.space", token: "t", hfToken: "hf_x" });
    expect(readAudioServiceConfig({ AUDIO_SERVICE_URL: "https://o-s.hf.space", AUDIO_SERVICE_TOKEN: "t" })).toStrictEqual({
      baseUrl: "https://o-s.hf.space",
      token: "t",
    });
  });
  it("ينظّف الشرطة المائلة الأخيرة", () => {
    expect(readAudioServiceConfig({ AUDIO_SERVICE_URL: "http://a:1/", AUDIO_SERVICE_TOKEN: " t " })).toEqual({
      baseUrl: "http://a:1",
      token: "t",
    });
  });
});

describe("callAudioService", () => {
  it("يرسل الرمز في الترويسة ويمنع إعادة التوجيه", async () => {
    const fetchImpl = vi.fn(async () => new Response("RIFF", { status: 200 }));
    const r = await callAudioService(CFG, "/v1/tts", "{}", { contentType: "application/json", fetchImpl });
    expect(r.ok).toBe(true);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("http://audio.internal:8081/v1/tts");
    expect(init.redirect).toBe("error");
    expect((init.headers as Record<string, string>)["X-Service-Token"]).toBe("secret-token");
  });

  it("يرسل Authorization فقط حين يوجد رمز Hugging Face، والرمز المشترك يبقى في X-Service-Token", async () => {
    const fetchImpl = vi.fn(async () => new Response("RIFF", { status: 200 }));
    await callAudioService({ ...CFG, hfToken: "hf_abc" }, "/v1/tts", "{}", { fetchImpl });
    const [, withHf] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect((withHf.headers as Record<string, string>).Authorization).toBe("Bearer hf_abc");
    expect((withHf.headers as Record<string, string>)["X-Service-Token"]).toBe("secret-token");

    await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    const [, withoutHf] = fetchImpl.mock.calls[1] as unknown as [string, RequestInit];
    expect((withoutHf.headers as Record<string, string>).Authorization).toBeUndefined();
  });

  it("401 من الخدمة يصبح upstream-auth بحالة 502 (لا يكشف الرمز)", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 }));
    const r = await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 502, code: "upstream-auth" });
  });

  it("503 service-not-configured يصبح upstream-auth", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ error: "service-not-configured" }), { status: 503 }));
    const r = await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 502, code: "upstream-auth" });
  });

  it("يمرّر رموز المحرك المعروفة بحالتها", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ error: "engine-unavailable" }), { status: 503 }));
    const r = await callAudioService(CFG, "/v1/asr", "x", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 503, code: "engine-unavailable" });
  });

  it("رمز غير معروف أو نص غير JSON يصبح upstream-error", async () => {
    const fetchImpl = vi.fn(async () => new Response("<html>stack trace</html>", { status: 500 }));
    const r = await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 502, code: "upstream-error" });
  });

  it("انتهاء المهلة يصبح timeout بحالة 504", async () => {
    const fetchImpl = vi.fn(async () => {
      throw Object.assign(new Error("slow"), { name: "TimeoutError" });
    });
    const r = await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 504, code: "timeout" });
  });

  it("تعذّر الاتصال يصبح unreachable بحالة 502", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError("fetch failed");
    });
    const r = await callAudioService(CFG, "/v1/tts", "{}", { fetchImpl });
    expect(r).toEqual({ ok: false, status: 502, code: "unreachable" });
  });
});
