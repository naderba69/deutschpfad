import {LESSON_META} from "@/data/lessons/meta";
import {canTakeSealExam, getLevelCompletion, nextLessonToStudy} from "@/lib/progress-selectors";
import {getUnitsByLevel} from "@/lib/constants/curriculum";
import type {ErrorTypeCode} from "@/types/lesson";
import type {LevelCode} from "@/types/curriculum";
import type {SkillResult, TestSkill} from "@/types/test";
import {lessonHref, mockExamHref, sealExamHref, unitTestHref} from "@/lib/learning-path/training-links";

/**
 * ═══════════════════════════════════════════════════════════
 *  التدريب الموصى به داخل المسار — دالة نقية تُحسب محلياً
 *  · المدخلات: تقدّم المتعلم + آخر اختبار للمستوى النشط + أنماط أخطائه
 *  · المخرجات: محطات تدريب مرتبة حسب الأولوية، كل محطة مرتبطة بمستوى
 *    وتعرض سببها بالعربية (لا تدّعي إتقاناً ولا اعتماداً).
 *  لا تقرأ من التخزين؛ الجالب (hook) يمرّر البيانات إليها.
 * ═══════════════════════════════════════════════════════════
 */

/** عتبة الضعف في مهارة (نسبة مئوية). دون هذه النسبة تُقترح تمارين تلك المهارة. */
export const SKILL_WEAK_PCT = 60;
/** أقل عدد أخطاء من نوع واحد ليُعدّ نمطاً متكرراً */
export const MISTAKE_REPEAT_MIN = 2;
/** أقصى عدد محطات تُعرض في القائمة العامة (لا يقيّد محطات كل مستوى) */
export const MAX_TRAINING_ITEMS = 6;
/** بطاقات SRS المستحقة في المستوى النشط قبل اقتراح المراجعة */
export const SRS_DUE_MIN = 5;
/** أقل عدد تمارين أسبوعية لاعتبار الدقة إشارة */
export const WEEK_MIN_ANSWERS = 10;

export type TrainingKind = "skill" | "mistake" | "lesson" | "unit" | "exam" | "review";

export interface TrainingItem {
  id: string;
  kind: TrainingKind;
  /** المستوى الذي تُعرض عنده المحطة في المسار */
  level: LevelCode;
  title: string;
  href: string;
  /** سبب الاقتراح بالعربية — يشرح للمتعلم لماذا ظهرت له هذه المحطة */
  reason: string;
  /** 0 = الأهم، 2 = الأقل */
  priority: 0 | 1 | 2;
}

export interface MistakeCount {
  errorType: ErrorTypeCode;
  count: number;
}

export interface ReinforcementHint {
  lessonId: string;
  reason: string;
}

export interface AdaptiveTrainingInput {
  activeLevel: LevelCode;
  completedLessons: string[];
  completedUnits: string[];
  sealedLevels: LevelCode[];
  /** نتائج مهارات آخر اختبار — تُستخدم فقط إذا كان للمستوى النشط */
  lastTest?: {level: LevelCode; skillResults: SkillResult[]; reinforcement: ReinforcementHint[]} | null;
  mistakes?: MistakeCount[];
  /** عدد البطاقات المستحقة للمراجعة في المستوى النشط (بعد استبعاد المتقنة) */
  srsDue?: number;
  /** دقة الأسبوع الجاري في التمارين */
  week?: {answered: number; correct: number} | null;
}

/** أين يتدرّب المتعلم على كل مهارة (صفحات موجودة فعلاً ويُختبر وجودها) */
const SKILL_TRAINING: Record<TestSkill, {title: string; href: string}> = {
  grammatik: {title: "تمارين القواعد", href: "/grammatik"},
  wortschatz: {title: "بطاقات المفردات", href: "/flashcards"},
  lesen: {title: "القراءة المتدرجة", href: "/reading"},
  hören: {title: "مكتبة الاستماع", href: "/hoeren"},
  schreiben: {title: "مسار الكتابة المتدرج", href: "/writing-path"},
  sprechen: {title: "تدريب التحدث الصوتي", href: "/sprechtraining"},
};

