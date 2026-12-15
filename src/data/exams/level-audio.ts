/**
 * ═══════════════════════════════════════════════════════════
 *  صوت الاستماع لنماذج A1/A2/B1 التدريبية — مصدر واحد
 *  كان جدول أسماء الملفات وعدد مرات التشغيل مكتوبين داخل مكوّن الصفحة
 *  (`goethe-a1-exam.tsx`)، واختبار E2E يكرّر الجدول يدوياً. الآن الجدول هنا
 *  والمكوّن يستهلكه، والحارس `level-audio.test.ts` يتحقق من وجود كل ملف على
 *  القرص ومن أن عدد مرات التشغيل يطابق بيانات الجزء (`allowRepeat`).
 *
 *  التسمية مطابقة للمُنتَج في `public/audio/exam-{a1,a2,b1}`:
 *    الجزء 1 → مقطع واحد · الجزء 2 → 4 حوارات (لكل حوار a و b) ·
 *    الجزء 3 → مقطع واحد · الجزء 4 → أربعة مقاطع.
 * ═══════════════════════════════════════════════════════════
 */
import { A1_HOEREN } from "@/data/exams/a1-hoeren";
import { A2_HOEREN } from "@/data/exams/a2-hoeren";
import { B1_HOEREN } from "@/data/exams/b1-hoeren";
import type { ExamAudioTrack } from "@/lib/tests/exam-audio";
import type { ExamHoerenTeil } from "@/types/exam";

export type ExamLevel = "A1" | "A2" | "B1";

/** مجلد صوت كل مستوى */
export const LEVEL_AUDIO_BASE: Record<ExamLevel, string> = {
  A1: "/audio/exam-a1",
  A2: "/audio/exam-a2",
  B1: "/audio/exam-b1",
};

/** ملفات كل جزء — التسمية نفسها في المستويات الثلاثة (بنية الأجزاء واحدة) */
export const LEVEL_AUDIO_FILES: Record<number, string[]> = {
  1: ["hoeren-t1.mp3"],
  2: [
    "hoeren-t2-g1-a.mp3",
    "hoeren-t2-g1-b.mp3",
    "hoeren-t2-g2-a.mp3",
    "hoeren-t2-g2-b.mp3",
    "hoeren-t2-g3-a.mp3",
    "hoeren-t2-g3-b.mp3",
    "hoeren-t2-g4-a.mp3",
    "hoeren-t2-g4-b.mp3",
  ],
  3: ["hoeren-t3.mp3"],
  4: ["hoeren-t4-a.mp3", "hoeren-t4-b.mp3", "hoeren-t4-c.mp3", "hoeren-t4-d.mp3"],
};

/** عدد مرات التشغيل: من بيانات الجزء (`allowRepeat`) لا من رقم الجزء */
export function maxPlaysFor(part: ExamHoerenTeil): number {
  return part.allowRepeat ? 2 : 1;
}

/**
 * ملفات A1 الرئيسي بالبنية الرسمية (3 أجزاء، G4): ملف واحد لكل جزء.
 * لا تُشارك خريطة المستويات الثلاثة لأن البنية هنا مختلفة (لا مجموعات a/b في الجزء 2).
 */
export const A1_MAIN_AUDIO_FILES: Record<number, string[]> = {
  1: ["hoeren-a1-t1.mp3"],
  2: ["hoeren-a1-t2.mp3"],
  3: ["hoeren-a1-t3.mp3"],
};

/**
 * ملفات A2 الرئيسي بالبنية الرسمية (4 أجزاء، G5 — §4.2): ملف لكل جزء في 1 و2 و4،
 * والجزء 3 خمسة ملفات (محادثة لكل ملف)، بالترتيب نفسه لنصّ الجزء (`audioSegments`).
 * الجزآن 2 و3 بصوتين (مقطع لكل دور). لا تُشارك جدول B1 لأن البنية مختلفة.
 */
export const A2_MAIN_AUDIO_FILES: Record<number, string[]> = {
  1: ["hoeren-a2-t1.mp3"],
  2: ["hoeren-a2-t2.mp3"],
  3: ["hoeren-a2-t3-g1.mp3", "hoeren-a2-t3-g2.mp3", "hoeren-a2-t3-g3.mp3", "hoeren-a2-t3-g4.mp3", "hoeren-a2-t3-g5.mp3"],
  4: ["hoeren-a2-t4.mp3"],
};

/** مقاطع استماع مستوى كامل — بالترتيب نفسه لبيانات الجزء */
export function levelAudioTracks(
  level: ExamLevel,
  parts: ExamHoerenTeil[],
  files: Record<number, string[]> = LEVEL_AUDIO_FILES,
): ExamAudioTrack[] {
  return parts.map((part) => ({
    base: LEVEL_AUDIO_BASE[level],
    files: files[part.teil] ?? [],
    // المقاطع المُعلَنة (إن وُجدت) تُمرَّر لتكون البديل الآلي لكل ملف، كما في النماذج 2 و3
    texts: part.audioSegments,
    fallbackText: part.audioText,
    maxPlays: maxPlaysFor(part),
  }));
}

