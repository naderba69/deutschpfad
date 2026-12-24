/**
 * تعليمات تمارين B2 بالألمانية (ب5، docs/ALL-OPEN-ITEMS-AR.md §0.68).
 *
 * القرار (المالك): تعليمات دروس B2 بالألمانية، مع شرح عربي عند الحاجة.
 * الآلية: الحقل `instructionDe` موجود أصلاً في `BaseExercise` ويُعرض في كل
 * مكوّنات التمرين. هذا الملف يملؤه لبنود B2 فقط، ولا يغيّر `instructionAr`.
 *
 * التوسعة على دفعات: كل دفعة تضيف عبارات عربية متكررة وترجمتها الألمانية هنا.
 * الحارس `b2-instructions-de-2026-12.test.ts` يتحقق من أن كل مفتاح موجود فعلاً
 * في بيانات B2، وأن التحويل لا يلمس أي درس خارج B2.
 *
 * مراجعة الترجمات: المصطلحات الاسمية تحققت منها في Duden بجنسها:
 *   Bindewort (das)، Relativpronomen (das)، Präposition (die)،
 *   Übersetzung (die)، Konjunktiv (der)، Korrektur (die)، Fehler (der).
 * أفعال الأمر (wähle، ordne، höre، schreibe، korrigiere، ergänze، prüfe، lies)
 * صيغ أمر قياسية، ولم تُفرد لكل منها مراجعة في Duden.
 */
import type { Lesson } from "@/types/lesson";

/** المفتاح: التعليمة العربية كما هي في البيانات بحروفها. القيمة: الترجمة الألمانية. */
export const B2_INSTRUCTIONS_DE: ReadonlyMap<string, string> = new Map<string, string>([
  ["اختر الجواب الصحيح حسب النصّ:", "Wähle die richtige Antwort zum Text:"],
  [
    "افحص الجملة: إن وجدت خطأً فاختر تصحيحه، وإلا فاختر «لا خطأ».",
    "Prüfe den Satz. Findest du einen Fehler, wähle die Korrektur. Sonst wähle „Kein Fehler“ (لا خطأ).",
  ],
  ["اختر الإجابة الصحيحة بعد الاستماع:", "Wähle nach dem Hören die richtige Antwort:"],
  ["اختر الإجابة الصحيحة:", "Wähle die richtige Antwort:"],
  ["رتّب الجملة:", "Ordne den Satz:"],
  ["استمع واكتب الجملة:", "Höre zu und schreibe den Satz:"],
  ["اختر الترجمة الصحيحة:", "Wähle die richtige Übersetzung:"],
  ["اقرأ الجملة، ثم اختر التصحيح الصحيح للجزء المظلل:", "Lies den Satz. Wähle die richtige Korrektur für den markierten Teil:"],
  ["صحّح الخطأ في الجملة:", "Korrigiere den Fehler im Satz:"],
  ["اختر حرف الجر:", "Wähle die richtige Präposition:"],
  ["اختر الوصلة:", "Wähle das passende Bindewort:"],
  ["اختر الرابط:", "Wähle das passende Bindewort:"],
  ["اختر الضمير النسبي الصحيح:", "Wähle das richtige Relativpronomen:"],
  ["اختر Konjunktiv I:", "Wähle die Form im Konjunktiv I:"],
  ["أكمل:", "Ergänze:"],
  ["رتّب الكلمات لتكوين جملة صحيحة:", "Ordne die Wörter zu einem richtigen Satz:"],
]);

/** يملأ `instructionDe` في تمارين B2 فقط، ولا يغيّر أي حقل آخر. */
export function withGermanInstructions(lesson: Lesson): Lesson {
  if (!lesson.id.toLowerCase().startsWith("b2-")) return lesson;
  return fillDe(lesson) as Lesson;
}

function fillDe(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(fillDe);
  if (node && typeof node === "object") {
    const src = node as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(src)) out[key] = fillDe(src[key]);
    const ar = src.instructionAr;
    if (typeof ar === "string" && src.instructionDe === undefined) {
      const de = B2_INSTRUCTIONS_DE.get(ar);
      if (de !== undefined) out.instructionDe = de;
    }
    return out;
  }
  return node;
}
