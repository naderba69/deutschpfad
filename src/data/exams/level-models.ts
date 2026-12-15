/**
 * ═══════════════════════════════════════════════════════════
 *  سجلّ النماذج التدريبية A1–B1 — مصدر واحد للصفحة والحارس
 *  لكل مستوى نموذج واحد على الأقل، وكل نموذج يحمل أجزاءه الأربعة
 *  (استماع · قراءة · كتابة · تحدث) وصوته. أُضيف النموذج الثاني لـ A1
 *  بعد أن صار للمشغّل بديل آلي معلَن: فالنموذج الجديد يُقرأ بنطق آلي
 *  إلى أن تُنتَج مقاطعه، والمتعلم يُخبَر بذلك بدل أن يسمع صمتاً.
 * ═══════════════════════════════════════════════════════════
 */
import { A1_HOEREN } from "@/data/exams/a1-hoeren";
import { A1_LESEN } from "@/data/exams/a1-lesen";
import { A1_SCHREIBEN } from "@/data/exams/a1-schreiben";
import { A1_SPRECHEN, type A1SpeakingPart } from "@/data/exams/a1-sprechen";
import { A1_MODEL2_HOEREN } from "@/data/exams/a1-model2-hoeren";
import { A1_MODEL2_LESEN } from "@/data/exams/a1-model2-lesen";
import { A1_MODEL2_SCHREIBEN } from "@/data/exams/a1-model2-schreiben";
import { A1_MODEL2_SPRECHEN } from "@/data/exams/a1-model2-sprechen";
import { A1_MODEL3_HOEREN } from "@/data/exams/a1-model3-hoeren";
import { A1_MODEL3_LESEN } from "@/data/exams/a1-model3-lesen";
import { A1_MODEL3_SCHREIBEN } from "@/data/exams/a1-model3-schreiben";
import { A1_MODEL3_SPRECHEN } from "@/data/exams/a1-model3-sprechen";
import { A2_HOEREN } from "@/data/exams/a2-hoeren";
import { A2_LESEN } from "@/data/exams/a2-lesen";
import { A2_SCHREIBEN } from "@/data/exams/a2-schreiben";
import { A2_SPRECHEN } from "@/data/exams/a2-sprechen";
import { A2_MODEL2_HOEREN } from "@/data/exams/a2-model2-hoeren";
import { A2_MODEL2_LESEN } from "@/data/exams/a2-model2-lesen";
import { A2_MODEL2_SCHREIBEN } from "@/data/exams/a2-model2-schreiben";
import { A2_MODEL2_SPRECHEN } from "@/data/exams/a2-model2-sprechen";
import { A2_MODEL3_HOEREN } from "@/data/exams/a2-model3-hoeren";
import { A2_MODEL3_LESEN } from "@/data/exams/a2-model3-lesen";
import { A2_MODEL3_SCHREIBEN } from "@/data/exams/a2-model3-schreiben";
import { A2_MODEL3_SPRECHEN } from "@/data/exams/a2-model3-sprechen";
import { B1_HOEREN } from "@/data/exams/b1-hoeren";
import { B1_LESEN } from "@/data/exams/b1-lesen";
import { B1_SCHREIBEN } from "@/data/exams/b1-schreiben";
import { B1_SPRECHEN } from "@/data/exams/b1-sprechen";
import { B1_MODEL2_HOEREN } from "@/data/exams/b1-model2-hoeren";
import { B1_MODEL2_LESEN } from "@/data/exams/b1-model2-lesen";
import { B1_MODEL2_SCHREIBEN } from "@/data/exams/b1-model2-schreiben";
import { B1_MODEL2_SPRECHEN } from "@/data/exams/b1-model2-sprechen";
import { B1_MODEL3_HOEREN } from "@/data/exams/b1-model3-hoeren";
import { B1_MODEL3_LESEN } from "@/data/exams/b1-model3-lesen";
import { B1_MODEL3_SCHREIBEN } from "@/data/exams/b1-model3-schreiben";
import { B1_MODEL3_SPRECHEN } from "@/data/exams/b1-model3-sprechen";
import { LEVEL_AUDIO, LEVEL_EXAM_DATA, model3Tracks, modelTracks, type ExamLevel } from "@/data/exams/level-audio";
import { balanceTeile } from "@/lib/tests/balance-options";
import type { ExamAudioTrack } from "@/lib/tests/exam-audio";
import type { ExamHoerenTeil, ExamLesenTeil, ExamSchreibaufgabe } from "@/types/exam";

