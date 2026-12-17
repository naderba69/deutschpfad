import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-static";

/** فحص حيّة بسيط لحاوية Docker (HEALTHCHECK): لا يلمس قاعدة بيانات أو مزوّداً. */
export function GET() {
  return NextResponse.json({ ok: true });
}
