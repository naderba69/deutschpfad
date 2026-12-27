/**
 * a1-00 — المهارات: قراءة و استماع و نطق و كتابة (الجزء «skills»)
 * فُصل من a1-00.ts في الدفعة 95 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

/* 4) القراءة */
export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-00",
  titleDe: "Im Sprachenzentrum: Wie schreibt man das?",
  titleAr: "في مركز اللغات: كيف يُكتب هذا؟",
  textType: "dialog",
  paragraphs: [
    "Sprachenzentrum Leipzig – neuer Kurs: Deutsch A1, Montag um neun Uhr, Raum vier. Der Kurs ist für Studenten und Berufstätige.",
    "Name: Youssef Chaabane. Buchstabieren: C wie Cäsar, H wie Heinrich, A wie Anton, A wie Anton, B wie Berta, A wie Anton, N wie Nordpol, E wie Emil.",
    "Adresse: Goethestraße 12, Leipzig. Telefon: null, drei, vier, eins, sieben, neun.",
    "Hinweis: In Buchstabe spricht man ch wie in Buch (der harte ach-Laut). Bitte buchstabieren Sie langsam! Sie dürfen fragen, und der Lehrer antwortet langsam. Bringen Sie bitte einen Stift mit. Kennen Sie das Wort? Ihre Telefonnummer brauchen wir auch.",
  ],
  paragraphsAr: [
    "مركز اللغات بلايبتسيغ – دورة جديدة: ألماني A1، الاثنين الساعة التاسعة، القاعة الرابعة. الدورة للطلاب والعاملين.",
    "الاسم: يوسف شعبان. التهجئة: C كما في Cäsar، H كما في Heinrich، A كما في Anton، A كما في Anton، B كما في Berta، A كما في Anton، N كما في Nordpol، E كما في Emil.",
    "العنوان: شارع غوته رقم 12، لايبتسيغ. الهاتف: صفر، ثلاثة، أربعة، واحد، سبعة، تسعة.",
    "ملاحظة: في Buchstabe يُنطق ch كما في Buch (صوت ach الخلفي). من فضلك تهجَّ ببطء! يمكنكم أن تسألوا، والمعلم يجيب ببطء. أحضروا قلماً من فضلكم. هل تعرفون هذه الكلمة؟ ونحتاج أيضاً إلى رقم هاتفكم.",
  ],
  glossary: [
    {
      de: "das Sprachenzentrum",
      ar: "مركز اللغات",
      noteAr: "كلمة مركّبة من Sprache (لغة) و Zentrum (مركز)؛ محايدة: das Sprachenzentrum.",
    },
    {
      de: "der Kurs",
      ar: "الدورة",
      noteAr: "مذكّر: der Kurs، والجمع die Kurse.",
    },
    {
      de: "buchstabieren",
      ar: "يهجّئ (يكتب الكلمة حرفاً حرفاً)",
      noteAr: "فعل منتظم: ich buchstabiere · er buchstabiert؛ وتُستعمل في الطلب: Buchstabieren Sie bitte!",
    },
    {
      de: "langsam",
      ar: "ببطء",
      noteAr: "صفة وظرف: Bitte buchstabieren Sie langsam!",
    },
    {
      de: "die Adresse",
      ar: "العنوان",
      noteAr: "مؤنّثة، والجمع die Adressen. في النص: Goethestraße 12, Leipzig.",
    },
    {
      de: "das Telefon",
      ar: "الهاتف",
      noteAr: "محايدة: das Telefon؛ وأرقامه تُقرأ فرادى: null, drei, vier.",
    },
    {
      de: "der Raum",
      ar: "القاعة / الغرفة",
      noteAr: "الجمع بالإمالة: die Räume — مثال على أن ä علامة جمع لا زخرفة.",
    },
    {
      de: "der Buchstabe",
      ar: "الحرف",
      noteAr: "مذكّر: der Buchstabe؛ وفيه ch بعد u فيُنطق [x] كما في Buch.",
    },
    {
      de: "der Hinweis",
      ar: "التنبيه / الملاحظة",
      noteAr: "مذكّر: der Hinweis، والجمع die Hinweise؛ يُكتب في الإعلانات.",
    },
    {
      de: "die Telefonnummer",
      ar: "رقم الهاتف",
      noteAr: "مركّبة أيضاً، وجنسها من die Nummer. يمكن قراءة أرقام الهاتف فرادى أو في مجموعات بحسب العرف والموقف؛ يعرضها هذا الحوار فرادى للتدريب.",
    },
    {
      de: "kennen",
      ar: "يعرف (شخصاً أو مكاناً)",
      noteAr: "يُستعمل kennen غالباً لمعرفة شخص أو مكان أو شيء، و wissen لمعرفة معلومة أو حقيقة. هذا فرق إرشادي بين الفعلين، ولا يطابق تقسيماً عربياً ثابتاً في كل السياقات.",
    },
  ],
  questions: [
    {
      id: "r1",
      type: "multiple-choice",
      instructionAr: "اقرأ الإعلان ثم اختر:",
      questionDe: "Wo findet der Kurs statt?",
      questionAr: "أين تُعقد الدورة؟",
      options: [
        "In einer Schule",
        "In einem Büro in Tunesien",
        "Im Sprachenzentrum",
        "An der Universität",
      ],
      correctIndex: 2,
      explanation: "الإعلان الأول: «Sprachenzentrum Leipzig»، أي مركز اللغات في لايبتسيغ.",
      errorType: "comprehension",
      paragraph: 1,
      optionExplanations: [
        "لا — النصّ يذكر «Sprachenzentrum Leipzig»، أي مركز لغات، لا مدرسة.",
        "لا — الدورة في «Sprachenzentrum Leipzig» بليبتسيغ، لا في مكتب في تونس.",
        undefined,
        "لا — لم يُذكر أي تعبير عن جامعة؛ المكان في النصّ «Im Sprachenzentrum».",
      ],
    },
    {
      id: "r2",
      type: "multiple-choice",
      instructionAr: "انتبه لطريقة التهجّي في الفقرة الثانية:",
      questionDe: "Warum buchstabiert man den Namen?",
      questionAr: "لماذا يُهجّى الاسم؟",
      options: [
        "Weil der Name sehr lang ist",
        "Weil der Kurs in Leipzig ist",
        "Weil es ein Formular gibt",
        "Damit die Schreibweise klar ist",
      ],
      correctIndex: 3,
      explanation: "التهجئة حرفاً بحرف تضمن كتابة الاسم بشكل صحيح. أسماء التهجئة في الحوار تقليدية (A wie Anton…)، وليست الجدول المعياري الحالي في DIN 5009.",
      errorType: "spelling",
      paragraph: 2,
      optionExplanations: [
        "لا — لم يذكر النصّ طول الاسم؛ الغاية في «Buchstabieren: C wie Cäsar».",
        "لا — مدينة الدورة لا تفسّر التهجّي؛ النصّ يذكر «Buchstabieren» للاسم.",
        "لا — لا يذكر النصّ استمارة؛ يذكر «Buchstabieren: C wie Cäsar».",
        undefined,
      ],
    },
    {
      id: "r3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Welche Adresse steht im Text?",
      questionAr: "ما العنوان المذكور في النص؟",
      options: [
        "Goethestraße 12",
        "Goethestraße 21",
        "Gartenstraße 12",
        "Goethestraße 1",
      ],
      correctIndex: 0,
      explanation: "العنوان المكتوب: «Goethestraße 12, Leipzig».",
      errorType: "vocabulary",
      paragraph: 3,
      optionExplanations: [
        undefined,
        "لا — في النصّ «Adresse: Goethestraße 12»، فالرقم 21 غير صحيح.",
        "لا — الشارع في النصّ «Goethestraße»، لا «Gartenstraße».",
        "لا — الرقم في النصّ «Goethestraße 12»، لا «1» وحده.",
      ],
    },
    {
      id: "r4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Welches Wort spricht man mit dem harten ach-Laut?",
      questionAr: "أي كلمة تُنطق فيها ch بصوت ach الخلفي؟",
      options: [
        "Kurs",
        "Buchstabe",
        "Montag",
        "Hauptstadt",
      ],
      correctIndex: 1,
      explanation: "بعد u يُنطق ch في Buchstabe كما في Buch: [x] (ach-Laut).",
      errorType: "spelling",
      paragraph: 4,
      optionExplanations: [
        "لا — «Kurs» لا تحتوي ch؛ النصّ يذكر ch في «Buchstabe».",
        undefined,
        "لا — «Montag» لا تحتوي ch؛ الكلمة في النصّ «In Buchstabe spricht man ch wie in Buch».",
        "لا — «Hauptstadt» لا تحتوي ch؛ الكلمة المقصودة «Buchstabe».",
      ],
    },
    {
      id: "r5",
      type: "multiple-choice",
      instructionAr: "اقرأ الإعلان ثم اختر:",
      questionDe: "Wann beginnt der Kurs?",
      questionAr: "متى تبدأ الدورة؟",
      options: [
        "Am Dienstag um neun Uhr",
        "Am Montag um zehn Uhr",
        "Am Montag um neun Uhr",
        "Am Freitag um neun Uhr",
      ],
      correctIndex: 2,
      explanation: "الإعلان: «Montag um neun Uhr».",
      errorType: "comprehension",
      paragraph: 1,
      optionExplanations: [
        "لا — النصّ: «Deutsch A1, Montag um neun Uhr»، فالدورة الاثنين لا الثلاثاء.",
        "لا — الساعة في النصّ «Montag um neun Uhr»، لا العاشرة.",
        undefined,
        "لا — اليوم في النصّ «Montag um neun Uhr»، لا الجمعة.",
      ],
    },
  ],
  redemittel: [
    {
      de: "C wie Cäsar, H wie Heinrich",
      ar: "حرف C مثل Cäsar، وحرف H مثل Heinrich (طريقة تهجّي الحروف)",
    },
    {
      de: "A wie Anton, B wie Berta, E wie Emil.",
      ar: "أمثلة تقليدية للتهجّي: A كما في Anton، وB كما في Berta، وE كما في Emil؛ وهي غير الجدول الحالي في DIN 5009.",
    },
    {
      de: "Bitte buchstabieren Sie langsam!",
      ar: "من فضلك هجّئ ببطء!",
    },
    {
      de: "null, drei, vier, eins, sieben, neun",
      ar: "صفر، ثلاثة، أربعة، واحد، سبعة، تسعة",
    },
    {
      de: "Goethestraße 12, Leipzig",
      ar: "شارع غوته 12، لايبتسيغ",
    },
    {
      de: "Montag um neun Uhr",
      ar: "يوم الاثنين الساعة التاسعة",
    },
  ],
  discussionAr: "تخيّل أنّك في مكتب التسجيل: تهجَّ اسمك الكامل بالألمانية مستعملاً جدول التهجّي (X wie …)، ثمّ اذكر شارعك ورقم هاتفك رقماً رقماً. سجّل نفسك بالهاتف واستمع: هل نطقتَ W ڤاءً؟ وهل جعلتَ ei آيَ؟ وهل همستَ آخر Tag؟ أعد المحاولة حتى تسلم الثلاثة.",
};