/**
 * ملفات B1 الرئيسي بالبنية الرسمية (4 أجزاء، 30 عنصراً): مقطع لكل نص في الجزء 1
 * (5 نصوص)، ومقطع لكل حوار في الجزء 2 (5 حوارات بصوتين)، وملف واحد للجزء 3 (مقابلة
 * بصوتين) ومقطعان للجزء 4 (البنود 1–4 و5–8). بالترتيب نفسه لـ `audioSegments`.
 */
export const B1_MAIN_AUDIO_FILES: Record<number, string[]> = {
  1: [
    "hoeren-b1-t1-1.mp3",
    "hoeren-b1-t1-2.mp3",
    "hoeren-b1-t1-3.mp3",
    "hoeren-b1-t1-4.mp3",
    "hoeren-b1-t1-5.mp3",
  ],
  2: [
    "hoeren-b1-t2-g1.mp3",
    "hoeren-b1-t2-g2.mp3",
    "hoeren-b1-t2-g3.mp3",
    "hoeren-b1-t2-g4.mp3",
    "hoeren-b1-t2-g5.mp3",
  ],
  3: ["hoeren-b1-t3.mp3"],
  4: ["hoeren-b1-t4-a.mp3", "hoeren-b1-t4-b.mp3"],
};

/** مقاطع الاستماع الجاهزة للمستويات الثلاثة */
export const LEVEL_AUDIO: Record<ExamLevel, ExamAudioTrack[]> = {
  A1: levelAudioTracks("A1", A1_HOEREN, A1_MAIN_AUDIO_FILES),
  A2: levelAudioTracks("A2", A2_HOEREN, A2_MAIN_AUDIO_FILES),
  B1: levelAudioTracks("B1", B1_HOEREN, B1_MAIN_AUDIO_FILES),
};

/** المستويات وبياناتها — للمكوّن والحارس */
export const LEVEL_EXAM_DATA: Record<ExamLevel, ExamHoerenTeil[]> = {
  A1: A1_HOEREN,
  A2: A2_HOEREN,
  B1: B1_HOEREN,
};

/* ═══════════════════════════════════════════════════════════
   صوت النموذج الثاني — مجلد فرعي لكل مستوى
   النموذج الأول في جذر المجلد (`/audio/exam-a1`)، والنموذج الثاني في
   `/audio/exam-a1/m2`. التقسيم يتبع **بنية الحوار في النص** لا بنية النموذج
   الأول: الجزء 2 فيه حوارات متبادلة (Frau/Mann) فيحتاج مقطعاً لكل جملة كي
   يسمع المتعلم صوتين مختلفين، والجزء 4 حوار + إعلان.
   ═══════════════════════════════════════════════════════════ */

/** مجلد مقاطع النموذج الثاني لكل مستوى */
export const MODEL2_AUDIO_BASE: Record<ExamLevel, string> = {
  A1: "/audio/exam-a1/m2",
  A2: "/audio/exam-a2/m2",
  B1: "/audio/exam-b1/m2",
};

/**
 * خطة ملفات النموذج الثاني — لكل مستوى خطته
 *
 * التقسيم يتبع **بنية الحوار في نصّ المستوى** لا بنية النموذج الأول: كل جملة
 * متبادلة تصير مقطعاً مستقلاً كي يسمع المتعلم صوتين مختلفين (رجل/امرأة) في
 * الحوار نفسه. لذلك تختلف الخطة بين المستويات (A2 حواراته أطول وأدواره أكثر
 * من A1)، والقاعدة الثابتة: **تسمية واحدة لكل مستوى** لا تتغيّر بعد الإنتاج،
 * والحارس يفشل إن اختلف عدد الملفات عن المقاطع المُعلَنة في `audioSegments`.
 */
