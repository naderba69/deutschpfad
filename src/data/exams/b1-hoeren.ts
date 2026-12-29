/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — استماع B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · ~40 دقيقة · 30 عنصراً (10 + 5 + 7 + 8)
 *  Teil 1: 5 نصوص قصيرة × عبارتان (Richtig/Falsch) — مقطع لكل نص، يُشغَّل مرتين
 *  Teil 2: 5 حوارات قصيرة (اختيار من 3) — مقطع لكل حوار (صوتان: امرأة ورجل)، مرة واحدة
 *  Teil 3: مقابلة إذاعية (8 أدوار بصوتين) — مقطع واحد، مرة واحدة
 *  Teil 4: إعلان عن مهرجان (8 أسئلة اختيار من 3) — مقطعان (البنود 1–4 و5–8)، يُشغَّل كل مقطع مرتين
 *  الصوت: 13 مقطعاً مسجّلاً في `public/audio/exam-b1/` (ملف لكل مقطع: `hoeren-b1-t1-1..5`، `t2-g1..g5`، `t3`، `t4-a/b`).
 *  درجات الأجزاء (33 + 17 + 23 + 27 = 100) بحسب عدد العناصر (انظر `official-points.ts`).
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

/* نصوص Teil 1 — كل نص مقطع مستقل */
const T1_SEGMENTS = [
  "Wegen Wartungsarbeiten ist der Aufzug bis Freitag außer Betrieb. Bitte benutzen Sie bis dahin die Treppe.",
  "Die Betriebsversammlung, die für Donnerstag geplant war, findet nun eine Woche später statt.",
  "Wer an dem Sprachkurs teilnehmen möchte, sollte sich bis Ende des Monats bei der Personalabteilung melden.",
  "Der Parkplatz hinter dem Gebäude wird im Sommer neu asphaltiert. In dieser Zeit dürfen dort keine Autos parken.",
  "Die Kantine bleibt am Mittwoch geschlossen, weil ein Kühlschrank ausgefallen ist. Das Mittagessen gibt es am Donnerstag wieder wie gewohnt.",
];

/* نصوص Teil 2 — حوار لكل ملف (5 ملفات)، بصوت المرأة والرجل في كل ملف */
const T2_SEGMENTS = [
  "Wenn ich mehr Zeit hätte, würde ich einen Sprachkurs machen. Warum machst du es dann nicht?",
  "Hast du gehört? Der Chef geht im Herbst in Rente. Ja, deshalb sollen wir die Projekte bis dahin abschließen.",
  "Ich habe mich für die Stelle beworben, obwohl ich noch keine Erfahrung habe. Das ist mutig!",
  "Das Hotel wurde letztes Jahr renoviert, deshalb sind die Zimmer jetzt viel moderner. Das klingt gut.",
  "Der Kurs beginnt erst im November, weil der Kursraum noch renoviert wird. Dann melde ich mich lieber im Januar an.",
];

/* نص Teil 3 — مقابلة إذاعية */
const T3_SEGMENT =
  "Frau Lang, Sie backen seit fünfzehn Jahren Brot. Wie kam es dazu? " +
  "Eigentlich wollte ich Lehrerin werden. Als mein Vater krank wurde, habe ich seine Bäckerei übernommen. Das war am Anfang nicht leicht. " +
  "Und heute? " +
  "Heute backe ich am liebsten Vollkornbrot, weil die Kunden gesünder essen möchten. Außerdem biete ich jeden Samstag einen Kurs für Kinder an. " +
  "Was lernen die Kinder dort? " +
  "Sie machen ihren eigenen Teig und dürfen ihn am Ende mit nach Hause nehmen. Viele kommen seit Jahren wieder. " +
  "Gibt es Pläne für die Zukunft? " +
  "Ich möchte nächstes Jahr einen Laden in der Nachbarstadt eröffnen, aber das muss ich mir noch gut überlegen.";

/* نصوص Teil 4 — إعلان المهرجان مقسّم إلى مقطعين (بنود 1–4 ثم 5–8)، كلٌّ ملف مستقل */
const T4_SEGMENTS = [
  "Liebe Besucherinnen und Besucher, das Stadtfest beginnt am Samstag um elf Uhr auf dem Marktplatz. " +
    "Die Musik spielt ab achtzehn Uhr auf der großen Bühne am Rathaus. Für Kinder gibt es ein Karussell und einen Zauberer, der um fünfzehn Uhr auftritt. " +
    "Der Eintritt ist frei, nur das Essen kostet etwas.",
  "Vegetarische Gerichte gibt es am Stand neben dem Brunnen. " +
    "Am Sonntag endet das Fest bereits um achtzehn Uhr, weil die Straßen dann wieder frei sein müssen. " +
    "Wer sein Fahrrad mitbringt, kann es kostenlos im Bereich am Bahnhof abstellen. " +
    "Bitte nehmen Sie Ihren Müll mit oder werfen Sie ihn in die blauen Tonnen.",
];

