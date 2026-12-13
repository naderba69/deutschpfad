/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — قراءة A1 بالبنية الرسمية
 *  ⚠️ النصوص والأسئلة من إعداد المنصة، وليست نصوصاً رسمية من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen، الإصدار 1 سبتمبر 2025):
 *    3 أجزاء · 15 عنصراً · 25 دقيقة · 15 نقطة (نقطة لكل عنصر)
 *    الجزء 1: نصّان، عبارات صح/خطأ (1–5)
 *    الجزء 2: خمسة مواقف، لكل موقف إعلانان A وB (6–10)
 *    الجزء 3: خمس ملاحظات قصيرة، عبارات صح/خطأ (11–15)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A1_LESEN: ExamLesenTeil[] = [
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
      "(a) Hallo Anna, wir treffen uns am Samstag um 14 Uhr vor dem Kino. Bitte bring deine Schwester mit. Wir essen danach zusammen. Liebe Grüße, Mia\n" +
      "(b) Achtung! Das Schwimmbad ist am Montag geschlossen. Am Dienstag ist es von 8 bis 20 Uhr geöffnet. Der Eintritt für Kinder ist frei.",
    statements: [
      { id: "l1-s1", de: "Mia trifft Anna am Samstag.", ar: "ميا تلتقي آنا يوم السبت.", isTrue: true, whyAr: "في (أ): wir treffen uns am Samstag." },
      { id: "l1-s2", de: "Anna soll ihre Schwester mitbringen.", ar: "على آنا أن تحضر أختها.", isTrue: true, whyAr: "في (أ): Bitte bring deine Schwester mit." },
      { id: "l1-s3", de: "Sie essen vor dem Kino.", ar: "يأكلون أمام السينما.", isTrue: false, whyAr: "في (أ): Wir essen danach، أي بعد السينما." },
      { id: "l1-s4", de: "Das Schwimmbad ist am Dienstag geschlossen.", ar: "حمام السباحة مغلق يوم الثلاثاء.", isTrue: false, whyAr: "في (ب): am Dienstag von 8 bis 20 Uhr geöffnet." },
      { id: "l1-s5", de: "Kinder zahlen keinen Eintritt.", ar: "الأطفال لا يدفعون رسم الدخول.", isTrue: true, whyAr: "في (ب): Der Eintritt für Kinder ist frei." },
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
      "Situation 6: Sie suchen einen Deutschkurs am Abend.\n" +
      "Anzeige A: Deutschkurs A1, Montag und Mittwoch 18 bis 20 Uhr.\n" +
      "Anzeige B: Deutschkurs B1, Samstag 9 bis 12 Uhr.\n\n" +
      "Situation 7: Sie möchten ein Fahrrad kaufen. Es soll nicht teuer sein.\n" +
      "Anzeige A: Neues Fahrrad, 800 Euro.\n" +
      "Anzeige B: Gebrauchtes Fahrrad, 120 Euro.\n\n" +
      "Situation 8: Ihr Kind braucht Hilfe bei den Hausaufgaben in Mathe.\n" +
      "Anzeige A: Nachhilfe Mathe, jeden Tag nach der Schule.\n" +
      "Anzeige B: Kinderkino am Sonntag.\n\n" +
      "Situation 9: Sie suchen eine Wohnung mit zwei Zimmern.\n" +
      "Anzeige A: Ein Zimmer zu vermieten, 350 Euro.\n" +
      "Anzeige B: Zwei-Zimmer-Wohnung im Zentrum, 700 Euro.\n\n" +
      "Situation 10: Sie möchten am Wochenende wandern.\n" +
      "Anzeige A: Wanderung am Samstag, Treffpunkt Bahnhof, 9 Uhr.\n" +
      "Anzeige B: Schwimmkurs am Dienstag.",
    questions: [
      {
        id: "l2-q6",
        q: "Situation 6: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 6: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب دورة مسائية: الإعلان A، „Deutschkurs A1, Montag und Mittwoch 18 bis 20 Uhr.“",
      },
      {
        id: "l2-q7",
        q: "Situation 7: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 7: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب دراجة غير مكلفة: الإعلان B، „Gebrauchtes Fahrrad, 120 Euro.“",
      },
      {
        id: "l2-q8",
        q: "Situation 8: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 8: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب مساعدة في الرياضيات: الإعلان A، „Nachhilfe Mathe, jeden Tag nach der Schule.“",
      },
      {
        id: "l2-q9",
        q: "Situation 9: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 9: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب شقة بغرفتين: الإعلان B، „Zwei-Zimmer-Wohnung im Zentrum, 700 Euro.“",
      },
      {
        id: "l2-q10",
        q: "Situation 10: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 10: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب نشاطاً في عطلة الأسبوع: الإعلان A، „Wanderung am Samstag, Treffpunkt Bahnhof, 9 Uhr.“",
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
      "(1) Einkaufsliste: Brot, Milch, zwei Äpfel. Bitte nicht vergessen!\n" +
      "(2) Liebe Mama, ich bin um 16 Uhr zu Hause. Kann ich bei Lukas essen? Tim\n" +
      "(3) Achtung: Der Bus 5 fährt heute nicht. Bitte nehmen Sie die Straßenbahn.\n" +
      "(4) Parkhaus Nord: Parken 2 Euro pro Stunde. Geöffnet von 7 bis 22 Uhr.\n" +
      "(5) Hallo Frau Weber, der Termin am Freitag ist leider abgesagt. Viele Grüße, Dr. Keller",
    statements: [
      { id: "l3-s11", de: "Auf dem Zettel stehen Brot und Milch.", ar: "على الورقة الخبز والحليب.", isTrue: true, whyAr: "في (1): Brot, Milch, zwei Äpfel." },
      { id: "l3-s12", de: "Die Mutter isst heute bei Lukas.", ar: "الأم تأكل اليوم عند لوكاس.", isTrue: false, whyAr: "في (2): „Kann ich bei Lukas essen?“ — الرسالة من تيم، ولا تذكر أن الأم تأكل عند لوكاس." },
      { id: "l3-s13", de: "Der Bus 5 fährt heute nicht.", ar: "الحافلة 5 لا تعمل اليوم.", isTrue: true, whyAr: "في (3): Der Bus 5 fährt heute nicht." },
      { id: "l3-s14", de: "Parken kostet zwei Euro pro Stunde.", ar: "الوقوف يكلّف يورويْن في الساعة.", isTrue: true, whyAr: "في (4): Parken 2 Euro pro Stunde." },
      { id: "l3-s15", de: "Der Termin am Freitag findet statt.", ar: "موعد يوم الجمعة يُعقد.", isTrue: false, whyAr: "في (5): der Termin am Freitag ist leider abgesagt." },
    ],
  },
];
