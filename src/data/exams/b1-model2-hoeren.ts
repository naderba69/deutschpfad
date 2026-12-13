/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — استماع B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · ~40 دقيقة · 30 عنصراً (10 + 5 + 7 + 8)
 *  Teil 1: 5 إعلانات × عبارتان (Richtig/Falsch) — مقطع لكل إعلان، يُشغَّل مرتين
 *  Teil 2: 5 حوارات (صوتان: امرأة ورجل، مقطع لكل حوار) — مرة واحدة
 *  Teil 3: مقابلة مع صاحب ورشة دراجات (7 أسئلة) — مقطع واحد بصوتين — مرة واحدة
 *  Teil 4: إعلان عن متحف (8 أسئلة) — مقطعان (البنود 1–4 و5–8)، يُشغَّل كل مقطع مرتين
 *  الصوت: 13 مقطعاً مسجّلاً في `public/audio/exam-b1/m2/` (ملف لكل مقطع: `hoeren-b1-t1-1..5`، `t2-g1..g5`، `t3`، `t4-a/b`).
 *  درجات الأجزاء (33 + 17 + 23 + 27 = 100) بحسب عدد العناصر.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

/* Teil 1 — إعلانات قصيرة، مقطع لكل إعلان */
const T1_SEGMENTS = [
  "Achtung am Gleis drei: Der Regionalexpress nach Hannover fährt heute zehn Minuten später ab.",
  "Der Schalter für Fahrkarten im Bahnhof ist heute wegen Umbau geschlossen. Bitte kaufen Sie Ihr Ticket am Automaten.",
  "Liebe Fahrgäste, der Bus 14 fährt wegen einer Baustelle nicht zum Hauptbahnhof, sondern hält am Marktplatz.",
  "Der Zug nach München hat heute keinen Speisewagen. Bitte planen Sie Ihre Verpflegung selbst.",
  "Im Fundbüro am Bahnhof können Sie verlorene Gegenstände bis Freitag abholen. Am Samstag ist das Fundbüro auch geöffnet.",
];

/* Teil 2 — Gespräche، مقطع لكل حوار (صوت المرأة ثم الرجل أو العكس) */
const T2_SEGMENTS = [
  "Hast du schon die neue Wohnung gesehen? Ja, sie hat zwei Balkone und liegt direkt am Park.",
  "Wann fängt die Konferenz eigentlich an? Um halb neun, aber der Raum ist erst ab acht Uhr frei.",
  "Wenn ich Zeit hätte, würde ich im Sommer ans Meer fahren. Dann solltest du jetzt schon die Reise buchen, die Preise steigen bald.",
  "Ich habe meine Brille im Zug vergessen. Ruf doch am besten beim Fundbüro an, bevor du hinfährst.",
  "Du siehst müde aus. Hast du nicht geschlafen? Doch, aber der Nachbar hat bis drei Uhr laut Musik gehört, und ich war wach.",
];

/* Teil 3 — Interview mit einem Werkstattbesitzer (مقطع واحد يضم الأدوار الثمانية) */
const T3_SEGMENT =
  "Herr Berger, Sie haben vor zwei Jahren eine Fahrradwerkstatt eröffnet. Warum? " +
  "Ich habe lange als Ingenieur gearbeitet, aber ich habe das Fahrradfahren immer geliebt. Also habe ich gekündigt. " +
  "Und wie läuft das Geschäft? " +
  "Die ersten Monate waren schwer. Heute kommen viele Kunden, besonders Studenten, weil ich Reparaturen am gleichen Tag mache. " +
  "Was bieten Sie außer Reparaturen noch an? " +
  "Am Samstag gibt es einen Kurs, in dem man lernt, das eigene Rad selbst zu warten. Er ist aber nur für Erwachsene. " +
  "Gibt es auch Pläne für die Zukunft? " +
  "Ja, ich möchte im Frühjahr eine Filiale in der Altstadt eröffnen. Die Miete ist dort allerdings hoch, deshalb warte ich noch auf ein gutes Angebot.";

