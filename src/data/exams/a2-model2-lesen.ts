/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — قراءة A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5)
 *  Teil 1: نص صحفي · Teil 2: دليل طوابق مركز رياضي · Teil 3: بريد · Teil 4: 5 ↔ 6 + X
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A2_MODEL2_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — Zeitungstext: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Zeitungsartikel",
    titleAr: "الجزء 1 — مقال صحفي",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr: "اقرأ المقال من الجريدة. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Der Fahrradkurier Max Berg\n\n" +
      "Max Berg fährt seit fünf Jahren als Fahrradkurier in Leipzig. Bei Wind und Regen ist er immer unterwegs, nur bei Eis bleibt er zu Hause. Seine Strecke ist täglich ungefähr 60 Kilometer lang.\n" +
      "Dass er diesen Beruf gewählt hat, war eher Zufall. Nach dem Abitur wollte er Architektur studieren, aber er bekam keinen Studienplatz. Also fing er als Fahrer an und entdeckte, wie viel ihm die Arbeit im Freien gefällt.\n" +
      "Im Winter trägt Max eine warme Jacke mit reflektierenden Streifen. Er sagt, Sicherheit sei das Wichtigste. Deshalb trägt er auch immer einen Helm, auch wenn viele Kollegen keinen tragen.\n" +
      "Nächstes Jahr möchte er eine eigene Firma gründen und zwei Fahrer einstellen.",
    questions: [
      {
        id: "m2l1-q1",
        q: "Wie viele Kilometer fährt Max täglich?",
        qAr: "كم كيلومتراً يقطع ماكس يومياً؟",
        options: ["etwa 60 Kilometer", "etwa 16 Kilometer", "etwa 600 Kilometer"],
        correct: 0,
        whyAr: "قيل: ungefähr 60 Kilometer täglich.",
      },
      {
        id: "m2l1-q2",
        q: "Warum ist Max Fahrradkurier geworden?",
        qAr: "لماذا أصبح ماكس ساعي دراجة؟",
        options: ["Er hat schon Architektur studiert.", "Er hat keinen Studienplatz bekommen.", "Er wollte lieber im Büro arbeiten."],
        correct: 1,
        whyAr: "قيل: bekam keinen Studienplatz، فبدأ عملاً آخر.",
      },
      {
        id: "m2l1-q3",
        q: "Wann bleibt Max zu Hause?",
        qAr: "متى يبقى ماكس في البيت؟",
        options: ["Bei Regen", "Bei Eis", "Bei Wind"],
        correct: 1,
        whyAr: "قيل: nur bei Eis bleibt er zu Hause.",
      },
      {
        id: "m2l1-q4",
        q: "Was ist Max bei der Arbeit besonders wichtig?",
        qAr: "ما الأهم لماكس في العمل؟",
        options: ["Die Farbe seiner Jacke", "Sein Gehalt", "Die Sicherheit"],
        correct: 2,
        whyAr: "قال: Sicherheit sei das Wichtigste.",
      },
      {
        id: "m2l1-q5",
        q: "Was plant Max für das nächste Jahr?",
        qAr: "ماذا يخطط ماكس للعام القادم؟",
        options: ["Ein Studium", "Eine eigene Firma", "Einen Umzug nach Berlin"],
        correct: 1,
        whyAr: "قال: eine eigene Firma gründen.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Etagen-Wegweiser: a / b / c (c = anderer Stock) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Wegweiser im Sportzentrum",
    titleAr: "الجزء 2 — دليل المركز الرياضي",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr:
      "أمامك دليل طوابق «المركز الرياضي نورد-بارك». لكل مهمة اختر الطابق المناسب: a أو b. إذا لم يكن الطابق المناسب في الخيارين فاختر c «anderer Stock».",
    text:
      "Sportzentrum Nordpark\n" +
      "3. Stock: Fitnessraum, Kraftgeräte, Cafeteria mit Blick auf den Park\n" +
      "2. Stock: Yoga, Tanzkurse, Massage, Umkleiden\n" +
      "1. Stock: Kurse für Kinder, Kletterwand\n" +
      "Erdgeschoss: Information, Kasse, Kiosk, Sportartikel\n" +
      "Untergeschoss: Schwimmbad, Sauna, Schließfächer",
    questions: [
      {
          id: "m2l2-q6",
          q: "Sie möchten Sportschuhe kaufen.",
          qAr: "تريد أن تشتري أحذية رياضية.",
          options: ["im 1. Stock", "im Erdgeschoss", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في Erdgeschoss: Sportartikel.",
        },
      {
          id: "m2l2-q7",
          q: "Sie wollen am Nachmittag Yoga machen.",
          qAr: "تريد أن تمارس اليوغا بعد الظهر.",
          options: ["im 2. Stock", "im 3. Stock", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في 2. Stock: Yoga.",
        },
      {
          id: "m2l2-q8",
          q: "Ihr Sohn möchte klettern lernen.",
          qAr: "ابنك يريد أن يتعلم التسلق.",
          options: ["im 1. Stock", "im Erdgeschoss", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في 1. Stock: Kletterwand.",
        },
      {
          id: "m2l2-q9",
          q: "Sie möchten nach dem Training einen Kaffee trinken.",
          qAr: "تريد أن تشرب قهوة بعد التمرين.",
          options: ["im Untergeschoss", "im 3. Stock", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في 3. Stock: Cafeteria.",
        },
      {
          id: "m2l2-q10",
          q: "Sie suchen einen Termin für eine Massage.",
          qAr: "تبحث عن موعد للتدليك.",
          options: ["im 1. Stock", "im 3. Stock", "anderer Stock"],
          correct: 2,
          whyAr: "Massage steht im 2. Stock، ليس بين الخيارين، لذلك c.",
        },
    ],
  },

  /* ═══════════ Teil 3 — E-Mail: a / b / c ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — E-Mail",
    titleAr: "الجزء 3 — بريد إلكتروني",
    minutes: 8,
    points: 25,
    kind: "mcq",
    introAr: "اقرأ الرسالة الإلكترونية. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Liebe Hanna,\n\n" +
      "vielen Dank für deine Einladung zu deinem Geburtstag! Leider kann ich am Freitag nicht kommen, weil ich bis 18 Uhr im Büro arbeiten muss. Am Samstag komme ich aber gern. Soll ich etwas mitbringen? Ich könnte einen Salat machen oder Getränke kaufen.\n\n" +
      "Außerdem habe ich eine Frage: Kennst du ein gutes Hotel in Hamburg? Mein Freund und ich möchten im Juni für zwei Tage hinfahren. Wir suchen etwas Ruhiges, das nicht zu teuer ist.\n\n" +
      "Viele Grüße\nAnja",
    questions: [
      {
        id: "m2l3-q11",
        q: "Warum kann Anja am Freitag nicht kommen?",
        qAr: "لماذا لا تستطيع آنيا الحضور يوم الجمعة؟",
        options: ["Sie ist krank.", "Sie muss im Büro arbeiten.", "Sie fährt nach Hamburg."],
        correct: 1,
        whyAr: "قالت: weil ich bis 18 Uhr im Büro arbeiten muss.",
      },
      {
          id: "m2l3-q12",
          q: "Was kann Anja zur Feier mitbringen?",
          qAr: "ماذا يمكن أن تحضر آنيا للحفل؟",
          options: ["Einen Salat oder Getränke", "Einen Kuchen für alle Gäste", "Einen Stuhl für den Garten"],
          correct: 0,
          whyAr: "قالت: Ich könnte einen Salat machen oder Getränke kaufen.",
        },
      {
        id: "m2l3-q13",
        q: "Was sucht Anja?",
        qAr: "ماذا تبحث آنيا؟",
        options: ["Ein Restaurant", "Einen Kurs", "Ein Hotel"],
        correct: 2,
        whyAr: "قالت: Kennst du ein gutes Hotel in Hamburg?",
      },
      {
        id: "m2l3-q14",
        q: "Wann möchte Anja nach Hamburg fahren?",
        qAr: "متى تريد آنيا السفر إلى هامبورغ؟",
        options: ["Im Mai", "Im Juni", "Im Juli"],
        correct: 1,
        whyAr: "قالت: im Juni für zwei Tage.",
      },
      {
        id: "m2l3-q15",
        q: "Wie soll das Hotel sein?",
        qAr: "كيف يجب أن يكون الفندق؟",
        options: ["Groß und teuer", "Im Zentrum mit Pool", "Ruhig und nicht zu teuer"],
        correct: 2,
        whyAr: "قالت: etwas Ruhiges, das nicht zu teuer ist.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Zuordnung: 5 Personen ↔ 6 Anzeigen (a–f) + X ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Kurse und Betreuung",
    titleAr: "الجزء 4 — دورات ورعاية",
    minutes: 8,
    points: 25,
    kind: "zuordnung",
    introAr:
      "خمسة أشخاص يبحثون عن دورة أو رعاية. اختر لكل شخص الإعلان المناسب (a–f). لا يُستخدم الإعلان إلا مرة واحدة. إن لم يوجد إعلان مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      {
        id: "a",
        de: "a — Sprachschule Lingua: Abendkurse Deutsch für Erwachsene, montags und mittwochs von 18 bis 20 Uhr.",
        ar: "a — مدرسة اللغات «لينغوا»: دورات ألمانية مسائية للبالغين، الاثنين والأربعاء من 18 إلى 20.",
      },
      {
        id: "b",
        de: "b — Krabbelgruppe Sonnenschein: Betreuung für Kinder bis drei Jahre, vormittags von Montag bis Freitag.",
        ar: "b — مجموعة الحضانة «زونننشاين»: رعاية للأطفال حتى ثلاث سنوات، صباحاً من الاثنين إلى الجمعة.",
      },
      {
        id: "c",
        de: "c — Computerschule Digital: Kurse für Senioren und Anfänger, dienstags und donnerstags nachmittags.",
        ar: "c — مدرسة الحاسوب «ديجيتال»: دورات لكبار السن والمبتدئين، الثلاثاء والخميس بعد الظهر.",
      },
      {
        id: "d",
        de: "d — Nachhilfe Schulerfolg: Mathe und Englisch für Schülerinnen und Schüler, auch online.",
        ar: "d — دروس الدعم «نجاح دراسي»: رياضيات وإنجليزية للتلاميذ، ويمكن أونلاين أيضاً.",
      },
      {
        id: "e",
        de: "e — Kochschule Topf und Pfanne: Kurse für Gemüse-Gerichte, für alle Niveaus.",
        ar: "e — مدرسة الطبخ «توبف أوند بفانه»: دورات لأطباق الخضار، لكل المستويات.",
      },
      {
        id: "f",
        de: "f — Musikschule Akkord: Gitarre, Klavier und Gesang für Erwachsene.",
        ar: "f — مدرسة الموسيقى «أكورد»: غيتار وبيانو وغناء للبالغين.",
      },
      {
        id: "x",
        de: "X — Keine Anzeige passt.",
        ar: "X — لا يوجد إعلان مناسب.",
      },
    ],
    items: [
      {
        id: "m2l4-p1",
        de: "Ein Ingenieur möchte am Abend Deutsch lernen.",
        ar: "مهندس يريد أن يتعلم الألمانية مساءً.",
        categoryId: "a",
      },
      {
        id: "m2l4-p2",
        de: "Eine Mutter sucht eine Betreuung für ihr Baby am Vormittag.",
        ar: "أم تبحث عن رعاية لطفلها الرضيع في الصباح.",
        categoryId: "b",
      },
      {
        id: "m2l4-p3",
        de: "Ein Rentner möchte einen Computerkurs besuchen.",
        ar: "متقاعد يريد أن يحضر دورة حاسوب.",
        categoryId: "c",
      },
      {
        id: "m2l4-p4",
        de: "Eine Schülerin braucht Hilfe bei Mathematik.",
        ar: "تلميذة تحتاج مساعدة في الرياضيات.",
        categoryId: "d",
      },
      {
        id: "m2l4-p5",
        de: "Ein Student sucht einen Chor, der am Wochenende probt.",
        ar: "طالب يبحث عن جوقة تتدرب في عطلة نهاية الأسبوع.",
        categoryId: "x",
      },
    ],
  },
];
