/**
 * ═══════════════════════════════════════════════════════════
 *  مكافأة إتمام الدرس — تُمنح مرة واحدة لكل درس
 *
 *  المشكلة: الإتمام يمكن التراجع عنه («تراجع عن الإكمال») ثم إعادته،
 *  وكل إعادة كانت تمنح الجواهر من جديد وتُسجّل حدث الإتمام مجدداً.
 *  الحل: سجلّ محلي للدروس التي مُنحت مكافأتها. التراجع لا يسحب المكافأة،
 *  والإعادة لا تمنحها مرة ثانية.
 * ═══════════════════════════════════════════════════════════
 */

export const LESSON_REWARD_KEY = "dp:lesson-rewards";

type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

function defaultStorage(): KeyValueStorage | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

/** قائمة معرّفات الدروس التي مُنحت مكافأتها. تالفة أو غائبة ⇒ قائمة فارغة. */
export function readRewardedLessons(storage: KeyValueStorage | undefined = defaultStorage()): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(LESSON_REWARD_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/**
 * يُرجع true فقط إذا كانت هذه أول مرة يُمنح فيها درس بعينه المكافأة،
 * ويسجّله حينها. إن تعذّر الحفظ يُرجع false كي لا تُمنح مكافأة غير مسجّلة.
 */
export function claimLessonCompletionReward(
  lessonId: string,
  storage: KeyValueStorage | undefined = defaultStorage(),
): boolean {
  if (!storage) return false;
  const rewarded = readRewardedLessons(storage);
  if (rewarded.includes(lessonId)) return false;
  try {
    storage.setItem(LESSON_REWARD_KEY, JSON.stringify([...rewarded, lessonId]));
    return true;
  } catch {
    return false;
  }
}
