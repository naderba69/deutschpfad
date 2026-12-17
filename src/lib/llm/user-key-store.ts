/**
 * تخزين مفتاح الذكاء الاصطناعي الخاص بالمستخدم (BYOK) في المتصفح.
 *
 * يُحفظ في localStorage ويبقى في هذا المتصفح حتى يحذفه المستخدم.
 * لا يُرسل إلى أي خادم، ويُستثنى من النسخة الاحتياطية.
 * عند أول استعمال نحذف أي نسخة كانت في sessionStorage من إصدار سابق.
 */

export const USER_KEY_STORAGE_KEY = "dp:llm:user-key";

function local(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function session(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

/** يحذف النسخة من sessionStorage إن وُجدت (بقايا الإصدار السابق). */
export function purgeSessionUserKey(): void {
  try {
    session()?.removeItem(USER_KEY_STORAGE_KEY);
  } catch {
    /* تجاهل */
  }
}

export function getUserKey(): string {
  purgeSessionUserKey();
  try {
    return local()?.getItem(USER_KEY_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function hasUserKey(): boolean {
  return getUserKey() !== "";
}

/** يحفظ المفتاح في المتصفح. يرمي خطأ إن تعذّر الحفظ. */
export function setUserKey(value: string): void {
  purgeSessionUserKey();
  const store = local();
  if (!store) throw new Error("localStorage unavailable");
  store.setItem(USER_KEY_STORAGE_KEY, value);
}

export function clearUserKey(): void {
  purgeSessionUserKey();
  try {
    local()?.removeItem(USER_KEY_STORAGE_KEY);
  } catch {
    /* تجاهل */
  }
}
