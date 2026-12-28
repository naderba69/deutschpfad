import { NextResponse } from "next/server";

import { callAudioService, readAudioServiceConfig } from "@/lib/speech/server/audio-service";
import { speechRateLimited } from "@/lib/speech/server/speech-limits";
import { isJsonObject, readRequestTextLimited } from "@/lib/llm/server/request-body";
import { isTrustedOrigin } from "@/lib/security/origin-check";

export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 4 * 1024;
const MAX_TEXT_CHARS = 300;

/**
 * POST /api/speech/tts — يحوّل جملة إلى WAV عبر الخدمة الصوتية الخاصة.
 * · بلا إعداد الخدمة: {status:"not-configured"} فتعود الواجهة إلى صوت المتصفح
 * · أي فشل يُعاد كرمز قصير؛ لا تُكشف تفاصيل الخادم الداخلية
 */
export async function POST(req: Request) {
  if (!isTrustedOrigin(req, process.env.NEXT_PUBLIC_APP_URL ?? "")) {
    return NextResponse.json({ ok: false, error: "origin" }, { status: 403 });
  }
  const limited = speechRateLimited(req);
  if (limited) return limited;

  const contentLength = Number(req.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, status: "error", error: "الطلب كبير جداً" }, { status: 413 });
  }
  let rawText: string | null;
  try {
    rawText = await readRequestTextLimited(req.body, MAX_BODY_BYTES);
  } catch {
    return NextResponse.json({ ok: false, status: "error", error: "تعذرت قراءة الطلب" }, { status: 400 });
  }
  if (rawText === null) {
    return NextResponse.json({ ok: false, status: "error", error: "الطلب كبير جداً" }, { status: 413 });
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText) as unknown;
  } catch {
    return NextResponse.json({ ok: false, status: "error", error: "طلب غير صالح" }, { status: 400 });
  }
  if (!isJsonObject(parsed) || typeof parsed.text !== "string") {
    return NextResponse.json({ ok: false, status: "error", error: "طلب غير صالح" }, { status: 400 });
  }
  const text = parsed.text.trim();
  if (!text || text.length > MAX_TEXT_CHARS) {
    return NextResponse.json({ ok: false, status: "error", error: "النص فارغ أو طويل" }, { status: 400 });
  }

  const config = readAudioServiceConfig();
  if (!config) return NextResponse.json({ ok: false, status: "not-configured" });

  const result = await callAudioService(config, "/v1/tts", JSON.stringify({ text }), {
    contentType: "application/json",
  });
  if (!result.ok) {
    return NextResponse.json({ ok: false, status: result.code, error: "تعذّر توليد الصوت" }, { status: result.status });
  }
  return new Response(await result.response.arrayBuffer(), {
    status: 200,
    headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" },
  });
}
