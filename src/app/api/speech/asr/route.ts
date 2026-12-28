import { NextResponse } from "next/server";

import { callAudioService, readAudioServiceConfig } from "@/lib/speech/server/audio-service";
import { MAX_AUDIO_BYTES, multipartTooLarge } from "@/lib/speech/server/audio-upload";
import { speechRateLimited } from "@/lib/speech/server/speech-limits";
import { isTrustedOrigin } from "@/lib/security/origin-check";

export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

/** POST /api/speech/asr — ملف WAV (16 kHz، mono، 16-bit) ← نص مُتعرَّف عليه. */
export async function POST(req: Request) {
  if (!isTrustedOrigin(req, process.env.NEXT_PUBLIC_APP_URL ?? "")) {
    return NextResponse.json({ ok: false, error: "origin" }, { status: 403 });
  }
  const limited = speechRateLimited(req);
  if (limited) return limited;
  if (multipartTooLarge(req)) {
    return NextResponse.json({ ok: false, status: "error", error: "الملف كبير جداً" }, { status: 413 });
  }
  const config = readAudioServiceConfig();
  if (!config) return NextResponse.json({ ok: false, status: "not-configured" });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, status: "error", error: "طلب غير صالح" }, { status: 400 });
  }
  const audio = form.get("audio");
  if (!(audio instanceof File) || audio.size === 0 || audio.size > MAX_AUDIO_BYTES) {
    return NextResponse.json({ ok: false, status: "error", error: "ملف الصوت غير صالح" }, { status: 400 });
  }
  const upstream = new FormData();
  upstream.append("audio", audio, "speech.wav");

  const result = await callAudioService(config, "/v1/asr", upstream);
  if (!result.ok) {
    return NextResponse.json({ ok: false, status: result.code, error: "تعذّر التعرّف على الصوت" }, { status: result.status });
  }
  const data = (await result.response.json()) as { text?: unknown };
  return NextResponse.json({ ok: true, text: typeof data.text === "string" ? data.text : "" });
}