export interface ExamModel {
  /** معرّف فريد داخل المستوى (يُستخدم في العنوان وفي الحراسة) */
  id: string;
  /** اسم يظهر في الاختيار */
  label: string;
  /** حالة الصوت كما هي فعلاً — تُعرض للمتعلم قبل البدء */
  audioNoteAr: string;
  /**
   * مجلد تسجيلات التحدث — **فقط** للنماذج التي سُجِّلت جولاتها فعلاً.
   * يُترك فارغاً لأي نموذج بجولات مختلفة، وإلا شُغِّل تسجيل نموذج آخر بنصّ آخر
   * (المشغّل ينتقل للنطق الآلي بالنصّ الصحيح عند الغياب).
   */
  speakingAudioBase?: string;
  hoeren: ExamHoerenTeil[];
  lesen: ExamLesenTeil[];
  schreiben: ExamSchreibaufgabe[];
  sprechen: A1SpeakingPart[];
  audio: ExamAudioTrack[];
}

/** النموذج الأول لكل مستوى — صوته مسجّل (LEVEL_AUDIO) */
function recordedModel(
  level: ExamLevel,
  parts: { hoeren: ExamHoerenTeil[]; lesen: ExamLesenTeil[]; schreiben: ExamSchreibaufgabe[]; sprechen: A1SpeakingPart[] },
  audioNoteAr = "مقاطع الاستماع مسجّلة صوتياً، والجزآن 1 و3 يُشغَّلان مرتين.",
): ExamModel {
  return {
    id: `${level}-1`,
    label: "النموذج 1 (صوت مُسجَّل)",
    audioNoteAr,
    speakingAudioBase: `/audio/speaking-${level.toLowerCase()}`,
    ...parts,
    // موازنة موضع الإجابة الصحيحة (تدقيق 2026-10-16: 59% منها في الخيار الثاني)
    hoeren: balanceTeile(parts.hoeren),
    lesen: balanceTeile(parts.lesen),
    audio: LEVEL_AUDIO[level],
  };
}

