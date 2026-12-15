import { NextResponse } from "next/server";

import { TRUST_PROXY } from "@/lib/llm/server/config";
import { clientIp, SlidingWindowLimiter, RATE_WINDOW_MS } from "@/lib/llm/server/rate-limit";

/**
 * حد المعدل للخدمة الصوتية: 30 طلباً في الدقيقة لكل IP.
 * الحالة في الذاكرة لكل نسخة من الخادم (كما في /api/llm)، وتُذكر في دليل الإعداد.
 */
export const SPEECH_RATE_LIMIT_PER_MINUTE = 30;
export const speechLimiter = new SlidingWindowLimiter(SPEECH_RATE_LIMIT_PER_MINUTE, RATE_WINDOW_MS);

/** يعيد استجابة 429 إن تجاوز المتصل الحد، وإلا null. */
export function speechRateLimited(req: Request): NextResponse | null {
  const verdict = speechLimiter.hit(clientIp(req.headers, TRUST_PROXY));
  if (verdict.allowed) return null;
  return NextResponse.json(
    { ok: false, status: "error", error: "طلبات كثيرة — انتظر دقيقة ثم أعد المحاولة" },
    { status: 429, headers: { "Retry-After": String(Math.ceil(verdict.retryAfterMs / 1000)) } },
  );
}
