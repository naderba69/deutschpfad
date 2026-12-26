import type { LevelCode } from "@/types/curriculum";
import { localDayKey } from "@/lib/time/local-day";
import type { TrainingItem } from "@/lib/learning-path/adaptive-training";

/**
 * ═══════════════════════════════════════════════════════════
 *  معلّمك الخاص — يخطّط لك جلسة يومية كاملة تلقائياً
 *  · اليوم تدرس + تراجع + تقرأ/تستمع (حسب مستواك)
 *  · غداً برنامج مختلف (4 أنماط تتناوب وفق يوم المسار)
 *  · كل نشاط له وقت تقديري ورابط مباشر — لا تفكير لك
 *  · يُحفظ إنجاز اليوم (dp:plan-done:{date}) ليطمئنك
 * ═══════════════════════════════════════════════════════════
 */

export interface PlanActivity {
  kind: "lesson" | "review" | "story" | "podcast" | "reading" | "practice" | "test" | "mistakes" | "training";
  title: string;
  sub: string;
  href: string;
  minutes: number;
  emoji: string;
}

export interface DailyPlan {
  dateKey: string;
  /** نمط اليوم (0-3) */
  pattern: number;
  patternName: string;
  /** رسالة المعلّم الافتتاحية */
  teacherIntro: string;
  activities: PlanActivity[];
  totalMinutes: number;
}

const LEVEL_ORDER: Record<string, number> = { A1: 0, A2: 1, B1: 2, B2: 3 };

/** أيام الأسبوع (لرسالة مخصصة) */
const WEEKDAYS_AR = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

/** مفتاح اليوم المحلي (لتخزين إنجاز الخطة) */
export function todayKey(): string {
  return localDayKey();
}

/** رسالة افتتاحية من المعلّم حسب اليوم والنمط */
function teacherIntro(weekday: string, pattern: number): string {
  const intros = [
    `صباح الخير! ${weekday} — خطة اليوم: درس جديد + مراجعة + قصة. سأمشي معك خطوة بخطوة.`,
    `${weekday} اليوم: درس + بودكاست + تدريب نطق. اللغة تُبنى بالاستماع والتحدث!`,
    `${weekday} اليوم: درس + مراجعة + اختبار سريع. لنثبّت ما تعلمته.`,
    `${weekday} اليوم: مراجعة شاملة + قراءة + أخطاؤك. يوم تثبيت وترسيخ.`,
  ];
  return intros[pattern % 4];
}

/** أقصى عدد محطات تدريب موصى بها تُضاف إلى خطة اليوم */
export const MAX_PLAN_TRAINING = 2;

const TRAINING_MINUTES: Record<TrainingItem["kind"], number> = {
  unit: 20,
  exam: 25,
  skill: 10,
  mistake: 8,
  lesson: 25,
  review: 8,
};

const TRAINING_EMOJI: Record<TrainingItem["kind"], string> = {
  unit: "🏁",
  exam: "🎯",
  skill: "💪",
  mistake: "🩹",
  lesson: "📘",
  review: "📕",
};

/**
 * يحوّل محطات التدريب الموصى بها إلى أنشطة خطة. يتجاهل ما وُضع بروابط مكررة
 * (الدرس التالي، أو مراجعة الأخطاء التي تقترحها أنماط الخطة نفسها).
 */
export function targetedActivities(
  items: readonly TrainingItem[],
  takenHrefs: readonly string[],
  max = MAX_PLAN_TRAINING,
): PlanActivity[] {
  const taken = new Set(takenHrefs);
  const out: PlanActivity[] = [];
  for (const item of items) {
    if (out.length >= max) break;
    if (taken.has(item.href)) continue;
    taken.add(item.href);
    out.push({
      kind: "training",
      title: item.title,
      sub: item.reason,
      href: item.href,
      minutes: TRAINING_MINUTES[item.kind],
      emoji: TRAINING_EMOJI[item.kind],
    });
  }
  return out;
}

