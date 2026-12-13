import {NextResponse, type NextRequest} from "next/server";
import {buildContentSecurityPolicy, createNonce} from "@/lib/security/csp";

/**
 * يولّد nonce جديداً لكل طلب ويضع سياسة CSP التي تعتمده.
 * Next.js يقرأ الـ nonce من رأس الطلب ويضعه تلقائياً على سكربتاته، أما سكربت الثيم
 * فيأخذه من layout عبر الرأس x-nonce.
 */
export function proxy(request: NextRequest) {
  const nonce = createNonce();
  const csp = buildContentSecurityPolicy({
    nonce,
    isDev: process.env.NODE_ENV !== "production",
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", csp);

  const response = NextResponse.next({request: {headers: requestHeaders}});
  response.headers.set("content-security-policy", csp);
  return response;
}

export const config = {
  // الملفات الثابتة (JS/CSS والأيقونات والصوت) لا تحتاج CSP لأنها ليست مستندات.
  matcher: ["/((?!_next/static|_next/image|icons/|audio/|sw\\.js|workbox-|favicon\\.ico|logo\\.svg).*)"],
};
