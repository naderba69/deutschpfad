import {describe, expect, it} from "vitest";
import {clearSolvedKeys, readSolvedKeys, solvedStorageKey, writeSolvedKeys} from "./solved-store";

/** مخزن بسيط بالواجهة نفسها لـ Storage */
function memoryStore(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => (data.has(k) ? (data.get(k) as string) : null),
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
}

describe("حفظ الإجابات الصحيحة للقسم", () => {
  it("المفتاح يفصل بين الدرس والقسم", () => {
    expect(solvedStorageKey("b1-03", "lesetext")).not.toBe(solvedStorageKey("b1-04", "lesetext"));
    expect(solvedStorageKey("b1-03", "lesetext")).not.toBe(solvedStorageKey("b1-03", "hoerverstehen"));
  });

  it("يكتب ثم يقرأ المفاتيح نفسها", () => {
    const store = memoryStore();
    writeSolvedKeys(store, "a1-02", "hoerverstehen", ["q1", "q2", "q2"]);
    expect(readSolvedKeys(store, "a1-02", "hoerverstehen")).toEqual(["q1", "q2"]);
  });

  it("قسم آخر لا يرى إجابات قسم مختلف", () => {
    const store = memoryStore();
    writeSolvedKeys(store, "a1-02", "hoerverstehen", ["q1"]);
    expect(readSolvedKeys(store, "a1-02", "lesetext")).toEqual([]);
  });

  it("البيانات التالفة أو غير المصفوفة تُعامل كفراغ ولا تُسقط الدرس", () => {
    const k = solvedStorageKey("a1-02", "lesetext");
    expect(readSolvedKeys(memoryStore({[k]: "{not json"}), "a1-02", "lesetext")).toEqual([]);
    expect(readSolvedKeys(memoryStore({[k]: '{"a":1}'}), "a1-02", "lesetext")).toEqual([]);
    expect(readSolvedKeys(memoryStore({[k]: '[1,"ok",null]'}), "a1-02", "lesetext")).toEqual(["ok"]);
  });

  it("بلا مخزن (الخادم أو تعطّل التخزين) لا يحدث خطأ", () => {
    expect(readSolvedKeys(null, "a1-02", "lesetext")).toEqual([]);
    expect(() => writeSolvedKeys(undefined, "a1-02", "lesetext", ["x"])).not.toThrow();
    expect(() => clearSolvedKeys(null, "a1-02", "lesetext")).not.toThrow();
  });

  it("فشل الكتابة لا يرمي خطأً", () => {
    const failing = {
      setItem: () => {
        throw new Error("QuotaExceeded");
      },
      removeItem: () => undefined,
    };
    expect(() => writeSolvedKeys(failing, "a1-02", "lesetext", ["x"])).not.toThrow();
  });

  it("الحذف بعد الإتمام يمسح المفاتيح", () => {
    const store = memoryStore();
    writeSolvedKeys(store, "a1-02", "lesetext", ["q1"]);
    clearSolvedKeys(store, "a1-02", "lesetext");
    expect(readSolvedKeys(store, "a1-02", "lesetext")).toEqual([]);
  });
});
