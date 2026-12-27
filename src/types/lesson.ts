/**
 * الأنواع الأساسية لنظام الدروس — الدرس الموحد (10 مكونات)
 * والتمارين التفاعلية السبعة مع تصنيف الأخطاء
 */
import type { LevelCode } from "@/types/curriculum";

/* ═══════════════ تصنيف نوع الخطأ ═══════════════ */

export type ErrorTypeCode =
  | "grammar"
  | "conjugation"
  | "case"
  | "article"
  | "gender"
  | "word-order"
  | "vocabulary"
  | "comprehension"
  | "spelling"
  | "preposition"
  | "negation"
  | "pronoun"
  | "plural"
  | "punctuation";

export interface ErrorTypeInfo {
  code: ErrorTypeCode;
  /** اسم النوع بالعربية */
  ar: string;
  /** المصطلح الألماني */
  de: string;
}

/* ═══════════════ التمارين ═══════════════ */

export type ExerciseType =
  | "multiple-choice"
  | "word-ordering"
  | "fill-blank"
  | "matching"
  | "error-correction"
  | "transformation"
  | "dictation"
  | "true-false"
  | "sentence-gap"
  | "zuordnung"
  | "production";

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  /** تعليمة التمرين بالعربية */
  instructionAr: string;
  /** تعليمة ألمانية (اختياري) */
  instructionDe?: string;
  /** تلميح إضافي */
  hint?: string;
  /** شرح «لماذا» عند التصحيح */
  explanation: string;
  /** تصنيف نوع الخطأ المتوقع */
  errorType: ErrorTypeCode;
  points?: number;
  tags?: string[];
}

export interface McqExercise extends BaseExercise {
  type: "multiple-choice";
  /** الجملة/السؤال بالألمانية */
  questionDe: string;
  questionAr?: string;
  /** الخيارات (تُخلط عند العرض) */
  options: string[];
  /** فهرس الخيار الصحيح في المصفوفة الأصلية */
  correctIndex: number;
  /** شرح لكل خيار (اختياري) — يظهر عند اختياره خطأً */
  optionExplanations?: (string | undefined)[];
}

export interface OrderingExercise extends BaseExercise {
  type: "word-ordering";
  /** الكلمات المعروضة (تُخلط عند العرض) */
  tokens: string[];
  /** الجملة النموذجية مفصولة بمسافات */
  correctSentence: string;
  /** ترتيبات أخرى مقبولة إذا سمح السياق بأكثر من ترتيب صحيح للكلمات نفسها */
  acceptedSentences?: string[];
}

export interface FillBlankExercise extends BaseExercise {
  type: "fill-blank";
  /** الجملة مع ___ لكل فراغ */
  template: string;
  /** هل يجب الحفاظ على حالة الأحرف في الإجابة (مثل Ihr الرسمية مقابل ihr للغائبة)؟ */
  caseSensitive?: boolean;
  blanks: { correct: string; options?: string[]; errorType?: ErrorTypeCode }[];
}

export interface MatchingExercise extends BaseExercise {
  type: "matching";
  /** أزواج الوصل: يسار ألماني / يمين عربي */
  pairs: { left: string; right: string }[];
}

export interface ErrorCorrectionExercise extends BaseExercise {
  type: "error-correction";
  /** الجملة الخاطئة كاملة */
  wrongSentence: string;
  /** الكلمة الخاطئة (تُميَّز بصرياً) */
  wrongWord: string;
  /** الكلمة الصحيحة */
  correctWord: string;
  /** خيارات الإصلاح (تشمل الصواب) */
  options: string[];
  /**
   * بند «خدعة»: الجملة سليمة أصلاً ولا خطأ فيها.
   *
   * يُدرّب المتعلّم على ألّا يفترض وجود خطأ في كل جملة. حين يكون `true`:
   * - لا يُشطب أي جزء من الجملة (فلا إيحاء بموضع خطأ غير موجود)
   * - يُضاف خيار «لا خطأ — الجملة صحيحة» تلقائياً في العارض
   *
   * البديل القديم كان وسم الخيار نصّياً بـ «(صحيحة!)»، وهو يكشف الإجابة
   * للمتعلّم قبل أن يقرأ الألمانية أصلاً فيُبطل قيمة البند التقويمية.
   */
  isAlreadyCorrect?: boolean;
}