/* 5) الاستماع */
export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "تهجئة الاسم في الهاتف",
        lines: [
          {
            speaker: "Sami",
            de: "Hallo, mein Name ist Sami Ben Ali.",
            ar: "مرحباً، اسمي سامي بن علي.",
          },
          {
            speaker: "Frau Weber",
            de: "Wie bitte? Können Sie das buchstabieren?",
            ar: "عذراً؟ هل يمكنك تهجئة ذلك؟",
          },
          {
            speaker: "Sami",
            de: "Ja, natürlich. S-A-M-I. B-E-N. A-L-I.",
            ar: "نعم بالطبع. إس-آه-إم-إي. بيه-إيه-إن. آه-إل-إي.",
          },
          {
            speaker: "Frau Weber",
            de: "Ah, vielen Dank, Herr Ben Ali!",
            ar: "آه، شكراً جزيلاً يا سيد بن علي!",
          },
        ],
      },
      {
        id: "l2",
        title: "حروف مشهورة في الكلمات",
        lines: [
          {
            speaker: "Lehrer",
            de: "Wie schreibt man „Schule“?",
            ar: "كيف تُكتب كلمة Schule (مدرسة)؟",
          },
          { speaker: "Mona", de: "S-C-H-U-L-E.", ar: "إس-تسيه-ها-وو-إل-إيه." },
          {
            speaker: "Lehrer",
            de: "Sehr gut! Und „Straße“?",
            ar: "ممتاز! وكلمة Straße (شارع)؟",
          },
          {
            speaker: "Mona",
            de: "S-T-R-A-Eszett-E.",
            ar: "إس-تيه-إر-آ-إس-تسِت-إيه.",
          },
          { speaker: "Lehrer", de: "Perfekt!", ar: "مثالي!" },
        ],
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wie heißt der Mann?",
        questionAr: "ما اسم الرجل؟",
        options: ["Sami Ben Ali", "Herr Weber", "Mona Ben Ali", "Sami Weber"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — «Weber» لقب المرأة في الحوار («Frau Weber») لا اسم الرجل؛ وهو يقول: «Hallo, mein Name ist Sami Ben Ali».", "لا — «Mona Ben Ali» خلط بين اسم المرأة في الحوار واسم الرجل؛ والرجل هو «Sami Ben Ali».", "لا — هذا تركيبٌ من اسم الرجل ولقب المرأة؛ فاسمه «Sami Ben Ali» وهو ما تهجّاه حرفاً حرفاً: «S-A-M-I. B-E-N. A-L-I»."],
        explanation: "قال: mein Name ist Sami Ben Ali — وتهجأه حرفاً حرفاً.",
        errorType: "vocabulary",
      },
      {
        id: "q2",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Wie schreibt man „Schule“?",
        questionAr: "كيف تُكتب Schule؟",
        options: ["S-C-H-U-L-E", "S-C-H-O-L-E", "S-H-U-L-E", "S-C-U-L-E"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — الصائت في «Schule» هو «u» لا «o»؛ وتهجئة مونا في الحوار: «S-C-H-U-L-E».", "لا — سقط حرف «C» من مجموعة «sch»؛ والتهجئة الكاملة: «S-C-H-U-L-E».", "لا — سقط حرف «H» من «sch»؛ والصحيح كما في الحوار: «S-C-H-U-L-E»."],
        explanation:
          "Schule بالطبع S-C-H-U-L-E — لاحظ sch معاً ثم u ثم l ثم e.",
        errorType: "spelling",
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Welcher Buchstabe ist in „Straße“?",
        questionAr: "أي حرف يوجد في Straße؟",
        options: ["ß", "ä", "ü", "ö"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — لا يوجد «ä» في «Straße»؛ والحرف الخاصّ فيها هو «ß» كما في التهجئة: «S-T-R-A-ß-E».", "لا — لا «ü» في كلمة «Straße»؛ والمسموع في التهجئة: «S-T-R-A-ß-E».", "لا — لا «ö» في «Straße»؛ والحرف المطلوب «ß»."],
        explanation: "Straße تحتوي ß — الحرف الحاد الذي يشبه ss.",
        errorType: "spelling",
      },
    ],
  };

/* 6) النطق */
export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "10 أمثلة على أصوات وأنماط ألمانية: sch و sp و pf — استمع وكرر",
    items: [
      {
        de: "ich",
        ar: "أنا",
        note: "في ich يظهر ich-Laut [ç]؛ لا يطابق الشين العربية. استمع إلى الصوت وتمرّن عليه."
      },
      { de: "Buch", ar: "كتاب", note: "ch خاء غليظة بعد u" },
      { de: "schön", ar: "جميل", note: "sch = ش + ö بشفتين مستديرتين" },
      { de: "mein", ar: "ملكي", note: "ei = آي: ماين" },
      { de: "Wien", ar: "فيينا", note: "ie = إي: ڤين" },
      { de: "neu", ar: "جديد", note: "eu = أُوي: نُوي" },
      { de: "Sport", ar: "رياضة", note: "sp في البداية = شپورت" },
      { de: "Stadt", ar: "مدينة", note: "st في البداية = شتات" },
      { de: "Apfel", ar: "تفاحة", note: "تتابع /p/ ثم /f/ من دون حركة فاصلة" },
      { de: "Vater", ar: "أب", note: "V = ف: فاتر" },
    ],
    tip: "اختر صوتاً واحداً من هذه القائمة، واستمع إلى أمثلته ثم كرره في كلمات الدرس. يمكنك تسجيل نفسك ومقارنة محاولاتك؛ هذا تدريب ذاتي وليس تقييماً آلياً للنطق.",
    shadowing: [
      { de: "Mein Name ist Anna.", ar: "اسمي آنا.", tip: "ei في Mein = آي" },
      {
        de: "Ich buchstabiere: A-N-N-A.",
        ar: "أتهجّى: آ-إن-إن-آ.",
        tip: "حرف A في الألمانية = آ",
      },
      {
        de: "Die Schule ist in der Stadt.",
        ar: "المدرسة في المدينة.",
        tip: "Schule = شولِه، Stadt = شتات",
      },
      {
        de: "Das Buch ist neu.",
        ar: "الكتاب جديد.",
        tip: "Buch = بوخ (خاء غليظة)",
      },
    ],
  };

