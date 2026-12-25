/**
 * a1-01 — القراءة والاستماع والنطق والكتابة (الجزء «skills»)
 * فُصل من a1-01.ts في المرحلة 5 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-01",
  titleDe: "Amir stellt sich vor",
  titleAr: "أمير يقدّم نفسه",
  textType: "erzaehlung",
  paragraphs: [
    "Neuer Deutschkurs! Hallo, ich heiße Amir und ich komme aus Tunesien. Ich wohne in Leipzig. Leipzig ist eine schöne Stadt. Ich wohne nicht allein.",
    "Lena ist meine Mitbewohnerin. Sie ist sehr nett. Wie heißt du? Woher kommst du? Wir kochen oft zusammen und sprechen viel Deutsch.",
    "Anrede: Zur Lehrerin sagt man Sie: Wie geht es Ihnen? Zu Lena sagt man du: Wie geht es dir? Im Kurs fragen wir oft: Wie sagt man das?",
    "Der Kurs beginnt am Montag. Ich lerne gern Deutsch, denn ich möchte hier studieren. Es macht Spaß!",
  ],
  paragraphsAr: [
    "دورة ألمانية جديدة! مرحباً، اسمي أمير وأنا من تونس. أسكن في لايبتسيغ. ليبتسيغ مدينة جميلة. أنا لا أسكن وحدي.",
    "ليلى زميلتي في السكن. هي لطيفة جداً. ما اسمك؟ من أين أنت؟ نطبخ معاً كثيراً ونتكلم كثيراً بالألمانية.",
    "الخطاب: للمعلّمة نقول Sie: كيف حالك؟ وللينا نقول du: كيف حالك؟ في الدورة نسأل كثيراً: كيف نقول هذا؟",
    "تبدأ الدورة يوم الاثنين. أحب تعلّم الألمانية لأنني أريد الدراسة هنا. إنها ممتعة!",
  ],
  glossary: [
    {
      de: "heißen",
      ar: "يُسمّى / اسمه",
      noteAr: "فعل منتظم لكن du تأخذ ‑t وحدها: du heißt (لأنّ الجذع ينتهي بـ ß).",
    },
    {
      de: "kommen aus",
      ar: "يأتي من / أصله من",
      noteAr: "aus + اسم البلد للتعبير عن الأصل: Ich komme aus Tunesien.",
    },
    {
      de: "wohnen",
      ar: "يسكن",
      noteAr: "يُتبع بـ in + مدينة: Ich wohne in Leipzig. لا تخلطه بـ leben (يعيش).",
    },
    {
      de: "nett",
      ar: "لطيف",
      noteAr: "صفة مع sein: Sie ist nett. لا تحتاج أداةً ولا نهاية.",
    },
    {
      de: "beginnen",
      ar: "يبدأ",
      noteAr: "في الحاضر: der Kurs beginnt. وله صيغ ماضية قوية: begann، begonnen؛ هنا نركّز على صيغة الحاضر.",
    },
    {
      de: "die Lehrerin",
      ar: "المعلّمة",
      noteAr: "المذكّر der Lehrer، وتُشتقّ الصيغة المؤنّثة غالباً بإضافة ‑in: die Lehrerin.",
    },
    {
      de: "Es macht Spaß",
      ar: "إنّه ممتع",
      noteAr: "تعبير ثابت. حرفياً «يصنع متعة»؛ لا يُترجم كلمةً كلمة.",
    },
    {
      de: "die Mitbewohnerin",
      ar: "الزميلة في السكن",
      noteAr: "مؤنّثة؛ والمذكّر der Mitbewohner.",
    },
    {
      de: "die Anrede",
      ar: "طريقة مخاطبة الشخص",
      noteAr: "Sie للمعلّم والكبار، وdu للصديق والمألوف.",
    },
    {
      de: "studieren",
      ar: "يدرس (في الجامعة)",
      noteAr: "فعل منتظم بنهاية -ieren: ich studiere؛ ومنه der Student (الطالب).",
    },
  ],
  questions: [
    {
      id: "r1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Woher kommt Amir?",
      questionAr: "من أين يأتي أمير؟",
      options: [
        "Aus Berlin",
        "Aus Leipzig",
        "Aus Tunesien",
        "Aus Deutschland",
      ],
      correctIndex: 2,
      explanation: "الفقرة الأولى: «ich komme aus Tunesien».",
      errorType: "vocabulary",
      paragraph: 1,
      optionExplanations: [
        "لا — النصّ: «ich komme aus Tunesien»، لا برلين.",
        "لا — «Ich wohne in Leipzig» يذكر مكان السكن، لا الأصل: «ich komme aus Tunesien».",
        undefined,
        "لا — ألمانيا مكان التعلّم فقط؛ النصّ: «ich komme aus Tunesien».",
      ],
    },
    {
      id: "r2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Wer ist Lena?",
      questionAr: "من هي لينا؟",
      options: [
        "Meine Lehrerin",
        "Meine Mutter",
        "Meine Nachbarin",
        "Meine Mitbewohnerin",
      ],
      correctIndex: 3,
      explanation: "النص: «Lena ist meine Mitbewohnerin».",
      errorType: "vocabulary",
      paragraph: 2,
      optionExplanations: [
        "لا — «Lena ist meine Mitbewohnerin»، أي زميلة السكن، لا المعلّمة.",
        "لا — النصّ لا يذكر الأم؛ «Lena ist meine Mitbewohnerin».",
        "لا — الجارة من تسكن قربك؛ النصّ: «Lena ist meine Mitbewohnerin»، أي من يسكن معك.",
        undefined,
      ],
    },
    {
      id: "r3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Welche Anrede benutzt man bei der Lehrerin?",
      questionAr: "أي صيغة مخاطبة تُستعمل مع المعلّمة؟",
      options: [
        "Sie",
        "du",
        "ihr",
        "dich",
      ],
      correctIndex: 0,
      explanation: "مع المعلّمة نستعمل Sie، ومع الصديقة نستعمل du.",
      errorType: "grammar",
      paragraph: 3,
      optionExplanations: [
        undefined,
        "لا — «du» للمخاطَب المألوف؛ النصّ: «Zur Lehrerin sagt man Sie».",
        "لا — «ihr» للجمع المألوف؛ النصّ: «Zur Lehrerin sagt man Sie».",
        "لا — «dich» ضمير مفعول، لا يُستعمل للمخاطبة المهذّبة؛ النصّ: «Zur Lehrerin sagt man Sie».",
      ],
    },
    {
      id: "r4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Warum lernt Amir Deutsch?",
      questionAr: "لماذا يتعلّم أمير الألمانية؟",
      options: [
        "Er möchte nach Tunesien fahren",
        "Er möchte hier studieren",
        "Er hat keine Zeit",
        "Er muss arbeiten",
      ],
      correctIndex: 1,
      explanation: "النص: «denn ich möchte hier studieren».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        "لا — النصّ: «ich möchte hier studieren»، لا السفر إلى تونس.",
        undefined,
        "لا — لم يُذكر نقص الوقت؛ السبب «ich möchte hier studieren».",
        "لا — النصّ لا يذكر عملاً؛ السبب «ich möchte hier studieren».",
      ],
    },
    {
      id: "r5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Wann beginnt der Deutschkurs?",
      questionAr: "متى تبدأ دورة الألمانية؟",
      options: [
        "Am Freitag",
        "Am Sonntag",
        "Am Montag",
        "Am Mittwoch",
      ],
      correctIndex: 2,
      explanation: "النص: «Der Kurs beginnt am Montag».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        "لا — النصّ: «Der Kurs beginnt am Montag».",
        "لا — الدورة تبدأ الاثنين لا الأحد: «Der Kurs beginnt am Montag».",
        undefined,
        "لا — «Der Kurs beginnt am Montag»، لا الأربعاء.",
      ],
    },
  ],
  redemittel: [
    {
      de: "Wie heißt du?",
      ar: "ما اسمك؟",
    },
    {
      de: "Woher kommst du?",
      ar: "من أين أنت؟",
    },
    {
      de: "Wie geht es Ihnen?",
      ar: "كيف حالك؟ (مع المعلّم)",
    },
    {
      de: "Wie geht es dir?",
      ar: "كيف حالك؟ (مع الصديق)",
    },
    {
      de: "Ich lerne gern Deutsch, denn ich möchte hier studieren.",
      ar: "أتعلّم الألمانية بسرور، لأني أريد أن أدرس هنا.",
    },
    {
      de: "Bis bald!",
      "ar": "إلى اللقاء، أراك قريباً!",
    },
  ],
  discussionAr: "قدّم نفسك أنت الآن على منوال أمير: اسمك، بلدك، مدينتك، عمرك، مهنتك أو دراستك، وسببُ تعلّمك الألمانية. اكتب خمس جملٍ على الأقلّ مستعملاً sein مرّةً والأفعال المنتظمة مرّتين، ثم اقرأها بصوتٍ عالٍ.",
};

export const listening: Lesson["listening"] = {
    items: [
      {
        id: "l1",
        title: "لقاء غير رسمي (informell)",
        lines: [
          { speaker: "Anna", de: "Hallo! Ich heiße Anna. Wie heißt du?", ar: "مرحباً! اسمي آنا. ما اسمك؟" },
          { speaker: "Sami", de: "Hallo Anna! Ich heiße Sami.", ar: "مرحباً آنا! اسمي سامي." },
          { speaker: "Sami", de: "Ich komme aus Tunesien. Und woher kommst du?", ar: "أنا من تونس. وأنتِ من أين؟" },
          { speaker: "Anna", de: "Ich komme aus Deutschland, aus Berlin.", ar: "أنا من ألمانيا، من برلين." },
          { speaker: "Sami", de: "Freut mich!", ar: "يسعدني لقاؤك!" },
        ],
      },
      {
        id: "l2",
        title: "لقاء رسمي (formell)",
        lines: [
          { speaker: "Herr Weber", de: "Guten Tag! Wie heißen Sie?", ar: "طاب يومك! ما اسم حضرتك؟" },
          { speaker: "Frau Mansour", de: "Guten Tag! Ich heiße Leila Mansour.", ar: "طاب يومك! اسمي ليلى منصور." },
          { speaker: "Herr Weber", de: "Woher kommen Sie, Frau Mansour?", ar: "من أين أنتِ يا سيدة منصور؟" },
          { speaker: "Frau Leila", de: "Ich komme aus Tunesien.", ar: "أنا من تونس." },
        ],
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد سماع الحوار الأول:",
        questionDe: "Wie heißt die Frau?",
        questionAr: "ما اسم الفتاة؟",
        options: ["Sami", "Anna", "Berlin", "Tunis"],
        correctIndex: 1,
        explanation: "قالت الفتاة: Ich heiße Anna — اسمها آنا.",
        errorType: "vocabulary",
        optionExplanations: [
          "سامي هو الرجل في الحوار: «Ich heiße Sami»؛ والسؤال عن اسم المرأة.",
          undefined,
          "برلين مدينة لا اسم شخص: «Ich komme aus Deutschland, aus Berlin».",
          "لم يقل أحد «Ich heiße Tunis»؛ والمرأة قالت «Ich heiße Anna».",
        ],
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Woher kommt Sami?",
        questionAr: "من أين سامي؟",
        options: ["aus Deutschland", "aus Berlin", "aus Tunesien", "aus Österreich"],
        correctIndex: 2,
        explanation: "قال سامي: Ich komme aus Tunesien — هو من تونس.",
        errorType: "vocabulary",
        optionExplanations: [
          "ألمانيا بلد آنا: «Ich komme aus Deutschland»؛ والسؤال عن سامي.",
          "برلين مدينة آنا «aus Berlin»؛ وسامي قال «Ich komme aus Tunesien».",
          undefined,
          "لم تُذكر النمسا «Österreich» في الحوار؛ والموطن المذكور تونس.",
        ],
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد سماع الحوار الثاني:",
        questionDe: "Wie heißt die Frau?",
        questionAr: "ما اسم السيدة في الحوار الرسمي؟",
        options: ["Frau Weber", "Leila Mansour", "Anna", "Sami"],
        correctIndex: 1,
        explanation: "قالت السيدة: Ich heiße Leila Mansour — اسمها ليلى منصور.",
        errorType: "vocabulary",
        optionExplanations: [
          "فيبر هو الرجل المُحاور: «Guten Tag! Wie heißen Sie?» قالها Herr Weber؛ والمرأة أجابت باسمها.",
          undefined,
          "آنا من الحوار الأول غير الرسمي «Ich heiße Anna»، لا من هذا الرسمي.",
          "سامي رجلٌ في الحوار الأول؛ والمتحدثة هنا «Ich heiße Leila Mansour».",
        ],
      },
    ],
  };

export const pronunciation: Lesson["pronunciation"] = {
    id: "p1",
    title: "الأصوات الأساسية: h في بداية الكلمة وصوت ei",
    items: [
      { de: "Hallo", ar: "مرحباً", note: "h في البداية تُنطق من الحلق بنَفَس خفيف: ها-لو" },
      { de: "heißen", ar: "يُسمى", note: "ei تُنطق «أَيْ» وليس «إي»: هاي-سِن" },
      { de: "wie", ar: "كيف", note: "الحرف w هنا يُنطق «ڤ»: ڤي" },
      { de: "woher", ar: "من أين", note: "ڤوهير — مع h بارزة في المنتصف" },
      { de: "Guten Tag", ar: "طاب يومك", note: "غوتن تاك — الـ g في آخر الكلمة تُهمس فتُنطق «ك»" },
    ],
    tip: "استمع إلى نموذج الكلمة ثم كررها بالسرعة التي تناسبك. التسجيل الذاتي قد يساعدك على ملاحظة محاولاتك، لكنه لا يقيس دقة النطق آلياً.",
    shadowing: [
      { de: "Hallo! Ich heiße Anna.", ar: "مرحباً! اسمي آنا.", tip: "انتبه: heiße تُنطق «هاي-سِه» وليس «هيسّه»" },
      { de: "Wie heißt du?", ar: "ما اسمك؟", tip: "هذا سؤال W؛ تكون نبرته في النمط المعتاد هابطة غالباً، بخلاف كثير من أسئلة نعم/لا. قد تتغير النبرة بحسب السياق." },
      { de: "Ich komme aus Tunesien.", ar: "أنا من تونس.", tip: "في komme تُنطق o قصيرة؛ لا تطِل الحركة، و e الأخيرة خفيفة." },
      { de: "Freut mich!", ar: "يسعدني لقاؤك!", tip: "مقطعان فقط: فرويت ميش" },
    ],
  };

export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "تدرّب على الإجابة كما لو كنت من تونس، بجملة كاملة تبدأ بـ Ich.",
      instructionDe: "Antworte mit Tunesien oder Tunis: Woher kommst du?",
      prompt: "Woher kommst du? (استخدم Tunesien أو Tunis في إجابتك)",
      acceptedAnswers: ["Ich komme aus Tunesien", "Ich komme aus Tunesien.", "Ich komme aus Tunis", "Ich komme aus Tunis."],
      sampleAnswer: "Ich komme aus Tunesien.",
      explanation: "الصيغة الصحيحة: Ich komme aus + البلد. انتبه إلى الفعل komme بعد ich.",
      errorType: "grammar",
    },
    {
      id: "w2",
      type: "transformation",
      instructionAr: "حوّل هذه الجملة إلى سؤال (نعم/لا): Du heißt Anna.",
      instructionDe: "Bilde eine Frage: Du heißt Anna.",
      prompt: "Du heißt Anna. → ؟",
      acceptedAnswers: ["Heißt du Anna", "Heißt du Anna?"],
      sampleAnswer: "Heißt du Anna?",
      explanation: "سؤال نعم/لا: الفعل أولاً ثم الفاعل — Heißt du Anna?",
      errorType: "word-order",
    },
    {
      id: "w3",
      type: "fill-blank",
      instructionAr: "أكمل الفراغات بالضمير المناسب من الخيارات:",
      template: "___ bin Anna. Und wie heißt ___? ___ heißt Sami.",
      blanks: [
        { correct: "Ich", options: ["Ich", "Du", "Er"] },
        { correct: "du", options: ["ich", "du", "er"] },
        { correct: "Er", options: ["Ich", "Du", "Er"] },
      ],
      explanation: "Ich (أنا) مع bin، du (أنتَ) في السؤال، Er (هو) مع heißt للحديث عن شخص ثالث.",
      errorType: "pronoun",
    },
  ];
