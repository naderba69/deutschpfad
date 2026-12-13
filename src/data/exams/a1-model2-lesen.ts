/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — قراءة A1 بالبنية الرسمية
 *  ⚠️ النصوص والأسئلة من إعداد المنصة، وليست نصوصاً رسمية من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen، الإصدار 1 سبتمبر 2025):
 *    3 أجزاء · 15 عنصراً · 25 دقيقة · 15 نقطة (نقطة لكل عنصر)
 *    الجزء 1: نصّان، عبارات صح/خطأ (1–5)
 *    الجزء 2: خمسة مواقف، لكل موقف إعلانان A وB (6–10)
 *    الجزء 3: خمس ملاحظات قصيرة، عبارات صح/خطأ (11–15)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A1_MODEL2_LESEN: ExamLesenTeil[] = [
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
      "(a) Liebe Oma, wir kommen am Sonntag um elf Uhr zu dir. Wir bringen den Kuchen mit. Bis bald! Dein Jonas\n" +
      "(b) Achtung, Kunden! Der Supermarkt öffnet am Feiertag um zehn Uhr. Am Abend ist er geschlossen.",
    statements: [
      { id: "m2-l1-s1", de: "Jonas kommt allein zur Oma.", ar: "يوناس يأتي وحده إلى الجدة.", isTrue: false, whyAr: "في (أ): wir kommen … zu dir، أي ليس وحده." },
      { id: "m2-l1-s2", de: "Sie kommen am Sonntag um elf Uhr.", ar: "يأتون يوم الأحد في الحادية عشرة.", isTrue: true, whyAr: "في (أ): am Sonntag um elf Uhr." },
      { id: "m2-l1-s3", de: "Sie bringen Kuchen mit.", ar: "يحضرون كعكة معهم.", isTrue: true, whyAr: "في (أ): Wir bringen den Kuchen mit." },
      { id: "m2-l1-s4", de: "Der Supermarkt ist am Abend offen.", ar: "السوبرماركت مفتوح في المساء.", isTrue: false, whyAr: "في (ب): Am Abend ist er geschlossen." },
      { id: "m2-l1-s5", de: "Am Feiertag öffnet der Supermarkt um zehn Uhr.", ar: "يفتح السوبرماركت يوم العطلة في العاشرة.", isTrue: true, whyAr: "في (ب): öffnet am Feiertag um zehn Uhr." },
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
      "Situation 6: Sie brauchen Medikamente.\n" +
      "Anzeige A: Apotheke Lindenplatz, täglich 8 bis 20 Uhr.\n" +
      "Anzeige B: Bäckerei Sonnenhof, frische Brötchen.\n\n" +
      "Situation 7: Ihr Kind möchte Deutsch lernen.\n" +
      "Anzeige A: Englischkurs für Erwachsene, Dienstag 19 Uhr.\n" +
      "Anzeige B: Deutschkurs für Kinder, Neue Kurse ab September, Samstag 10 Uhr.\n\n" +
      "Situation 8: Ihr Auto ist kaputt.\n" +
      "Anzeige A: Fahrradverleih am Park, 5 Euro pro Stunde.\n" +
      "Anzeige B: Autowerkstatt Müller, Reparatur in zwei Tagen.\n\n" +
      "Situation 9: Sie suchen Arbeit am Wochenende.\n" +
      "Anzeige A: Verkäufer gesucht, Samstag und Sonntag.\n" +
      "Anzeige B: Büro sucht Sekretärin, Montag bis Freitag.\n\n" +
      "Situation 10: Sie möchten am Freitag ein Konzert besuchen.\n" +
      "Anzeige A: Museum, täglich geöffnet außer Montag.\n" +
      "Anzeige B: Konzert am Freitag, Karten 25 Euro.",
    questions: [
      {
        id: "m2-l2-q6",
        q: "Situation 6: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 6: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب أدوية: الإعلان A، „Apotheke Lindenplatz“.",
      },
      {
        id: "m2-l2-q7",
        q: "Situation 7: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 7: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب تعلّم الألمانية للأطفال: الإعلان B، „Deutschkurs für Kinder“، وفيه „Neue Kurse ab September“: تبدأ الدورات الجديدة في سبتمبر.",
      },
      {
        id: "m2-l2-q8",
        q: "Situation 8: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 8: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "السيارة معطلة: الإعلان B، „Autowerkstatt Müller, Reparatur in zwei Tagen“.",
      },
      {
        id: "m2-l2-q9",
        q: "Situation 9: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 9: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 0,
        whyAr: "الموقف يطلب عملاً في عطلة الأسبوع: الإعلان A، „Verkäufer gesucht, Samstag und Sonntag“.",
      },
      {
        id: "m2-l2-q10",
        q: "Situation 10: Welche Anzeige passt? (A oder B)",
        qAr: "الموقف 10: أيّ إعلان يناسب؟ (A أو B)",
        options: ["Anzeige A", "Anzeige B"],
        correct: 1,
        whyAr: "الموقف يطلب حفلاً يوم الجمعة: الإعلان B، „Konzert am Freitag“.",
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
      "(1) Hallo Peter, kannst du heute Abend die Kinder abholen? Ich arbeite bis 19 Uhr. Danke! Anna\n" +
      "(2) Achtung: Die Schule ist am Freitag geschlossen. Am Montag beginnt der Unterricht wieder.\n" +
      "(3) Zimmer frei! Schönes Zimmer mit Balkon, 300 Euro im Monat. Anruf unter 0172 4455.\n" +
      "(4) Bitte nicht rauchen! Auf dem Balkon und im Flur ist Rauchen verboten.\n" +
      "(5) Liebe Kollegen, das Mittagessen ist heute um 12:30 Uhr im Kantinenraum. Guten Appetit! Sabine",
    statements: [
      { id: "m2-l3-s11", de: "Anna braucht heute Hilfe mit den Kindern.", ar: "آنا تحتاج اليوم إلى مساعدة مع الأطفال.", isTrue: true, whyAr: "في (1): kannst du heute Abend die Kinder abholen?" },
      { id: "m2-l3-s12", de: "Peter muss um 19 Uhr arbeiten.", ar: "بيتر عليه أن يعمل في السابعة مساءً.", isTrue: false, whyAr: "في (1): Ich arbeite bis 19 Uhr، والمتكلمة هي آنا." },
      { id: "m2-l3-s13", de: "Am Freitag gibt es keinen Unterricht.", ar: "لا توجد دروس يوم الجمعة.", isTrue: true, whyAr: "في (2): Die Schule ist am Freitag geschlossen." },
      { id: "m2-l3-s14", de: "Das Zimmer kostet 350 Euro im Monat.", ar: "الغرفة تكلّف 350 يورو في الشهر.", isTrue: false, whyAr: "في (3): 300 Euro im Monat." },
      { id: "m2-l3-s15", de: "Das Mittagessen ist am Nachmittag.", ar: "الغداء بعد الظهر.", isTrue: false, whyAr: "في (5): das Mittagessen ist heute um 12:30 Uhr." },
    ],
  },
];