/* 7) الكتابة */
export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "اكتب تهجئة الاسم Sami حرفاً حرفاً بالألمانية (ضع شرطة بين الحروف):",
      instructionDe: "Schreibe die Buchstabenfolge des Namens Sami auf.",
      prompt:
        "تهجئة الاسم Sami حرفاً حرفاً بالألمانية (مثال للتدريب)",
      acceptedAnswers: ["S-A-M-I", "S A M I"],
      sampleAnswer: "S-A-M-I",
      explanation:
        "التهجئة بالألمانية: كل حرف يُنطق باسمه الألماني (A=آ، B=بيه، C=تسه...).",
      errorType: "spelling",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل الفراغات بالحرف الصحيح (ei أو ie):",
      template: "M___n (لي) · W___n (فيينا) · l___ben (يحب) · n___n (لا)",
      blanks: [
        { correct: "ei", options: ["ei", "ie"] },
        { correct: "ie", options: ["ei", "ie"] },
        { correct: "ie", options: ["ei", "ie"] },
        { correct: "ei", options: ["ei", "ie"] },
      ],
      explanation:
        "المرجع: mein (آي [aɪ]) / Wien (إي [iː]) / lieben (إي [iː]) / nein (آي [aɪ]). ie = إي طويلة · ei = آي مركّبة.",
      errorType: "spelling",
    },
    {
      id: "w3",
      type: "dictation",
      instructionAr: "استمع واكتب ما تسمعه (جملة تحتوي أصواتاً مركبة):",
      audioText: "Die Schule ist schön und neu.",
      explanation:
        "لاحظ: Schule (ش) + schön (ش+ö) + neu (أُوي). الجملة: Die Schule ist schön und neu.",
      errorType: "spelling",
    },
  ];