export const MODEL2_FILE_PLAN: Record<ExamLevel, Record<number, string[]>> = {
  // بالبنية الرسمية 6/4/5 (15 عنصراً): 13 · 1 · 5 = 19 مقطعاً.
  // الجزء 1: ستة حوارات، مقطع لكل دور (الملفات `t2-g*` قديمة الاسم، وأربعة منها
  // مُعاد استخدامها كما هي)، الجزء 2: ملف الإعلانات الأربعة (`hoeren-t1.mp3`)،
  // الجزء 3: خمس رسائل هاتفية، والأولى هي رسالة العيادة المُعاد استخدامها (`hoeren-t3.mp3`).
  A1: {
    1: [
      "hoeren-t2-g1-a.mp3",
      "hoeren-t2-g1-b.mp3",
      "hoeren-t2-g1-c.mp3",
      "hoeren-t2-g2-a.mp3",
      "hoeren-t2-g2-b.mp3",
      "hoeren-t2-g3-a.mp3",
      "hoeren-t2-g3-b.mp3",
      "hoeren-t2-g4-a.mp3",
      "hoeren-t2-g4-b.mp3",
      "hoeren-t2-g5-a.mp3",
      "hoeren-t2-g5-b.mp3",
      "hoeren-t2-g6-a.mp3",
      "hoeren-t2-g6-b.mp3",
    ],
    2: ["hoeren-t1.mp3"],
    3: [
      "hoeren-t3.mp3",
      "hoeren-t3-n1.mp3",
      "hoeren-t3-n2.mp3",
      "hoeren-t3-n3.mp3",
      "hoeren-t3-n4.mp3",
    ],
  },
  // 1 · 1 · 5 · 1 = 8 مقاطع — ملف لكل جزء، والجزء 3 خمسة ملفات (محادثة لكل ملف، G5)
  A2: {
    1: ["hoeren-a2-t1.mp3"],
    2: ["hoeren-a2-t2.mp3"],
    3: ["hoeren-a2-t3-g1.mp3", "hoeren-a2-t3-g2.mp3", "hoeren-a2-t3-g3.mp3", "hoeren-a2-t3-g4.mp3", "hoeren-a2-t3-g5.mp3"],
    4: ["hoeren-a2-t4.mp3"],
  },
  // 5 · 5 · 1 · 2 = 13 مقطعاً — نموذج 2: إعلانات، 5 حوارات بطرفين، مقابلة بصوتين، إعلان مقسّم
  B1: {
    1: [
      "hoeren-b1-t1-1.mp3",
      "hoeren-b1-t1-2.mp3",
      "hoeren-b1-t1-3.mp3",
      "hoeren-b1-t1-4.mp3",
      "hoeren-b1-t1-5.mp3",
    ],
    2: [
      "hoeren-b1-t2-g1.mp3",
      "hoeren-b1-t2-g2.mp3",
      "hoeren-b1-t2-g3.mp3",
      "hoeren-b1-t2-g4.mp3",
      "hoeren-b1-t2-g5.mp3",
    ],
    3: ["hoeren-b1-t3.mp3"],
    4: ["hoeren-b1-t4-a.mp3", "hoeren-b1-t4-b.mp3"],
  },
};

/** ملفات جزء من نموذج مستوى (فارغة إن لم تُخطَّط بعد) */
export function model2Files(level: ExamLevel, teil: number): string[] {
  return MODEL2_FILE_PLAN[level][teil] ?? [];
}

/**
 * مسارات استماع نموذج تُنتَج مقاطعه جزءاً جزءاً:
 *   · جزء ضمن `recordedTeile` → ملفاته المسجّلة، ونصّ كل مقطع بديلاً آلياً
 *     مطابقاً له إن فشل تحميله (لا يُقرأ نصّ الجزء كاملاً في محلّ مقطع واحد).
 *   · جزء لم تُنتَج مقاطعه بعد → بلا ملفات، فيقرؤه المشغّل بنطق آلي معلَن.
 * هذا يجعل الإنتاج التدريجي ممكناً بلا وعود كاذبة: كل جزء إمّا مسجَّل بالكامل
 * أو نطق آلي بالكامل — ولا جزء مسجَّل نصفه.
 */
/**
 * بناء مسارات نموذج مرقّم (2، 3، …) — جسم مشترك بلا تكرار:
 *   · جزء ضمن `recordedTeile` → ملفاته من الخطة، ونصّ كل مقطع بديلاً آلياً.
 *   · جزء لم تُنتَج مقاطعه بعد → بلا ملفات، فيقرؤه المشغّل بنطق آلي معلَن.
 * الإنتاج التدريجي يبقى صادقاً: كل جزء إمّا مسجَّل بالكامل أو آلي بالكامل.
 */
function numberedModelTracks(
  base: string,
  level: ExamLevel,
  parts: ExamHoerenTeil[],
  recordedTeile: number[],
  filesFor: (level: ExamLevel, teil: number) => string[],
): ExamAudioTrack[] {
  return parts.map((part) => {
    const recorded = recordedTeile.includes(part.teil);
    return {
      base,
      files: recorded ? filesFor(level, part.teil) : [],
      texts: recorded ? part.audioSegments : undefined,
      fallbackText: part.audioText,
      maxPlays: maxPlaysFor(part),
    };
  });
}

