/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — استماع A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5)
 *  الصوت: 8 ملفات مسجّلة في `public/audio/exam-a2/m2/`: الجزء 1 والجزء 2 والجزء 4 ملف لكل جزء،
 *  والجزء 3 خمسة ملفات (محادثة لكل ملف، `hoeren-a2-t3-g1..g5`). الجزء 2 والجزء 3 بصوتين: `voice-36` للمرأة و`voice-37` للرجل، مقطع لكل دور.
 *  والنطق الآلي في المتصفح احتياط معلَن عند غياب أي ملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A2_MODEL2_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Kurze Texte: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Durchsagen",
    titleAr: "الجزء 1 — إعلانات",
    minutes: 8,
    points: 25,
    kind: "mcq",
    introAr: "تسمع 5 إعلانات قصيرة. لكل إعلان سؤال: اختر a أو b أو c. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Der Zug nach Hamburg hat heute zwanzig Minuten Verspätung. Er fährt von Gleis sieben. " +
      "Die Bäckerei am Bahnhof hat ab Montag bis acht Uhr geöffnet. " +
      "Das Fundbüro finden Sie neben dem Ausgang Süd. " +
      "Liebe Kundinnen und Kunden, die Kasse Nummer drei ist heute geschlossen. Bitte nutzen Sie die anderen Kassen. " +
      "Achtung: Die Straßenbahn Linie vier fährt heute nur bis zum Hauptbahnhof.",
    audioSegments: [
      "Der Zug nach Hamburg hat heute zwanzig Minuten Verspätung. Er fährt von Gleis sieben. " +
        "Die Bäckerei am Bahnhof hat ab Montag bis acht Uhr geöffnet. " +
        "Das Fundbüro finden Sie neben dem Ausgang Süd. " +
        "Liebe Kundinnen und Kunden, die Kasse Nummer drei ist heute geschlossen. Bitte nutzen Sie die anderen Kassen. " +
        "Achtung: Die Straßenbahn Linie vier fährt heute nur bis zum Hauptbahnhof.",
    ],
    questions: [
      {
        id: "m2h1-q1",
        q: "Was ist mit dem Zug nach Hamburg?",
        qAr: "ماذا عن القطار المتجه إلى هامبورغ؟",
        options: ["Er fällt aus.", "Er hat Verspätung.", "Er fährt früher."],
        correct: 1,
        whyAr: "قيل: Der Zug nach Hamburg hat zwanzig Minuten Verspätung.",
      },
      {
        id: "m2h1-q2",
        q: "Wann ist die Bäckerei geöffnet?",
        qAr: "متى يكون المخبز مفتوحاً؟",
        options: ["Bis acht Uhr", "Bis zwanzig Uhr", "Den ganzen Tag"],
        correct: 0,
        whyAr: "قيل: hat ab Montag bis acht Uhr geöffnet.",
      },
      {
        id: "m2h1-q3",
        q: "Wo ist das Fundbüro?",
        qAr: "أين مكتب المفقودات؟",
        options: ["Neben dem Ausgang Nord", "Neben dem Ausgang Süd", "Am Gleis sieben"],
        correct: 1,
        whyAr: "قيل: Das Fundbüro finden Sie neben dem Ausgang Süd.",
      },
      {
        id: "m2h1-q4",
        q: "Welche Kasse ist geschlossen?",
        qAr: "أي صندوق مغلق؟",
        options: ["Kasse eins", "Kasse zwei", "Kasse drei"],
        correct: 2,
        whyAr: "قيل: die Kasse Nummer drei ist heute geschlossen.",
      },
      {
        id: "m2h1-q5",
        q: "Wohin fährt die Straßenbahn Linie vier?",
        qAr: "إلى أين تسير الترام رقم أربعة؟",
        options: ["Bis zum Hauptbahnhof", "Bis zum Stadtpark", "Bis zum Flughafen"],
        correct: 0,
        whyAr: "قيل: fährt heute nur bis zum Hauptbahnhof.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Gespräch: Tage ↔ Aktivitäten (a–i) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Gespräch über Pläne",
    titleAr: "الجزء 2 — حوار عن الخطط",
    minutes: 6,
    points: 25,
    kind: "zuordnung",
    introAr:
      "تسمع محادثة عن خطط الأسبوع. ماذا يفعل الرجل والمرأة في كل يوم؟ اختر لكل يوم نشاطاً من a إلى i. كل نشاط يُستخدم مرة واحدة فقط. يُشغَّل الجزء مرة واحدة.",
    allowRepeat: false,
    audioText:
      "Kommst du am Montag mit ins Museum? Am Montag muss ich zum Zahnarzt, am Dienstag habe ich Zeit. Gut, dann am Dienstag. " +
      "Am Mittwoch besuche ich meine Großeltern. Ich lerne am Donnerstag für die Prüfung. " +
      "Und am Freitag spielen wir Fußball, kommst du mit? Gerne!",
    audioSegments: [
      "Kommst du am Montag mit ins Museum? Am Montag muss ich zum Zahnarzt, am Dienstag habe ich Zeit. Gut, dann am Dienstag. " +
        "Am Mittwoch besuche ich meine Großeltern. Ich lerne am Donnerstag für die Prüfung. " +
        "Und am Freitag spielen wir Fußball, kommst du mit? Gerne!",
    ],
    categories: [
      { id: "a", image: "/images/exam-a2/m2/t2-a.jpg", de: "Sie joggen im Park.", ar: "يركضان في الحديقة." },
      { id: "b", image: "/images/exam-a2/m2/t2-b.jpg", de: "Sie gehen zum Zahnarzt.", ar: "يذهب إلى طبيب الأسنان." },
      { id: "c", image: "/images/exam-a2/m2/t2-c.jpg", de: "Sie kaufen Blumen.", ar: "يشتريان الزهور." },
      { id: "d", image: "/images/exam-a2/m2/t2-d.jpg", de: "Sie besuchen die Großeltern.", ar: "يزور الأجداد." },
      { id: "e", image: "/images/exam-a2/m2/t2-e.jpg", de: "Sie gehen ins Museum.", ar: "يذهبان إلى المتحف." },
      { id: "f", image: "/images/exam-a2/m2/t2-f.jpg", de: "Sie spielen Fußball.", ar: "يلعبان كرة القدم." },
      { id: "g", image: "/images/exam-a2/m2/t2-g.jpg", de: "Sie lernen für die Prüfung.", ar: "تتعلم للامتحان." },
      { id: "h", image: "/images/exam-a2/m2/t2-h.jpg", de: "Sie malen ein Bild.", ar: "يرسم لوحة." },
      { id: "i", image: "/images/exam-a2/m2/t2-i.jpg", de: "Sie fahren nach Berlin.", ar: "يسافران إلى برلين." },
    ],
    items: [
      { id: "m2h2-i1", de: "Montag", ar: "الاثنين", categoryId: "b" },
      { id: "m2h2-i2", de: "Dienstag", ar: "الثلاثاء", categoryId: "e" },
      { id: "m2h2-i3", de: "Mittwoch", ar: "الأربعاء", categoryId: "d" },
      { id: "m2h2-i4", de: "Donnerstag", ar: "الخميس", categoryId: "g" },
      { id: "m2h2-i5", de: "Freitag", ar: "الجمعة", categoryId: "f" },
    ],
  },

  /* ═══════════ Teil 3 — Kurze Gespräche: a / b / c ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Kurze Gespräche",
    titleAr: "الجزء 3 — محادثات قصيرة",
    minutes: 6,
    points: 25,
    kind: "mcq",
    introAr: "تسمع 5 محادثات قصيرة. لكل محادثة سؤال: اختر a أو b أو c. يُشغَّل الجزء مرة واحدة.",
    allowRepeat: false,
    audioText:
      "Hallo, ich möchte eine Fahrkarte nach Köln. Einfach oder hin und zurück? Hin und zurück, bitte. " +
      "Kommst du heute Abend zum Essen? Ich würde gern, aber ich muss um acht noch arbeiten. " +
      "Ich habe leider meinen Schlüssel verloren. Können Sie mir helfen? Gehen Sie zum Hausmeister, der sitzt im Erdgeschoss. " +
      "Wann fährt der nächste Bus zum Stadion? In zehn Minuten, an Gleis zwei. " +
      "Der Kurs fängt um neun an, aber wir haben einen neuen Raum. Er ist im dritten Stock, Raum 312.",
    audioSegments: [
      "Hallo, ich möchte eine Fahrkarte nach Köln. Einfach oder hin und zurück? Hin und zurück, bitte.",
      "Kommst du heute Abend zum Essen? Ich würde gern, aber ich muss um acht noch arbeiten.",
      "Ich habe leider meinen Schlüssel verloren. Können Sie mir helfen? Gehen Sie zum Hausmeister, der sitzt im Erdgeschoss.",
      "Wann fährt der nächste Bus zum Stadion? In zehn Minuten, an Gleis zwei.",
      "Der Kurs fängt um neun an, aber wir haben einen neuen Raum. Er ist im dritten Stock, Raum 312.",
    ],
    questions: [
      {
        id: "m2h3-q1",
        q: "Welche Fahrkarte möchte die Person?",
        qAr: "أي تذكرة تريد الشخص؟",
        options: ["Einfach nach Köln", "Hin und zurück nach Köln", "Hin und zurück nach Berlin"],
        optionImages: ["/images/exam-a2/m2/t3-q1-0.jpg", "/images/exam-a2/m2/t3-q1-1.jpg", "/images/exam-a2/m2/t3-q1-2.jpg"],
        correct: 1,
        whyAr: "قال: Hin und zurück, bitte.",
      },
      {
        id: "m2h3-q2",
        q: "Warum kann die Person nicht sofort kommen?",
        qAr: "لماذا لا يستطيع الشخص الحضور فوراً؟",
        options: ["Sie ist krank.", "Sie muss noch arbeiten.", "Sie hat keine Lust."],
        optionImages: ["/images/exam-a2/m2/t3-q2-0.jpg", "/images/exam-a2/m2/t3-q2-1.jpg", "/images/exam-a2/m2/t3-q2-2.jpg"],
        correct: 1,
        whyAr: "قالت: ich muss um acht noch arbeiten.",
      },
      {
        id: "m2h3-q3",
        q: "Wo bekommt die Person Hilfe?",
        qAr: "أين يحصل الشخص على المساعدة؟",
        options: ["Beim Hausmeister", "Bei der Polizei", "Im Supermarkt"],
        optionImages: ["/images/exam-a2/m2/t3-q3-0.jpg", "/images/exam-a2/m2/t3-q3-1.jpg", "/images/exam-a2/m2/t3-q3-2.jpg"],
        correct: 0,
        whyAr: "قيل: Gehen Sie zum Hausmeister, der sitzt im Erdgeschoss.",
      },
      {
        id: "m2h3-q4",
        q: "Wann fährt der Bus?",
        qAr: "متى تنطلق الحافلة؟",
        options: ["In zehn Minuten", "In einer Stunde", "Um zwölf Uhr"],
        optionImages: ["/images/exam-a2/m2/t3-q4-0.jpg", "/images/exam-a2/m2/t3-q4-1.jpg", "/images/exam-a2/m2/t3-q4-2.jpg"],
        correct: 0,
        whyAr: "قيل: In zehn Minuten, an Gleis zwei.",
      },
      {
        id: "m2h3-q5",
        q: "Wo ist der Kurs?",
        qAr: "أين الدورة؟",
        options: ["Im ersten Stock", "Im dritten Stock", "Im Keller"],
        optionImages: ["/images/exam-a2/m2/t3-q5-0.jpg", "/images/exam-a2/m2/t3-q5-1.jpg", "/images/exam-a2/m2/t3-q5-2.jpg"],
        correct: 1,
        whyAr: "قيل: Er ist im dritten Stock, Raum 312.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Interview: Richtig / Falsch (Ja / Nein) ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Interview",
    titleAr: "الجزء 4 — مقابلة",
    minutes: 6,
    points: 25,
    kind: "rf",
    introAr: "تسمع مقابلة مع مسؤولة في المكتبة. لكل عبارة حدّد Richtig (ja) أو Falsch (nein). يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Frau Schulz, die Stadtbibliothek ist seit einem Monat geöffnet. Ja, und wir haben schon viele neue Besucher. " +
      "Ist die Bibliothek am Wochenende auch offen? Am Samstag von zehn bis achtzehn Uhr, am Sonntag bleibt sie geschlossen. " +
      "Und kann man dort Computer benutzen? Ja, aber nur eine Stunde pro Tag. Man braucht dafür keinen Ausweis. " +
      "Und die Bücher? Man kann bis zu zehn Bücher gleichzeitig ausleihen, für vier Wochen.",
    audioSegments: [
      "Frau Schulz, die Stadtbibliothek ist seit einem Monat geöffnet. Ja, und wir haben schon viele neue Besucher. " +
        "Ist die Bibliothek am Wochenende auch offen? Am Samstag von zehn bis achtzehn Uhr, am Sonntag bleibt sie geschlossen. " +
        "Und kann man dort Computer benutzen? Ja, aber nur eine Stunde pro Tag. Man braucht dafür keinen Ausweis. " +
        "Und die Bücher? Man kann bis zu zehn Bücher gleichzeitig ausleihen, für vier Wochen.",
    ],
    statements: [
      {
        id: "m2h4-s1",
        de: "Die Bibliothek ist seit einem Monat geöffnet.",
        ar: "المكتبة مفتوحة منذ شهر.",
        isTrue: true,
        whyAr: "قالت: die Stadtbibliothek ist seit einem Monat geöffnet.",
      },
      {
        id: "m2h4-s2",
        de: "Die Bibliothek ist am Sonntag geöffnet.",
        ar: "المكتبة مفتوحة يوم الأحد.",
        isTrue: false,
        whyAr: "قالت: am Sonntag bleibt sie geschlossen.",
      },
      {
        id: "m2h4-s3",
        de: "Man braucht einen Ausweis für den Computer.",
        ar: "يحتاج المرء إلى بطاقة هوية للحاسوب.",
        isTrue: false,
        whyAr: "قالت: Man braucht dafür keinen Ausweis.",
      },
      {
        id: "m2h4-s4",
        de: "Man kann eine Stunde pro Tag am Computer arbeiten.",
        ar: "يمكن العمل على الحاسوب ساعة واحدة في اليوم.",
        isTrue: true,
        whyAr: "قالت: aber nur eine Stunde pro Tag.",
      },
      {
        id: "m2h4-s5",
        de: "Man kann höchstens fünf Bücher ausleihen.",
        ar: "يمكن استعارة خمسة كتب كحد أقصى.",
        isTrue: false,
        whyAr: "قالت: bis zu zehn Bücher gleichzeitig ausleihen.",
      },
    ],
  },
];
