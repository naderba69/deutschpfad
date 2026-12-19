/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — قراءة A1 بالبنية الرسمية
 *  ⚠️ النصوص والأسئلة من إعداد المنصة، وليست نصوصاً رسمية من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen، الإصدار 1 سبتمبر 2025):
 *    3 أجزاء · 15 عنصراً · 25 دقيقة · 15 نقطة (نقطة لكل عنصر)
 *    الجزء 1: نصّان، عبارات صح/خطأ (1–5)
 *    الجزء 2: خمسة مواقف، لكل موقف إعلانان A وB (6–10)
 *    الجزء 3: خمس ملاحظات قصيرة، عبارات صح/خطأ (11–15)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A1_MODEL3_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — zwei kurze Texte: richtig / falsch (Aufgaben 1–5) ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Zwei kurze Texte",
    titleAr: "الجزء 1 — نصّان قصيران",
    minutes: 8,
    points: 5,
    kind: "rf",
    introAr: "اقرأ النصّين (أ) و(ب). لكل عبارة حدّد Richtig أو Falsch.",
    text:
      "(a) Hallo Lisa, ich habe am Dienstag frei. Hast du Zeit für einen Kaffee? Ich komme um drei zu dir. Gruß, Ali\n" +
      "(b) Information: Das Museum ist am Wochenende bis 18 Uhr geöffnet. Am Montag bleibt es geschlossen. Der Eintritt kostet fünf Euro.",
    statements: [
      { id: "m3-l1-s1", de: "Ali hat am Dienstag frei.", ar: "علي عنده يوم الثلاثاء إجازة.", isTrue: true, whyAr: "في (أ): ich habe am Dienstag frei." },
      { id: "m3-l1-s2", de: "Ali kommt um drei zu Lisa.", ar: "علي يأتي إلى ليزا في الثالثة.", isTrue: true, whyAr: "في (أ): Ich komme um drei zu dir." },
      { id: "m3-l1-s3", de: "Lisa muss in die Stadt gehen.", ar: "على ليزا أن تذهب إلى المدينة.", isTrue: false, whyAr: "في (أ): Ich komme um drei zu dir، أي علي هو من يأتي." },
      { id: "m3-l1-s4", de: "Das Museum ist am Montag geöffnet.", ar: "المتحف مفتوح يوم الاثنين.", isTrue: false, whyAr: "في (ب): Am Montag bleibt es geschlossen." },
      { id: "m3-l1-s5", de: "Der Eintritt kostet fünf Euro.", ar: "الدخول يكلّف خمسة يورو.", isTrue: true, whyAr: "في (ب): Der Eintritt kostet fünf Euro." },
    ],
  },

  /* ═══════════ Teil 2 — fünf Situationen, Anzeige A oder B (Aufgaben 6–10) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Situationen und Anzeigen",
    titleAr: "الجزء 2 — مواقف وإعلانات",
    minutes: 9,
    points: 5,
    kind: "mcq",
    introAr: "لكل موقف إعلانان (A وB). اختر الإعلان المناسب للموقف.",
    text:
      "Situation 6: Sie möchten ein Buch für Ihre Tochter kaufen.\n" +
      "Anzeige A: Buchladen Seiten, Kinderbücher im Angebot.\n" +
      "Anzeige B: Schuhgeschäft Step, Sommerschuhe.\n\n" +
      "Situation 7: Sie brauchen neue Sandalen für den Sommer.\n" +
      "Anzeige A: Apotheke Sonne, geöffnet bis 20 Uhr.\n" +
      "Anzeige B: Schuhgeschäft Step, Sandalen 20 Euro.\n\n" +
      "Situation 8: Sie möchten Deutsch lernen und suchen eine Gruppe.\n" +
      "Anzeige A: Sprachschule Zentrum, Anfängergruppe am Abend.\n" +
      "Anzeige B: Tanzschule Rhythmus, Kurse am Morgen.\n\n" +
      "Situation 9: Sie möchten schwimmen gehen.\n" +
      "Anzeige A: Fitnessstudio Power, nur am Montag.\n" +
      "Anzeige B: Schwimmbad Welle, täglich 8 bis 20 Uhr.\n\n" +
      "Situation 10: Sie suchen einen Kinderarzt.\n" +
      "Anzeige A: Kinderarztpraxis Dr. Berg, Termine nach Vereinbarung.\n" +
      "Anzeige B: Tierarzt Dr. Kraus, Hunde und Katzen.",
    questions: [
      {
        id: "m3-l2-q6",
        q: "Situation 6: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 6: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب كتاباً لابنة: الإعلان A، „Buchladen Seiten, Kinderbücher im Angebot“.",
      },
      {
        id: "m3-l2-q7",
        q: "Situation 7: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 7: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب صنداله: الإعلان B، „Schuhgeschäft Step, Sandalen 20 Euro“.",
      },
      {
        id: "m3-l2-q8",
        q: "Situation 8: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 8: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب مجموعة لتعلّم الألمانية: الإعلان A، „Sprachschule Zentrum, Anfängergruppe“.",
      },
      {
        id: "m3-l2-q9",
        q: "Situation 9: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 9: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب السباحة: الإعلان B، „Schwimmbad Welle, täglich 8 bis 20 Uhr“.",
      },
      {
        id: "m3-l2-q10",
        q: "Situation 10: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 10: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب طبيب أطفال: الإعلان A، „Kinderarztpraxis Dr. Berg“.",
      },
    ],
  },

  /* ═══════════ Teil 3 — fünf kurze Notizen: richtig / falsch (Aufgaben 11–15) ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Kurze Notizen",
    titleAr: "الجزء 3 — ملاحظات قصيرة",
    minutes: 8,
    points: 5,
    kind: "rf",
    introAr: "اقرأ الملاحظات الخمس. لكل عبارة حدّد Richtig أو Falsch.",
    text:
      "(1) Liebe Frau Schmidt, Ihr Paket ist angekommen. Sie können es bis Freitag im Büro abholen. Herr Otto\n" +
      "(2) Achtung! Die Straße ist wegen Bauarbeiten bis Mittwoch gesperrt. Bitte fahren Sie über die Brücke.\n" +
      "(3) Kurs Deutsch A1: Der Kurs beginnt am Montag um 18 Uhr. Bitte bringen Sie Ihr Buch mit.\n" +
      "(4) Mama, ich schlafe heute bei Tom. Morgen komme ich nach dem Frühstück nach Hause. Max\n" +
      "(5) Wichtig: Die Bäckerei ist am Sonntag nur bis 11 Uhr geöffnet.",
    statements: [
      { id: "m3-l3-s11", de: "Das Paket kann man im Büro abholen.", ar: "يمكن استلام الطرد من المكتب.", isTrue: true, whyAr: "في (1): Sie können es bis Freitag im Büro abholen." },
      { id: "m3-l3-s12", de: "Die Straße ist bis Freitag gesperrt.", ar: "الشارع مغلق حتى يوم الجمعة.", isTrue: false, whyAr: "في (2): bis Mittwoch gesperrt." },
      { id: "m3-l3-s13", de: "Der Kurs beginnt am Montag um 18 Uhr.", ar: "الدورة تبدأ يوم الاثنين في السادسة مساءً.", isTrue: true, whyAr: "في (3): Der Kurs beginnt am Montag um 18 Uhr." },
      { id: "m3-l3-s14", de: "Max kommt heute nach Hause.", ar: "ماكس يعود إلى البيت اليوم.", isTrue: false, whyAr: "في (4): ich schlafe heute bei Tom، والعودة غداً." },
      { id: "m3-l3-s15", de: "Die Bäckerei schließt am Sonntag um 11 Uhr.", ar: "المخبز يغلق يوم الأحد في الحادية عشرة.", isTrue: true, whyAr: "في (5): am Sonntag nur bis 11 Uhr geöffnet." },
    ],
  },
];