export function modelTracks(
  level: ExamLevel,
  parts: ExamHoerenTeil[],
  recordedTeile: number[],
): ExamAudioTrack[] {
  return numberedModelTracks(MODEL2_AUDIO_BASE[level], level, parts, recordedTeile, model2Files);
}

/* ═══════════════════════════════════════════════════════════
   صوت النموذج الثالث — مجلد فرعي `/m3` لكل مستوى
   نفس قاعدة النموذج الثاني: لا يُشار إلى ملف قبل وجوده، والجزء إمّا مسجَّل
   بالكامل أو بنطق آلي بالكامل. الخطط أدناه مطابقة لعدد `audioSegments`
   المُعلَن في بيانات كل مستوى، والحارس يفشل إن اختلف العدد.
   ═══════════════════════════════════════════════════════════ */
export const MODEL3_AUDIO_BASE: Record<ExamLevel, string> = {
  A1: "/audio/exam-a1/m3",
  A2: "/audio/exam-a2/m3",
  B1: "/audio/exam-b1/m3",
};

export const MODEL3_FILE_PLAN: Record<ExamLevel, Record<number, string[]>> = {
  // بالبنية الرسمية 6/4/5 (15 عنصراً): 12 · 1 · 5 = 18 مقطعاً.
  // الجزء 1: ستة حوارات — 4 حوارات مُعاد استخدامها (`t2-g1..g4`) + حواران جديدان (`t2-g5/g6`)
  // الجزء 2: ملف الإعلانات الأربعة (`hoeren-t1.mp3`) — مُعاد استخدامه
  // الجزء 3: خمس رسائل هاتفية، والأولى رسالة الحفلة المُعاد استخدامها (`hoeren-t3.mp3`)
  A1: {
    1: [
      "hoeren-t2-g1-a.mp3",
      "hoeren-t2-g1-b.mp3",
      "hoeren-t2-g2-a.mp3",
      "hoeren-t2-g2-b.mp3",
      "hoeren-t2-g3-a.mp3",
      "hoeren-t2-g3-b.mp3",
      "hoeren-t2-g4-a.mp3",
      "hoeren-t2-g4-b.mp3",
      "hoeren-t2-g5-a.mp3",
      "hoeren-t2-g5-b.mp3",
      "hoeren-t2-g6-a.mp3",
      "hoeren-t2-g6-b.mp3",
    ],
    2: ["hoeren-t1.mp3"],
    3: [
      "hoeren-t3.mp3",
      "hoeren-t3-n1.mp3",
      "hoeren-t3-n2.mp3",
      "hoeren-t3-n3.mp3",
      "hoeren-t3-n4.mp3",
    ],
  },
  // 1 · 1 · 5 · 1 = 8 مقاطع — ملف لكل جزء، والجزء 3 خمسة ملفات (محادثة لكل ملف، G5)
  A2: {
    1: ["hoeren-a2-t1.mp3"],
    2: ["hoeren-a2-t2.mp3"],
    3: ["hoeren-a2-t3-g1.mp3", "hoeren-a2-t3-g2.mp3", "hoeren-a2-t3-g3.mp3", "hoeren-a2-t3-g4.mp3", "hoeren-a2-t3-g5.mp3"],
    4: ["hoeren-a2-t4.mp3"],
  },
  // 5 · 5 · 1 · 2 = 13 مقطعاً — نموذج 3: إعلانات، 5 حوارات بطرفين، برنامج إذاعي بصوت واحد، إعلان مقسّم
  B1: {
    1: [
      "hoeren-b1-t1-1.mp3",
      "hoeren-b1-t1-2.mp3",
      "hoeren-b1-t1-3.mp3",
      "hoeren-b1-t1-4.mp3",
      "hoeren-b1-t1-5.mp3",
    ],
    2: [
      "hoeren-b1-t2-g1.mp3",
      "hoeren-b1-t2-g2.mp3",
      "hoeren-b1-t2-g3.mp3",
      "hoeren-b1-t2-g4.mp3",
      "hoeren-b1-t2-g5.mp3",
    ],
    3: ["hoeren-b1-t3.mp3"],
    4: ["hoeren-b1-t4-a.mp3", "hoeren-b1-t4-b.mp3"],
  },
};

/** ملفات جزء من النموذج الثالث (فارغة إن لم تُخطَّط بعد) */
export function model3Files(level: ExamLevel, teil: number): string[] {
  return MODEL3_FILE_PLAN[level][teil] ?? [];
}

/** مسارات صوت النموذج الثالث (نفس دلالات `modelTracks` بمجلد آخر) */
export function model3Tracks(
  level: ExamLevel,
  parts: ExamHoerenTeil[],
  recordedTeile: number[],
): ExamAudioTrack[] {
  return numberedModelTracks(MODEL3_AUDIO_BASE[level], level, parts, recordedTeile, model3Files);
}
