import type { Lesson } from "@/types/lesson";
import {withGrammarCards} from "./grammar-cards-a1";
import { applyDialogueIpa } from "@/data/lessons/dialogue-ipa";
import { withProductionTask } from "@/data/lessons/production-tasks";
import { withGermanInstructions } from "@/data/lessons/b2-instructions-de";
import { lessonA100 } from "@/data/lessons/a1/a1-00";
import { lessonA101, lessonA101b } from "@/data/lessons/a1/a1-01";
import { lessonA102 } from "@/data/lessons/a1/a1-02";
import { lessonA103 } from "@/data/lessons/a1/a1-03";
import { lessonA104 } from "@/data/lessons/a1/a1-04";
import { lessonA105 } from "@/data/lessons/a1/a1-05";
import { lessonA106 } from "@/data/lessons/a1/a1-06";
import { lessonA107 } from "@/data/lessons/a1/a1-07";
import { lessonA108 } from "@/data/lessons/a1/a1-08";
import { lessonA109 } from "@/data/lessons/a1/a1-09";
import { lessonA110 } from "@/data/lessons/a1/a1-10";
import { lessonA111 } from "@/data/lessons/a1/a1-11";
import { lessonA112 } from "@/data/lessons/a1/a1-12";
import { lessonA113 } from "@/data/lessons/a1/a1-13";
import { lessonA114 } from "@/data/lessons/a1/a1-14";
import { lessonA114B } from "@/data/lessons/a1/a1-14b";
import { lessonA201 } from "@/data/lessons/a2/a2-01";
import { lessonA202 } from "@/data/lessons/a2/a2-02";
import { lessonA203 } from "@/data/lessons/a2/a2-03";
import { lessonA204 } from "@/data/lessons/a2/a2-04";
import { lessonA205 } from "@/data/lessons/a2/a2-05";
import { lessonA206 } from "@/data/lessons/a2/a2-06";
import { lessonA207 } from "@/data/lessons/a2/a2-07";
import { lessonA208 } from "@/data/lessons/a2/a2-08";
import { lessonA209 } from "@/data/lessons/a2/a2-09";
import { lessonA210 } from "@/data/lessons/a2/a2-10";
import { lessonA211 } from "@/data/lessons/a2/a2-11";
import { lessonA212 } from "@/data/lessons/a2/a2-12";
import { lessonA213 } from "@/data/lessons/a2/a2-13";
import { lessonB101 } from "@/data/lessons/b1/b1-01";
import { lessonB102 } from "@/data/lessons/b1/b1-02";
import { lessonB103 } from "@/data/lessons/b1/b1-03";
import { lessonB104 } from "@/data/lessons/b1/b1-04";
import { lessonB105 } from "@/data/lessons/b1/b1-05";
import { lessonB106 } from "@/data/lessons/b1/b1-06";
import { lessonB107 } from "@/data/lessons/b1/b1-07";
import { lessonB108 } from "@/data/lessons/b1/b1-08";
import { lessonB109 } from "@/data/lessons/b1/b1-09";
import { lessonB110 } from "@/data/lessons/b1/b1-10";
import { lessonB111 } from "@/data/lessons/b1/b1-11";
import { lessonB112 } from "@/data/lessons/b1/b1-12";
import { lessonB211 } from "@/data/lessons/b2/b2-11";
import { lessonB201 } from "@/data/lessons/b2/b2-01";
import { lessonB202 } from "@/data/lessons/b2/b2-02";
import { lessonB203 } from "@/data/lessons/b2/b2-03";
import { lessonB204 } from "@/data/lessons/b2/b2-04";
import { lessonB205 } from "@/data/lessons/b2/b2-05";
import { lessonB206 } from "@/data/lessons/b2/b2-06";
import { lessonB207 } from "@/data/lessons/b2/b2-07";
import { lessonB208 } from "@/data/lessons/b2/b2-08";
import { lessonB209 } from "@/data/lessons/b2/b2-09";
import { lessonB210 } from "@/data/lessons/b2/b2-10";
import { lessonB212 } from "@/data/lessons/b2/b2-12";
import { lessonB213 } from "@/data/lessons/b2/b2-13";
import { balanceChoiceTree } from "@/lib/tests/balance-options";

/**
 * ═══════════════════════════════════════════════════════════
 *  مكتبة الدروس — السجل المركزي الكامل
 *  A1 (16) + A2 (13) + B1 (12) + B2 (13) = 55 درساً
 *  (A1-13 = المراجعة الشاملة التجميعية)
 *  — اكتمال المحتوى الأكاديمي (المراحل 6-9) —
 * ═══════════════════════════════════════════════════════════
 */

const RAW_LESSONS_SOURCE: Lesson[] = [
  /* A1 — 16 */
  lessonA100, lessonA101, lessonA101b, lessonA102, lessonA103, lessonA104, lessonA105,
  lessonA106, lessonA107, lessonA108, lessonA109, lessonA110, lessonA111, lessonA112, lessonA114, lessonA114B, lessonA113,
  /* A2 — 13 */
  lessonA201, lessonA202, lessonA203, lessonA204, lessonA205, lessonA206,
  lessonA207, lessonA208, lessonA209, lessonA210, lessonA211, lessonA212, lessonA213,
  /* B1 — 12 */
  lessonB101, lessonB102, lessonB103, lessonB104, lessonB105,
  lessonB106, lessonB107, lessonB108, lessonB109, lessonB110, lessonB112, lessonB111,
  /* B2 — 13 */
  lessonB201, lessonB202, lessonB203, lessonB204, lessonB211, lessonB205,
  lessonB206, lessonB207, lessonB208, lessonB209, lessonB210, lessonB212, lessonB213,
];
/** نطق IPA لأسطر الحوارات يُرفق هنا (بيانات منفصلة في dialogue-ipa.ts) */
export const RAW_LESSONS: Lesson[] = RAW_LESSONS_SOURCE.map(applyDialogueIpa);
/**
 * الدروس كما يراها المتعلم: **مواضع الإجابات موزّعة** (الدفعة 70).
 * كان 88% من الإجابات الصحيحة في الخيار الأول (B2 99%)، فيُجتاز الدرس
 * باختيار الأول دائماً. `RAW_LESSONS` هو ما كُتب (ترتيب تحريري طبيعي،
 * تستورده الحرّاس للقياس والمقارنة) ولا يستهلكه أي مكوّن إنتاجي.
 * التحويل لا يغيّر نصّ خيار ولا نصّ الصحيحة ولا شرحها — فقط الموضع.
 */
export const LESSONS: Lesson[] = RAW_LESSONS.map(withProductionTask)
  .map(withGrammarCards)
  .map(withGermanInstructions)
  .map((item, index) => balanceChoiceTree(item, index + 1));


/** إيجاد درس بمعرّفه */
export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

/** دروس وحدة معينة */
export function getLessonsByUnit(unitId: string): Lesson[] {
  return LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
}
