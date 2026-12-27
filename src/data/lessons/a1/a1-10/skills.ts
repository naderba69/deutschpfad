/**
 * a1-10 — المهارات: قراءة واستماع ونطق وكتابة (الجزء «skills»)
 * فُصل من a1-10.ts في المرحلة 4 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-10",
  titleDe: "Ein neuer Job im Büro",
  titleAr: "بداية جديدة في المكتب",
  textType: "erzaehlung",
  paragraphs: [
    "Karim ist Ingenieur von Beruf. Er macht ein Praktikum bei einer kleinen Firma für Solartechnik. Er ist seit einem Monat hier.",
    "Die Chefin: Unsere Abteilung ist klein. Das ist kein Problem! Wir arbeiten von Montag bis Freitag.",
    "Am Samstag arbeitet das Team nicht. Die Firma ist dann geschlossen. Karim lernt dort viel und fragt oft nach. Dort arbeiten fünf Personen.",
    "Lena ist heute nicht im Büro. Sie ist krank und ruft ihre Kollegin an.",
    "Karim: Mein erster Tag war sehr gut. Ich habe keinen Stress und der Kopierer funktioniert! Auch der Computer funktioniert.",
    "Ist das Ihr Platz? Nein, das ist kein Platz für Besucher. Bitte warten Sie einen Moment.",
  ],
  paragraphsAr: [
    "كريم مهندس بالمهنة. يتدرّب في شركة صغيرة لتقنيات الطاقة الشمسية. وهو هنا منذ شهر.",
    "المديرة: قسمنا صغير. وهذه ليست مشكلة! نعمل من الاثنين حتى الجمعة.",
    "لا يعمل الفريق يوم السبت. الشركة مغلقة حينها. كارِم يتعلم هناك كثيراً ويسأل كثيراً. يعمل فيه خمسة أشخاص.",
    "لينا ليست في المكتب اليوم. هي مريضة وتتصل بزميلتها.",
    "كريم: كان يومي الأول جيداً جداً. ليس عندي توتر، وآلة النسخ تعمل! والحاسوب يعمل أيضاً.",
    "هل هذا مكانك؟ لا، هذا ليس مكاناً للزوار. انتظر لحظة من فضلك.",
  ],
  glossary: [
    {
      de: "das Praktikum",
      ar: "تدريب عملي",
      noteAr: "من التعبيرات: ein Praktikum machen.",
    },
    {
      de: "die Solartechnik",
      ar: "تقنية الطاقة الشمسية",
      noteAr: "اسم مجال يرد في وصف الشركة في هذا النص.",
    },
    {
      de: "die Chefin",
      ar: "المديرة",
      noteAr: "صيغة مؤنثة من Chef.",
    },
    {
      de: "die Abteilung",
      ar: "القسم",
      noteAr: "قسم في شركة أو مؤسسة.",
    },
    {
      de: "die Kollegin",
      ar: "الزميلة",
      noteAr: "المذكر: der Kollege.",
    },
    {
      de: "ruft … an (anrufen)",
      ar: "يتصل هاتفياً بـ…",
      noteAr: "فعل منفصل: Karim ruft seine Mutter an.",
    },
    {
      de: "krank",
      ar: "مريض / مريضة",
      noteAr: "Lena ist krank.",
    },
    {
      de: "der Kopierer",
      ar: "آلة النسخ",
      noteAr: "Eine Frau steht am Kopierer.",
    },
    {
      de: "von Beruf",
      ar: "من حيث المهنة / بالمهنة",
      noteAr: "Ich bin Ingenieur von Beruf؛ واسم المهنة اسم خبري لا صفة.",
    },
    {
      de: "kein Problem",
      ar: "لا مشكلة",
      noteAr: "صيغة نفي مع الاسم في هذا التعبير.",
    },
    {
      de: "die Firma",
      ar: "الشركة",
      noteAr: "مؤنّثة؛ وفي النص: bei einer kleinen Firma.",
    },
    {
      de: "das Büro",
      ar: "المكتب",
      noteAr: "محايد؛ وفي النص: im Büro.",
    },
    {
      de: "der Besucher",
      ar: "الزائر",
      noteAr: "مذكّر؛ والمؤنّث die Besucherin؛ وفي النص: für Besucher.",
    },
    {
      de: "der Platz",
      ar: "المكان / المقعد",
      noteAr: "مذكّر، والجمع die Plätze؛ وفي النص: Ist das Ihr Platz?",
    },
  ],
  questions: [
    {
      id: "rq1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Was ist Karim von Beruf?",
      questionAr: "ما مهنة كريم؟",
      options: [
        "Lehrerin",
        "Journalist",
        "Ingenieur",
        "Arzt",
      ],
      correctIndex: 2,
      explanation: "الفقرة الأولى: «Karim ist Ingenieur von Beruf».",
      errorType: "vocabulary",
      paragraph: 1,
      optionExplanations: [
        "لا — «Lehrerin» تعني معلمة، وكارِم مهندس: «Karim ist Ingenieur von Beruf».",
        "لا — «Journalist» (صحفي) لم يُذكر في النصّ.",
        undefined,
        "لا — «Arzt» (طبيب) لم يُذكر؛ النصّ: «Ingenieur von Beruf».",
      ],
    },
    {
      id: "rq2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Wo macht Karim sein Praktikum?",
      questionAr: "أين يتدرّب كريم؟",
      options: [
        "In einer großen Schule für Sprachen",
        "Im Krankenhaus",
        "In einem Café",
        "Bei einer kleinen Firma für Solartechnik",
      ],
      correctIndex: 3,
      explanation: "الفقرة الأولى: «bei einer kleinen Firma für Solartechnik».",
      errorType: "preposition",
      paragraph: 1,
      optionExplanations: [
        "لا — المدرسة لم تُذكر؛ النصّ: «bei einer kleinen Firma».",
        "لا — المستشفى لم يُذكر.",
        "لا — لا يذكر النصّ «In einem Café» مكاناً لعمل كارِم؛ النصّ: «bei einer kleinen Firma».",
        undefined,
      ],
    },
    {
      id: "rq3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Warum ist Lena heute nicht im Büro?",
      questionAr: "لماذا ليست لينا في المكتب اليوم؟",
      options: [
        "Sie ist krank",
        "Sie hat Urlaub in Tunesien",
        "Sie arbeitet im Café",
        "Sie hat frei",
      ],
      correctIndex: 0,
      explanation: "الفقرة الرابعة: «Sie ist krank».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        undefined,
        "لا — لم يُذكر «Urlaub» في النصّ؛ النصّ: «Sie ist krank».",
        "لا — لم يُذكر أنها تعمل في مقهى.",
        "لا — «Sie hat frei» تعني أنها في عطلة، والنصّ: «Sie ist krank».",
      ],
    },
    {
      id: "rq4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Arbeitet das Team am Samstag?",
      questionAr: "هل يعمل الفريق يوم السبت؟",
      options: [
        "Ja, von Montag bis Samstag",
        "Nein, am Samstag arbeitet das Team nicht",
        "Ja, am Samstag um acht Uhr",
        "Nein, das Team arbeitet nur am Sonntag und an Feiertagen",
      ],
      correctIndex: 1,
      explanation: "الفقرة الثالثة: «Am Samstag arbeitet das Team nicht» (نفي بـ nicht).",
      errorType: "negation",
      paragraph: 3,
      optionExplanations: [
        "لا — الفريق لا يعمل السبت: «Am Samstag arbeitet das Team nicht».",
        undefined,
        "لا — لا يعمل السبت أصلاً؛ لا موعد الثامنة.",
        "لا — لم يُذكر عمل يوم الأحد ولا الأعياد.",
      ],
    },
    {
      id: "rq5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Welche Verneinung passt? „Das ist ___ Problem.“",
      questionAr: "أي نفي يناسب الجملة؟",
      options: [
        "nicht",
        "keine",
        "kein",
        "keinen",
      ],
      correctIndex: 2,
      explanation: "«Problem» مذكر محايد هنا: kein Problem (نفي الاسم بـ kein).",
      errorType: "negation",
      paragraph: 2,
      optionExplanations: [
        "لا — «nicht» لا تنفي اسماً هنا؛ النصّ: «kein Problem».",
        "لا — «keine» لا تناسب «Problem» المذكّر.",
        undefined,
        "لا — «keinen» للمفعول به، والجملة هنا بالرفع: «Das ist kein Problem».",
      ],
    },
  ],
  redemittel: [
    {
      de: "Karim ist Ingenieur von Beruf.",
      ar: "كريم مهندس بالمهنة.",
    },
    {
      de: "Er macht ein Praktikum bei einer kleinen Firma für Solartechnik.",
      ar: "يقوم كريم بتدريب عملي عند شركة صغيرة للطاقة الشمسية.",
    },
    {
      de: "Unsere Abteilung ist klein.",
      ar: "قسمنا صغير.",
    },
    {
      de: "Das ist kein Problem!",
      ar: "لا توجد مشكلة في ذلك!",
    },
    {
      de: "Ist das Ihr Platz?",
      ar: "هل هذا مكانك؟",
    },
    {
      de: "Bitte warten Sie einen Moment.",
      ar: "من فضلك انتظر لحظة.",
    },
  ],
  discussionAr: "تدرّب شفهياً مع زميل: اذكر مهنة شخص تختاره، واسأل عن جهة عمله أو موقعها، ثم اذكر يوماً لا يعمل فيه. جرّب sein و arbeiten als، واختر بين bei و in وفق المقصود، واستعمل unser و nicht و kein. هذا تدريب مفتوح؛ لا يسجل النظام دليلاً على أداء الكلام ما لم توجد آلية تقييم مستقلة.",
};

export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "Berufe und Arbeitszeiten",
        audioNoteAr: "يُقرأ هذا الحوار عبر تحويل النص إلى كلام (TTS) في المتصفح؛ قد يختلف الصوت المتاح بحسب الجهاز والمتصفح.",
        lines: [
          {
            speaker: "Moderator",
            de: "Hallo! Was sind Sie von Beruf?",
            ar: "مرحباً! ما مهنتكم؟",
          },
          {
            speaker: "Frau Mansour",
            de: "Ich bin Ärztin. Ich arbeite in einem Krankenhaus.",
            ar: "أنا طبيبة. أعمل في مستشفى.",
          },
          {
            speaker: "Moderator",
            de: "Und Sie, Herr Ben Ali?",
            ar: "وأنت يا سيد بن علي؟",
          },
          {
            speaker: "Herr Ben Ali",
            de: "Ich bin Ingenieur und arbeite bei einer Firma.",
            ar: "أنا مهندس وأعمل لدى شركة.",
          },
          {
            speaker: "Moderator",
            de: "Arbeiten Sie am Wochenende, Frau Mansour?",
            ar: "هل تعملين في نهاية الأسبوع يا سيدة منصور؟",
          },
          {
            speaker: "Frau Mansour",
            de: "Nein, am Wochenende arbeite ich nicht.",
            ar: "لا، لا أعمل في نهاية الأسبوع.",
          },
        ],
      },
      {
        id: "l2",
        title: "Berufe in der Familie",
        audioNoteAr: "يُقرأ هذا الحوار عبر تحويل النص إلى كلام (TTS) في المتصفح؛ قد يختلف الصوت المتاح بحسب الجهاز والمتصفح.",
        lines: [
          {
            speaker: "Karim",
            de: "Mein Vater ist Koch. Meine Mutter ist Lehrerin.",
            ar: "أبي طباخ. أمي معلمة.",
          },
          {
            speaker: "Anna",
            de: "Mein Vater ist Arzt. Meine Mutter ist Ärztin. Mein Bruder ist Student.",
            ar: "أبي طبيب. أمي طبيبة. أخي طالب.",
          },
          {
            speaker: "Karim",
            de: "Was macht dein Bruder beruflich?",
            ar: "ماذا يعمل أخوك؟",
          },
          {
            speaker: "Anna",
            de: "Er studiert an der Universität. Meine Schwester ist auch Studentin.",
            ar: "يدرس في الجامعة. أختي طالبة أيضاً.",
          },
        ],
      },
      {
        id: "l3",
        title: "Ein neuer Arbeitsplatz",
        lines: [
          { speaker: "Mona", de: "Guten Tag, ich suche eine Arbeit.", ar: "مرحباً، أبحث عن عمل.", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-1.mp3" },
          { speaker: "Berater", de: "Was sind Sie von Beruf?", ar: "ما مهنتك؟", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-2.mp3" },
          { speaker: "Mona", de: "Ich bin Köchin und habe Erfahrung.", ar: "أنا طاهية ولدي خبرة.", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-3.mp3" },
          { speaker: "Berater", de: "Möchten Sie in einem Hotel arbeiten?", ar: "هل تودين العمل في فندق؟", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-4.mp3" },
          { speaker: "Mona", de: "Ja, gern. Wann kann ich anfangen?", ar: "نعم، بكل سرور. متى يمكنني أن أبدأ؟", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-5.mp3" },
          { speaker: "Berater", de: "Am Montag um neun Uhr.", ar: "يوم الاثنين الساعة التاسعة.", audioSrc: "/audio/lessons/a1-10/ls-a1-10-3-6.mp3" },
        ],
        audioNoteAr: "هذه المقاطع الصوتية مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً. لم يُتحقق هنا من مطابقتها للنص أو من وضوح النطق وطبيعيته.",
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Was ist Frau Mansour von Beruf?",
        questionAr: "ما مهنة السيدة منصور؟",
        options: ["Ärztin", "Lehrerin", "Ingenieurin", "Verkäuferin"],
        correctIndex: 0,
        explanation: "تقول السيدة منصور: Ich bin Ärztin.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "لم تقل «Ich bin Lehrerin»؛ بل «Ich bin Ärztin».",
          "لم تُذكر الهندسة «Ingenieurin» في كلام السيدة منصور.",
          "لم تُذكر مهنة البيع «Verkäuferin» في الحوار؛ والجواب المنطوق «Ärztin».",
        ],
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Arbeitet Frau Mansour am Wochenende?",
        questionAr: "هل تعمل السيدة منصور في نهاية الأسبوع؟",
        options: [
          "Nein, sie arbeitet am Wochenende nicht.",
          "Ja, sie arbeitet jedes Wochenende.",
          "Nur am Samstag.",
          "Vielleicht.",
        ],
        correctIndex: 0,
        explanation: "تقول السيدة منصور إنها لا تعمل في نهاية الأسبوع.",
        errorType: "grammar",
        optionExplanations: [
          undefined,
          "عكس قولها إنها لا تعمل في نهاية الأسبوع «am Wochenende nicht».",
          "لم تُذكر استثناءات «Nur am Samstag»؛ والنفي يشمل نهاية الأسبوع كلها.",
          "لم تُجب باحتمال «Vielleicht»؛ والجواب نفيٌ صريح.",
        ],
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Was macht Annas Bruder beruflich?",
        questionAr: "ماذا يعمل أخو آنا؟",
        options: ["Er ist Student.", "Er ist Arzt.", "Er ist Ingenieur.", "Er ist Lehrer."],
        correctIndex: 0,
        explanation: "تقول آنا إن أخاها طالب، ثم تضيف أنه يدرس في الجامعة.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "لم تقل إن أخاها طبيب «Er ist Arzt».",
          "لا — لم يُذكر مهندس «Ingenieur»؛ بل هو طالبٌ يدرس في الجامعة.",
          "لم يُذكر «Lehrer» في كلام آنا عن أخيها.",
        ],
      },
      {
        id: "q4", itemId: "l3", type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Was ist Mona von Beruf?", questionAr: "ما مهنة مونا؟",
        options: ["Köchin", "Ärztin", "Lehrerin", "Ingenieurin"], correctIndex: 0,
        explanation: "تقول مونا: Ich bin Köchin.", errorType: "vocabulary",
      },
      {
        id: "q5", itemId: "l3", type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Wo möchte Mona arbeiten?", questionAr: "أين تود مونا العمل؟",
        options: ["In einem Hotel", "In einem Krankenhaus", "Bei einer Firma", "An einer Universität"], correctIndex: 0,
        explanation: "يسأل المستشار إن كانت تود العمل في فندق، فتوافق مونا.", errorType: "vocabulary",
      },
      {
        id: "q6", itemId: "l3", type: "multiple-choice",
        instructionAr: "استمع إلى الحوار ثم اختر الإجابة:",
        questionDe: "Wann kann Mona anfangen?", questionAr: "متى يمكن لمونا أن تبدأ؟",
        options: ["Am Montag um neun Uhr", "Am Dienstag um zehn Uhr", "Am Freitag um neun Uhr", "Am Mittwoch um acht Uhr"], correctIndex: 0,
        explanation: "يحدد المستشار يوم الاثنين الساعة التاسعة موعداً للبدء.", errorType: "vocabulary",
      },
    ],
  };


export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "النطق في أسماء المهن",
    items: [
      {
        de: "der Arzt",
        ar: "الطبيب",
        note: "يسجل DWDS صورتين صوتيتين: [aʁʦt] و[aːɐ̯ʦt]. لا نفرض إحداهما على كل متحدث؛ والكتابة العربية تقريب لا يمثل التجميع الصوتي بدقة.",
      },
      {
        de: "die Ärztin",
        ar: "الطبيبة",
        note: "يعرض DWDS صورتين: [ˈɛʁʦtɪn] و[ˈɛːɐ̯ʦtɪn]. لا ننسب الفرق إلى منطقة بعينها من دون دليل؛ ورموز الصوائت لا يقابلها تمثيل عربي حرفي.",
      },
      {
        de: "der Koch",
        ar: "الطباخ",
        note: "IPA: [kɔx]. ch هنا /x/ بعد الصائت الخلفي /ɔ/؛ وكتابة «خ» تقريب تعليمي فقط.",
      },
      {
        de: "die Köchin",
        ar: "الطباخة",
        note: "IPA: [ˈkœçɪn]. يختلف ch هنا إلى /ç/ بعد الصائت الأمامي المستدير /œ/؛ لا يقابله صوت عربي مطابق.",
      },
      {
        de: "der Ingenieur",
        ar: "المهندس",
        note: "يورد Duden [ɪnʒəˈni̯øːɐ̯] و[ɪnʒeˈni̯øːɐ̯]؛ موضع /ə/ أو /e/ والنبر مهمان، فلا تختزله إلى تهجئة عربية واحدة.",
      },
      {
        de: "der Kellner",
        ar: "النادل",
        note: "IPA: [ˈkɛlnɐ]. يبيّن النبر على المقطع الأول و/ɐ/ النهائية في المدخل المعجمي.",
      },
      {
        de: "der Lehrer",
        ar: "المعلّم",
        note: "يورد DWDS [ˈleːʀɐ]: صائت /eː/ طويل، ثم /ʀ/ و/ɐ/. هذه كتابة صوتية معجمية؛ لا تساوِ الحرف العربي «ر» بتحقيق ألماني واحد.",
      },
    ],
    tip:
      "قارن الصوتين في Koch [kɔx] و Köchin [ˈkœçɪn]: يتغير نطق ch في هذين المثالين، ويتغير معه الصائت أيضاً. [œ] لا مقابل مطابقاً له في العربية. استخدم رموز IPA والتسجيل المعجمي مرجعاً؛ أي تقريب بالحروف العربية وسيلة تذكّر فقط، وليس نسخاً صوتياً أو تقييماً للنطق.",
    shadowing: [
      {
        de: "Ich bin Lehrer von Beruf.",
        ar: "أنا معلّم بالمهنة.",
        tip: "Lehrer [ˈleːʁɐ]: انتبه إلى طول /eː/ والنبر الأول؛ تقريب الكتابة العربية غير دقيق للصوت.",
      },
      {
        de: "Meine Mutter ist Ärztin.",
        ar: "أمي طبيبة.",
        tip: "تدرّب على إحدى الصورتين المعجميتين [ˈɛʁʦtɪn] أو [ˈɛːɐ̯ʦtɪn]؛ يذكر DWDS كلتيهما. انتبه إلى التجمع /t͡st/ ولا تُحوّل اختلاف النقل إلى قاعدة إقليمية بلا دليل.",
      },
      {
        de: "Er ist Koch. Sie ist Köchin.",
        ar: "هو طباخ. هي طباخة.",
        tip: "استمع إلى Koch [kɔx] و Köchin [ˈkœçɪn] وقارن /x/ بـ/ç/؛ لا تكتفِ بالتشابه الكتابي.",
      },
      {
        de: "Ich arbeite als Ingenieur.",
        ar: "أعمل مهندساً.",
        tip: "راجع نطق Ingenieur في Duden؛ يذكر المدخل صورتين صوتيتين مقبولتين، فلا تُفرض صورة واحدة على كل متحدث.",
      },
      {
        de: "Am Wochenende arbeite ich nicht.",
        ar: "لا أعمل في نهاية الأسبوع.",
        tip: "اقرأ الجملة كاملة بصوت مسموع. هذا تدريب ذاتي على الترديد، ولا يسجل النظام هنا تقييماً موثوقاً للكلام أو للنطق.",
      },
    ],
  };


export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "اكتب جملة نموذجية كاملة مع مراعاة الحرف الكبير في اسم المهنة؛ لا يلزم أن تصف معلوماتك الشخصية.",
      prompt: "Was bist du von Beruf? Schreibe: Ich bin + Berufsbezeichnung.",
      caseSensitive: true,
      acceptedAnswers: [
        "Ich bin Lehrer.",
        "Ich bin Lehrerin.",
        "Ich bin Student.",
        "Ich bin Studentin.",
        "Ich bin Arzt.",
        "Ich bin Ärztin.",
        "Ich bin Ingenieur.",
        "Ich bin Ingenieurin.",
        "Ich bin Koch.",
        "Ich bin Köchin.",
        "Ich bin Verkäufer.",
        "Ich bin Verkäuferin.",
        "Ich bin Praktikant.",
        "Ich bin Praktikantin.",
        "Ich bin Lehrer von Beruf.",
        "Ich bin Lehrerin von Beruf.",
        "Ich bin Student von Beruf.",
        "Ich bin Studentin von Beruf.",
        "Ich bin Ingenieur von Beruf.",
        "Ich bin Ingenieurin von Beruf.",
        "Ich bin Arzt von Beruf.",
        "Ich bin Ärztin von Beruf.",
        "Ich bin Koch von Beruf.",
        "Ich bin Köchin von Beruf.",
        "Ich bin Verkäufer von Beruf.",
        "Ich bin Verkäuferin von Beruf.",
        "Ich bin Praktikant von Beruf.",
        "Ich bin Praktikantin von Beruf.",
      ],
      sampleAnswer: "Ich bin Ingenieur.",
      explanation:
        "النمط المستهدف هنا هو Ich bin + اسم المهنة بلا أداة في التعريف المحايد؛ و von Beruf إضافة اختيارية في أمثلة التعريف. قبول النظام محصور في قائمة صيغ محددة، وليس تصحيحاً مفتوحاً لكل جملة مهنية ممكنة.",
      errorType: "grammar",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل كل فراغ بأداة النفي المناسبة في هذا المثال:",
      template:
        "Ich arbeite ___ (لا أعمل). Ich habe ___ Bruder (ليس لدي أخ). Das ist ___ teuer (هذا ليس غالياً).",
      blanks: [
        { correct: "nicht", options: ["nicht", "kein", "keine"] },
        { correct: "keinen", options: ["nicht", "keinen", "keine"] },
        { correct: "nicht", options: ["nicht", "kein", "keine"] },
      ],
      explanation:
        "في هذه الأمثلة: نفي الجملة الفعلية بـnicht، وصيغة keinen مع Bruder في المفعول به، و nicht قبل الصفة teuer. يتحدد اختيار النفي وموضعه بالسياق وبنية الجملة.",
      errorType: "negation",
    },
    {
      id: "w3",
      type: "dictation",
      instructionAr: "استمع واكتب الجملة الألمانية مع كتابة الأسماء بحرف كبير:",
      caseSensitive: true,
      audioText: "Meine Schwester arbeitet als Lehrerin.",
      explanation:
        "إملاء جملة قصيرة: Meine Schwester arbeitet als Lehrerin. يختبر هذا النشاط كتابة الجملة بعد سماعها، لا مهارة التحدث.",
      errorType: "spelling",
    },
  ];
