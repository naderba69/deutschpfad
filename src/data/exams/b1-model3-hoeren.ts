/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — استماع B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · ~40 دقيقة · 30 عنصراً (10 + 5 + 7 + 8)
 *  Teil 1: 5 إعلانات في السوبرماركت × عبارتان (Richtig/Falsch) — مقطع لكل إعلان، يُشغَّل مرتين
 *  Teil 2: 5 حوارات قصيرة (صوتان) — مقطع لكل حوار، مرة واحدة
 *  Teil 3: تقديم إذاعي عن النوم (7 أسئلة) — مقطع واحد بصوت واحد، مرة واحدة
 *  Teil 4: إعلان في المطار (8 أسئلة) — مقطعان (البنود 1–4 و5–8)، يُشغَّل كل مقطع مرتين
 *  الصوت: 13 مقطعاً مسجّلاً في `public/audio/exam-b1/m3/` (ملف لكل مقطع: `hoeren-b1-t1-1..5`، `t2-g1..g5`، `t3`، `t4-a/b`).
 *  درجات الأجزاء (33 + 17 + 23 + 27 = 100) بحسب عدد العناصر.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

/* Teil 1 — Ansagen im Supermarkt، مقطع لكل إعلان */
const T1_SEGMENTS = [
  "Liebe Kunden, an der Kasse drei gibt es heute eine Störung. Bitte nutzen Sie die Kassen eins und zwei.",
  "Die Bäckerei im Markt schließt heute bereits um achtzehn Uhr, weil der Bäcker früher Feierabend macht.",
  "Der Obst- und Gemüsestand bekommt ab Montag frische Ware aus der Region. Die Preise bleiben gleich.",
  "Wer Pfand zurückgeben möchte, kann die Flaschen ab sofort am neuen Automaten im Eingangsbereich abgeben.",
  "Heute gibt es im Markt eine Käseverkostung von zehn bis zwölf Uhr vor der Kühltheke.",
];

/* Teil 2 — Gespräche، مقطع لكل حوار (صوتان) */
const T2_SEGMENTS = [
  "Hast du am Wochenende Lust, zum See zu fahren? Gern, aber ich habe kein Auto. Kann ich mitfahren?",
  "Der Termin mit dem Arzt ist morgen um neun Uhr, oder? Nein, er wurde auf Donnerstag verschoben, um elf Uhr.",
  "Ich suche ein Geschenk für meine Schwester. Hast du eine Idee? Sie liest gern. Wie wäre es mit einem Buch über Reisen?",
  "Mein Computer funktioniert seit gestern nicht mehr. Hast du schon den Neustart probiert? Ja, habe ich. Dann rufe ich wohl den Techniker an.",
  "Wie war dein Urlaub in Spanien? Das Wetter war leider eher schlecht, aber das Essen war fantastisch.",
];

/* Teil 3 — Radiobeitrag über Schlaf (مقطع واحد، صوت واحد) */
const T3_SEGMENT =
  "Guten Tag, liebe Hörerinnen und Hörer. Heute spreche ich über Schlaf. Viele Menschen schlafen zu wenig, besonders im Winter. " +
  "Wer regelmäßig um die gleiche Zeit ins Bett geht, fühlt sich am nächsten Morgen oft besser. " +
  "Kaffee am Abend sollte man vermeiden, weil er den Schlaf stören kann. " +
  "Auch das Handy im Bett hält viele wach, weil das helle Licht den Körper täuscht. " +
  "Ein kurzer Mittagsschlaf von zwanzig Minuten kann helfen. Wer aber länger als dreißig Minuten schläft, fühlt sich danach oft müde. " +
  "Bei anhaltenden Problemen sollte man zum Arzt gehen, statt Tabletten ohne Rat zu nehmen.";

