/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — استماع A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5)
 *  الصوت: 8 ملفات مسجّلة في `public/audio/exam-a2/m3/`: الجزء 1 والجزء 2 والجزء 4 ملف لكل جزء،
 *  والجزء 3 خمسة ملفات (محادثة لكل ملف، `hoeren-a2-t3-g1..g5`). الجزء 2 والجزء 3 بصوتين: `voice-36` للمرأة و`voice-37` للرجل، مقطع لكل دور.
 *  والنطق الآلي في المتصفح احتياط معلَن عند غياب أي ملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A2_MODEL3_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Kurze Texte: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Meldungen",
    titleAr: "الجزء 1 — رسائل قصيرة",
    minutes: 8,
    points: 25,
    kind: "mcq",
    introAr: "تسمع 5 رسائل قصيرة. لكل رسالة سؤال: اختر a أو b أو c. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Verkehrsmeldung: Auf der A3 Richtung Frankfurt gibt es einen Stau von acht Kilometern. Ortskundige fahren bitte über die Bundesstraße acht. " +
      "Anrufbeantworter: Guten Tag, hier ist Lingua. Ihr Kurs am Montag fällt leider aus. Der Kurs beginnt am Mittwoch um achtzehn Uhr in Raum drei. " +
      "Bitte beachten Sie: Die Stadtbibliothek ist am ersten Montag im Monat geschlossen. " +
      "Wir haben heute ein Sonderangebot: Alle Brötchen kosten heute nur zwanzig Cent. " +
      "Achtung, der Zug nach Berlin hat heute keinen Halt in Leipzig, er fährt direkt durch.",
    audioSegments: [
      "Verkehrsmeldung: Auf der A3 Richtung Frankfurt gibt es einen Stau von acht Kilometern. Ortskundige fahren bitte über die Bundesstraße acht. " +
        "Anrufbeantworter: Guten Tag, hier ist Lingua. Ihr Kurs am Montag fällt leider aus. Der Kurs beginnt am Mittwoch um achtzehn Uhr in Raum drei. " +
        "Bitte beachten Sie: Die Stadtbibliothek ist am ersten Montag im Monat geschlossen. " +
        "Wir haben heute ein Sonderangebot: Alle Brötchen kosten heute nur zwanzig Cent. " +
        "Achtung, der Zug nach Berlin hat heute keinen Halt in Leipzig, er fährt direkt durch.",
    ],
    questions: [
      {
        id: "m3h1-q1",
        q: "Wie lang ist der Stau?",
        qAr: "كم طول الازدحام؟",
        options: ["Acht Kilometer", "Achtzehn Kilometer", "Drei Kilometer"],
        correct: 0,
        whyAr: "قيل: einen Stau von acht Kilometern.",
      },
      {
        id: "m3h1-q2",
        q: "Wann findet der Kurs wieder statt?",
        qAr: "متى تُقام الدورة من جديد؟",
        options: ["Am Montag", "Am Mittwoch", "Am Freitag"],
        correct: 1,
        whyAr: "قيل: Der Kurs beginnt am Mittwoch um achtzehn Uhr.",
      },
      {
        id: "m3h1-q3",
        q: "Wann ist die Bibliothek geschlossen?",
        qAr: "متى تكون المكتبة مغلقة؟",
        options: ["Am ersten Montag im Monat", "Am ersten Freitag im Monat", "Jeden Samstag"],
        correct: 0,
        whyAr: "قيل: am ersten Montag im Monat geschlossen.",
      },
      {
        id: "m3h1-q4",
        q: "Was kostet ein Brötchen heute?",
        qAr: "كم يكلف الخبز الصغير اليوم؟",
        options: ["Zwanzig Cent", "Zwei Euro", "Fünfzig Cent"],
        correct: 0,
        whyAr: "قيل: alle Brötchen kosten heute nur zwanzig Cent.",
      },
      {
        id: "m3h1-q5",
        q: "Hält der Zug in Leipzig?",
        qAr: "هل يتوقف القطار في لايبزيغ؟",
        options: ["Ja, er hält dort ganz normal.", "Nein, er fährt direkt durch.", "Nur am frühen Morgen, sonst nicht."],
        correct: 1,
        whyAr: "قيل: keinen Halt in Leipzig, er fährt direkt durch.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Gespräch: Tage ↔ Aktivitäten (a–i) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Gespräch über das Wochenende",
    titleAr: "الجزء 2 — حوار عن عطلة الأسبوع",
    minutes: 6,
    points: 25,
    kind: "zuordnung",
    introAr:
      "تسمع محادثة عن خطط العائلة. ماذا يفعلان في كل يوم؟ اختر لكل يوم نشاطاً من a إلى i. كل نشاط يُستخدم مرة واحدة فقط. يُشغَّل الجزء مرة واحدة.",
    allowRepeat: false,
    audioText:
      "Was machen wir am Wochenende? Am Samstag wollen wir wandern gehen, das Wetter ist gut. Am Sonntag könnten wir grillen. Gute Idee! " +
      "Am Montag gehe ich zum Friseur. Am Mittwoch repariere ich das Fahrrad. Und am Freitag backen wir einen Kuchen für Oma.",
    audioSegments: [
      "Was machen wir am Wochenende? Am Samstag wollen wir wandern gehen, das Wetter ist gut. Am Sonntag könnten wir grillen. Gute Idee! " +
        "Am Montag gehe ich zum Friseur. Am Mittwoch repariere ich das Fahrrad. Und am Freitag backen wir einen Kuchen für Oma.",
    ],
    categories: [
      { id: "a", image: "/images/exam-a2/m3/t2-a.jpg", de: "Sie besuchen eine Ausstellung.", ar: "يزوران معرضاً." },
      { id: "b", image: "/images/exam-a2/m3/t2-b.jpg", de: "Sie machen eine Wanderung.", ar: "يقومان بنزهة مشي." },
      { id: "c", image: "/images/exam-a2/m3/t2-c.jpg", de: "Sie gehen zum Friseur.", ar: "تذهب إلى الحلاق." },
      { id: "d", image: "/images/exam-a2/m3/t2-d.jpg", de: "Sie backen einen Kuchen.", ar: "يخبزان كعكة." },
      { id: "e", image: "/images/exam-a2/m3/t2-e.jpg", de: "Sie fahren ans Meer.", ar: "يسافران إلى البحر." },
      { id: "f", image: "/images/exam-a2/m3/t2-f.jpg", de: "Sie gehen in die Sauna.", ar: "يذهبان إلى الساونا." },
      { id: "g", image: "/images/exam-a2/m3/t2-g.jpg", de: "Sie reparieren das Fahrrad.", ar: "يصلح الدراجة." },
      { id: "h", image: "/images/exam-a2/m3/t2-h.jpg", de: "Sie kaufen ein neues Sofa.", ar: "يشتريان أريكة جديدة." },
      { id: "i", image: "/images/exam-a2/m3/t2-i.jpg", de: "Sie grillen zusammen.", ar: "يشويان معاً." },
    ],
    items: [
      { id: "m3h2-i1", de: "Montag", ar: "الاثنين", categoryId: "c" },
      { id: "m3h2-i2", de: "Mittwoch", ar: "الأربعاء", categoryId: "g" },
      { id: "m3h2-i3", de: "Freitag", ar: "الجمعة", categoryId: "d" },
      { id: "m3h2-i4", de: "Samstag", ar: "السبت", categoryId: "b" },
      { id: "m3h2-i5", de: "Sonntag", ar: "الأحد", categoryId: "i" },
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
      "Wie war dein Urlaub? Super, wir waren drei Wochen am Meer. " +
      "Kannst du mir bei den Hausaufgaben helfen? Ja, gern, nach dem Mittagessen. " +
      "Entschuldigung, ist hier noch frei? Ja, bitte setzen Sie sich. " +
      "Ich habe am Dienstag um vierzehn Uhr einen Arzttermin. Kannst du mich begleiten? " +
      "Wir brauchen noch Eier und Milch für den Kuchen. Ich kaufe das im Supermarkt.",
    audioSegments: [
      "Wie war dein Urlaub? Super, wir waren drei Wochen am Meer.",
      "Kannst du mir bei den Hausaufgaben helfen? Ja, gern, nach dem Mittagessen.",
      "Entschuldigung, ist hier noch frei? Ja, bitte setzen Sie sich.",
      "Ich habe am Dienstag um vierzehn Uhr einen Arzttermin. Kannst du mich begleiten?",
      "Wir brauchen noch Eier und Milch für den Kuchen. Ich kaufe das im Supermarkt.",
    ],
    questions: [
      {
        id: "m3h3-q1",
        q: "Wo war die Person im Urlaub?",
        qAr: "أين كان الشخص في العطلة؟",
        options: ["In den Bergen und Wäldern", "Am Meer, drei Wochen lang", "In der Stadt bei Freunden"],
        optionImages: ["/images/exam-a2/m3/t3-q1-0.jpg", "/images/exam-a2/m3/t3-q1-1.jpg", "/images/exam-a2/m3/t3-q1-2.jpg"],
        correct: 1,
        whyAr: "قال: wir waren drei Wochen am Meer.",
      },
      {
        id: "m3h3-q2",
        q: "Wobei soll die Person helfen?",
        qAr: "في ماذا يجب أن يساعد الشخص؟",
        options: ["Beim Kochen am Abend", "Bei den Hausaufgaben", "Beim Einkaufen im Laden"],
        optionImages: ["/images/exam-a2/m3/t3-q2-0.jpg", "/images/exam-a2/m3/t3-q2-1.jpg", "/images/exam-a2/m3/t3-q2-2.jpg"],
        correct: 1,
        whyAr: "قيل: Kannst du mir bei den Hausaufgaben helfen?",
      },
      {
        id: "m3h3-q3",
        q: "Was fragt die Person?",
        qAr: "ماذا يسأل الشخص؟",
        options: ["Ob der Platz frei ist", "Wie spät es ist", "Wo der Bahnhof ist"],
        optionImages: ["/images/exam-a2/m3/t3-q3-0.jpg", "/images/exam-a2/m3/t3-q3-1.jpg", "/images/exam-a2/m3/t3-q3-2.jpg"],
        correct: 0,
        whyAr: "قيل: ist hier noch frei?",
      },
      {
        id: "m3h3-q4",
        q: "Wann ist der Arzttermin?",
        qAr: "متى موعد الطبيب؟",
        options: ["Am Dienstag um vierzehn Uhr", "Am Donnerstag um acht Uhr", "Am Montag um zehn Uhr"],
        optionImages: ["/images/exam-a2/m3/t3-q4-0.jpg", "/images/exam-a2/m3/t3-q4-1.jpg", "/images/exam-a2/m3/t3-q4-2.jpg"],
        correct: 0,
        whyAr: "قيل: Ich habe am Dienstag um vierzehn Uhr einen Arzttermin.",
      },
      {
        id: "m3h3-q5",
        q: "Was kauft die Person?",
        qAr: "ماذا يشتري الشخص؟",
        options: ["Eier und Milch", "Brot und Butter", "Fleisch und Fisch"],
        optionImages: ["/images/exam-a2/m3/t3-q5-0.jpg", "/images/exam-a2/m3/t3-q5-1.jpg", "/images/exam-a2/m3/t3-q5-2.jpg"],
        correct: 0,
        whyAr: "قيل: Wir brauchen noch Eier und Milch für den Kuchen.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Interview: Richtig / Falsch (Ja / Nein) ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Interview mit einem Pendler",
    titleAr: "الجزء 4 — مقابلة مع شخص يتنقل يومياً",
    minutes: 6,
    points: 25,
    kind: "rf",
    introAr: "تسمع مقابلة مع رجل يركب الدراجة إلى عمله. لكل عبارة حدّد Richtig (ja) أو Falsch (nein). يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Herr Lang, Sie fahren jeden Tag mit dem Rad zur Arbeit. Ja, seit fünf Jahren. " +
      "Wie lange brauchen Sie? Etwa dreißig Minuten, mit dem Auto wäre ich nicht schneller. " +
      "Gibt es genug Radwege? Ja, aber leider fehlt der Weg am Fluss. " +
      "Was würden Sie sich wünschen? Mehr Fahrradstellplätze am Bahnhof. Im Moment ist kaum ein Platz frei.",
    audioSegments: [
      "Herr Lang, Sie fahren jeden Tag mit dem Rad zur Arbeit. Ja, seit fünf Jahren. " +
        "Wie lange brauchen Sie? Etwa dreißig Minuten, mit dem Auto wäre ich nicht schneller. " +
        "Gibt es genug Radwege? Ja, aber leider fehlt der Weg am Fluss. " +
        "Was würden Sie sich wünschen? Mehr Fahrradstellplätze am Bahnhof. Im Moment ist kaum ein Platz frei.",
    ],
    statements: [
      {
        id: "m3h4-s1",
        de: "Herr Lang fährt seit fünf Jahren mit dem Rad zur Arbeit.",
        ar: "السيد لانغ يركب الدراجة إلى عمله منذ خمس سنوات.",
        isTrue: true,
        whyAr: "قال: Ja, seit fünf Jahren.",
      },
      {
        id: "m3h4-s2",
        de: "Mit dem Auto wäre er schneller.",
        ar: "بالسيارة سيكون أسرع.",
        isTrue: false,
        whyAr: "قال: mit dem Auto wäre ich nicht schneller.",
      },
      {
        id: "m3h4-s3",
        de: "Der Radweg am Fluss ist fertig.",
        ar: "طريق الدراجات على النهر منتهٍ.",
        isTrue: false,
        whyAr: "قال: aber leider fehlt der Weg am Fluss.",
      },
      {
        id: "m3h4-s4",
        de: "Herr Lang braucht etwa dreißig Minuten zur Arbeit.",
        ar: "السيد لانغ يحتاج إلى نحو ثلاثين دقيقة للوصول إلى عمله.",
        isTrue: true,
        whyAr: "قال: Etwa dreißig Minuten.",
      },
      {
        id: "m3h4-s5",
        de: "Am Bahnhof gibt es genug Fahrradstellplätze.",
        ar: "يوجد في المحطة مواقف دراجات كافية.",
        isTrue: false,
        whyAr: "قال: Im Moment ist kaum ein Platz frei.",
      },
    ],
  },
];
