/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — كتابة B1 (بنية شبيهة بـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Schreiben: 3 مهام · 60 دقيقة (20 لكل مهمة) · الدرجات 33 + 33 + 34 = 100 (البنية الرسمية، قرار المالك)
 *   Teil 1: رسالة غير رسمية إلى صديق (≥ 80 كلمة) · Teil 2: رأي على منتدى (≥ 80 كلمة) · Teil 3: رسالة رسمية (≥ 40 كلمة)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamSchreibaufgabe } from "@/types/exam";

export const B1_SCHREIBEN: ExamSchreibaufgabe[] = [
  {
    teil: 1,
    title: "Teil 1 — E-Mail an einen Freund",
    titleAr: "الجزء 1 — بريد إلكتروني إلى صديق",
    minutes: 20,
    points: 33,
    aufgabeDe:
      "Ihr Freund Karim zieht am Wochenende in eine neue Wohnung und hat Sie zum Helfen eingeladen. Sie können leider nicht kommen. Schreiben Sie Karim eine E-Mail: Bedanken Sie sich, erklären Sie den Grund und schlagen Sie einen anderen Termin vor.",
    aufgabeAr:
      "صديقك كريم ينتقل نهاية الأسبوع إلى شقة جديدة ودعاك للمساعدة. لا تستطيع للأسف الحضور. اكتب إلى كريم بريداً إلكترونياً: اشكره، واشرح السبب، واقترح موعداً آخر.",
    minWords: 80,
    requires: [
      { de: "Für die Einladung danken", ar: "شكره على الدعوة" },
      { de: "Den Grund erklären", ar: "شرح السبب" },
      { de: "Einen anderen Termin vorschlagen", ar: "اقتراح موعد آخر" },
      { de: "Persönlich und locker schreiben", ar: "الكتابة بأسلوب شخصي وغير رسمي" },
    ],
    struktur: ["Anrede (Lieber Karim,)", "Dank für die Einladung", "Grund für die Absage", "Vorschlag für einen anderen Termin", "Gruß (Liebe Grüße)"],
    redemittel: [
      "Lieber Karim,",
      "vielen Dank für deine Einladung!",
      "Leider kann ich am Samstag nicht kommen, weil …",
      "Wie wäre es mit Sonntag am Nachmittag?",
      "Ich freue mich auf dich!",
      "Liebe Grüße",
    ],
  },
  {
    teil: 2,
    title: "Teil 2 — Meinung im Forum",
    titleAr: "الجزء 2 — رأي في منتدى",
    minutes: 20,
    points: 33,
    aufgabeDe:
      "Im Forum wird diskutiert: Sollten Städte kostenlosen öffentlichen Nahverkehr anbieten? Schreiben Sie Ihre Meinung. Nennen Sie mindestens einen Grund und ein Beispiel.",
    aufgabeAr:
      "يدور نقاش في المنتدى: هل يجب أن تقدم المدن النقل العام المجاني؟ اكتب رأيك. اذكر سبباً واحداً على الأقل ومثالاً.",
    minWords: 80,
    requires: [
      { de: "Die eigene Meinung klar äußern", ar: "التعبير عن رأيك بوضوح" },
      { de: "Mindestens einen Grund nennen", ar: "ذكر سبب واحد على الأقل" },
      { de: "Ein Beispiel geben", ar: "إعطاء مثال" },
    ],
    struktur: ["Meinung", "Grund (weil / denn)", "Beispiel", "Gegenargument (obwohl / zwar … aber)", "Fazit"],
    redemittel: ["Meiner Meinung nach …", "Ein wichtiger Grund ist, dass …", "Zum Beispiel …", "Zwar … , aber …", "Zusammenfassend …"],
  },
  {
    teil: 3,
    title: "Teil 3 — Beschwerde an die Hausverwaltung",
    titleAr: "الجزء 1 — شكوى إلى إدارة العمارة",
    minutes: 20,
    points: 34,
    aufgabeDe:
      "In Ihrer Wohnung funktioniert die Heizung seit einer Woche nicht richtig. Schreiben Sie an die Hausverwaltung: Beschreiben Sie das Problem, nennen Sie die Folgen für Sie und bitten Sie um einen Termin für eine Reparatur.",
    aufgabeAr:
      "التدفئة في شقتك لا تعمل بشكل صحيح منذ أسبوع. اكتب إلى إدارة العمارة: صف المشكلة، ووضّح أثرها عليك، واطلب موعداً للإصلاح.",
    minWords: 40,
    requires: [
      { de: "Das Problem genau beschreiben", ar: "وصف المشكلة بدقة" },
      { de: "Die Folgen für sich nennen", ar: "ذكر النتائج عليك" },
      { de: "Um einen Reparaturtermin bitten", ar: "طلب موعد للإصلاح" },
    ],
    struktur: ["Anrede", "Anlass und Problem", "Folgen (weil … / deshalb …)", "Bitte um einen Termin", "Gruß"],
    redemittel: ["Ich möchte mich über … beschweren.", "Seit einer Woche …", "Deshalb bitte ich Sie um …", "Ich wäre Ihnen dankbar, wenn …"],
  },
];
