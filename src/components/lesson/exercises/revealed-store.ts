/**
 * ═══════════════════════════════════════════════════════════
 *  حفظ «عرض الحل» لكل تمرين (الخطة: البند 2 من قائمة المالك، وحفظ الحل المكشوف)
 *
 *  المشكلة: عند كشف الحل ثم مغادرة القسم كان التمرين يعود فارغاً بلا حل.
 *  الحل: نحفظ علامة «الحل مكشوف» لكل تمرين، مرتبطة بمسار الصفحة ومعرّف التمرين.
 *
 *  حدود متعمّدة: لا يُحفظ ما كتبه المتعلم في الحقول (هذا يتطلب تعديل كل نوع تمرين)،
 *  بل تُحفظ حالة الكشف فقط، فيظهر الحل المكشوف دون إدّعاء بأن الإجابة كُتبت.
 *
 *  الدوال تأخذ مخزناً كمعامل، حتى تُختبر دون متصفح.
 * ═══════════════════════════════════════════════════════════
 */

export const REVEALED_KEY_PREFIX = "dp:revealed:";

type ReadableStore = Pick<Storage, "getItem">;
type WritableStore = Pick<Storage, "setItem" | "removeItem">;

/** المفتاح يجمع مسار الصفحة (الدرس) ومعرّف التمرين، لأن المعرّفات قد تتكرر بين الدروس */
export function revealedStorageKey(pathname: string, exerciseId: string): string {
  return `${REVEALED_KEY_PREFIX}${pathname}#${exerciseId}`;
}

export function readRevealed(store: ReadableStore | null | undefined, key: string): boolean {
  if (!store) return false;
  try {
    return store.getItem(key) === "1";
  } catch {
    return false;
  }
}

export function writeRevealed(store: WritableStore | null | undefined, key: string, revealed: boolean): void {
  if (!store) return;
  try {
    if (revealed) store.setItem(key, "1");
    else store.removeItem(key);
  } catch {
    // تجاهل: الحفظ تحسين، والتمرين يعمل بدونه
  }
}
