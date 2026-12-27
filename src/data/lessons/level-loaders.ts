/**
 * تحميل الدروس مستوىً واحداً في المرة — بدل حزمة المنهاج كاملاً (3.8MB خام).
 *
 * المشكلة المقيسة: `import("@/data/lessons")` يسحب كل الدروس التسعة والأربعين
 * في حزمة واحدة؛ وكل «اختبار وحدة» يحتاج درساً أو درسين. لذلك كانت صفحة
 * الاختبار تجلب ~1MB مضغوطة لتوليد عشرة أسئلة.
 *
 * الحل: مجمِّعات لكل مستوى (a1-level.ts … b2-level.ts) + خريطة تحميل صريحة
 * (لا سياق ديناميكي، كي يستطيع المُجمِّع إنتاج حزمة لكل مستوى).
 *
 * **شرط التطابق:** `balanceChoiceTree` يعتمد على ترتيب الدرس في `RAW_LESSONS`
 * (البذرة = الفهرس + 1). لذلك تبقى خريطة `GLOBAL_ORDER` نسخة من ترتيب المعرّفات
 * نفسها، ويحرس اختبارٌ التطابقَ الكامل: الناتج هنا يجب أن يطابق `LESSONS`
 * عنصراً بعنصر — الخيارات ومواضعها وتفسيراتها.
 */
import type { Lesson } from "@/types/lesson";
import { balanceChoiceTree } from "@/lib/tests/balance-options";
import { applyDialogueIpa } from "./dialogue-ipa";
import { withProductionTask } from "./production-tasks";
import { withGermanInstructions } from "./b2-instructions-de";
import { withGrammarCards } from "./grammar-cards-a1";
import { GLOBAL_ORDER } from "./lessons-order.config";

export { GLOBAL_ORDER } from "./lessons-order.config";

const LOADERS: Record<string, () => Promise<{ RAW: Lesson[] }>> = {
  A1: () => import("./a1-level").then((m) => ({ RAW: m.A1_RAW_LESSONS })),
  A2: () => import("./a2-level").then((m) => ({ RAW: m.A2_RAW_LESSONS })),
  B1: () => import("./b1-level").then((m) => ({ RAW: m.B1_RAW_LESSONS })),
  B2: () => import("./b2-level").then((m) => ({ RAW: m.B2_RAW_LESSONS })),
};

export type LessonLevelKey = keyof typeof LOADERS;

/** المستوى من معرّف وحدة/درس: "b2-13" أو "A2" → "B2"/"A2" */
export function levelKeyOf(unitOrLessonId: string): string | null {
  const prefix = unitOrLessonId.slice(0, 2).toUpperCase();
  return prefix in LOADERS ? prefix : null;
}

/**
 * دروس مستوى واحد **بعد الموازنة**، مطابقة تماماً لعناصر `LESSONS`.
 * تُعيد [] لمستوى غير معروف بدل الرمي — المستدعي يقرر كيف يعرض الغياب.
 */
export async function loadLessonsByLevel(level: string): Promise<Lesson[]> {
  const key = level.slice(0, 2).toUpperCase();
  const loader = LOADERS[key];
  if (!loader) return [];
  const { RAW } = await loader();
  return RAW.map(applyDialogueIpa).map((lesson) => {
    const globalIndex = GLOBAL_ORDER.indexOf(lesson.id);
    // بذرة الموازنة = الموضع العالمي + 1 (كما في RAW_LESSONS.map((item, i) => … i + 1))
    return balanceChoiceTree(withGermanInstructions(withGrammarCards(withProductionTask(lesson))), globalIndex >= 0 ? globalIndex + 1 : 0);
  });
}

/** دروس وحدة معيّنة عبر تحميل مستواها فقط — نفس ترتيب getLessonsByUnit */
export async function loadLessonsByUnit(unitId: string): Promise<Lesson[]> {
  const level = levelKeyOf(unitId);
  if (!level) return [];
  const lessons = await loadLessonsByLevel(level);
  return lessons.filter((lesson) => lesson.unitId === unitId).sort((a, b) => a.order - b.order);
}
