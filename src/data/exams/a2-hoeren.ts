/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (1) — استماع A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Hören: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5) — العدد الرسمي
 *  Teil 1: 5 نصوص قصيرة a/b/c · Teil 2: 5 أيام ↔ أنشطة (a–i) · Teil 3: 5 محادثات a/b/c
 *  Teil 4: مقابلة، 5 عبارات Richtig/Falsch (Ja/Nein).
 *  الصوت: 8 ملفات مسجّلة في `public/audio/exam-a2/`: الجزء 1 والجزء 2 والجزء 4 ملف لكل جزء،
 *  والجزء 3 خمسة ملفات (محادثة لكل ملف، `hoeren-a2-t3-g1..g5`). الجزء 2 والجزء 3 بصوتين: `voice-36` للمرأة و`voice-37` للرجل، مقطع لكل دور.
 *  والنطق الآلي في المتصفح احتياط معلَن عند غياب أي ملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A2_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — Kurze Texte: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Kurze Texte",
    titleAr: "الجزء 1 — نصوص قصيرة",
    minutes: 8,
    points: 25,
    kind: "mcq",
    introAr: "تسمع 5 نصوص قصيرة. لكل نص سؤال: اختر a أو b أو c. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Achtung! Der Parkplatz vor dem Rathaus ist heute wegen eines Festes gesperrt. Sie können am Bahnhof parken. " +
      "Sabine, vergiss bitte nicht die Blumen für Mama. Ich brauche sie heute Abend. " +
      "Hallo Herr Krüger, das Treffen findet heute nicht im Büro statt, sondern im Hotel Leopold, Zimmer zwölf. " +
      "Der Wetterbericht für Sonntag: Am Sonntag bleibt es im Norden trocken. Im Süden dagegen regnet es den ganzen Tag. " +
      "Liebe Hörerinnen und Hörer, rufen Sie jetzt an und sagen Sie uns den Namen des Sängers. Dann gewinnen Sie zwei Konzertkarten.",
    audioSegments: [
      "Achtung! Der Parkplatz vor dem Rathaus ist heute wegen eines Festes gesperrt. Sie können am Bahnhof parken. " +
        "Sabine, vergiss bitte nicht die Blumen für Mama. Ich brauche sie heute Abend. " +
        "Hallo Herr Krüger, das Treffen findet heute nicht im Büro statt, sondern im Hotel Leopold, Zimmer zwölf. " +
        "Der Wetterbericht für Sonntag: Am Sonntag bleibt es im Norden trocken. Im Süden dagegen regnet es den ganzen Tag. " +
        "Liebe Hörerinnen und Hörer, rufen Sie jetzt an und sagen Sie uns den Namen des Sängers. Dann gewinnen Sie zwei Konzertkarten.",
    ],
    questions: [
      {
        id: "a2h1-q1",
        q: "Wo kann man noch parken?",
        qAr: "أين يمكن أن تركن السيارة أيضاً؟",
        options: ["Am Rathaus", "Am Bahnhof", "Bei der Olympia-Halle"],
        correct: 1,
        whyAr: "قيل: Sie können am Bahnhof parken.",
      },
      {
        id: "a2h1-q2",
        q: "Was soll Sabine nicht vergessen?",
        qAr: "ماذا لا يجب أن تنسى سابين؟",
        options: ["Das Geschenk", "Den Anzug", "Die Blumen"],
        correct: 2,
        whyAr: "قيل: vergiss bitte nicht die Blumen für Mama.",
      },
      {
        id: "a2h1-q3",
        q: "Wo findet das Treffen statt?",
        qAr: "أين يُعقد الاجتماع؟",
        options: ["Im Büro von Herrn Krüger", "Im Hotel Leopold, Zimmer zwölf", "Am Bahnhof vor dem Gleis"],
        correct: 1,
        whyAr: "قيل: im Hotel Leopold, Zimmer zwölf.",
      },
      {
        id: "a2h1-q4",
        q: "Wie wird das Wetter am Sonntag?",
        qAr: "كيف سيكون الطقس يوم الأحد؟",
        options: ["Im Norden trocken.", "Im Norden und Süden nass.", "Im Süden trocken."],
        correct: 0,
        whyAr: "قيل: Am Sonntag bleibt es im Norden trocken.",
      },
      {
        id: "a2h1-q5",
        q: "Was sollen die Hörerinnen und Hörer tun?",
        qAr: "ماذا يجب أن يفعل المستمعون؟",
        options: ["Den Namen des Sängers sagen", "Eine Konzertkarte kaufen", "Ein neues Lied singen"],
        correct: 0,
        whyAr: "قيل: rufen Sie jetzt an und sagen Sie uns den Namen des Sängers.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Gespräch: Tage ↔ Aktivitäten (a–i) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Gespräch über die Woche",
    titleAr: "الجزء 2 — حوار عن الأسبوع",
    minutes: 6,
    points: 25,
    kind: "zuordnung",
    introAr:
      "تسمع محادثة واحدة عن أيام الأسبوع. ماذا يفعل الرجل والمرأة في كل يوم؟ اختر لكل يوم نشاطاً من a إلى i. كل نشاط يُستخدم مرة واحدة فقط. يُشغَّل الجزء مرة واحدة.",
    allowRepeat: false,
    audioText:
      "Was machst du in dieser Woche? Am Montag habe ich keine Zeit. Am Dienstag gehe ich mit Lena in einen Tanzkurs. " +
      "Am Mittwoch schwimme ich im Hallenbad, das mache ich jede Woche. " +
      "Am Donnerstag wollen wir zusammen kochen, das ist ein guter Plan! " +
      "Am Freitag gehen wir ins Kino. Und am Samstag hören wir das Konzert auf dem Marktplatz.",
    audioSegments: [
      "Was machst du in dieser Woche? Am Montag habe ich keine Zeit. Am Dienstag gehe ich mit Lena in einen Tanzkurs. " +
        "Am Mittwoch schwimme ich im Hallenbad, das mache ich jede Woche. " +
        "Am Donnerstag wollen wir zusammen kochen, das ist ein guter Plan! " +
        "Am Freitag gehen wir ins Kino. Und am Samstag hören wir das Konzert auf dem Marktplatz.",
    ],
    categories: [
      { id: "a", image: "/images/exam-a2/m1/t2-a.jpg", de: "Sie tanzen in einem Tanzkurs.", ar: "يرقصان في دورة رقص." },
      { id: "b", image: "/images/exam-a2/m1/t2-b.jpg", de: "Sie sehen ein Theaterstück.", ar: "يشاهدان مسرحية." },
      { id: "c", image: "/images/exam-a2/m1/t2-c.jpg", de: "Sie schwimmen im Hallenbad.", ar: "يسبحان في المسبح المغطى." },
      { id: "d", image: "/images/exam-a2/m1/t2-d.jpg", de: "Sie hören ein Konzert in der Stadt.", ar: "يستمعان إلى حفل في المدينة." },
      { id: "e", image: "/images/exam-a2/m1/t2-e.jpg", de: "Sie fahren mit dem Schiff auf dem Fluss.", ar: "يركبان المركب في النهر." },
      { id: "f", image: "/images/exam-a2/m1/t2-f.jpg", de: "Sie gehen ins Kino.", ar: "يذهبان إلى السينما." },
      { id: "g", image: "/images/exam-a2/m1/t2-g.jpg", de: "Sie fahren Fahrrad.", ar: "يركبان الدراجة." },
      { id: "h", image: "/images/exam-a2/m1/t2-h.jpg", de: "Sie kochen zusammen.", ar: "يطبخان معاً." },
      { id: "i", image: "/images/exam-a2/m1/t2-i.jpg", de: "Sie essen Eis in der Eisdiele.", ar: "يأكلان الآيس كريم في محل الآيس." },
    ],
    items: [
      { id: "a2h2-i1", de: "Dienstag", ar: "الثلاثاء", categoryId: "a" },
      { id: "a2h2-i2", de: "Mittwoch", ar: "الأربعاء", categoryId: "c" },
      { id: "a2h2-i3", de: "Donnerstag", ar: "الخميس", categoryId: "h" },
      { id: "a2h2-i4", de: "Freitag", ar: "الجمعة", categoryId: "f" },
      { id: "a2h2-i5", de: "Samstag", ar: "السبت", categoryId: "d" },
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
      "Wie kommst du zur Arbeit? Mit dem Auto? Nein, ich fahre seit Montag mit dem Zug. " +
      "Hast du das Geschenk für Papa schon? Ja, es liegt im Auto. Super, dann bringen wir es morgen mit. " +
      "Entschuldigung, wo ist die Post? Gehen Sie geradeaus und dann rechts, die Post ist neben der Bank. " +
      "Sie haben einen Termin um zehn Uhr? Leider muss ich den Termin auf halb zwölf verschieben. Kein Problem, das geht. " +
      "Ich suche eine Wohnung mit zwei Zimmern. Wir haben eine Wohnung mit drei Zimmern, sie ist aber teuer.",
    audioSegments: [
      "Wie kommst du zur Arbeit? Mit dem Auto? Nein, ich fahre seit Montag mit dem Zug.",
      "Hast du das Geschenk für Papa schon? Ja, es liegt im Auto. Super, dann bringen wir es morgen mit.",
      "Entschuldigung, wo ist die Post? Gehen Sie geradeaus und dann rechts, die Post ist neben der Bank.",
      "Sie haben einen Termin um zehn Uhr? Leider muss ich den Termin auf halb zwölf verschieben. Kein Problem, das geht.",
      "Ich suche eine Wohnung mit zwei Zimmern. Wir haben eine Wohnung mit drei Zimmern, sie ist aber teuer.",
    ],
    questions: [
      {
        id: "a2h3-q1",
        q: "Wie fährt der Mann zur Arbeit?",
        qAr: "كيف يذهب الرجل إلى العمل؟",
        options: ["Mit dem Auto", "Mit dem Zug", "Mit dem Fahrrad"],
        optionImages: ["/images/exam-a2/m1/t3-q1-0.jpg", "/images/exam-a2/m1/t3-q1-1.jpg", "/images/exam-a2/m1/t3-q1-2.jpg"],
        correct: 1,
        whyAr: "قال: ich fahre seit Montag mit dem Zug.",
      },
      {
        id: "a2h3-q2",
        q: "Was haben die beiden?",
        qAr: "ماذا معهما؟",
        options: ["Ein Geschenk für den Vater", "Einen neuen Anzug", "Ein Buch für die Mutter"],
        optionImages: ["/images/exam-a2/m1/t3-q2-0.jpg", "/images/exam-a2/m1/t3-q2-1.jpg", "/images/exam-a2/m1/t3-q2-2.jpg"],
        correct: 0,
        whyAr: "قيل: Hast du das Geschenk für Papa schon?",
      },
      {
        id: "a2h3-q3",
        q: "Wo ist die Post?",
        qAr: "أين البريد؟",
        options: ["Neben der Bank", "Gegenüber vom Kino", "Am Bahnhof"],
        optionImages: ["/images/exam-a2/m1/t3-q3-0.jpg", "/images/exam-a2/m1/t3-q3-1.jpg", "/images/exam-a2/m1/t3-q3-2.jpg"],
        correct: 0,
        whyAr: "قيل: die Post ist neben der Bank.",
      },
      {
        id: "a2h3-q4",
        q: "Wann ist der neue Termin?",
        qAr: "متى الموعد الجديد؟",
        options: ["Um zehn Uhr", "Um halb zwölf", "Um zwölf Uhr"],
        optionImages: ["/images/exam-a2/m1/t3-q4-0.jpg", "/images/exam-a2/m1/t3-q4-1.jpg", "/images/exam-a2/m1/t3-q4-2.jpg"],
        correct: 1,
        whyAr: "قيل: den Termin auf halb zwölf verschieben.",
      },
      {
        id: "a2h3-q5",
        q: "Was sucht die Person?",
        qAr: "ماذا تبحث هذه الشخص؟",
        options: ["Eine Wohnung mit einem Zimmer", "Eine Wohnung mit zwei Zimmern", "Eine Wohnung mit drei Zimmern"],
        optionImages: ["/images/exam-a2/m1/t3-q5-0.jpg", "/images/exam-a2/m1/t3-q5-1.jpg", "/images/exam-a2/m1/t3-q5-2.jpg"],
        correct: 1,
        whyAr: "قيل: Ich suche eine Wohnung mit zwei Zimmern.",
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
    introAr: "تسمع مقابلة مع مدربة في نادٍ رياضي. لكل عبارة حدّد Richtig (ja) أو Falsch (nein). يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Frau Kessler, Sie sind Trainerin im Sportverein. Ja, seit diesem Jahr gibt es auch einen Kurs für Senioren. " +
      "Und wann findet der Kurs statt? Dienstags und donnerstags um neun Uhr morgens. Die Mitglieder zahlen nichts extra. " +
      "Und für Kinder? Für Kinder gibt es leider kein Training mehr, das haben wir gestrichen. " +
      "Schade. Wir suchen aber noch Helfer für die Sommerfeste.",
    audioSegments: [
      "Frau Kessler, Sie sind Trainerin im Sportverein. Ja, seit diesem Jahr gibt es auch einen Kurs für Senioren. " +
        "Und wann findet der Kurs statt? Dienstags und donnerstags um neun Uhr morgens. Die Mitglieder zahlen nichts extra. " +
        "Und für Kinder? Für Kinder gibt es leider kein Training mehr, das haben wir gestrichen. " +
        "Schade. Wir suchen aber noch Helfer für die Sommerfeste.",
    ],
    statements: [
      {
        id: "a2h4-s1",
        de: "Der Verein hat einen neuen Kurs für Senioren.",
        ar: "النادي أطلق دورة جديدة لكبار السن.",
        isTrue: true,
        whyAr: "قالت: seit diesem Jahr gibt es auch einen Kurs für Senioren.",
      },
      {
        id: "a2h4-s2",
        de: "Der Seniorenkurs ist am Montag.",
        ar: "دورة كبار السن يوم الاثنين.",
        isTrue: false,
        whyAr: "قالت: Dienstags und donnerstags um neun Uhr morgens.",
      },
      {
        id: "a2h4-s3",
        de: "Man muss für den Seniorenkurs extra zahlen.",
        ar: "يجب دفع رسوم إضافية لدورة كبار السن.",
        isTrue: false,
        whyAr: "قالت: Die Mitglieder zahlen nichts extra.",
      },
      {
        id: "a2h4-s4",
        de: "Am Samstag gibt es ein Training für Kinder.",
        ar: "يوم السبت يوجد تدريب للأطفال.",
        isTrue: false,
        whyAr: "قالت: das haben wir leider gestrichen.",
      },
      {
        id: "a2h4-s5",
        de: "Der Verein sucht Helfer für die Sommerfeste.",
        ar: "النادي يبحث عن متطوعين للحفلات الصيفية.",
        isTrue: true,
        whyAr: "قالت: Wir suchen aber noch Helfer für die Sommerfeste.",
      },
    ],
  },
];