/* Teil 4 — Ansage des Museums، مقطعان */
const T4_SEGMENTS = [
  "Liebe Gäste, das Stadtmuseum ist ab Dienstag wieder geöffnet, nachdem es zwei Monate renoviert wurde. " +
    "Die neue Ausstellung über Stadtgeschichte zeigt alte Fotos aus dem Jahr 1900. Der Eintritt für Studierende kostet nur fünf Euro. " +
    "Am Mittwoch gibt es eine Führung auf Englisch um zehn Uhr.",
  "Kinder bis zwölf Jahren haben freien Eintritt, aber nur in Begleitung eines Erwachsenen. " +
    "Das Café im Erdgeschoss ist ab nächster Woche geschlossen, weil die Küche erneuert wird. " +
    "Fotos sind erlaubt, aber ohne Blitz. Für Gruppen ab zehn Personen bitte vorher telefonisch anmelden.",
];

export const B1_MODEL2_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Durchsagen am Bahnhof: richtig / falsch (5 × 2) ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Durchsagen am Bahnhof",
    titleAr: "الجزء 1 — إعلانات في المحطة",
    minutes: 6,
    points: 33,
    kind: "rf",
    introAr: "تسمع 5 إعلانات في المحطة. لكل إعلان عبارتان: حدّد Richtig أو Falsch. يُشغَّل كل إعلان مرتين.",
    allowRepeat: true,
    audioText: T1_SEGMENTS.join(" "),
    audioSegments: T1_SEGMENTS,
    statements: [
      { id: "m2b1h1-s1", de: "Der Zug nach Hannover hat Verspätung.", ar: "قطار هانوفر متأخر.", isTrue: true, whyAr: "قيل: fährt heute zehn Minuten später ab." },
      { id: "m2b1h1-s2", de: "Der Zug fährt von Gleis fünf ab.", ar: "القطار يغادر من الرصيف الخامس.", isTrue: false, whyAr: "قيل: Achtung am Gleis drei." },
      { id: "m2b1h1-s3", de: "Der Fahrkartenschalter ist geschlossen.", ar: "شباك التذاكر مغلق.", isTrue: true, whyAr: "قيل: ist heute wegen Umbau geschlossen." },
      { id: "m2b1h1-s4", de: "Man kann Tickets nur am Schalter kaufen.", ar: "التذاكر تُشترى من الشباك فقط.", isTrue: false, whyAr: "قيل: Bitte kaufen Sie Ihr Ticket am Automaten." },
      { id: "m2b1h1-s5", de: "Der Bus 14 hält am Hauptbahnhof.", ar: "الحافلة 14 تتوقف في المحطة الرئيسية.", isTrue: false, whyAr: "قيل: sondern hält am Marktplatz." },
      { id: "m2b1h1-s6", de: "Wegen einer Baustelle ändert der Bus 14 seine Haltestelle.", ar: "بسبب ورشة البناء تغيّر الحافلة 14 موقفها.", isTrue: true, whyAr: "قيل: wegen einer Baustelle ... am Marktplatz." },
      { id: "m2b1h1-s7", de: "Im Zug nach München gibt es heute ein Restaurant.", ar: "في قطار ميونيخ يوجد مطعم اليوم.", isTrue: false, whyAr: "قيل: keinen Speisewagen." },
      { id: "m2b1h1-s8", de: "Die Fahrgäste sollen Essen mitbringen.", ar: "يُطلب من الركاب إحضار الطعام.", isTrue: true, whyAr: "قيل: Bitte planen Sie Ihre Verpflegung selbst." },
      { id: "m2b1h1-s9", de: "Das Fundbüro ist am Samstag offen.", ar: "مكتب المفقودات مفتوح يوم السبت.", isTrue: true, whyAr: "قيل: Am Samstag ist das Fundbüro auch geöffnet." },
      { id: "m2b1h1-s10", de: "Verlorene Sachen kann man bis Mittwoch abholen.", ar: "يمكن استلام الأشياء المفقودة حتى الأربعاء.", isTrue: false, whyAr: "قيل: bis Freitag abholen." },
    ],
  },

  /* ═══════════ Teil 2 — Kurze Gespräche: Auswahl (5) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Kurze Gespräche",
    titleAr: "الجزء 2 — حوارات قصيرة",
    minutes: 8,
    points: 17,
    kind: "mcq",
    introAr: "تسمع 5 حوارات قصيرة. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرة واحدة.",
    audioText: T2_SEGMENTS.join(" "),
    audioSegments: T2_SEGMENTS,
    questions: [
      {
        id: "m2b1h2-q1",
        q: "Was gefällt dem Mann an der Wohnung?",
        qAr: "ما الذي يعجب الرجل في الشقة؟",
        options: ["Die Lage am Park", "Der große Garten", "Die niedrige Miete"],
        correct: 0,
        whyAr: "قيل: sie liegt direkt am Park.",
      },
      {
        id: "m2b1h2-q2",
        q: "Wann beginnt die Konferenz?",
        qAr: "متى يبدأ المؤتمر؟",
        options: ["Um acht Uhr", "Um halb neun", "Um neun Uhr"],
        correct: 1,
        whyAr: "قيل: Um halb neun، أما القاعة فمتاحة من الثامنة.",
      },
      {
        id: "m2b1h2-q3",
        q: "Was rät der Mann der Frau?",
        qAr: "ماذا ينصح الرجل المرأة؟",
        options: ["Die Reise sofort buchen", "Im Winter verreisen", "Zu Hause bleiben"],
        correct: 0,
        whyAr: "قال: solltest du jetzt schon die Reise buchen.",
      },
      {
        id: "m2b1h2-q4",
        q: "Was soll der Mann tun?",
        qAr: "ماذا ينبغي أن يفعل الرجل؟",
        options: ["Beim Fundbüro anrufen", "Einen neuen Zug nehmen", "Die Brille beim Chef abgeben"],
        correct: 0,
        whyAr: "قالت: Ruf doch am besten beim Fundbüro an.",
      },
      {
        id: "m2b1h2-q5",
        q: "Warum ist der Mann müde?",
        qAr: "لماذا الرجل متعب؟",
        options: ["Der Nachbar war laut", "Er hat zu viel gearbeitet", "Er ist krank"],
        correct: 0,
        whyAr: "قال: der Nachbar hat bis drei Uhr laut Musik gehört.",
      },
    ],
  },

  /* ═══════════ Teil 3 — Interview mit einem Werkstattbesitzer (7) ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Interview mit einem Werkstattbesitzer",
    titleAr: "الجزء 3 — مقابلة مع صاحب ورشة",
    minutes: 8,
    points: 23,
    kind: "mcq",
    introAr: "تسمع مقابلة مع صاحب ورشة دراجات. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرة واحدة.",
    audioText: T3_SEGMENT,
    audioSegments: [T3_SEGMENT],
    questions: [
      {
        id: "m2b1h3-q1",
        q: "Warum hat Herr Berger die Werkstatt eröffnet?",
        qAr: "لماذا فتح السيد برغر الورشة؟",
        options: ["Er liebt das Fahrradfahren.", "Er ist arbeitslos geworden.", "Er wollte Ingenieur bleiben."],
        correct: 0,
        whyAr: "قال: ich habe das Fahrradfahren immer geliebt.",
      },
      {
        id: "m2b1h3-q2",
        q: "Wie waren die ersten Monate?",
        qAr: "كيف كانت الشهور الأولى؟",
        options: ["Sie waren leicht.", "Sie waren schwer.", "Sie waren sehr gut."],
        correct: 1,
        whyAr: "قال: Die ersten Monate waren schwer.",
      },
      {
        id: "m2b1h3-q3",
        q: "Wer kommt besonders oft in die Werkstatt?",
        qAr: "من يأتي إلى الورشة بكثرة بوجه خاص؟",
        options: ["Studenten", "Rentner", "Lehrer"],
        correct: 0,
        whyAr: "قال: besonders Studenten.",
      },
      {
        id: "m2b1h3-q4",
        q: "Warum sind die Reparaturen beliebt?",
        qAr: "لماذا الإصلاحات محبوبة؟",
        options: ["Sie sind besonders billig.", "Sie sind am gleichen Tag fertig.", "Sie werden zu Hause gemacht."],
        correct: 1,
        whyAr: "قال: Reparaturen am gleichen Tag.",
      },
      {
        id: "m2b1h3-q5",
        q: "Was wird am Samstag angeboten?",
        qAr: "ماذا يُقدَّم يوم السبت؟",
        options: ["Einen Kurs zur Radpflege", "Eine Fahrradparty", "Einen Verkauf von Ersatzteilen"],
        correct: 0,
        whyAr: "قال: Am Samstag gibt es einen Kurs ... das eigene Rad selbst zu warten.",
      },
      {
        id: "m2b1h3-q6",
        q: "Für wen ist der Kurs?",
        qAr: "لمن هذه الدورة؟",
        options: ["Nur für Erwachsene", "Nur für Kinder", "Für Familien"],
        correct: 0,
        whyAr: "قال: Er ist aber nur für Erwachsene.",
      },
      {
        id: "m2b1h3-q7",
        q: "Was plant Herr Berger im Frühjahr?",
        qAr: "ماذا يخطط السيد برغر للربيع؟",
        options: ["Eine Filiale in der Altstadt", "Einen Umzug in eine andere Stadt", "Eine neue Werkstatt am Strand"],
        correct: 0,
        whyAr: "قال: eine Filiale in der Altstadt eröffnen.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Ansage des Museums (8) ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Ansage des Museums",
    titleAr: "الجزء 4 — إعلان المتحف",
    minutes: 10,
    points: 27,
    kind: "mcq",
    introAr: "تسمع إعلاناً من المتحف المدينة. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل كل مقطع مرتين.",
    allowRepeat: true,
    audioText: T4_SEGMENTS.join(" "),
    audioSegments: T4_SEGMENTS,
    questions: [
      {
        id: "m2b1h4-q1",
        q: "Seit wann ist das Museum wieder geöffnet?",
        qAr: "منذ متى أعيد فتح المتحف؟",
        options: ["Seit Dienstag", "Seit Montag", "Seit zwei Wochen"],
        correct: 0,
        whyAr: "قيل: ab Dienstag wieder geöffnet.",
      },
      {
        id: "m2b1h4-q2",
        q: "Was zeigt die neue Ausstellung?",
        qAr: "ماذا يعرض المعرض الجديد؟",
        options: ["Alte Fotos aus dem Jahr 1900", "Moderne Kunst aus Berlin", "Autos aus den Achtzigern"],
        correct: 0,
        whyAr: "قيل: zeigt alte Fotos aus dem Jahr 1900.",
      },
      {
        id: "m2b1h4-q3",
        q: "Wie viel kostet der Eintritt für Studierende?",
        qAr: "كم يكلّف الدخول للطلاب؟",
        options: ["Fünf Euro", "Zehn Euro", "Kostenlos"],
        correct: 0,
        whyAr: "قيل: der Eintritt für Studierende kostet nur fünf Euro.",
      },
      {
        id: "m2b1h4-q4",
        q: "Wann ist die Führung auf Englisch?",
        qAr: "متى تكون الجولة بالإنجليزية؟",
        options: ["Am Mittwoch um zehn Uhr", "Am Dienstag um zehn Uhr", "Am Mittwoch um zwölf Uhr"],
        correct: 0,
        whyAr: "قيل: Am Mittwoch gibt es eine Führung auf Englisch um zehn Uhr.",
      },
      {
        id: "m2b1h4-q5",
        q: "Wer hat freien Eintritt?",
        qAr: "من يدخل مجاناً؟",
        options: ["Kinder bis zwölf Jahren in Begleitung", "Alle Rentner mit einem Ausweis", "Gruppen ab zehn Personen"],
        correct: 0,
        whyAr: "قيل: Kinder bis zwölf Jahren haben freien Eintritt، بمرافقة شخص بالغ.",
      },
      {
        id: "m2b1h4-q6",
        q: "Warum ist das Café geschlossen?",
        qAr: "لماذا الكافيتيريا مغلقة؟",
        options: ["Die Küche wird erneuert.", "Es gibt keine Gäste mehr.", "Der Chef ist im Urlaub."],
        correct: 0,
        whyAr: "قيل: weil die Küche erneuert wird.",
      },
      {
        id: "m2b1h4-q7",
        q: "Was ist beim Fotografieren nicht erlaubt?",
        qAr: "ماذا لا يُسمح به عند التصوير؟",
        options: ["Der Blitz", "Die Fotos", "Die Ausstellung"],
        correct: 0,
        whyAr: "قيل: Fotos sind erlaubt، aber ohne Blitz.",
      },
      {
        id: "m2b1h4-q8",
        q: "Was muss eine Gruppe ab zehn Personen tun?",
        qAr: "ماذا يجب أن تفعل مجموعة من عشرة أشخاص فأكثر؟",
        options: ["Vorher telefonisch anmelden", "Eine Führung per E-Mail buchen", "Am Eingang Eintritt bezahlen"],
        correct: 0,
        whyAr: "قيل: bitte vorher telefonisch anmelden.",
      },
    ],
  },
];
