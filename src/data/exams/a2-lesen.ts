/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — قراءة A2 (البنية الرسمية لـ Goethe-Zertifikat A2)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 4 أجزاء · 30 دقيقة · 20 عنصراً (5 + 5 + 5 + 5) — العدد الرسمي
 *  Teil 1: نص صحفي، 5 أسئلة a/b/c · Teil 2: لوحة طوابق المتجر، c = anderer Stock
 *  Teil 3: بريد إلكتروني، 5 أسئلة a/b/c · Teil 4: 5 أشخاص ↔ 6 إعلانات (a–f) + X
 *  والنتيجة تُحوَّل تناسبياً (20 × 1.25 = 25 لكل قراءة).
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const A2_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — Zeitungstext: a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Zeitungstext",
    titleAr: "الجزء 1 — نص صحفي",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr: "اقرأ النص من الجريدة. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Die Bäckerin Lena Hoffmann\n\n" +
      "Früher war Lena Hoffmann Krankenschwester. Heute steht sie jeden Morgen um vier Uhr in ihrer kleinen Bäckerei am Stadtrand. Ihre Brote sind bei den Nachbarn sehr beliebt. Sie backt nur mit Mehl aus der Region und verwendet keine künstlichen Zusatzstoffe.\n" +
      "Vor drei Jahren hat sie die Bäckerei von ihrem Onkel übernommen. Damals hatte sie keine Erfahrung im Backen. Deshalb besuchte sie einen Kurs an der Bäckerschule und lernte viel von erfahrenen Bäckern.\n" +
      "Jeden Samstag gibt es bei ihr einen Kuchen-Tag für Kinder. Dann dürfen die Kleinen selbst Teig kneten. Lena sagt: „Das macht mir fast so viel Freude wie das Brotbacken.“\n" +
      "Ab dem nächsten Monat öffnet die Bäckerei übrigens auch am Sonntagvormittag.",
    questions: [
      {
          id: "a2l1-q1",
          q: "Was hat Lena Hoffmann früher beruflich gemacht?",
          qAr: "ماذا كانت لينا هوفمان تعمل قبل ذلك؟",
          options: ["Verkäuferin im Laden", "Krankenschwester", "Lehrerin in der Schule"],
          correct: 1,
          whyAr: "قيل: Früher war Lena Hoffmann Krankenschwester.",
        },
      {
        id: "a2l1-q2",
        q: "Woher kommt das Mehl für ihre Brote?",
        qAr: "من أين يأتي الدقيق لخبزها؟",
        options: ["Aus dem Ausland", "Aus der Region", "Aus dem Supermarkt"],
        correct: 1,
        whyAr: "قيل: Sie backt nur mit Mehl aus der Region.",
      },
      {
        id: "a2l1-q3",
        q: "Was hat Lena gemacht, bevor sie die Bäckerei übernahm?",
        qAr: "ماذا فعلت لينا قبل أن تتولى المخبز؟",
        options: ["Sie hat im Ausland gearbeitet", "Sie hat einen Backkurs besucht", "Sie hat ein Café eröffnet"],
        correct: 1,
        whyAr: "قيل: besuchte sie einen Kurs an der Bäckerschule.",
      },
      {
        id: "a2l1-q4",
        q: "Was dürfen die Kinder am Samstag machen?",
        qAr: "ماذا يُسمح للأطفال أن يفعلوا يوم السبت؟",
        options: ["Brot verkaufen", "Teig kneten", "Kuchen bestellen"],
        correct: 1,
        whyAr: "قيل: dürfen die Kleinen selbst Teig kneten.",
      },
      {
        id: "a2l1-q5",
        q: "Was ändert sich ab dem nächsten Monat?",
        qAr: "ماذا يتغير ابتداءً من الشهر القادم؟",
        options: ["Die Bäckerei schließt früher", "Es gibt neue Brotsorten", "Die Bäckerei öffnet am Sonntag"],
        correct: 2,
        whyAr: "قيل: öffnet die Bäckerei auch am Sonntagvormittag.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Etagen-Wegweiser: a / b / c (c = anderer Stock) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Wegweiser im Kaufhaus",
    titleAr: "الجزء 2 — دليل المتجر حسب الطوابق",
    minutes: 7,
    points: 25,
    kind: "mcq",
    introAr:
      "أمامك دليل طوابق متجر «Merkur». لكل مهمة اختر الطابق المناسب: a أو b. إذا لم يكن الطابق المناسب في الخيارين فاختر c «anderer Stock».",
    text:
      "Kaufhaus Merkur\n" +
      "3. Stock: Fernseher, Computer, Kameras, Sportkleidung, Kunden-WC\n" +
      "2. Stock: Herrenmode, Möbel, Lampen, Bettwäsche, Handtücher\n" +
      "1. Stock: Damenmode, Schuhe, Kinderkleidung, Haushaltswaren, Babybedarf\n" +
      "Erdgeschoss: Uhren, Schmuck, Parfüm, Blumen, Schreibwaren, Geschenkkarten\n" +
      "Untergeschoss: Bäckerei, Supermarkt, Zeitschriften, Geldautomat, Fotoservice",
    questions: [
      {
          id: "a2l2-q6",
          q: "Sie suchen eine Lampe für Ihr Wohnzimmer.",
          qAr: "تبحث عن مصباح لغرفة المعيشة.",
          options: ["im 2. Stock", "im Erdgeschoss", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في 2. Stock: Lampen.",
        },
      {
          id: "a2l2-q7",
          q: "Sie möchten Ihrer Mutter Blumen kaufen.",
          qAr: "تريد أن تشتري زهوراً لأمك.",
          options: ["im 1. Stock", "im Erdgeschoss", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في Erdgeschoss: Blumen.",
        },
      {
          id: "a2l2-q8",
          q: "Sie möchten Brot und eine Zeitschrift kaufen.",
          qAr: "تريد أن تشتري خبزاً ومجلة.",
          options: ["im Untergeschoss", "im 3. Stock", "anderer Stock"],
          correct: 0,
          whyAr: "قيل في Untergeschoss: Bäckerei, Zeitschriften.",
        },
      {
          id: "a2l2-q9",
          q: "Sie brauchen einen neuen Fernseher.",
          qAr: "تحتاج إلى تلفاز جديد.",
          options: ["im Untergeschoss", "im 3. Stock", "anderer Stock"],
          correct: 1,
          whyAr: "قيل في 3. Stock: Fernseher.",
        },
      {
          id: "a2l2-q10",
          q: "Sie suchen Schuhe für Ihre Tochter.",
          qAr: "تبحث عن أحذية لابنتك.",
          options: ["im 2. Stock", "im 3. Stock", "anderer Stock"],
          correct: 2,
          whyAr: "Schuhe stehen im 1. Stock، ليس بين الخيارين، لذلك c.",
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
      "Liebe Tom,\n\n" +
      "am Samstag ziehe ich in meine neue Wohnung in der Lindenstraße. Der Umzug ist schon organisiert, aber ich brauche noch Hilfe beim Tragen der Möbel. Hättest du um neun Uhr Zeit? Mein Bruder kommt auch mit seinem Transporter.\n\n" +
      "Wenn du Lust hast, essen wir danach zusammen. Ich lade dich ein, ich koche meine berühmte Gemüsesuppe.\n\n" +
      "Ach ja, die Waschmaschine in der neuen Wohnung ist leider kaputt. Ich habe dem Vermieter schon geschrieben, aber er antwortet nicht. Vielleicht weißt du, an wen ich mich wenden kann?\n\n" +
      "Liebe Grüße\nLisa",
    questions: [
      {
        id: "a2l3-q11",
        q: "Lisa zieht am Samstag...",
        qAr: "ستنتقل ليزا يوم السبت...",
        options: ["in eine andere Stadt", "in eine neue Wohnung", "zu ihrem Bruder"],
        correct: 1,
        whyAr: "قيل: ziehe ich in meine neue Wohnung in der Lindenstraße.",
      },
      {
          id: "a2l3-q12",
          q: "Lisa braucht Tom, weil sie...",
          qAr: "ليزا تحتاج توم لأنها...",
          options: ["ein Auto für den Umzug sucht", "einen Tisch für die Küche sucht", "Hilfe beim Tragen der Möbel braucht"],
          correct: 2,
          whyAr: "قيل: ich brauche noch Hilfe beim Tragen der Möbel.",
        },
      {
        id: "a2l3-q13",
        q: "Was machen Lisa und Tom nach dem Umzug?",
        qAr: "ماذا تفعل لينا وتوم بعد الانتقال؟",
        options: ["Sie sehen einen Film", "Sie essen zusammen", "Tom fährt nach Hause"],
        correct: 1,
        whyAr: "قالت: essen wir danach zusammen.",
      },
      {
        id: "a2l3-q14",
        q: "Was ist mit der Waschmaschine?",
        qAr: "ما خبر الغسالة؟",
        options: ["Sie ist kaputt", "Sie ist neu", "Sie steht im Keller"],
        correct: 0,
        whyAr: "قيل: die Waschmaschine ... ist leider kaputt.",
      },
      {
        id: "a2l3-q15",
        q: "Was möchte Lisa von Tom wissen?",
        qAr: "ماذا تريد ليزا أن تعرفه من توم؟",
        options: ["Wer ihr die Waschmaschine reparieren kann", "Wo sie einen neuen Vermieter findet", "Wann der Umzug beginnt"],
        correct: 0,
        whyAr: "سألت: an wen ich mich wenden kann؟ أي من يمكنها أن تلجأ إليه.",
      },
    ],
  },

  /* ═══════════ Teil 4 — Zuordnung: 5 Personen ↔ 6 Anzeigen (a–f) + X ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Anzeigen",
    titleAr: "الجزء 4 — إعلانات",
    minutes: 8,
    points: 25,
    kind: "zuordnung",
    introAr:
      "خمسة أشخاص يبحثون عن مكان للطعام أو الحفلات. اختر لكل شخص الإعلان المناسب (a–f). لا يُستخدم الإعلان إلا مرة واحدة. إن لم يوجد إعلان مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      {
        id: "a",
        de: "a — Café Sonnenhof: Kuchen, Torten und Eis. Großer Spielplatz im Garten. Täglich außer montags geöffnet.",
        ar: "a — مقهى سونهوف: كعك وتورتات وآيس كريم. ملعب كبير في الحديقة. مفتوح يومياً ما عدا الاثنين.",
      },
      {
        id: "b",
        de: "b — Weinhandel Berger: Weine aus Italien und Spanien. Lieferung nach Hause. Probierpaket ab 25 Euro.",
        ar: "b — تاجر النبيذ بيرغر: نبيذ من إيطاليا وإسبانيا. توصيل إلى المنزل. حزمة تذوّق من 25 يورو.",
      },
      {
        id: "c",
        de: "c — Festsaal Zur Linde: Platz für bis zu 150 Gäste. Hochzeiten, Feiern und Firmenfeiern. Buffet auf Wunsch.",
        ar: "c — قاعة الحفلات «تسور لينده»: تتسع لـ150 ضيفاً. أعراس وحفلات وحفلات شركات. بوفيه حسب الطلب.",
      },
      {
        id: "d",
        de: "d — Partyservice Lecker: Fertige Menüs für Ihre Gäste, zum Abholen oder mit Lieferung. Ab 15 Euro pro Person.",
        ar: "d — خدمة الحفلات «ليكر»: قوائم جاهزة لضيوفك، للاستلام أو بالتوصيل. من 15 يورو للشخص.",
      },
      {
        id: "e",
        de: "e — Restaurant Am Markt: Ruhige Atmosphäre, gute Küche und ein Besprechungsraum für 12 Personen.",
        ar: "e — مطعم «أم ماركت»: أجواء هادئة ومطبخ جيد وقاعة اجتماعات لـ12 شخصاً.",
      },
      {
        id: "f",
        de: "f — Tanzschule Schritt für Schritt: Kurse für Anfänger und Fortgeschrittene. Anmeldung online.",
        ar: "f — مدرسة الرقص «خطوة بخطوة»: دورات للمبتدئين والمتقدمين. التسجيل عبر الإنترنت.",
      },
      {
        id: "x",
        de: "X — Keine Anzeige passt.",
        ar: "X — لا يوجد إعلان مناسب.",
      },
    ],
    items: [
      {
        id: "a2l4-p1",
        de: "Sara heiratet bald und möchte mit vielen Gästen in einem Lokal feiern.",
        ar: "سارة ستتزوج قريباً وتريد الاحتفال مع ضيوف كثيرين في مكان.",
        categoryId: "c",
      },
      {
        id: "a2l4-p2",
        de: "Petra möchte mit Geschäftspartnern in der Stadt essen gehen und über die Arbeit sprechen.",
        ar: "بترا تريد أن تأكل مع شركاء عمل في المدينة وتتحدث عن العمل.",
        categoryId: "e",
      },
      {
        id: "a2l4-p3",
        de: "Jens feiert seinen Geburtstag zu Hause und möchte guten Wein anbieten.",
        ar: "يانس يحتفل بعيد ميلاده في البيت ويريد أن يقدم نبيذاً جيداً.",
        categoryId: "b",
      },
      {
        id: "a2l4-p4",
        de: "Karsten lädt am Abend Gäste zu sich nach Hause ein, möchte aber nicht kochen.",
        ar: "كارستن يدعو ضيوفاً إلى بيته مساءً لكنه لا يريد الطبخ.",
        categoryId: "d",
      },
      {
        id: "a2l4-p5",
        de: "Gabriele sucht eine Sporthalle für ein Fußballturnier ihrer Kinder.",
        ar: "غابرييله تبحث عن صالة رياضية لبطولة كرة قدم لأولادها.",
        categoryId: "x",
      },
    ],
  },
];