/* Teil 4 — Flughafen-Ansage، مقطعان */
const T4_SEGMENTS = [
  "Liebe Fluggäste, der Flug nach London um zwölf Uhr startet heute von Gate sieben. " +
    "Bitte melden Sie sich mindestens dreißig Minuten vor dem Abflug am Gate. " +
    "Das Gepäck darf höchstens zwanzig Kilo wiegen. Handgepäck darf höchstens acht Kilo wiegen.",
  "Bitte beachten Sie: Die Sicherheitskontrolle schließt zwanzig Minuten vor dem Abflug. " +
    "Flüssigkeiten dürfen nur in Behältern bis hundert Milliliter mitgenommen werden. " +
    "Wer Hilfe braucht, kann sich am Infoschalter in der Halle melden. " +
    "Das Café im dritten Stock ist bis zweiundzwanzig Uhr geöffnet.",
];

export const B1_MODEL3_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Ansagen im Supermarkt: richtig / falsch (5 × 2) ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Ansagen im Supermarkt",
    titleAr: "الجزء 1 — إعلانات في السوبرماركت",
    minutes: 6,
    points: 33,
    kind: "rf",
    introAr: "تسمع 5 إعلانات في السوبرماركت. لكل إعلان عبارتان: حدّد Richtig أو Falsch. يُشغَّل كل إعلان مرتين.",
    allowRepeat: true,
    audioText: T1_SEGMENTS.join(" "),
    audioSegments: T1_SEGMENTS,
    statements: [
      { id: "m3b1h1-s1", de: "Kasse drei ist heute gestört.", ar: "الصندوق الثالث معطّل اليوم.", isTrue: true, whyAr: "قيل: an der Kasse drei gibt es heute eine Störung." },
      { id: "m3b1h1-s2", de: "Alle Kassen sind heute geöffnet.", ar: "كل الصناديق مفتوحة اليوم.", isTrue: false, whyAr: "قيل: Bitte nutzen Sie die Kassen eins und zwei." },
      { id: "m3b1h1-s3", de: "Die Bäckerei schließt um achtzehn Uhr.", ar: "المخبز يُغلق الساعة 18.", isTrue: true, whyAr: "قيل: schließt heute bereits um achtzehn Uhr." },
      { id: "m3b1h1-s4", de: "Die Bäckerei ist heute den ganzen Tag geschlossen.", ar: "المخبز مغلق طوال اليوم.", isTrue: false, whyAr: "قيل: schließt ... um achtzehn Uhr، أي ليس طوال اليوم." },
      { id: "m3b1h1-s5", de: "Die Preise für Obst ändern sich ab Montag.", ar: "أسعار الفاكهة تتغير ابتداءً من الاثنين.", isTrue: false, whyAr: "قيل: Die Preise bleiben gleich." },
      { id: "m3b1h1-s6", de: "Das Obst kommt ab Montag aus der Umgebung.", ar: "الفاكهة تأتي من المنطقة ابتداءً من الاثنين.", isTrue: true, whyAr: "قيل: frische Ware aus der Region." },
      { id: "m3b1h1-s7", de: "Der Pfandautomat steht im Eingangsbereich.", ar: "آلة الرهن توجد في منطقة المدخل.", isTrue: true, whyAr: "قيل: am neuen Automaten im Eingangsbereich." },
      { id: "m3b1h1-s8", de: "Pfand kann man nur an der Kasse zurückgeben.", ar: "يمكن استرجاع الرهن عند الصندوق فقط.", isTrue: false, whyAr: "قيل: am neuen Automaten im Eingangsbereich abgeben." },
      { id: "m3b1h1-s9", de: "Die Käseverkostung findet am Vormittag statt.", ar: "تذوّق الجبن يُقام في الصباح.", isTrue: true, whyAr: "قيل: von zehn bis zwölf Uhr." },
      { id: "m3b1h1-s10", de: "Die Käseverkostung ist am Abend.", ar: "تذوّق الجبن مساءً.", isTrue: false, whyAr: "قيل: von zehn bis zwölf Uhr." },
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
        id: "m3b1h2-q1",
        q: "Was hat die Frau nicht?",
        qAr: "ماذا ليس لدى المرأة؟",
        options: ["Ein Auto", "Zeit", "Lust"],
        correct: 0,
        whyAr: "قالت: ich habe kein Auto.",
      },
      {
        id: "m3b1h2-q2",
        q: "Wann ist der Arzttermin jetzt?",
        qAr: "متى موعد الطبيب الآن؟",
        options: ["Morgen um neun Uhr", "Donnerstag um elf Uhr", "Donnerstag um neun Uhr"],
        correct: 1,
        whyAr: "قال: er wurde auf Donnerstag verschoben, um elf Uhr.",
      },
      {
        id: "m3b1h2-q3",
        q: "Was schlägt die Frau vor?",
        qAr: "ماذا تقترح المرأة؟",
        options: ["Ein Buch über Reisen", "Eine Tasche", "Einen Gutschein für Kleidung"],
        correct: 0,
        whyAr: "قالت: Wie wäre es mit einem Buch über Reisen?",
      },
      {
        id: "m3b1h2-q4",
        q: "Was hat die Frau schon gemacht?",
        qAr: "ماذا فعلت المرأة بالفعل؟",
        options: ["Den Computer neu gestartet", "Einen Techniker angerufen", "Ein neues Gerät gekauft"],
        correct: 0,
        whyAr: "قالت: Ja, habe ich، أي جرّبت إعادة التشغيل.",
      },
      {
        id: "m3b1h2-q5",
        q: "Wie war das Wetter im Urlaub?",
        qAr: "كيف كان الطقس في العطلة؟",
        options: ["Leider eher schlecht.", "Sehr schön und sonnig.", "Eher kühl und windig."],
        correct: 0,
        whyAr: "قالت: Das Wetter war leider eher schlecht.",
      },
    ],
  },

  /* ═══════════ Teil 3 — Radiobeitrag über Schlaf (7) ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Radiobeitrag über Schlaf",
    titleAr: "الجزء 3 — برنامج إذاعي عن النوم",
    minutes: 8,
    points: 23,
    kind: "mcq",
    introAr: "تسمع برنامجاً إذاعياً عن النوم. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرة واحدة.",
    audioText: T3_SEGMENT,
    audioSegments: [T3_SEGMENT],
    questions: [
      {
        id: "m3b1h3-q1",
        q: "Wann schlafen viele Menschen zu wenig?",
        qAr: "متى ينام كثير من الناس قليلاً؟",
        options: ["Besonders im Winter", "Im Sommer und im Herbst", "Am Wochenende"],
        correct: 0,
        whyAr: "قيل: Viele Menschen schlafen zu wenig, besonders im Winter.",
      },
      {
        id: "m3b1h3-q2",
        q: "Was hilft am Morgen oft?",
        qAr: "ما الذي يساعد غالباً في الصباح؟",
        options: ["Regelmäßig ins Bett gehen", "Viel Kaffee trinken", "Lange im Bett bleiben"],
        correct: 0,
        whyAr: "قيل: Wer regelmäßig um die gleiche Zeit ins Bett geht، يشعر بتحسّن.",
      },
      {
        id: "m3b1h3-q3",
        q: "Was sollte man am Abend vermeiden?",
        qAr: "ما الذي ينبغي تجنّبه مساءً؟",
        options: ["Kaffee trinken", "Sport machen", "Ein Buch lesen"],
        correct: 0,
        whyAr: "قيل: Kaffee am Abend sollte man vermeiden.",
      },
      {
        id: "m3b1h3-q4",
        q: "Warum stört das Handy im Bett?",
        qAr: "لماذا يزعج الهاتف في السرير؟",
        options: ["Das helle Licht täuscht den Körper.", "Es macht laute Geräusche.", "Es ist zu schwer zum Halten."],
        correct: 0,
        whyAr: "قيل: weil das helle Licht den Körper täuscht.",
      },
      {
        id: "m3b1h3-q5",
        q: "Wie lang sollte ein Mittagsschlaf sein?",
        qAr: "كم يجب أن تكون مدة القيلولة؟",
        options: ["Etwa zwanzig Minuten", "Etwa zwei Stunden", "Etwa eine Stunde"],
        correct: 0,
        whyAr: "قيل: Ein kurzer Mittagsschlaf von zwanzig Minuten kann helfen.",
      },
      {
        id: "m3b1h3-q6",
        q: "Was passiert bei mehr als dreißig Minuten?",
        qAr: "ماذا يحدث عند أكثر من ثلاثين دقيقة؟",
        options: ["Man fühlt sich oft müde.", "Man wird sofort wach.", "Man schläft besser."],
        correct: 0,
        whyAr: "قيل: fühlt sich danach oft müde.",
      },
      {
        id: "m3b1h3-q7",
        q: "Was rät die Sprecherin bei Problemen?",
        qAr: "ماذا تنصح المتحدثة عند المشكلات؟",
        options: ["Zum Arzt gehen", "Tabletten nehmen", "Mehr Kaffee trinken"],
        correct: 0,
        whyAr: "قيل: sollte man zum Arzt gehen، لا تناول الأدوية دون استشارة.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Flughafen-Ansage (8) ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Ansage am Flughafen",
    titleAr: "الجزء 4 — إعلان في المطار",
    minutes: 10,
    points: 27,
    kind: "mcq",
    introAr: "تسمع إعلاناً في المطار. لكل سؤال اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل كل مقطع مرتين.",
    allowRepeat: true,
    audioText: T4_SEGMENTS.join(" "),
    audioSegments: T4_SEGMENTS,
    questions: [
      {
        id: "m3b1h4-q1",
        q: "Wohin fliegt der Flug um zwölf Uhr?",
        qAr: "إلى أين تطير رحلة الساعة 12؟",
        options: ["Nach London", "Nach Paris", "Nach Wien"],
        correct: 0,
        whyAr: "قيل: der Flug nach London um zwölf Uhr.",
      },
      {
        id: "m3b1h4-q2",
        q: "Von welchem Gate startet der Flug?",
        qAr: "من أي بوابة تنطلق الرحلة؟",
        options: ["Gate sieben", "Gate zwei", "Gate elf"],
        correct: 0,
        whyAr: "قيل: startet heute von Gate sieben.",
      },
      {
        id: "m3b1h4-q3",
        q: "Wann sollte man am Gate sein?",
        qAr: "متى ينبغي أن يكون المسافر عند البوابة؟",
        options: ["Dreißig Minuten vor dem Abflug", "Zwei Stunden vor dem Abflug", "Beim Start des Fluges"],
        correct: 0,
        whyAr: "قيل: mindestens dreißig Minuten vor dem Abflug am Gate.",
      },
      {
        id: "m3b1h4-q4",
        q: "Wie viel darf das Handgepäck höchstens wiegen?",
        qAr: "ما أقصى وزن للحقيبة اليدوية؟",
        options: ["Acht Kilo", "Zwanzig Kilo", "Zehn Kilo"],
        correct: 0,
        whyAr: "قيل: Handgepäck darf höchstens acht Kilo wiegen.",
      },
      {
        id: "m3b1h4-q5",
        q: "Wann schließt die Sicherheitskontrolle?",
        qAr: "متى تُغلق نقطة التفتيش الأمني؟",
        options: ["Zwanzig Minuten vor dem Abflug", "Eine Stunde vor dem Abflug", "Beim Abflug"],
        correct: 0,
        whyAr: "قيل: schließt zwanzig Minuten vor dem Abflug.",
      },
      {
        id: "m3b1h4-q6",
        q: "Wie viel Flüssigkeit ist erlaubt?",
        qAr: "كم من السوائل مسموح بها؟",
        options: ["Bis hundert Milliliter", "Bis einen Liter", "Bis fünfzig Milliliter"],
        correct: 0,
        whyAr: "قيل: in Behältern bis hundert Milliliter.",
      },
      {
        id: "m3b1h4-q7",
        q: "Wo bekommt man Hilfe?",
        qAr: "أين يمكن الحصول على المساعدة؟",
        options: ["Am Infoschalter in der Halle", "Am Gate sieben", "Im Café im dritten Stock"],
        correct: 0,
        whyAr: "قيل: kann sich am Infoschalter in der Halle melden.",
      },
      {
        id: "m3b1h4-q8",
        q: "Bis wann ist das Café geöffnet?",
        qAr: "حتى متى الكافيتيريا مفتوحة؟",
        options: ["Bis zweiundzwanzig Uhr", "Bis einundzwanzig Uhr", "Bis dreiundzwanzig Uhr"],
        correct: 0,
        whyAr: "قيل: ist bis zweiundzwanzig Uhr geöffnet.",
      },
    ],
  },
];
