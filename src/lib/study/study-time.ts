/**
 * وقت الدراسة اليومي الفعلي (بند رحلة التلميذ 5).
 * يُحسب وقت فتح صفحة الدرس بالساعة الحقيقية، ويُخزَّن حسب اليوم المحلي،
 * فيقرأ شريط «هدف اليوم» رقماً حقيقياً لا رقماً مكتوباً فقط.
 */
import {localDayKey} from "@/lib/time/local-day";

export const STUDY_KEY_PREFIX = "dp:study-seconds:";
/** أقصى مدة تُحتسب في نبضة واحدة — تمنع احتساب ساعات عند تعليق التبويب */
export const MAX_TICK_SECONDS = 60;

type Store = Pick<Storage, "getItem" | "setItem">;

function keyFor(day: string): string {
  return STUDY_KEY_PREFIX + day;
}

/** الثواني المحفوظة لليوم (صفر عند غياب البيانات أو تلفها). */
export function studySecondsOn(day: string, store: Store | undefined = safeStore()): number {
  if (!store) return 0;
  const raw = Number(store.getItem(keyFor(day)));
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
}

/** يضيف مدة (بحد أقصى MAX_TICK_SECONDS) لليوم المحدد ويعيد الإجمالي الجديد. */
export function addStudySeconds(
  day: string,
  seconds: number,
  store: Store | undefined = safeStore(),
): number {
  if (!store) return 0;
  const add = Math.min(MAX_TICK_SECONDS, Math.max(0, Math.floor(seconds)));
  const total = studySecondsOn(day, store) + add;
  try {
    store.setItem(keyFor(day), String(total));
  } catch {
    /* التخزين ممتلئ: نُبقي القيمة السابقة */
  }
  return total;
}

/** دقائق اليوم الحالي مكتملةً (تُقرب للأسفل). */
export function studyMinutesToday(now: Date = new Date()): number {
  return Math.floor(studySecondsOn(localDayKey(now)) / 60);
}

function safeStore(): Store | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}
