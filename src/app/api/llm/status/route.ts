import { NextResponse } from "next/server";

import { getServerLimit, getSharedServerUsage } from "@/lib/llm/server/counter";
import { configuredProviders, serverModeEnabled, TRUST_PROXY } from "@/lib/llm/server/config";
import { clientIp, llmLimiter } from "@/lib/llm/server/rate-limit";

export const runtime = "nodejs";
// ═══ P0-02: حالة ديناميكية — كانت تُجمَّد وقت البناء (configured:false دائماً) ═══
export const dynamic = "force-dynamic";

/**
 * GET /api/llm/status — حالة خدمة LLM
 * ═══ P0-02 ═══: «مُفعّل» فقط إذا وُضِع LLM_SERVER_MODE=1 صراحةً
 * (وإلا تُخفى الميزات الذكية — لا استنزاف لمفاتيح المالك)
 */
export async function GET(req: Request) {
  // حد المعدل قبل أي قراءة لعداد Redis المشترك (كان بلا حد)
  const verdict = llmLimiter.hit(clientIp(req.headers, TRUST_PROXY));
  if (!verdict.allowed) {
    return NextResponse.json(
      {configured: false, status: "rate-limited"},
      {status: 429, headers: {"Retry-After": String(Math.ceil(verdict.retryAfterMs / 1000))}},
    );
  }
  if (!serverModeEnabled()) {
    return NextResponse.json({
      configured: false,
      providers: [],
      dailyLimit: getServerLimit(),
      usageToday: 0,
    });
  }
  try {
    return NextResponse.json({
      configured: true,
      providers: configuredProviders(),
      dailyLimit: getServerLimit(),
      usageToday: await getSharedServerUsage(),
    });
  } catch {
    return NextResponse.json({configured: false, status: "counter-unavailable"}, {status: 503});
  }
}