export const B1_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Durchsagen: richtig / falsch (5 Texte × 2) ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Durchsagen im Betrieb",
    titleAr: "الجزء 1 — إعلانات داخل الشركة",
    minutes: 8,
    points: 33,
    kind: "rf",
    introAr: "تسمع 5 إعلانات داخلية. لكل إعلان عبارتان: حدّد Richtig أو Falsch. يُشغَّل كل إعلان مرتين.",
    allowRepeat: true,
    audioText: T1_SEGMENTS.join(" "),
    audioSegments: T1_SEGMENTS,
    statements: [
      { id: "b1h1-s1", de: "Der Aufzug ist bis Freitag nicht in Betrieb.", ar: "المصعد لا يعمل حتى الجمعة.", isTrue: true, whyAr: "قيل: bis Freitag außer Betrieb." },
      { id: "b1h1-s2", de: "Die Mitarbeiter sollen den Aufzug trotzdem benutzen.", ar: "يُطلب من الموظفين استعمال المصعد رغم ذلك.", isTrue: false, whyAr: "قيل: Bitte benutzen Sie bis dahin die Treppe." },
      { id: "b1h1-s3", de: "Die Betriebsversammlung wird verschoben.", ar: "اجتماع الموظفين يُؤجَّل.", isTrue: true, whyAr: "قيل: findet nun eine Woche später statt." },
      { id: "b1h1-s4", de: "Die Betriebsversammlung findet am Donnerstag statt.", ar: "اجتماع الموظفين يُعقد يوم الخميس.", isTrue: false, whyAr: "قيل: die für Donnerstag geplant war، والآن تأجل." },
      { id: "b1h1-s5", de: "Die Anmeldung zum Sprachkurs läuft bis Monatsende.", ar: "التسجيل في الدورة اللغوية حتى نهاية الشهر.", isTrue: true, whyAr: "قيل: bis Ende des Monats bei der Personalabteilung melden." },
      { id: "b1h1-s6", de: "Man muss sich beim Chef persönlich anmelden.", ar: "يجب التسجيل لدى المدير شخصياً.", isTrue: false, whyAr: "قيل: sich bei der Personalabteilung melden، أي لدى قسم الموظفين." },
      { id: "b1h1-s7", de: "Im Sommer wird der Parkplatz erneuert.", ar: "في الصيف يُجدَّد موقف السيارات.", isTrue: true, whyAr: "قيل: wird im Sommer neu asphaltiert." },
      { id: "b1h1-s8", de: "Während der Arbeiten dürfen Autos dort parken.", ar: "أثناء الأعمال يُسمح للسيارات بالوقوف هناك.", isTrue: false, whyAr: "قيل: In dieser Zeit dürfen dort keine Autos parken." },
      { id: "b1h1-s9", de: "Die Kantine ist am Mittwoch geschlossen.", ar: "الكافتيريا مغلقة يوم الأربعاء.", isTrue: true, whyAr: "قيل: bleibt am Mittwoch geschlossen." },
      { id: "b1h1-s10", de: "Das Mittagessen fällt am Donnerstag aus.", ar: "وجبة الغداء تُلغى يوم الخميس.", isTrue: false, whyAr: "قيل: Das Mittagessen gibt es am Donnerstag wieder." },
    ],
  },

  /* ═══════════ Teil 2 — Gespräche: Auswahl (5) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Kurze Gespräche",
    titleAr: "الجزء 2 — حوارات قصيرة",
    minutes: 10,
    points: 17,
    kind: "mcq",
    introAr: "تسمع 5 حوارات قصيرة. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرة واحدة.",
    audioText: T2_SEGMENTS.join(" "),
    audioSegments: T2_SEGMENTS,
    questions: [
      {
        id: "b1h2-q1",
        q: "Was würde die Frau machen, wenn sie mehr Zeit hätte?",
        qAr: "ماذا كانت المرأة ستفعل لو كان لديها وقت أكثر؟",
        options: ["Einen Sprachkurs besuchen", "In Urlaub fahren und ausruhen", "Ein neues Auto kaufen"],
        correct: 0,
        whyAr: "قالت: würde ich einen Sprachkurs machen، وهي جملة شرطية بالـ Konjunktiv II.",
      },
      {
        id: "b1h2-q2",
        q: "Warum sollen die Projekte bis zum Herbst abgeschlossen werden?",
        qAr: "لماذا يجب إنهاء المشاريع قبل الخريف؟",
        options: ["Weil der Chef in Rente geht", "Weil ein Kunde kommt", "Weil das Büro umzieht"],
        correct: 0,
        whyAr: "قيل: deshalb sollen wir die Projekte bis dahin abschließen بسبب تقاعد المدير.",
      },
      {
        id: "b1h2-q3",
        q: "Was sagt der Mann über die Bewerbung der Frau?",
        qAr: "ماذا يقول الرجل عن تقديم المرأة على الوظيفة؟",
        options: ["Es war ein Fehler.", "Es ist mutig.", "Es ist zu spät."],
        correct: 1,
        whyAr: "قال: Das ist mutig!",
      },
      {
        id: "b1h2-q4",
        q: "Warum sind die Zimmer im Hotel moderner?",
        qAr: "لماذا الغرف في الفندق أكثر حداثة؟",
        options: ["Das Hotel wurde renoviert.", "Das Hotel ist neu gebaut.", "Das Hotel ist größer geworden."],
        correct: 0,
        whyAr: "قيل: Das Hotel wurde letztes Jahr renoviert.",
      },
      {
        id: "b1h2-q5",
        q: "Wann beginnt der Kurs, und was macht der Mann?",
        qAr: "متى يبدأ الدورة، وماذا يفعل الرجل؟",
        options: ["Im November; er meldet sich im Januar an.", "Im Januar; er meldet sich im November an.", "Im November; er meldet sich nicht an."],
        correct: 0,
        whyAr: "قيل: beginnt erst im November، وقال الرجل: melde ich mich lieber im Januar an.",
      },
    ],
  },

  /* ═══════════ Teil 3 — Radiointerview (7) ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Radiointerview",
    titleAr: "الجزء 3 — مقابلة إذاعية",
    minutes: 10,
    points: 23,
    kind: "mcq",
    introAr: "تسمع مقابلة إذاعية مع صاحبة مخبز. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرة واحدة.",
    audioText: T3_SEGMENT,
    audioSegments: [T3_SEGMENT],
    questions: [
      {
        id: "b1h3-q1",
        q: "Warum hat Frau Lang die Bäckerei übernommen?",
        qAr: "لماذا تولّت السيدة لانغ المخبز؟",
        options: ["Ihr Vater wurde krank.", "Sie wollte Lehrerin werden.", "Die Bäckerei war billig."],
        correct: 0,
        whyAr: "قالت: Als mein Vater krank wurde، أي مرض والدها فتولّت المخبز.",
      },
      {
        id: "b1h3-q2",
        q: "Welches Brot backt Frau Lang heute am liebsten?",
        qAr: "أي خبز تفضّل السيدة لانغ خبزه اليوم؟",
        options: ["Weizenbrötchen", "Vollkornbrot", "Roggenbrot"],
        correct: 1,
        whyAr: "قالت: backe ich am liebsten Vollkornbrot.",
      },
      {
        id: "b1h3-q3",
        q: "Warum wollen die Kunden Vollkornbrot?",
        qAr: "لماذا يريد الزبائن خبز الحبوب الكاملة؟",
        options: ["Es ist billiger.", "Sie essen gesünder.", "Es schmeckt süßer."],
        correct: 1,
        whyAr: "قالت: weil die Kunden gesünder essen möchten.",
      },
      {
        id: "b1h3-q4",
        q: "Was machen die Kinder im Kurs?",
        qAr: "ماذا يفعل الأطفال في الدورة؟",
        options: ["Sie machen ihren eigenen Teig.", "Sie verkaufen Brot im Laden.", "Sie lernen, wie man Kuchen verkauft."],
        correct: 0,
        whyAr: "قيل: Sie machen ihren eigenen Teig.",
      },
      {
        id: "b1h3-q5",
        q: "Was dürfen die Kinder am Ende mitnehmen?",
        qAr: "ماذا يُسمح للأطفال بأخذه معهم في النهاية؟",
        options: ["Einen Kuchen", "Den eigenen Teig", "Ein Brot vom Chef"],
        correct: 1,
        whyAr: "قيل: dürfen ihn am Ende mit nach Hause nehmen، أي العجين نفسه.",
      },
      {
        id: "b1h3-q6",
        q: "Was plant Frau Lang für die Zukunft?",
        qAr: "ماذا تخطط السيدة لانغ للمستقبل؟",
        options: ["Einen Laden in der Nachbarstadt", "Eine Reise nach Italien", "Einen Kurs für Erwachsene"],
        correct: 0,
        whyAr: "قالت: einen Laden in der Nachbarstadt eröffnen.",
      },
      {
        id: "b1h3-q7",
        q: "Wie denkt Frau Lang über den neuen Laden?",
        qAr: "كيف تفكر السيدة لانغ في المتجر الجديد؟",
        options: ["Sie ist sicher, dass sie ihn eröffnet.", "Sie muss es noch gut überlegen.", "Sie hat schon einen Vertrag."],
        correct: 1,
        whyAr: "قالت: das muss ich mir noch gut überlegen.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Ansage zum Stadtfest (8) ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Ansage zum Stadtfest",
    titleAr: "الجزء 4 — إعلان عن مهرجان المدينة",
    minutes: 12,
    points: 27,
    kind: "mcq",
    introAr: "تسمع إعلاناً عن مهرجان المدينة. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText: T4_SEGMENTS.join(" "),
    audioSegments: T4_SEGMENTS,
    questions: [
      {
        id: "b1h4-q1",
        q: "Wann beginnt das Stadtfest?",
        qAr: "متى يبدأ مهرجان المدينة؟",
        options: ["Am Samstag um elf Uhr", "Am Sonntag um elf Uhr", "Am Samstag um achtzehn Uhr"],
        correct: 0,
        whyAr: "قيل: beginnt am Samstag um elf Uhr.",
      },
      {
        id: "b1h4-q2",
        q: "Wo spielt die Musik ab achtzehn Uhr?",
        qAr: "أين تُعزف الموسيقى ابتداءً من الساعة 18؟",
        options: ["Auf dem Marktplatz am Dom", "Auf der großen Bühne am Rathaus", "Am Bahnhof neben dem Park"],
        correct: 1,
        whyAr: "قيل: auf der großen Bühne am Rathaus.",
      },
      {
        id: "b1h4-q3",
        q: "Was gibt es für die Kinder?",
        qAr: "ماذا يوجد للأطفال؟",
        options: ["Ein Karussell und einen Zauberer", "Eine Führung durch den Park", "Eine Ausstellung für Kinder"],
        correct: 0,
        whyAr: "قيل: ein Karussell und einen Zauberer.",
      },
      {
        id: "b1h4-q4",
        q: "Was kostet auf dem Fest etwas?",
        qAr: "ما الذي يكلّف مالاً في المهرجان؟",
        options: ["Der Eintritt ins Fest", "Das Essen auf dem Fest", "Das Karussell für Kinder"],
        correct: 1,
        whyAr: "قيل: Der Eintritt ist frei، أما الطعام فيُدفع ثمنه.",
      },
      {
        id: "b1h4-q5",
        q: "Wo gibt es vegetarische Gerichte?",
        qAr: "أين توجد الأطباق النباتية؟",
        options: ["Am Stand neben dem Brunnen", "Am Stand am Hauptbahnhof", "Im Festzelt am Marktplatz"],
        correct: 0,
        whyAr: "قيل: am Stand neben dem Brunnen.",
      },
      {
        id: "b1h4-q6",
        q: "Wann endet das Fest am Sonntag?",
        qAr: "متى ينتهي المهرجان يوم الأحد؟",
        options: ["Um achtzehn Uhr", "Um zwanzig Uhr", "Um zwölf Uhr"],
        correct: 0,
        whyAr: "قيل: Am Sonntag endet das Fest bereits um achtzehn Uhr.",
      },
      {
        id: "b1h4-q7",
        q: "Wo kann man das Fahrrad kostenlos abstellen?",
        qAr: "أين يمكن ركن الدراجة مجاناً؟",
        options: ["Am Marktplatz", "Am Bahnhof", "Am Rathaus"],
        correct: 1,
        whyAr: "قيل: kostenlos im Bereich am Bahnhof abstellen.",
      },
      {
        id: "b1h4-q8",
        q: "Was sollen die Besucher mit dem Müll tun?",
        qAr: "ماذا ينبغي للزوار أن يفعلوا بالنفايات؟",
        options: ["Ihn mitnehmen oder in die Tonne werfen", "Ihn auf dem Platz liegen lassen", "Ihn beim Stand abgeben"],
        correct: 0,
        whyAr: "قيل: nehmen Sie Ihren Müll mit oder werfen Sie ihn in die blauen Tonnen.",
      },
    ],
  },
];
