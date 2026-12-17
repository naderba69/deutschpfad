/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — قراءة A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5)
 *  Teil 1: نص صحفي · Teil 2: دليل طوابق مركز صحي · Teil 3: بريد · Teil 4: 5 ↔ 6 + X
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A2_MODEL3_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — Zeitungstext: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Zeitungsbericht",
    titleAr: "الجزء 1 — تقرير صحفي",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr: "اقرأ التقرير من الجريدة. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Ein Garten mitten in der Stadt\n\n" +
      "Vor zwei Jahren lag auf dem Gelände hinter dem Bahnhof nur Müll. Heute wächst dort ein Gemeinschaftsgarten mit 40 Beeten. Organisiert wird das Projekt von der Nachbarin Frau Yıldız, die früher als Lehrerin gearbeitet hat.\n" +
      "Jede Familie kann ein eigenes Beet mieten. Dafür zahlt man im Jahr 30 Euro. Das Geld braucht der Verein für Samen und Werkzeug.\n" +
      "Besonders beliebt sind die Kurse für Kinder. Sie lernen dort, wie Gemüse wächst, und dürfen die Tomaten am Ende selbst ernten.\n" +
      "Die Stadt will das Projekt im nächsten Jahr unterstützen. Frau Yıldız hofft, dass auch die Schulen mitmachen.",
    questions: [
      {
          id: "m3l1-q1",
          q: "Was lag vor zwei Jahren auf dem Gelände?",
          qAr: "ما الذي كان موجوداً على الأرض قبل عامين؟",
          options: ["Ein Park", "Nur Müll", "Ein Schulhof"],
          correct: 1,
          whyAr: "قيل: lag auf dem Gelände nur Müll.",
        },
      {
        id: "m3l1-q2",
        q: "Was bekommt man für 30 Euro im Jahr?",
        qAr: "ماذا يحصل المرء مقابل 30 يورو في السنة؟",
        options: ["Ein Beet für ein Jahr", "Ein Mittagessen im Café", "Eine Gartenlaube"],
        correct: 0,
        whyAr: "قيل: Jede Familie kann ein eigenes Beet mieten، والثمن 30 يورو في السنة.",
      },
      {
        id: "m3l1-q3",
        q: "Was lernen die Kinder im Garten?",
        qAr: "ماذا يتعلم الأطفال في الحديقة؟",
        options: ["Wie man kocht", "Wie man Autos repariert", "Wie Gemüse wächst"],
        correct: 2,
        whyAr: "قيل: Sie lernen dort, wie Gemüse wächst.",
      },
      {
          id: "m3l1-q4",
          q: "Wer organisiert das Projekt?",
          qAr: "من ينظم المشروع؟",
          options: ["Der Bürgermeister", "Eine frühere Lehrerin", "Die Schule"],
          correct: 1,
          whyAr: "تنظّمه السيدة يلدز، وقيل: die früher als Lehrerin gearbeitet hat.",
        },
      {
        id: "m3l1-q5",
        q: "Was hofft Frau Yıldız?",
        qAr: "ماذا تأمل السيدة يلدز؟",
        options: ["Dass die Schulen mitmachen", "Dass der Garten verkauft wird", "Dass die Preise steigen"],
        correct: 0,
        whyAr: "قيل: hofft, dass auch die Schulen mitmachen.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Etagen-Wegweiser: a / b / c (c = anderer Stock) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Wegweiser im Gesundheitszentrum",
    titleAr: "الجزء 2 — دليل المركز الصحي",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr:
      "أمامك دليل طوابق «المركز الصحي أم بارك». لكل مهمة اختر الطابق المناسب: a أو b. إذا لم يكن الطابق المناسب في الخيارين فاختر c «anderer Stock».",
    text:
      "Gesundheitszentrum Am Park\n" +
      "3. Stock: Augenarzt, Hörtest, Verwaltung\n" +
      "2. Stock: Zahnarzt, Physiotherapie\n" +
      "1. Stock: Hausarzt Dr. Krüger, Kinderarzt\n" +
      "Erdgeschoss: Anmeldung, Apotheke, Wartebereich\n" +
      "Untergeschoss: Labor und Blutabnahme",
    questions: [
      {
          id: "m3l2-q6",
          q: "Sie möchten Medikamente abholen.",
          qAr: "تريد أن تستلم أدوية.",
          options: ["im 1. Stock", "im Erdgeschoss", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في Erdgeschoss: Apotheke.",
        },
      {
          id: "m3l2-q7",
          q: "Ihr Kind braucht einen Kinderarzt.",
          qAr: "طفلك يحتاج إلى طبيب أطفال.",
          options: ["im 1. Stock", "im 2. Stock", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في 1. Stock: Kinderarzt.",
        },
      {
          id: "m3l2-q8",
          q: "Sie haben Zahnschmerzen.",
          qAr: "لديك ألم في الأسنان.",
          options: ["im 2. Stock", "im 3. Stock", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في 2. Stock: Zahnarzt.",
        },
      {
          id: "m3l2-q9",
          q: "Sie möchten einen Hörtest machen lassen.",
          qAr: "تريد أن تجري فحص السمع.",
          options: ["im Untergeschoss", "im 3. Stock", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في 3. Stock: Hörtest.",
        },
      {
          id: "m3l2-q10",
          q: "Sie suchen einen Friseur.",
          qAr: "تبحث عن حلاق.",
          options: ["im Erdgeschoss", "im Untergeschoss", "anderer Stock"],
          correct: 2,
          whyAr: "لا يوجد Friseur في المركز، لذلك c.",
        },
    ],
  },

  /* ═══════════ Teil 3 — E-Mail: a / b / c ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — E-Mail an einen Kollegen",
    titleAr: "الجزء 3 — بريد إلى زميل",
    minutes: 8,
    points: 25,
    kind: "mcq",
    introAr: "اقرأ الرسالة الإلكترونية. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Hallo Markus,\n\n" +
      "kannst du nächste Woche meine Termine übernehmen? Am Montag und Dienstag habe ich einen Termin beim Zahnarzt. Außerdem möchte ich am Mittwoch früher gehen, weil mein Sohn in der Schule ein Konzert hat. Die Kundin Frau Berg hat am Mittwoch um vierzehn Uhr einen Termin. Den solltest du bitte nicht verschieben, sie kommt extra aus Köln.\n\n" +
      "Im Kühlschrank steht noch der Kuchen von gestern. Bitte iss ihn nicht, der ist für die Besprechung am Donnerstag!\n\n" +
      "Danke dir schon jetzt!\nVanessa",
    questions: [
      {
          id: "m3l3-q11",
          q: "Warum braucht Vanessa Hilfe?",
          qAr: "لماذا تحتاج فانيسا إلى مساعدة؟",
          options: ["Sie ist krank und bleibt zu Hause.", "Sie hat einen Zahnarzttermin.", "Sie fährt nach Köln zu ihrer Familie."],
          correct: 1,
          whyAr: "قالت: am Montag und Dienstag habe ich einen Termin beim Zahnarzt.",
        },
      {
        id: "m3l3-q12",
        q: "Warum geht Vanessa am Mittwoch früher?",
        qAr: "لماذا تذهب فانيسا مبكراً يوم الأربعاء؟",
        options: ["Ihr Sohn hat ein Konzert.", "Sie hat Urlaub.", "Sie muss einen Kuchen kaufen."],
        correct: 0,
        whyAr: "قالت: weil mein Sohn in der Schule ein Konzert hat.",
      },
      {
        id: "m3l3-q13",
        q: "Was soll Markus nicht verschieben?",
        qAr: "ماذا لا يجب أن يؤجّل ماركوس؟",
        options: ["Den Termin am Donnerstag", "Den Termin von Frau Berg", "Die Besprechung mit dem Chef"],
        correct: 1,
        whyAr: "قالت: Den Termin von Frau Berg solltest du nicht verschieben.",
      },
      {
          id: "m3l3-q14",
          q: "Wo steht der Kuchen?",
          qAr: "أين توجد الكعكة؟",
          options: ["Im Kühlschrank", "Im Büro im Schrank", "Im Auto auf dem Sitz"],
          correct: 0,
          whyAr: "قيل: Im Kühlschrank steht noch der Kuchen.",
        },
      {
          id: "m3l3-q15",
          q: "Wofür ist der Kuchen?",
          qAr: "لأجل ماذا الكعكة؟",
          options: ["Für die Besprechung am Donnerstag", "Für die Kinder in der Schule", "Für Frau Berg und ihre Familie"],
          correct: 0,
          whyAr: "قيل: der ist für die Besprechung am Donnerstag.",
        },
    ],
  },

  /* ═══════════ Teil 4 — Zuordnung: 5 Personen ↔ 6 Anzeigen (a–f) + X ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Gesundheitsangebote",
    titleAr: "الجزء 4 — خدمات صحية",
    minutes: 8,
    points: 25,
    kind: "zuordnung",
    introAr:
      "خمسة أشخاص يبحثون عن خدمة صحية. اختر لكل شخص الإعلان المناسب (a–f). لا يُستخدم الإعلان إلا مرة واحدة. إن لم يوجد إعلان مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      {
        id: "a",
        de: "a — Physiotherapie Bewegung: Einzelübungen bei Rückenschmerzen, auch mit Rezept der Krankenkasse.",
        ar: "a — العلاج الطبيعي «بيفيغونغ»: تمارين فردية لآلام الظهر، ويمكن مع وصفة من شركة التأمين.",
      },
      {
        id: "b",
        de: "b — Rauchfrei-Beratung: Kostenlose Gruppen für alle, die mit dem Rauchen aufhören möchten.",
        ar: "b — استشارات الإقلاع عن التدخين: مجموعات مجانية لكل من يريد ترك التدخين.",
      },
      {
        id: "c",
        de: "c — Zahnarztpraxis Sonnenlicht: Kinderfreundlich, mit Spielecke und ruhiger Atmosphäre.",
        ar: "c — عيادة أسنان «زونلشت»: صديقة للأطفال، فيها ركن للعب وأجواء هادئة.",
      },
      {
        id: "d",
        de: "d — Familiensport im Stadtpark: Jeden Samstag Gymnastik und Spiele für die ganze Familie.",
        ar: "d — رياضة العائلة في حديقة المدينة: كل سبت تمارين رياضية وألعاب للعائلة كلها.",
      },
      {
        id: "e",
        de: "e — Optik Blick: Brillen, Kontaktlinsen und Sehtests, auch am Samstag geöffnet.",
        ar: "e — محل البصريات «بليك»: نظارات وعدسات لاصقة وفحص النظر، مفتوح أيضاً يوم السبت.",
      },
      {
        id: "f",
        de: "f — Massagepraxis Ruhe: Entspannung nach der Arbeit, Termine am Abend möglich.",
        ar: "f — عيادة التدليك «روهه»: استرخاء بعد العمل، ومواعيد مسائية ممكنة.",
      },
      {
        id: "x",
        de: "X — Keine Anzeige passt.",
        ar: "X — لا يوجد إعلان مناسب.",
      },
    ],
    items: [
      {
        id: "m3l4-p1",
        de: "Herr Schmidt hat Rückenschmerzen und braucht Übungen unter Anleitung.",
        ar: "السيد شميت يعاني من آلام الظهر ويحتاج تمارين بإشراف.",
        categoryId: "a",
      },
      {
        id: "m3l4-p2",
        de: "Eine junge Frau möchte mit dem Rauchen aufhören.",
        ar: "شابة تريد أن تقلع عن التدخين.",
        categoryId: "b",
      },
      {
        id: "m3l4-p3",
        de: "Ein Kind hat Angst vor dem Zahnarzt.",
        ar: "طفل يخاف من طبيب الأسنان.",
        categoryId: "c",
      },
      {
        id: "m3l4-p4",
        de: "Eine Familie möchte am Wochenende gemeinsam Sport treiben.",
        ar: "عائلة تريد أن تمارس الرياضة معاً في عطلة نهاية الأسبوع.",
        categoryId: "d",
      },
      {
        id: "m3l4-p5",
        de: "Ein Mann sucht einen Hörgeräte-Akustiker.",
        ar: "رجل يبحث عن أخصائي سماعات.",
        categoryId: "x",
      },
    ],
  },
];
