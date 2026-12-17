/**
 * تخزين مفتاح الذكاء الاصطناعي الخاص بالمستخدم (BYOK).
 *
 * يُحفظ في sessionStorage فقط: يبقى ما دامت نافذة المتصفح مفتوحة، ويختفي عند إغلاقها.
 * لا يُكتب في localStorage أبداً. وعند أول استعمال نحذف أي نسخة قديمة بقيت في localStorage
 * من الإصدار السابق، حتى لا يبقى المفتاح على الجهاز بعد الإغلاق.
 */

export const USER_KEY_STORAGE_KEY = "dp:llm:user-key";

function session(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

function legacyLocal(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

/** يحذف النسخة القديمة من localStorage إن وُجدت. */
export function purgeLegacyUserKey(): void {
  try {
    legacyLocal()?.removeItem(USER_KEY_STORAGE_KEY);
  } catch {
    /* تجاهل */
  }
}

export function getUserKey(): string {
  purgeLegacyUserKey();
  try {
    return session()?.getItem(USER_KEY_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function hasUserKey(): boolean {
  return getUserKey() !== "";
}

/** يحفظ المفتاح في الجلسة. يرمي خطأ إن تعذّر الحفظ. */
export function setUserKey(value: string): void {
  purgeLegacyUserKey();
  const store = session();
  if (!store) throw new Error("sessionStorage unavailable");
  store.setItem(USER_KEY_STORAGE_KEY, value);
}

export function clearUserKey(): void {
  purgeLegacyUserKey();
  try {
    session()?.removeItem(USER_KEY_STORAGE_KEY);
  } catch {
    /* تجاهل */
  }
}