/** أين يُعالج كل نوع خطأ */
const MISTAKE_TRAINING: Record<ErrorTypeCode, {title: string; href: string}> = {
  "word-order": {title: "لعبة تركيب الجمل", href: "/satzbau"},
  spelling: {title: "تدريب الإملاء", href: "/diktate"},
  punctuation: {title: "تدريب الإملاء", href: "/diktate"},
  vocabulary: {title: "بطاقات المفردات", href: "/flashcards"},
  comprehension: {title: "القراءة المتدرجة", href: "/reading"},
  grammar: {title: "تمارين القواعد", href: "/grammatik"},
  conjugation: {title: "تمارين القواعد", href: "/grammatik"},
  case: {title: "تمارين القواعد", href: "/grammatik"},
  article: {title: "تمارين القواعد", href: "/grammatik"},
  gender: {title: "تمارين القواعد", href: "/grammatik"},
  preposition: {title: "تمارين القواعد", href: "/grammatik"},
  negation: {title: "تمارين القواعد", href: "/grammatik"},
  pronoun: {title: "تمارين القواعد", href: "/grammatik"},
  plural: {title: "تمارين القواعد", href: "/grammatik"},
};

const ERROR_LABEL_AR: Record<ErrorTypeCode, string> = {
  grammar: "القواعد",
  conjugation: "تصريف الأفعال",
  case: "حالات الإعراب",
  article: "أداة التعريف",
  gender: "جنس الاسم",
  "word-order": "ترتيب الكلمات",
  vocabulary: "المفردات",
  comprehension: "فهم النص",
  spelling: "الإملاء",
  preposition: "حروف الجر",
  negation: "النفي",
  pronoun: "الضمائر",
  plural: "الجمع",
  punctuation: "علامات الترقيم",
};

const SKILL_LABEL_AR: Record<TestSkill, string> = {
  grammatik: "القواعد",
  wortschatz: "المفردات",
  lesen: "القراءة",
  hören: "الاستماع",
  schreiben: "الكتابة",
  sprechen: "التحدث",
};

const PRIORITY_ORDER: Record<TrainingItem["priority"], number> = {0: 0, 1: 1, 2: 2};

