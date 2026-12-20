/**
 * حارس الجولة الرابعة: كل بند مغلق هنا له اختبار يفشل إن عاد الخلل.
 * الأرقام = معرّفات السجل docs/ALL-OPEN-ITEMS-AR.md.
 * الاختبار السلوكي حيث أمكن، وفحص السطر حيث كان الفعل يتطلب واجهة/تخزيناً.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";
import {evaluateMatching} from "@/lib/lesson/exercise-engine";
import {applyEbbinghausReview, NORMAL_POLICY} from "@/lib/srs/ebbinghaus";
import {sanitizePreferences} from "@/lib/storage/preferences";
import {computeLevelFromXp} from "@/lib/gamification/xp";
import {PRODUCTION_FALLBACK_URL} from "@/lib/site-config";
import {createCard} from "@/lib/srs/sm2";
import {todayKey} from "@/lib/planner/daily-plan";
import {localDayKey} from "@/lib/time/local-day";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");

describe("س8: error.tsx لا يحوي html/body (التخطيط الجذري يملكها)", () => {
  it("error.tsx بلا html/body، وglobal-error.tsx وحده يحويها", () => {
    expect(read("src/app/error.tsx")).not.toMatch(/<html|<body/);
    expect(read("src/app/global-error.tsx")).toMatch(/<html/);
  });
});

describe("س11: نطاق الاحتياط للإنتاج", () => {
  it("الاحتياط هو النطاق المعتمد deutschpfad-kappa.vercel.app", () => {
    expect(PRODUCTION_FALLBACK_URL).toBe("https://deutschpfad-kappa.vercel.app");
  });
});

describe("س12: سكربتات التدقيق لا تعتمد على مسار /tmp", () => {
  it("package.json بلا /tmp/", () => {
    expect(read("package.json")).not.toMatch(/\/tmp\//);
  });
});

describe("س13: لون البيان يطابق viewport الفاتح", () => {
  it("manifest وlayout يستعملان #f6f9fd", () => {
    expect(read("src/app/manifest.ts")).toMatch(/theme_color: "#f6f9fd"/);
    expect(read("src/app/layout.tsx")).toMatch(/color: "#f6f9fd"/);
  });
});

describe("س15: الإعدادات المستوردة تُنظَّف", () => {
  it("قيم غير مسموحة تُستبدل بالافتراضي", () => {
    expect(sanitizePreferences({goal: "bogus", pace: "??"})).toEqual({goal: "travel", pace: "medium"});
    expect(sanitizePreferences(null)).toEqual({goal: "travel", pace: "medium"});
  });
});

describe("س29: onend لمحرك مُجهَض لا يمسح المحرك الأحدث", () => {
  it("الشرط موجود قبل المسح", () => {
    expect(read("src/lib/speech/speech-recognition.ts")).toMatch(/if \(activeEngine === engineObj\)/);
  });
});

describe("س31: شارات المستوى تستعمل دالة المستوى نفسها التي تعرضها الواجهة", () => {
  it("badges تستورد computeLevelFromXp، وxp.ts يُشتقّ منها الملخص", () => {
    expect(read("src/lib/gamification/badges.ts")).toMatch(/import \{computeLevelFromXp\}/);
    expect(read("src/lib/gamification/xp.ts")).toMatch(/computeLevelFromXp\(xp\)/);
    expect(computeLevelFromXp(0).level).toBe(1);
  });
});

describe("س33: مقارنة النطق تطوي ß/ä/ö/ü", () => {
  it("foldGermanSpelling مستعمل في المقارنة", () => {
    expect(read("src/lib/speech/scoring.ts")).toMatch(/foldGermanSpelling\(targetWord\), foldGermanSpelling\(recognizedWords\[j\]\)/);
  });
});

describe("س34: تمرين الوصل لا يعطي 100% إن وُجدت نقرات خاطئة", () => {
  it("الأزواج كلها صحيحة مع خطأ واحد: ليست نجاحاً نظيفاً ولا نقاطاً", () => {
    const exercise = {
      pairs: [{left: "Hund", right: "dog"}, {left: "Katze", right: "cat"}],
      explanation: "",
      errorType: "vocabulary",
    } as unknown as Parameters<typeof evaluateMatching>[0];
    const selected = exercise.pairs.map((p) => ({left: p.left, right: p.right}));
    const clean = evaluateMatching(exercise, selected, 0);
    const withError = evaluateMatching(exercise, selected, 1);
    expect(clean.isCorrect).toBe(true);
    expect(withError.isCorrect).toBe(false);
    expect(withError.pointsEarned).toBe(0);
  });
});

describe("س35: مفتاح يوم الخطة بالتوقيت المحلي لا UTC", () => {
  it("todayKey = localDayKey", () => {
    expect(todayKey()).toBe(localDayKey());
  });
});

describe("س36: الواجهة لا تدّعي أن مؤشر النسيان يضبط الجدولة", () => {
  it("النص يصرّح بأنه للاطلاع فقط", () => {
    expect(read("src/components/flashcards/flashcards-client.tsx")).toMatch(/للاطلاع فقط ولا يغيّر فترات المراجعة/);
  });
});

describe("س37: متوسط الجودة لا يُقرَّب (لا تضخيم)", () => {
  it("مراجعة بدقة 0.6 تضيف 3 بالضبط إلى مجموع الجودة", () => {
    const card = createCard({id: "x", de: "a", ar: "b", source: "lesson"} as never);
    const next = applyEbbinghausReview(card as never, 0.6, Date.now(), NORMAL_POLICY);
    expect(next.qualitySum - (card as {qualitySum: number}).qualitySum).toBeCloseTo(3, 10);
  });
});

describe("س38: الأخطاء الأسبوعية تُحسب من البيانات لا ثابت صفر", () => {
  it("mistakesLogged = المجاب − الصحيح", () => {
    expect(read("src/lib/review/weekly-review.ts")).toMatch(/mistakesLogged: exercisesAnswered - exercisesCorrect/);
  });
});

describe("س39: الأرقام لا تتسرب إلى نص الفراغات", () => {
  it("split بمجموعة واحدة يفصل الفراغات عن النص", () => {
    expect(read("src/components/lesson/exercises/sentence-gap.tsx")).toMatch(/split\(\/\\\{\(\\d\+\)\\\}\/\)/);
  });
});

describe("س40: الإتقان بعد فشل (انظر mastery.test.ts)", () => {
  it("الفشل يصفّر successDays في المسار التراجعي", () => {
    expect(read("src/lib/srs/ebbinghaus.ts")).toMatch(/next\.successDays = \[\];/);
  });
});

describe("بند رحلة 2: لا آليتا انتقال تلقائي في الدرس", () => {
  it("lesson-client بلا setTimeout/setInterval للانتقال", () => {
    const src = read("src/components/lesson/lesson-client.tsx");
    expect(src).not.toMatch(/setTimeout|setInterval/);
  });
});

describe("بند رحلة 4: لوحة اليوم تمرّر مستوى الدرس التالي", () => {
  it("dashboard-client يمرّر level إلى DailyDashboard", () => {
    expect(read("src/components/dashboard/dashboard-client.tsx")).toMatch(/<DailyDashboard level=\{nextLesson\?\.level\} \/>/);
  });
});
