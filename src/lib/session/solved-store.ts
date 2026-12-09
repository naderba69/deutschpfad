/**
 * ═══════════════════════════════════════════════════════════
 *  حفظ الإجابات الصحيحة لقسم التمارين محلياً (طبقة التخزين فقط)
 *
 *  الهدف: ألا يضيع تقدّم المتعلم عند مغادرة القسم. نحفظ معرّفات التمارين
 *  التي أُجيبت صحيحاً لكل (درس، قسم)، فيعود العدّاد «أجبت X من Y» ويكمل
 *  القسم بالإجابة عن الباقي فقط. شكل التمرين نفسه لا يُستعاد هنا.
 *
 *  الدوال تأخذ مخزناً كمعامل، حتى تُختبر دون متصفح.
 * ═══════════════════════════════════════════════════════════
 */

export const SOLVED_KEY_PREFIX = "dp:section-solved:";

type ReadableStore = Pick<Storage, "getItem">;
type WritableStore = Pick<Storage, "setItem" | "removeItem">;

export function solvedStorageKey(lessonId: string, sectionId: string): string {
  return `${SOLVED_KEY_PREFIX}${lessonId}:${sectionId}`;
}

/** يقرأ المفاتيح المحفوظة. أي بيانات تالفة أو غياب المخزن تعطي مجموعة فارغة. */
export function readSolvedKeys(
  store: ReadableStore | null | undefined,
  lessonId: string,
  sectionId: string,
): string[] {
  if (!store) return [];
  try {
    const raw = store.getItem(solvedStorageKey(lessonId, sectionId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

/** يكتب المفاتيح المحفوظة. فشل الكتابة (مخزن ممتلئ مثلاً) لا يكسر الدرس. */
export function writeSolvedKeys(
  store: WritableStore | null | undefined,
  lessonId: string,
  sectionId: string,
  keys: readonly string[],
): void {
  if (!store) return;
  try {
    store.setItem(solvedStorageKey(lessonId, sectionId), JSON.stringify([...new Set(keys)]));
  } catch {
    // تجاهل: الحفظ المحلي تحسين، والإنجاز الرسمي يُسجَّل في سجل الأحداث
  }
}

/** يحذف المفاتيح بعد إتمام القسم، لأن الإنجاز صار مسجّلاً. */
export function clearSolvedKeys(
  store: WritableStore | null | undefined,
  lessonId: string,
  sectionId: string,
): void {
  if (!store) return;
  try {
    store.removeItem(solvedStorageKey(lessonId, sectionId));
  } catch {
    // تجاهل
  }
}