export const LEVEL_MODELS: Record<ExamLevel, ExamModel[]> = {
  A1: [
    // النموذج الرئيسي بالبنية الرسمية: استماع 3 أجزاء/15 نقطة (G4)، والقراءة 3 أجزاء/15 نقطة
    recordedModel("A1", { hoeren: A1_HOEREN, lesen: A1_LESEN, schreiben: A1_SCHREIBEN, sprechen: A1_SPRECHEN }),
    {
      id: "A1-2",
      label: "النموذج 2 (مسجّل بالكامل)",
      // استماع بالبنية الرسمية 6/4/5 (15 نقطة، G4)، والقراءة ما زالت بالبنية القديمة (4 أجزاء، 100) حتى تُحوَّل.
      // الحارس يفشل إن بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "الاستماع بالبنية الرسمية (6 · 4 · 5): مقاطع مسجّلة بصوتين (رجل وامرأة) — 19 مقطعاً — والجزآن 1 و3 يُشغَّلان مرتين.",
      hoeren: balanceTeile(A1_MODEL2_HOEREN),
      lesen: balanceTeile(A1_MODEL2_LESEN),
      schreiben: A1_MODEL2_SCHREIBEN,
      sprechen: A1_MODEL2_SPRECHEN,
      audio: modelTracks("A1", A1_MODEL2_HOEREN, [1, 2, 3]),
    },
    {
      id: "A1-3",
      label: "النموذج 3 (مسجّل بالكامل)",
      // الاستماع بالبنية الرسمية 6/4/5 (G4)، والقراءة ما زالت بالبنية القديمة (4 أجزاء، 100) حتى تُحوَّل.
      // الحارس يفشل إن بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "الاستماع بالبنية الرسمية (6 · 4 · 5): مقاطع مسجّلة بصوتين (رجل وامرأة) — 18 مقطعاً — والجزآن 1 و3 يُشغَّلان مرتين.",
      hoeren: balanceTeile(A1_MODEL3_HOEREN),
      lesen: balanceTeile(A1_MODEL3_LESEN),
      schreiben: A1_MODEL3_SCHREIBEN,
      sprechen: A1_MODEL3_SPRECHEN,
      audio: model3Tracks("A1", A1_MODEL3_HOEREN, [1, 2, 3]),
    },
  ],
  A2: [
    recordedModel(
      "A2",
      { hoeren: A2_HOEREN, lesen: A2_LESEN, schreiben: A2_SCHREIBEN, sprechen: A2_SPRECHEN },
      "مقاطع الأجزاء الأربعة مسجّلة بصوت واحد (ملف لكل جزء — G5)، والجزآن 1 و4 يُشغَّلان مرتين.",
    ),
    {
      id: "A2-2",
      label: "النموذج 2 (مسجّل بالكامل)",
      // الحالة الحقيقية: الأجزاء الأربعة مسجّلة (4 مقاطع، ملف لكل جزء، بصوت واحد) — والحارس يفشل إن
      // بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "مقاطع الأجزاء الأربعة مسجّلة بصوت واحد — 4 مقاطع (ملف لكل جزء) — والجزآن 1 و4 يُشغَّلان مرتين.",
      hoeren: balanceTeile(A2_MODEL2_HOEREN),
      lesen: balanceTeile(A2_MODEL2_LESEN),
      schreiben: A2_MODEL2_SCHREIBEN,
      sprechen: A2_MODEL2_SPRECHEN,
      audio: modelTracks("A2", A2_MODEL2_HOEREN, [1, 2, 3, 4]),
    },
    {
      id: "A2-3",
      label: "النموذج 3 (مسجّل بالكامل)",
      // الحالة الحقيقية: الأجزاء الأربعة مسجّلة (4 مقاطع، ملف لكل جزء، بصوت واحد) — والحارس يفشل إن
      // بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "مقاطع الأجزاء الأربعة مسجّلة بصوت واحد — 4 مقاطع (ملف لكل جزء) — والجزآن 1 و4 يُشغَّلان مرتين.",
      hoeren: balanceTeile(A2_MODEL3_HOEREN),
      lesen: balanceTeile(A2_MODEL3_LESEN),
      schreiben: A2_MODEL3_SCHREIBEN,
      sprechen: A2_MODEL3_SPRECHEN,
      audio: model3Tracks("A2", A2_MODEL3_HOEREN, [1, 2, 3, 4]),
    },
  ],
  B1: [
    recordedModel("B1", { hoeren: B1_HOEREN, lesen: B1_LESEN, schreiben: B1_SCHREIBEN, sprechen: B1_SPRECHEN }),
    {
      id: "B1-2",
      label: "النموذج 2 (مسجّل بالكامل)",
      // الحالة الحقيقية: الأجزاء الأربعة مسجّلة (15 مقطعاً) — والحارس يفشل إن
      // بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "مقاطع الأجزاء الأربعة مسجّلة بصوتين (رجل وامرأة) — 15 مقطعاً — والجزآن 1 و3 يُشغَّلان مرتين.",
      hoeren: balanceTeile(B1_MODEL2_HOEREN),
      lesen: balanceTeile(B1_MODEL2_LESEN),
      schreiben: B1_MODEL2_SCHREIBEN,
      sprechen: B1_MODEL2_SPRECHEN,
      audio: modelTracks("B1", B1_MODEL2_HOEREN, [1, 2, 3, 4]),
    },
    {
      id: "B1-3",
      label: "النموذج 3 (مسجّل بالكامل)",
      // الحالة الحقيقية: الأجزاء الأربعة مسجّلة (19 مقطعاً) — والحارس يفشل إن
      // بقي جزء بلا ملفات بلا إعلان نطق آلي، فلا تتقادم هذه الجملة بصمت
      audioNoteAr:
        "مقاطع الأجزاء الأربعة مسجّلة بصوتين (رجل وامرأة) — 19 مقطعاً — والجزآن 1 و3 يُشغَّلان مرتين.",
      hoeren: balanceTeile(B1_MODEL3_HOEREN),
      lesen: balanceTeile(B1_MODEL3_LESEN),
      schreiben: B1_MODEL3_SCHREIBEN,
      sprechen: B1_MODEL3_SPRECHEN,
      audio: model3Tracks("B1", B1_MODEL3_HOEREN, [1, 2, 3, 4]),
    },
  ],
};

/** النموذج المطلوب أو الأول إن لم يوجد المعرّف */
export function examModel(level: ExamLevel, id?: string): ExamModel {
  const models = LEVEL_MODELS[level];
  return models.find((m) => m.id === id) ?? models[0];
}

/** أجزاء المستوى (للحارس وللتوافق) */
export { LEVEL_EXAM_DATA };
