/**
 * حفظ تقدّم الاختبارات الطويلة في المتصفح (localStorage) — W1-4.
 *
 * كان إعادة تحميل الصفحة أثناء اختبار أسبوعي (50 دقيقة) تُسقط كل الإجابات
 * ويعود العدّاد إلى كامل مدته. هنا نحفظ: القسم، والسؤال، والإجابات، والوقت
 * المتبقي للقسم الحالي، وبذرة الخلط (runKey) حتى يبقى ترتيب الأسئلة كما هو.
 *
 * · لا يُحفظ شيء بعد تسليم الاختبار (تُمسح المفاتيح).
 * · المؤقت يعود «متوقفاً» بعد إعادة التحميل، ويحتاج ضغط «ابدأ المؤقت» من جديد.
 * · البيانات المحفوظة تُتحقَّق منها قبل الاستخدام؛ أي قيمة غريبة تُهمل.
 *
 * الدوال تستقبل مخزناً كالـStorage، فتُختبر دون متصفح.
 */

export const LONG_TEST_MINUTES = 20;
const STORAGE_PREFIX = "dp:test-run:";
const VERSION = 1;

export type SavedAnswer = [string, string | number | null];

export interface SavedTestRun {
  runKey: number;
  sectionIdx: number;
  questionIdx: number;
  /** الثواني المتبقية للقسم الحالي وقت الحفظ */
  left: number;
  startedAt: number;
  answers: SavedAnswer[];
}

/** مفتاح التخزين لاختبار بعينه. */
export function testRunStorageKey(parts: {
  kind: string;
  level: string;
  title: string;
  resetKey: number;
}): string {
  return `${STORAGE_PREFIX}${parts.kind}:${parts.level}:${parts.resetKey}:${parts.title}`;
}

/** هل يُحفظ تقدّم هذا الاختبار؟ (مجموع الدقائق ≥ 20) */
export function shouldPersistTestRun(sectionMinutes: number[]): boolean {
  return sectionMinutes.reduce((a, b) => a + b, 0) >= LONG_TEST_MINUTES;
}

const isInt = (v: unknown, min: number, max = Number.MAX_SAFE_INTEGER): v is number =>
  typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

/** تحقّق من الشكل والنطاق؛ يعيد null لأي بيانات مشبوهة. */
export function parseSavedTestRun(raw: string | null, sectionCount: number): SavedTestRun | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  if (d.v !== VERSION) return null;
  if (!isInt(d.runKey, 0) || !isInt(d.sectionIdx, 0, sectionCount - 1)) return null;
  if (!isInt(d.questionIdx, 0) || !isInt(d.left, 0) || !isInt(d.startedAt, 0)) return null;
  if (!Array.isArray(d.answers)) return null;

  const answers: SavedAnswer[] = [];
  for (const entry of d.answers) {
    if (!Array.isArray(entry) || entry.length !== 2) return null;
    const [id, value] = entry as unknown[];
    if (typeof id !== "string") return null;
    if (value !== null && typeof value !== "string" && typeof value !== "number") return null;
    answers.push([id, value as string | number | null]);
  }

  return {
    runKey: d.runKey as number,
    sectionIdx: d.sectionIdx as number,
    questionIdx: d.questionIdx as number,
    left: d.left as number,
    startedAt: d.startedAt as number,
    answers,
  };
}

type KeyValueStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): KeyValueStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    // وضع التصفح الخاص أو تخزين معطّل
    return null;
  }
}

export function readTestRun(key: string, sectionCount: number, storage = defaultStorage()): SavedTestRun | null {
  if (!storage) return null;
  try {
    return parseSavedTestRun(storage.getItem(key), sectionCount);
  } catch {
    return null;
  }
}

export function writeTestRun(key: string, run: SavedTestRun, storage = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify({ v: VERSION, ...run }));
  } catch {
    // امتلاء التخزين: الاختبار يستمر بلا حفظ، وهذا أفضل من تعطّله
  }
}

export function clearTestRun(key: string, storage = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // لا شيء
  }
}
