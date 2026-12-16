/**
 * ═══════════════════════════════════════════════════════════
 *  عميل الخدمة الصوتية الخاصة (خادم فقط — لا يُستورد من الواجهة)
 *  · الإعداد من متغيرات البيئة عند كل طلب: AUDIO_SERVICE_URL + AUDIO_SERVICE_TOKEN
 *  · AUDIO_SERVICE_HF_TOKEN اختياري: لازم فقط إن كانت الخدمة على Hugging Face Space خاص
 *    (يُرسل Authorization: Bearer، والرمز المشترك يبقى في X-Service-Token)
 *  · بلا الإعداد: null، فيعود المستدعي إلى صوت المتصفح (لا خطأ للمتعلم)
 *  · redirect: "error" حتى لا يتسرب الرمز عبر إعادة توجيه
 *  · الأخطاء تُترجم إلى رموز آمنة؛ لا تُعاد تفاصيل الخادم الداخلية للمتصفح
 * ═══════════════════════════════════════════════════════════
 */

export type AudioServicePath = "/v1/tts" | "/v1/asr" | "/v1/assess";

export interface AudioServiceConfig {
  baseUrl: string;
  token: string;
  /** رمز وصول Hugging Face للـ Space الخاص؛ غائب إن لم يكن الـ Space خاصاً */
  hfToken?: string;
}

export type AudioServiceEnv = Record<string, string | undefined>;

export function readAudioServiceConfig(env: AudioServiceEnv = process.env): AudioServiceConfig | null {
  const baseUrl = env.AUDIO_SERVICE_URL?.trim().replace(/\/+$/, "") ?? "";
  const token = env.AUDIO_SERVICE_TOKEN?.trim() ?? "";
  if (!baseUrl || !token) return null;
  if (!/^https?:\/\/[^\s/]+/.test(baseUrl)) return null;
  const hfToken = env.AUDIO_SERVICE_HF_TOKEN?.trim() ?? "";
  return hfToken ? { baseUrl, token, hfToken } : { baseUrl, token };
}

export type AudioServiceResult =
  | { ok: true; response: Response }
  | { ok: false; status: number; code: string };

/** رموز الأخطاء التي نُعيدها للمتصفح. أي شيء آخر يصبح upstream-error. */
const PASSTHROUGH_CODES = new Set([
  "invalid-text",
  "text-too-long",
  "upload-too-large",
  "empty-audio",
  "invalid-audio",
  "engine-unavailable",
  "engine-error",
]);

export async function callAudioService(
  config: AudioServiceConfig,
  path: AudioServicePath,
  body: BodyInit,
  options: { contentType?: string; timeoutMs?: number; fetchImpl?: typeof fetch } = {},
): Promise<AudioServiceResult> {
  const { contentType, timeoutMs = 20_000, fetchImpl = fetch } = options;
  const headers: Record<string, string> = { "X-Service-Token": config.token };
  if (config.hfToken) headers.Authorization = `Bearer ${config.hfToken}`;
  if (contentType) headers["Content-Type"] = contentType;

  let res: Response;
  try {
    res = await fetchImpl(`${config.baseUrl}${path}`, {
      method: "POST",
      headers,
      body,
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
    return timedOut ? { ok: false, status: 504, code: "timeout" } : { ok: false, status: 502, code: "unreachable" };
  }

  if (res.ok) return { ok: true, response: res };

  // 401 يعني أن الرمز غير متطابق بين الموقع والخدمة: خطأ إعداد لا يخص المتعلم
  if (res.status === 401) return { ok: false, status: 502, code: "upstream-auth" };
  const code = await readErrorCode(res);
  if (res.status === 503 && code === "service-not-configured") return { ok: false, status: 502, code: "upstream-auth" };
  if (PASSTHROUGH_CODES.has(code)) {
    const status = res.status >= 400 && res.status < 600 ? res.status : 502;
    return { ok: false, status, code };
  }
  return { ok: false, status: 502, code: "upstream-error" };
}

async function readErrorCode(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as unknown;
    if (data && typeof data === "object" && typeof (data as { error?: unknown }).error === "string") {
      return (data as { error: string }).error;
    }
  } catch {
    /* ليس JSON */
  }
  return "upstream-error";
}
