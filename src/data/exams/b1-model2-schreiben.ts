/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — كتابة B1
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Schreiben: 3 مهام · 60 دقيقة (20 لكل مهمة) · الدرجات 33 + 33 + 34 = 100 · الحد الأدنى 80 كلمة للرسالة الشخصية والرأي، و40 كلمة للرسالة الرسمية.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamSchreibaufgabe } from "@/types/exam";

export const B1_MODEL2_SCHREIBEN: ExamSchreibaufgabe[] = [
  {
    teil: 1,
    title: "Teil 1 — Nachricht an einen Freund",
    titleAr: "الجزء 1 — رسالة إلى صديق",
    minutes: 20,
    points: 33,
    aufgabeDe:
      "Ihr Freund Ali hat Sie zu einem Fußballspiel am Samstag eingeladen. Sie haben leider keine Zeit, weil Sie arbeiten müssen. Schreiben Sie Ali eine E-Mail: Bedanken Sie sich, erklären Sie den Grund und machen Sie einen Vorschlag für ein anderes Treffen.",
    aufgabeAr:
      "دعاك صديقك علي إلى مباراة كرة قدم يوم السبت. لكن ليس لديك وقت للأسف، لأنك مضطر إلى العمل. اكتب إلى علي بريداً إلكترونياً: اشكره، واشرح السبب، واقترح لقاءً آخر.",
    minWords: 80,
    requires: [
      { de: "Für die Einladung danken", ar: "شكره على الدعوة" },
      { de: "Den Grund nennen", ar: "ذكر السبب" },
      { de: "Ein anderes Treffen vorschlagen", ar: "اقتراح لقاء آخر" },
      { de: "Locker und persönlich bleiben", ar: "البقاء بأسلوب ودّي وشخصي" },
    ],
    struktur: ["Anrede (Hallo Ali,)", "Dank für die Einladung", "Grund für die Absage", "Vorschlag für ein anderes Treffen", "Gruß"],
    redemittel: [
      "Hallo Ali,",
      "danke für deine Einladung zum Spiel!",
      "Leider kann ich nicht kommen, weil …",
      "Hättest du Lust, am Sonntag etwas zusammen zu machen?",
      "Bis bald!",
    ],
  },
  {
    teil: 2,
    title: "Teil 2 — Meinung im Forum",
    titleAr: "الجزء 2 — رأي في منتدى",
    minutes: 20,
    points: 33,
    aufgabeDe:
      "In einem Forum diskutiert man: „Sollen Arbeitgeber das Homeoffice vorschreiben?“ Schreiben Sie einen Beitrag: Nennen Sie Ihre Meinung mit zwei Gründen, " +
      "gehen Sie auf ein Gegenargument ein und beenden Sie mit einem Fazit.",
    aufgabeAr:
      "في منتدى يُناقش السؤال: «هل يجب أن تفرض جهات العمل نظام العمل من المنزل؟» اكتب مشاركة: اذكر رأيك بسببين، وتناول حجة مخالفة، واختم بخلاصة.",
    minWords: 80,
    requires: [
      { de: "Eigene Meinung nennen", ar: "ذكر رأي شخصي" },
      { de: "Zwei Gründe anführen", ar: "سوق سببان" },
      { de: "Auf ein Gegenargument eingehen", ar: "تناول حجة معارضة" },
      { de: "Ein Fazit ziehen", ar: "الخروج بخلاصة" },
    ],
    struktur: ["Einleitung (Thema)", "Meinung + zwei Gründe", "Gegenargument und Erwiderung", "Fazit (Zusammenfassend …)"],
    redemittel: [
      "Meiner Meinung nach …",
      "Erstens … zweitens …",
      "Man könnte einwenden, dass …",
      "Allerdings …",
      "Zusammenfassend lässt sich sagen, dass …",
    ],
  },
  {
    teil: 3,
    title: "Teil 3 — E-Mail an den Kursanbieter",
    titleAr: "الجزء 1 — بريد إلكتروني إلى مزوّد الدورة",
    minutes: 20,
    points: 34,
    aufgabeDe:
      "Sie haben einen Online-Deutschkurs gebucht, aber die Tonqualität ist bei den Live-Stunden schlecht, und die Aufnahmen werden nicht hochgeladen. " +
      "Schreiben Sie eine E-Mail an die Sprachschule Lingua: Beschreiben Sie das Problem, sagen Sie, was Sie erwarten, und fragen Sie nach einer Lösung oder Rückerstattung.",
    aufgabeAr:
      "حجزت دورة ألمانية عبر الإنترنت، لكن جودة الصوت في الحصص المباشرة سيئة، والتسجيلات لا تُرفع." +
      "اكتب بريداً إلكترونياً إلى مدرسة اللغات «لينغوا»: صف المشكلة، واذكر ما تتوقعه، واسأل عن حل أو إعادة المبلغ.",
    minWords: 40,
    requires: [
      { de: "Das Problem beschreiben", ar: "وصف المشكلة" },
      { de: "Erwartungen nennen", ar: "ذكر التوقعات" },
      { de: "Nach einer Lösung fragen", ar: "السؤال عن حل" },
      { de: "Höfliche Form wahren", ar: "الحفاظ على الصيغة المهذبة" },
    ],
    struktur: [
      "Anrede (Sehr geehrte Damen und Herren,)",
      "Grund der E-Mail (Kursnummer nennen)",
      "Problem im Detail",
      "Forderung / Erwartung",
      "Frage und Gruß",
    ],
    redemittel: [
      "Sehr geehrte Damen und Herren,",
      "ich habe am 5. Mai den Kurs B1 online gebucht.",
      "Leider ist die Tonqualität so schlecht, dass …",
      "Ich erwarte, dass …",
      "Könnten Sie mir bitte mitteilen, ob …?",
      "Mit freundlichen Grüßen",
    ],
  },
];