export interface TransformationExercise extends BaseExercise {
  type: "transformation";
  /** الجملة الأصلية أو التعليمة */
  prompt: string;
  /** هل يجب الحفاظ على حالة الأحرف الألمانية في الإجابة؟ */
  caseSensitive?: boolean;
  /** إجابات مقبولة (للتسامح في الصياغة) */
  acceptedAnswers: string[];
  /** إجابة نموذجية تُعرض عند الاستسلام */
  sampleAnswer: string;
}

export interface DictationExercise extends BaseExercise {
  type: "dictation";
  /** النص الذي يُسمع ويُكتب */
  audioText: string;
  /** هل يجب الحفاظ على حالة الأحرف الألمانية عند مقارنة النص؟ */
  caseSensitive?: boolean;
  /** اختلافات إملائية مقبولة */
  acceptedVariants?: string[];
}

/* ═══════════════ أنواع الامتحان (Goethe-B2 الصيغ الرسمية) ═══════════════ */

/** Richtig/Falsch — Hören Teil 1 + Lesen Teil 4:
 *  نص/حوار قصير + عبارات تُقيَّم «صحيحة» إذا طابقت المعنى لا اللفظ */
export interface TrueFalseExercise extends BaseExercise {
  type: "true-false";
  /** النص الألماني (حوار أو فقرة) */
  textDe: string;
  textAr?: string;
  /** عنوان النص (اختياري) */
  title?: string;
  /** العبارات: صحيحة/خاطئة مع التعليل */
  statements: {
    id: string;
    de: string;
    ar?: string;
    /** الإجابة الصحيحة */
    isTrue: boolean;
    /** لماذا؟ (يُعرض بعد التصحيح) */
    whyAr: string;
  }[];
}

/** Lückentext بجمل كاملة — Lesen Teil 3:
 *  نص به فراغات، تُملأ بجمل من بنك (مع جمل زائدة لا تناسب) */
export interface SentenceGapExercise extends BaseExercise {
  type: "sentence-gap";
  title?: string;
  /** النص الألماني به فتحات {0} {1} ... */
  textWithGaps: string;
  textAr?: string;
  /** الجمل المعروضة (تُخلط) — تشمل الزائدة */
  sentenceBank: { id: string; de: string }[];
  /** المطابقة: فتحة ← معرّف الجملة الصحيحة */
  gapOrder: string[]; // sentenceBank ids بالترتيب 0,1,2...
}

/** Zuordnung — Lesen Teil 1/4 + Hören Teil 3:
 *  عناصر يسار تُنسب لعناصر يمين (قد تُستخدم أكثر من مرة) */
export interface ZuordnungExercise extends BaseExercise {
  type: "zuordnung";
  title?: string;
  /** عناوين/فئات اليمين (مثل: 8 عناوين أو 4 أشخاص) */
  categories: { id: string; de: string; ar?: string }[];
  /** النصوص/العبارات اليسار (مثل: 6 نصوص منتدى) */
  items: { id: string; de: string; ar?: string }[];
  /** الإجابة الصحيحة لكل item (معرّف category) */
  correctMap: Record<string, string>;
  /** هل يجوز تكرار اختيار الفئة؟ (النصوص المتنوعة: لا) */
  allowRepeat: boolean;
}

/** تمرين إنتاجي مفتوح (ب1): لا يُصحَّح آلياً؛ يكتب المتعلم ثم يقارن بالنموذج ويقيّم نفسه */
export interface ProductionExercise extends BaseExercise {
  type: "production";
  /** المهمة بالألمانية (ما يكتبه المتعلم) */
  task: string;
  /** نموذج إجابة بالألمانية، يُكشف بعد محاولة المتعلم */
  modelAnswer: string;
  /** معايير التقييم الذاتي بالعربية (قائمة تحقق) */
  criteria: string[];
}

export type Exercise =
  | McqExercise
  | OrderingExercise
  | FillBlankExercise
  | MatchingExercise
  | ErrorCorrectionExercise
  | TransformationExercise
  | DictationExercise
  | TrueFalseExercise
  | SentenceGapExercise
  | ZuordnungExercise
  | ProductionExercise;

/* ═══════════════ نتيجة التصحيح ═══════════════ */

