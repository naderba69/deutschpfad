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

describe("مخزن مفتاح BYOK", () => {
  let local: ReturnType<typeof memStore>;
  let session: ReturnType<typeof memStore>;

  beforeEach(() => {
    local = memStore();
    session = memStore();
    (globalThis as any).window = {localStorage: local, sessionStorage: session};
  });

  it("يحفظ في sessionStorage ولا يكتب في localStorage أبداً", () => {
    setUserKey("AIza-test-1234");
    expect(session._m.get(USER_KEY_STORAGE_KEY)).toBe("AIza-test-1234");
    expect(local._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
    expect(getUserKey()).toBe("AIza-test-1234");
    expect(hasUserKey()).toBe(true);
  });

  it("يحذف نسخة قديمة من localStorage عند أول استعمال", () => {
    local._m.set(USER_KEY_STORAGE_KEY, "old-key-9999");
    expect(getUserKey()).toBe("");
    expect(local._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
  });

  it("clearUserKey يحذف المفتاح من الجلسة", () => {
    setUserKey("abc");
    clearUserKey();
    expect(getUserKey()).toBe("");
    expect(hasUserKey()).toBe(false);
  });

  it("بدون sessionStorage يرمي خطأ عند الحفظ ولا يتسرب إلى localStorage", () => {
    (globalThis as any).window = {localStorage: local};
    expect(() => setUserKey("x")).toThrow();
    expect(local._m.has(USER_KEY_STORAGE_KEY)).toBe(false);
  });

  it("بدون window (الخادم) يرجع قيمة فارغة", () => {
    delete (globalThis as any).window;
    expect(getUserKey()).toBe("");
    expect(hasUserKey()).toBe(false);
  });
});