/** بناء خطة اليوم من الحالة. محطات التدريب (إن وُجدت) تحل محل النشاط الإضافي العام. */
export async function buildDailyPlan(input: {
  level: LevelCode;
  completedLessons: number;
  nextLesson?: { id: string; titleDe: string; titleAr: string };
  /** آخر درس أُنجز (الأحدث): تذكير بقاعدته، لأن القواعد لا تدخل جدولة المراجعة (ب6) */
  lastCompletedLesson?: { id: string; titleDe: string; titleAr: string };
  dueCards: number;
  /** محطات التدريب الموصى بها من المسار (تُحسب محلياً) */
  training?: readonly TrainingItem[];
}): Promise<DailyPlan> {
  const pattern = input.completedLessons % 4;
  const weekday = WEEKDAYS_AR[new Date().getDay()];
  const levelIdx = LEVEL_ORDER[input.level] ?? 0;
  const levelForContent = ["A1", "A2", "B1", "B2"][Math.min(3, Math.max(0, levelIdx))] as LevelCode;

  const activities: PlanActivity[] = [];

  // النشاط 1: الدرس الجديد (كل الأنماط)
  if (input.nextLesson) {
    activities.push({
      kind: "lesson",
      title: `الدرس: ${input.nextLesson.titleDe}`,
      sub: input.nextLesson.titleAr,
      href: `/lesson/${input.nextLesson.id}`,
      minutes: 30,
      emoji: "📘",
    });
  }

  // محطات التدريب الموصى بها (حسب تقدم المتعلم وأخطائه)
  const targeted = targetedActivities(
    input.training ?? [],
    activities.map((a) => a.href),
  );
  activities.push(...targeted);

  // النشاط 2: حسب النمط
  if (pattern === 0 || pattern === 2) {
    // مراجعة SRS
    activities.push({
      kind: "review",
      title: "مراجعة ذكية (إبنغهاوس)",
      sub: input.dueCards > 0 ? `${input.dueCards} بطاقة مستحقة — قبل أن تنساها` : "لا بطاقات مستحقة — راجع جمل SRS",
      href: "/sentence-review",
      minutes: 10,
      emoji: "🧠",
    });
  } else if (pattern === 1) {
    // بودكاست
    activities.push({
      kind: "podcast",
      title: "استمع: بودكاست اليوم",
      sub: `حلقة بمستوى ${input.level} — استمع ثم أجب`,
      href: "/podcasts",
      minutes: 12,
      emoji: "🎧",
    });
  } else {
    // قراءة
    activities.push({
      kind: "reading",
      title: "اقرأ: قصة أو نص متدرج",
      sub: `قراءة بمستوى ${input.level} — فهم ثم أسئلة`,
      href: "/stories",
      minutes: 12,
      emoji: "📖",
    });
  }

  // تذكير القاعدة (ب6): المفردات تُراجَع بالجدولة، أما قاعدة الدرس الأخير فلا منبّه لها.
  const last = input.lastCompletedLesson;
  if (last && last.id !== input.nextLesson?.id) {
    const href = `/lesson/${last.id}`;
    if (!activities.some((a) => a.href === href)) {
      activities.push({
        kind: "review",
        title: `راجع قاعدة الدرس: ${last.titleDe}`,
        sub: `${last.titleAr} — القاعدة تتبخر بلا مراجعة؛ اقرأ ملاحظاتها مرة أخرى`,
        href,
        minutes: 5,
        emoji: "🔁",
      });
    }
  }

  // النشاط 3: حسب النمط أيضاً (تنويع) — يُستبدل بمحطات التدريب حين تتوفر
  if (targeted.length > 0) {
    // لا نضيف نشاطاً عاماً: المحطات الموجّهة أنفع للمتعلم
  } else if (pattern === 0) {
    activities.push({
      kind: "story",
      title: "قصة تفاعلية",
      sub: `اقرأ قصة ${input.level} وأجب عن الفهم`,
      href: "/stories",
      minutes: 10,
      emoji: "🌟",
    });
  } else if (pattern === 1) {
    activities.push({
      kind: "practice",
      title: "تدريب النطق",
      sub: "سجّل نطقك واحصل على تقييم فوري",
      href: "/sound-check",
      minutes: 8,
      emoji: "🎤",
    });
  } else if (pattern === 2) {
    activities.push({
      kind: "test",
      title: "اختبار سريع",
      sub: "قس فهمك باختبار قصير",
      href: "/tests/weekly",
      minutes: 10,
      emoji: "✅",
    });
  } else {
    activities.push({
      kind: "mistakes",
      title: "راجع أخطاءك",
      sub: "أخطاؤك المتراكمة — أتقنها حتى تختفي",
      href: "/error-notebook",
      minutes: 8,
      emoji: "📕",
    });
  }

  const totalMinutes = activities.reduce((s, a) => s + a.minutes, 0);

  return {
    dateKey: todayKey(),
    pattern,
    patternName: ["أساسية: درس + مراجعة + قصة", "سمعية: درس + بودكاست + نطق", "تثبيت: درس + مراجعة + اختبار", "ترسيخ: مراجعة + قراءة + أخطاء"][pattern],
    teacherIntro: teacherIntro(weekday, pattern),
    activities,
    totalMinutes,
  };
}

/** هل أنجز المستخدم خطة اليوم؟ */
export function isPlanDone(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(`dp:plan-done:${todayKey()}`) === "1";
  } catch {
    return false;
  }
}

export function markPlanDone(): void {
  try {
    localStorage.setItem(`dp:plan-done:${todayKey()}`, "1");
  } catch {
    /* تجاهل */
  }
}