export interface FeedbackResult {
  isCorrect: boolean;
  /** التمرين لا يُصحَّح آلياً (إنتاج حر): لا يُحسب صحيحاً ولا خاطئاً */
  ungraded?: boolean;
  /** الخيار الذي اختاره المتعلّم (نصّه) — لمراجعة النتيجة (الدفعة 122) */
  chosen?: string;
  /** هل كانت الإجابة صحيحة جزئياً؟ (مثل ترتيب الكلمات صحيح لكن نقص) */
  partial?: boolean;
  pointsEarned: number;
  /** شرح «لماذا» بالعربية */
  explanation: string;
  /** تصنيف نوع الخطأ */
  errorType: ErrorTypeCode;
  /** الجواب الصحيح للعرض */
  correctAnswer?: string;
}

/* ═══════════════ مكونات الدرس العشرة ═══════════════ */

/** 1) الأهداف التعليمية */
export interface Lernziel {
  id: string;
  de: string;
  ar: string;
  /**
   * مهمة أداء قابلة للتقييم مرتبطة بالهدف. لا يُعدّ فتح النشاط دليلاً؛
   * يُسجّل الهدف عند إجابة صحيحة في مهمة واحدة أو في كل المهام المحددة.
   * إلزامي لكل هدف في الدروس (ب9): الهدف بلا دليل إعلانٌ لا التزام.
   * الحالة "unmapped" في goal-evidence.ts تبقى احتياطاً وقت التشغيل فقط.
   */
  evidence: {
    exerciseIds: string[];
    /** معرّفات taskId الدقيقة كما تسجلها أحداث التمرين؛ عند وجودها لا تُقبل معرّفات أخرى. */
    taskIds?: string[];
    /** شرح واضح للمهمة التي تقدّم دليل الأداء */
    labelAr: string;
    completion: "any-correct" | "all-correct";
  };
}

/** 2) التمهيد وتنشيط المعرفة السابقة */
export interface Einfuehrung {
  /** السؤال التحفيزي قبل عرض القاعدة */
  motivatingQuestionAr: string;
  motivatingQuestionDe?: string;
  /** سياق/حكاية قصيرة */
  contextAr: string;
  contextDe?: string;
  /** ربط بالدرس السابق */
  connectionToPreviousAr?: string;
  /** الكلمات المفتاحية لتنشيط الذاكرة */
  activateVocabulary?: { de: string; ar: string }[];
}

/** جدول داخل الشرح */
export interface ConjugationRow {
  label: string;
  cells: string[];
}

export interface ConjugationTable {
  title: string;
  columns: string[];
  rows: ConjugationRow[];
}

export interface GermanExample {
  de: string;
  ar: string;
}

export interface CommonMistake {
  wrong: string;
  right: string;
  whyAr: string;
  /** الصيغة الأولى خطأ بنيوي، أم بديل ممكن لكنه أقل ملاءمة للسياق؟ */
  classification?:
    | "error"
    | "contextual-alternative"
    | "pedagogical-simplification"
    | "unverified-claim";
}

/** 3) كتلة شرح نظرية (تتبع النمط الإلزامي ذي 9 نقاط) */
export interface TheoryBlock {
  id: string;
  /** 1. عنوان القاعدة بالعربية والألمانية */
  titleAr: string;
  titleDe: string;
  /** 2. الشرح بالعربية + لماذا المنطق وراءها */
  explanationAr: string;
  whyAr: string;
  /** 3. جدول تصريف/تطبيق */
  table?: ConjugationTable;
  /** 4. أمثلة ألمانية مترجمة (5+) */
  examples: GermanExample[];
  /** 5. مقارنة مع العربية */
  comparisonWithArabic: string;
  /** 6. تريك حفظ (Eselsbrücke) */
  eselsbruecke: string;
  /** 7. أخطاء شائعة للمتعلم العربي */
  commonMistakes: CommonMistake[];
  /** 8. مقارنة مع قاعدة مشابهة */
  relatedRuleComparison?: { title: string; content: string };
}

/** 4) الاستماع */
/** ═══ نصّ القراءة الممتدّ (Lesetext) ═══
 * بنية معاهد اللغة: نصّ متّصل ← مفردات مشروحة ← أسئلة فهم ← عبارات جاهزة.
 * القراءة المتّصلة هي ما ينقل المتعلّم من فهم الجملة إلى فهم الخطاب،
 * ولا يبلغ أحدٌ B2 بجملٍ مفردة مهما كثرت. */
