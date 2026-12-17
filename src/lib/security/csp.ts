/**
 * سياسة أمان المحتوى (CSP) — مصدر واحد يبنيه proxy.ts لكل طلب.
 *
 * لماذا nonce وليس 'unsafe-inline'؟ 'unsafe-inline' يسمح لأي سكربت مضمّن بالتنفيذ، فيفتح باباً
 * للحقن. الـ nonce قيمة عشوائية تُولَّد لكل طلب؛ المتصفح ينفّذ السكربت المضمّن فقط إذا حمل
 * الـ nonce نفسه. و'strict-dynamic' يسمح للسكربتات الموثوقة (الحاملة للـ nonce) بتحميل
 * بقية ملفات الـ JavaScript دون أن نسرد كل مسار.
 *
 * الثمن: الصفحات تُعرض عند كل طلب بدل تقديمها كملفات ثابتة مُولَّدة مسبقاً.
 */

export interface CspOptions {
  nonce: string;
  isDev: boolean;
}

/** يولّد nonce عشوائياً بصيغة base64 (آمن للاستخدام في الرؤوس). */
export function createNonce(): string {
  return btoa(crypto.randomUUID());
}

export function buildContentSecurityPolicy({nonce, isDev}: CspOptions): string {
  const connectSrc = [
    "'self'",
    "https://generativelanguage.googleapis.com",
    "https://api.groq.com",
    "https://openrouter.ai",
    ...(isDev ? ["ws:", "wss:"] : []),
  ];
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    ...(isDev ? ["'unsafe-eval'"] : []),
  ];
  return [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    // أنماط Next.js المحقونة وقت التشغيل تحتاج 'unsafe-inline' في الأنماط (لا في السكربتات).
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    // الصوت المولَّد والمسجَّل يُشغَّل من روابط blob: (انظر ai-tts.ts وoral-production.tsx).
    "media-src 'self' blob:",
    // Service Worker يُسجَّل من /sw.js؛ نحدده صراحة لأن 'strict-dynamic' يُلغي 'self' في script-src.
    "worker-src 'self'",
    `connect-src ${connectSrc.join(" ")}`,
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}