/** يبني كل محطات التدريب الموصى بها مرتبة حسب الأولوية (للمستوى النشط ولبقية المستويات عند اكتمال وحداتها أو جاهزية امتحانها). */
export function buildAdaptiveTraining(input: AdaptiveTrainingInput): TrainingItem[] {
  const {activeLevel, completedLessons, completedUnits, sealedLevels} = input;
  const items: TrainingItem[] = [];
  const done = new Set(completedLessons);
  const doneUnits = new Set(completedUnits);

  // 1) وحدة أكمل كل دروسها ولم تُختبر بعد → اختبار الوحدة يفتح الخطوة التالية
  for (const unit of [...getUnitsByLevel("A1"), ...getUnitsByLevel("A2"), ...getUnitsByLevel("B1"), ...getUnitsByLevel("B2")]) {
    if (doneUnits.has(unit.id)) continue;
    const lessons = LESSON_META.filter((l) => l.unitId === unit.id);
    if (lessons.length === 0 || !lessons.every((l) => done.has(l.id))) continue;
    items.push({
      id: `unit-${unit.id}`,
      kind: "unit",
      level: unit.level,
      title: `اختبار الوحدة: ${unit.titleAr}`,
      href: unitTestHref(unit.id),
      reason: "أكملت دروس هذه الوحدة؛ اختبارها يفتح الخطوة التالية في المسار.",
      priority: 0,
    });
  }

  // 2) جاهزية امتحان الختم للمستوى النشط
  const activeCompletion = getLevelCompletion(completedUnits, activeLevel);
  if (!sealedLevels.includes(activeLevel) && canTakeSealExam(completedUnits, activeLevel)) {
    items.push({
      id: `seal-${activeLevel}`,
      kind: "exam",
      level: activeLevel,
      title: `اختبار التقدم الداخلي ${activeLevel}`,
      href: sealExamHref(activeLevel),
      reason: `أكملت ${activeCompletion.pct}% من وحدات ${activeLevel}، وهذا الاختبار متاح الآن.`,
      priority: 1,
    });
  }

  // 3) نموذج تدريبي بشكل الامتحان بعد نصف المستوى تقريباً
  if (activeCompletion.pct >= 50) {
    items.push({
      id: `mock-${activeLevel}`,
      kind: "exam",
      level: activeLevel,
      title: `نموذج تدريبي ${activeLevel}`,
      href: mockExamHref(activeLevel),
      reason: `وصلت إلى ${activeCompletion.pct}% من ${activeLevel}؛ جرّب شكل الامتحان لترى ما يحتاج تقوية.`,
      priority: 2,
    });
  }

  // 4) مهارات ضعيفة في آخر اختبار للمستوى النشط
  if (input.lastTest && input.lastTest.level === activeLevel) {
    for (const s of input.lastTest.skillResults) {
      if (s.pct >= SKILL_WEAK_PCT) continue;
      const t = SKILL_TRAINING[s.skill];
      items.push({
        id: `skill-${s.skill}`,
        kind: "skill",
        level: activeLevel,
        title: t.title,
        href: t.href,
        reason: `نتيجتك في ${SKILL_LABEL_AR[s.skill]} ${s.pct}% في آخر اختبار، دون ${SKILL_WEAK_PCT}%.`,
        priority: 1,
      });
    }
    // دروس التقوية التي اقترحها الاختبار ولم تُكمَل بعد
    for (const r of input.lastTest.reinforcement) {
      if (done.has(r.lessonId)) continue;
      const lesson = LESSON_META.find((l) => l.id === r.lessonId);
      if (!lesson) continue;
      items.push({
        id: `lesson-${lesson.id}`,
        kind: "lesson",
        level: lesson.level,
        title: `درس التقوية: ${lesson.titleDe}`,
        href: lessonHref(lesson.id),
        reason: r.reason,
        priority: 2,
      });
    }
  }

  // 5) أنماط أخطاء متكررة من التمارين المحفوظة
  const repeated = (input.mistakes ?? [])
    .filter((m) => m.count >= MISTAKE_REPEAT_MIN)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
  for (const m of repeated) {
    const t = MISTAKE_TRAINING[m.errorType];
    if (!t) continue;
    items.push({
      id: `mistake-${m.errorType}`,
      kind: "mistake",
      level: activeLevel,
      title: t.title,
      href: t.href,
      reason: `تكرّر خطأ في ${ERROR_LABEL_AR[m.errorType]} ${m.count} مرات في تمارينك.`,
      priority: 1,
    });
  }

  // 6) لا إشارة ضعف ولا اختبار جاهز → الدرس التالي دائماً
  if (items.length === 0 && completedLessons.length < LESSON_META.length) {
    const next = nextLessonToStudy(completedLessons);
    items.push({
      id: `lesson-next`,
      kind: "lesson",
      level: next.level,
      title: `الدرس التالي: ${next.titleDe}`,
      href: lessonHref(next.id),
      reason: "هذه خطوتك التالية في المسار الكامل.",
      priority: 2,
    });
  }

  // 8) بطاقات SRS مستحقة بكثرة في المستوى النشط
  if ((input.srsDue ?? 0) >= SRS_DUE_MIN) {
    items.push({
      id: "srs-due",
      kind: "review",
      level: activeLevel,
      title: "مراجعة البطاقات المستحقة",
      href: "/flashcards",
      reason: `لديك ${input.srsDue} بطاقة مستحقة للمراجعة في ${activeLevel}؛ مراجعتها الآن تثبّت ما تعلمته.`,
      priority: 1,
    });
  }

  // 9) دقة أسبوعية منخفضة على عينة كافية
  const week = input.week;
  if (week && week.answered >= WEEK_MIN_ANSWERS) {
    const pct = Math.round((week.correct / week.answered) * 100);
    if (pct < SKILL_WEAK_PCT) {
      items.push({
        id: "week-accuracy",
        kind: "review",
        level: activeLevel,
        title: "مراجعة الأسبوع",
        href: "/review/weekly",
        reason: `دقتك هذا الأسبوع ${pct}% في ${week.answered} تمريناً، دون ${SKILL_WEAK_PCT}%.`,
        priority: 2,
      });
    }
  }

  // 7) مراجعة الأخطاء عند وجودها ولم تُغطَّ بعد
  if (repeated.length > 0 && !items.some((i) => i.href === "/error-notebook")) {
    items.push({
      id: "review-notebook",
      kind: "review",
      level: activeLevel,
      title: "دفتر أخطائي",
      href: "/error-notebook",
      reason: "راجع الأخطاء المسجّلة قبل أن تتكرر.",
      priority: 2,
    });
  }

  const ordered = items
    .map((item, index) => ({item, index}))
    .sort((a, b) => PRIORITY_ORDER[a.item.priority] - PRIORITY_ORDER[b.item.priority] || a.index - b.index)
    .map(({item}) => item);
  return ordered;
}

/** أهم المحطات للقائمة العامة في أعلى المسار (الحد الأقصى ثابت). */
export function topTraining(items: TrainingItem[], max = MAX_TRAINING_ITEMS): TrainingItem[] {
  return items.slice(0, max);
}

/** المحطات التي تخص مستوى معيّن، لتُعرض داخل قسمه في المسار. */
export function trainingForLevel(items: TrainingItem[], level: LevelCode): TrainingItem[] {
  return items.filter((i) => i.level === level);
}
