import {describe, it, expect, beforeEach} from "vitest";
import {getUserKey, setUserKey, clearUserKey, hasUserKey, USER_KEY_STORAGE_KEY} from "./user-key-store";

function memStore() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    _m: m,
  };
}

describe("مخزن مفتاح BYOK في المتصفح", () => {
  let local: ReturnType<typeof memStore>;
  let session: ReturnType<typeof memStore>;

  beforeEach(() => {
    local = memStore();
    session = memStore();
    (globalThis as any).window = {localStorage: local, sessionStorage: session};
  });

  it("يحفظ في localStorage ويبقى بعد إعادة القراءة", () => {
    setUserKey("AIza-test-1234");
    expect(local._m.get(USER_KEY_STORAGE_KEY)).toBe("AIza-test-1234");
    expect(getUserKey()).toBe("AIza-test-1234");
    expect(hasUserKey()).toBe(true);
  });

  it("لا يكتب في sessionStorage أبداً", () => {
    setUserKey("abc");
    expect(session._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
  });

  it("يحذف بقايا sessionStorage من الإصدار السابق عند أول استعمال", () => {
    session._m.set(USER_KEY_STORAGE_KEY, "old-session-key");
    expect(getUserKey()).toBe("");
    expect(session._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
  });

  it("clearUserKey يحذف المفتاح من المتصفح", () => {
    setUserKey("abc");
    clearUserKey();
    expect(getUserKey()).toBe("");
    expect(hasUserKey()).toBe(false);
  });

  it("بدون localStorage يرمي خطأ عند الحفظ", () => {
    (globalThis as any).window = {sessionStorage: session};
    expect(() => setUserKey("x")).toThrow();
    expect(session._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
  });

  it("بدون window (الخادم) يرجع قيمة فارغة", () => {
    delete (globalThis as any).window;
    expect(getUserKey()).toBe("");
    expect(hasUserKey()).toBe(false);
  });
});
