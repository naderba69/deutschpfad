/** حدود رفع الصوت على موقع Next.js (الخدمة تطبّق الحد نفسه مرة ثانية). */
export const MAX_AUDIO_BYTES = 2 * 1024 * 1024;
/** هامش للترويسات وحقول النموذج حول الملف */
export const MAX_MULTIPART_BYTES = MAX_AUDIO_BYTES + 64 * 1024;
export const MAX_ASSESS_TEXT_CHARS = 300;

/** يتحقق من حجم الطلب من الترويسة قبل قراءته. الطلب بلا طول معروف يُرفض. */
export function multipartTooLarge(req: Request): boolean {
  const len = Number(req.headers.get("content-length"));
  return !Number.isFinite(len) || len <= 0 || len > MAX_MULTIPART_BYTES;
}