export interface ReadingGlossItem {
  /** الكلمة كما وردت في النصّ */
  de: string;
  ar: string;
  /** ملاحظة نحوية أو استعمالية موجزة (اختياري) */
  noteAr?: string;
}
export interface ReadingComprehensionQuestion extends McqExercise {
  /** فقرة النصّ التي يقع فيها الجواب — للتغذية الراجعة */
  paragraph?: number;
}
export interface ReadingText {
  id: string;
  titleDe: string;
  titleAr: string;
  /** نوع النصّ: يُدرَّب المتعلّم على تمييز الأنواع كما في امتحانات Goethe */
  textType:
    | "dialog"
    | "email"
    | "blog"
    | "artikel"
    | "erzaehlung"
    | "anzeige"
    | "brief"
    | "bericht";
  /** فقرات النصّ الألماني — فقرة لكل عنصر */
  paragraphs: string[];
  /** الترجمة العربية، فقرةً بفقرة — بالطول نفسه */
  paragraphsAr: string[];
  /** المفردات الجديدة مشروحة */
  glossary: ReadingGlossItem[];
  /** أسئلة الفهم */
  questions: ReadingComprehensionQuestion[];
  /** عبارات جاهزة للاستعمال مستخرَجة من النصّ (Redemittel) */
  redemittel?: { de: string; ar: string }[];
  /** سؤال نقاش يربط النصّ بحياة المتعلّم */
  discussionAr?: string;
}

export interface ListeningLine {
  speaker: string;
  de: string;
  ar: string;
  /** نطق دولي (IPA) للسطر الألماني، بلا أقواس [ ] — يُكتب يدوياً ويُراجع */
  ipa?: string;
  /** مسار ملف صوتي مرفق لهذا السطر عند توفره، بجانب الصوت النطقي في المتصفح */
  audioSrc?: string;
}

export interface ListeningItem {
  id: string;
  title: string;
  /** إفصاح مصدر الصوت للمقاطع المولّدة آلياً */
  audioNoteAr?: string;
  lines: ListeningLine[];
}

export interface ListeningQuestion extends McqExercise {
  /** المعرّف المقابل لـ ListeningItem */
  itemId: string;
}

/** 5) النطق (النسخة الأساسية — التقييم الكامل في المرحلة 3) */
export interface MinimalPair {
  a: string;
  aAr: string;
  b: string;
  bAr: string;
  note: string;
}

export interface MinimalPairGroup {
  id: string;
  title: string;
  titleDe: string;
  explanationAr: string;
  pairs: MinimalPair[];
}

export interface ShadowingLine {
  de: string;
  ar: string;
  tip?: string;
}

export interface PronunciationFocus {
  id: string;
  title: string;
  items: { de: string; ar: string; note: string }[];
  tip: string;
  /** مجموعات الأزواج الصوتية (اختياري — يُستخدم منها مجموعة افتراضية عند الغياب) */
  minimalPairs?: MinimalPairGroup[];
  /** سطور تدريب الظل (اختياري) */
  shadowing?: ShadowingLine[];
}

/** 6) الكتابة */
export type WritingExercise = TransformationExercise | DictationExercise | FillBlankExercise | OrderingExercise;

/** 8) الأخطاء الشائعة + التريكات + لقطة ثقافية */
export interface FehlerUndTipps {
  mistakes: CommonMistake[];
  eselsbruecken: string[];
  culturalNote: { title: string; content: string };
}

/** 10) بطاقات المراجعة */
export interface Flashcard {
  id: string;
  de: string;
  ar: string;
  example?: string;
  exampleAr?: string;
  level: LevelCode;
  /**
   * نوع البطاقة. «grammar» = بطاقة قاعدة تُجدوَل تلقائياً عند إتمام الدرس (ب7/ب6)،
   * والمفردات الافتراضية بلا حقل.
   */
  kind?: "vocab" | "grammar";
  /** نقطة تبديل بين مستويين (ب7): تُجدوَل تلقائياً عند إتمام أي درس من مستوى أعلى. */
  transition?: boolean;
}

