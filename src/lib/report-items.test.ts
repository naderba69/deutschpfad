/**
 * اختبارات بنود التقرير المتوسطة والمنخفضة (المرجع: تقرير المبرمج التجميعي، 2026-12-06).
 * كل بند يُثبَّت هنا: إما سلوكٌ مُختبَر، وإما حارسُ مصدر يمنع عودة العيب.
 */
import {describe, it, expect, vi, afterEach} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {evaluateMcq} from "@/lib/lesson/exercise-engine";
import {addFavorite, isFavorite, toggleFavorite} from "@/lib/storage/favorites";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");

describe("بند 19: كتابة المفضلة الفاشلة لا تُعيد نجاحاً كاذباً", () => {
  /** محاكي localStorage مع مفتاح لإفشال الكتابة (كما في favorites.test.ts) */
  function installStorage() {
    const store = new Map<string, string>();
    const state = { fail: false };
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        if (state.fail) throw new Error("QuotaExceededError");
        store.set(k, v);
      },
      removeItem: (k: string) => store.delete(k),
      clear: () => store.clear(),
    };
    vi.stubGlobal("window", {localStorage: storage});
    vi.stubGlobal("localStorage", storage);
    return state;
  }

  afterEach(() => vi.unstubAllGlobals());

  it("إضافة مفضلة مع فشل التخزين تُرجع false ولا تُسجَّل", () => {
    const state = installStorage();
    state.fail = true;
    expect(toggleFavorite("lesson", "x-fail-add")).toBe(false);
    state.fail = false;
    expect(isFavorite("lesson", "x-fail-add")).toBe(false);
  });

  it("حذف مفضلة مع فشل التخزين يُرجع true (ما زالت محفوظة فعلاً)", () => {
    const state = installStorage();
    addFavorite("lesson", "x-fail-remove");
    state.fail = true;
    expect(toggleFavorite("lesson", "x-fail-remove")).toBe(true);
    state.fail = false;
    expect(isFavorite("lesson", "x-fail-remove")).toBe(true);
  });

  it("التبديل الناجح يبقى كما كان", () => {
    installStorage();
    expect(toggleFavorite("lesson", "x-ok")).toBe(true);
    expect(toggleFavorite("lesson", "x-ok")).toBe(false);
  });
});

describe("بند L6: الاختيار من متعدد يفرّق حالة الأحرف الألمانية", () => {
  const exercise = {
    id: "t",
    type: "mcq",
    prompt: "Was ist das?",
    options: ["Essen", "essen"],
    correctIndex: 0,
  } as never;

  it("الاسم «Essen» لا يُقبل بالفعل «essen» (والعكس)", () => {
    expect(evaluateMcq(exercise, "essen").isCorrect).toBe(false);
    expect(evaluateMcq(exercise, "Essen").isCorrect).toBe(true);
  });

  it("المسافات الزائدة وعلامات الترقيم في الاختيار لا تُفسد المقارنة", () => {
    expect(evaluateMcq(exercise, "  Essen. ").isCorrect).toBe(true);
  });
});

describe("بنود مغلقة في الكود: حراس تمنع عودتها", () => {
  it("L5: تصنيف التعزيز لا يثبّت القيمة 0 لكل المستويات", () => {
    expect(read("src/lib/tests/test-engine.ts")).not.toMatch(
      /testedLevel === "A1" \? 0 : testedLevel === "A2" \? 0 : 0/,
    );
  });

  it("L10: لا مؤقت انتقال تلقائي في درس بلا تنظيف", () => {
    expect(read("src/components/lesson/lesson-client.tsx")).not.toMatch(/setTimeout/);
  });

  it("L11: مفاتيح أيام النشاط محلية (dayKey) لا UTC", () => {
    const src = read("src/lib/review/weekly-review.ts");
    expect(src).toMatch(/localDayKey/);
    expect(src).not.toMatch(/toISOString\(\)\.slice/);
  });

  it("البند 18: رسالة خطأ المزوّد لا تُعاد للعميل إلا إن كانت مُعدّة مسبقاً", () => {
    expect(read("src/app/api/llm/route.ts")).toMatch(
      /err instanceof LLMProviderError \? err\.message : "تعذّر إكمال الطلب/,
    );
  });

  it("البند 13: لون البيان يطابق لون viewport الفاتح", () => {
    const manifest = read("src/app/manifest.ts");
    const layout = read("src/app/layout.tsx");
    const m = manifest.match(/theme_color:\s*"(#[0-9a-fA-F]{6})"/);
    expect(m).not.toBeNull();
    expect(layout).toContain(`color: "${m![1]}"`);
  });

  it("البند 25: لا تُطفأ قواعد react-hooks، والخمس الموثّقة تبقى تحذيراً", () => {
    const eslint = read("eslint.config.mjs");
    const off = [...eslint.matchAll(/"(react-hooks\/[a-z-]+)":\s*"off"/g)].map((x) => x[1]);
    expect(off).toEqual([]);
    const warn = [...eslint.matchAll(/"(react-hooks\/[a-z-]+)":\s*"warn"/g)].map((x) => x[1]).sort();
    expect(warn).toEqual([
      "react-hooks/immutability",
      "react-hooks/preserve-manual-memoization",
      "react-hooks/purity",
      "react-hooks/refs",
      "react-hooks/set-state-in-effect",
    ]);
  });
});
