/**
 * فحص Origin لطلبات POST إلى واجهات API (A2 — قرار المالك: إضافة الفحص قبل النشر).
 *
 * القاعدة:
 * - لا ترويسة Origin ← مقبول: الطلب ليس من متصفح، ولا يوجد خطر CSRF من متصفح بلا Origin.
 * - Origin يطابق ترويسة Host (أو X-Forwarded-Host خلف وكيل) ← مقبول.
 * - Origin يطابق عنوان التطبيق المعلن (NEXT_PUBLIC_APP_URL) ← مقبول.
 * - أي Origin آخر، أو "null"، أو قيمة غير صالحة ← مرفوض.
 *
 * المتصفح لا يسمح لصفحة خارجية بتغيير Origin، لذلك لا يمكن لصفحة خبيثة أن تنتحل Origin الموقع.
 */
export function isTrustedOrigin(req: Request, configuredAppUrl: string = ""): boolean {
  const origin = req.headers.get("origin");
  if (origin === null) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }
  if (originUrl.protocol !== "https:" && originUrl.protocol !== "http:") return false;

  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (host && originUrl.host === host) return true;

  if (configuredAppUrl) {
    try {
      if (originUrl.origin === new URL(configuredAppUrl).origin) return true;
    } catch {
      /* عنوان معلن غير صالح: نتجاهله */
    }
  }
  return false;
}