/** ═══ مكوّن الوساطة (CEFR 2020) — نقل/تلخيص/تبسيط معلومات لجمهور آخر ═══ */
export interface MediationTask {
  id: string;
  /** نوع الوساطة: تلخيص نص ألماني بالعربية، نقل تعليمات، تبسيط إعلان… */
  type: "summarize-de-to-ar" | "summarize-ar-to-de" | "relay-instructions" | "simplify-announcement" | "merge-info";
  titleAr: string;
  /** النص المصدر الألماني (للتلخيص) أو العربي (للعكس) */
  sourceDe?: string;
  sourceAr?: string;
  taskAr: string;
  /** مثال للإجابة النموذجية (للمقارنة الذاتية) */
  modelAnswerAr?: string;
  /** كلمات مفتاحية يتحقق منها المتعلم في إجابته */
  keyPointsAr: string[];
}

/** ═══ إنتاج شفهي — مهمة مفتوحة للتسجيل والمراجعة الذاتية، بلا تصحيح آلي ═══ */
export interface OralProductionTask {
  id: string;
  titleAr: string;
  promptAr: string;
  promptDe?: string;
  /** تلميحات اختيارية تساعد المتعلم على إعداد كلامه */
  prompts?: string[];
  /** عناصر يراجعها المتعلم ذاتياً بعد أن يتحدث؛ لا تمثل درجة أو إثبات إتقان */
  selfReview: string[];
}

/** ═══ مكوّن التفاعل — أدوار متفرعة وتبادل أدوار وطلب توضيح ═══ */
export interface InteractionTask {
  id: string;
  /** السيناريو (نادل/موظف بنك/جار/صديق…) */
  scenarioAr: string;
  scenarioDe?: string;
  /** الجولات: المحاور يقول → خيارات ردّك (قد يكون أكثر من خيار مقبولاً) → رد المحاور */
  rounds: {
    speakerDe: string;
    speakerAr: string;
    options: { de: string; ar: string; best: boolean; replyDe: string; replyAr: string }[];
  }[];
  /** استراتيجية تفاعلية مستهدفة (طلب توضيح، إصلاح سوء فهم…) */
  strategyAr: string;
}

/** الدرس الكامل */
/** مفردة في قسم «المفردات» (Wortschatz): الكلمة مع جملة مثال كاملة وترجمتها */
export interface VocabEntry {
  de: string;
  ar: string;
  /** جملة مثال بالألمانية (اختيارية: بعض المفردات في البنك بلا مثال) */
  exampleDe?: string;
  /** ترجمة المثال (اختيارية: لا تُترجم كل الأمثلة في البنك) */
  exampleAr?: string;
}

/** ملاحظة ثقافية في قسم «الثقافة» (Landeskunde) */
export interface CultureNote {
  titleAr: string;
  bodyAr: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  level: LevelCode;
  order: number;
  titleDe: string;
  titleAr: string;
  summary: string;
  /** 1 */
  lernziele: Lernziel[];
  /** 2 */
  einfuehrung: Einfuehrung;
  /** مراجعة تراكمية (Interleaving) — أسئلة من المستوى السابق */
  review?: Exercise[];
  /** 3 */
  theory: TheoryBlock[];
  /** 3.5 — نصّ القراءة الممتدّ (Lesetext) */
  reading?: ReadingText;
  /** 4 */
  listening: { items: ListeningItem[]; questions: ListeningQuestion[] };
  /** 5 */
  pronunciation: PronunciationFocus;
  /** 6 */
  writing: WritingExercise[];
  /** 7 — بنك تدريبات تفاعلية واسع */
  practiceBank: Exercise[];
  /** 8 */
  fehlerUndTipps: FehlerUndTipps;
  /** 9 */
  miniTest: Exercise[];
  /** 10 */
  flashcards: Flashcard[];
  /** مرحلة المفردات (اختياري: الدرس بلا مفردات تُتخطّى مرحلتها) */
  wortschatz?: VocabEntry[];
  /** مرحلة الثقافة (اختياري: بلا ملاحظات تُتخطّى مرحلتها) */
  landeskunde?: CultureNote[];
  /** ═══ مكوّن الوساطة (جديد — CEFR 2020) ═══ */
  mediation?: MediationTask[];
  /** ═══ مكوّن التفاعل (CEFR 2020) ═══ */
  interaction?: InteractionTask[];
  /** تدريب إنتاج شفهي مفتوح مع مراجعة ذاتية غير مقوّمة */
  oralProduction?: OralProductionTask[];
}
