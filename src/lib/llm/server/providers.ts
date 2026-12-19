import { resolveSiteUrl } from "@/lib/site-config";
import type { LLMMessage } from "@/types/llm";
import {GEMINI_API_KEY, GEMINI_MODEL, GROQ_API_KEY, GROQ_MODEL, OPENROUTER_API_KEY, OPENROUTER_MODEL} from "@/lib/llm/server/config";

/**
 * مزودو LLM — كل مزود كدالة مستقلة
 * الخطأ يُرمى كـ LLMProviderError مع: status (رقم HTTP) و retriable
 */

export class LLMProviderError extends Error {
  status?: number;
  retriable: boolean;

  constructor(message: string, status?: number, retriable = false) {
    super(message);
    this.name = "LLMProviderError";
    this.status = status;
    this.retriable = retriable;
  }
}

const DEFAULT_TIMEOUT_MS = 45_000;

/** Fetch and consume the response under both the per-provider and request-wide abort signals. */
async function fetchJson(
  url: string,
  init: RequestInit,
  requestSignal?: AbortSignal,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<Record<string, unknown>> {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(new DOMException("انتهت مهلة الاتصال", "TimeoutError")),
    timeoutMs,
  );
  const abortFromRequest = () => controller.abort(
    requestSignal?.reason ?? new DOMException("تم إلغاء الطلب", "AbortError"),
  );
  if (requestSignal?.aborted) abortFromRequest();
  else requestSignal?.addEventListener("abort", abortFromRequest, {once: true});

  try {
    const res = await fetch(url, {...init, signal: controller.signal});
    if (res.status === 429) throw new LLMProviderError("تجاوز حد الطلبات (429)", 429, true);
    if (res.status === 401 || res.status === 403) {
      throw new LLMProviderError("المفتاح غير صالح — تحقق من إعدادات الخادم", res.status, false);
    }
    if (res.status >= 500) {
      throw new LLMProviderError(`خطأ خادم المزوّد (${res.status})`, res.status, true);
    }
    if (!res.ok) {
      // لا نعيد نص رد المزوّد للمستخدم: قد يحوي تفاصيل حساب أو مفتاح أو طلباً داخلياً.
      await res.text().catch(() => "");
      throw new LLMProviderError(`خطأ من خدمة الذكاء الاصطناعي (${res.status})`, res.status, true);
    }
    return (await res.json()) as Record<string, unknown>;
  } catch (err) {
    if (requestSignal?.aborted) throw requestSignal.reason ?? err;
    if (controller.signal.aborted) {
      throw new LLMProviderError("انتهت مهلة الاتصال", undefined, true);
    }
    if (err instanceof LLMProviderError) throw err;
    throw new LLMProviderError("خطأ في الشبكة", undefined, true);
  } finally {
    clearTimeout(timeoutId);
    requestSignal?.removeEventListener("abort", abortFromRequest);
  }
}

/* ═══════════ Google Gemini ═══════════ */

/** نقطة نهاية Gemini بلا مفتاح — المفتاح لا يدخل الرابط أبداً */
export function geminiEndpoint(model: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
}

/** ترويسات Gemini: المفتاح في x-goog-api-key */
export function geminiHeaders(apiKey: string): Record<string, string> {
  return { "Content-Type": "application/json", "x-goog-api-key": apiKey };
}

export async function callGemini(
  messages: LLMMessage[],
  opts: { maxTokens?: number; temperature?: number },
  signal?: AbortSignal,
): Promise<string> {
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  const body: Record<string, unknown> = {
    contents,
    generationConfig: {
      temperature: opts.temperature ?? 0.7,
      maxOutputTokens: opts.maxTokens ?? 1024,
    },
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };

  // المفتاح في ترويسة لا في الرابط: الروابط تظهر في السجلات ورسائل الأخطاء
  const data = await fetchJson(geminiEndpoint(GEMINI_MODEL), {
    method: "POST",
    headers: geminiHeaders(GEMINI_API_KEY),
    body: JSON.stringify(body),
  }, signal);

  const text =
    (data as { candidates?: { content?: { parts?: { text?: string }[] } }[] })
      .candidates?.[0]?.content?.parts?.map((p) => p.text ?? "")
      .join("") ?? "";
  if (!text.trim()) {
    throw new LLMProviderError("Gemini أعاد رداً فارغاً", undefined, false);
  }
  return text;
}

/* ═══════════ Groq (صيغة OpenAI) ═══════════ */

export async function callGroq(
  messages: LLMMessage[],
  opts: { maxTokens?: number; temperature?: number },
  signal?: AbortSignal,
): Promise<string> {
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const data = await fetchJson(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.maxTokens ?? 1024,
    }),
  }, signal);

  const text = (data as { choices?: { message?: { content?: string } }[] })
    .choices?.[0]?.message?.content ?? "";
  if (!text.trim()) {
    throw new LLMProviderError("Groq أعاد رداً فارغاً", undefined, false);
  }
  return text;
}

/* ═══════════ OpenRouter (صيغة OpenAI) ═══════════ */

export async function callOpenRouter(
  messages: LLMMessage[],
  opts: { maxTokens?: number; temperature?: number },
  signal?: AbortSignal,
): Promise<string> {
  const url = "https://openrouter.ai/api/v1/chat/completions";
  const data = await fetchJson(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": resolveSiteUrl(),
      "X-Title": "DeutschPfad",
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.maxTokens ?? 1024,
    }),
  }, signal);

  const text = (data as { choices?: { message?: { content?: string } }[] })
    .choices?.[0]?.message?.content ?? "";
  if (!text.trim()) {
    throw new LLMProviderError("OpenRouter أعاد رداً فارغاً", undefined, false);
  }
  return text;
}
