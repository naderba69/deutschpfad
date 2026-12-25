/**
 * a1-02 — المهارات: قراءة و استماع و نطق و كتابة (الجزء «skills»)
 * فُصل من a1-02.ts في الدفعة 96 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

/* 4) القراءة */
export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-02",
  titleDe: "Ein Foto aus Kairouan",
  titleAr: "صورة من القيروان",
  textType: "erzaehlung",
  paragraphs: [
    "Foto von meiner Familie: Links steht meine Mutter, rechts sitzt mein Vater. In der Mitte bin ich. Meine Familie ist groß. Das Foto ist alt.",
    "Meine Mutter ist Ärztin und mein Vater ist Lehrer. Meine Eltern sind seit 25 Jahren verheiratet.",
    "Ich habe zwei Geschwister: einen Bruder und eine Schwester. Meine Schwester Nour ist noch klein. Sie ist sieben Jahre alt.",
    "Der Onkel wohnt weit weg in Tunesien. Er ist nicht auf dem Foto.",
    "Jeden Sonntag telefoniere ich mit meiner Familie. Ich vermisse sie sehr. Am Wochenende besuche ich sie manchmal.",
  ],
  paragraphsAr: [
    "صورة من عائلتي: إلى اليسار أمي، وإلى اليمين أبي. وفي الوسط أنا. عائلتي كبيرة. الصورة قديمة.",
    "أمي طبيبة وأبي معلم. والداي متزوجان منذ 25 سنة.",
    "عندي أخ وأخت. أختي نور ما زالت صغيرة. عمرها سبع سنوات.",
    "العم يسكن بعيداً في تونس. وهو ليس في الصورة.",
    "كل يوم أحد أتصل بعائلتي هاتفياً. أشتاق إليهم كثيراً. في عطلة نهاية الأسبوع أزورهم أحياناً.",
  ],
  glossary: [
    {
      de: "das Foto",
      ar: "الصورة",
      noteAr: "محايدة، وجمعها الشائع die Fotos.",
    },
    {
      de: "der Lehrer / die Ärztin",
      ar: "المعلّم / الطبيبة",
      noteAr: "المهن تأتي بعد sein بلا أداة: Er ist Lehrer. والمؤنّث بالنهاية ‑in: der Arzt ⟵ die Ärztin (مع إمالة).",
    },
    {
      de: "verheiratet",
      ar: "متزوّج",
      noteAr: "صفة تُستعمل مع sein: Sie sind verheiratet. ومن أضدادها ledig (غير متزوج)؛ وتُستعملان لوصف الحالة الاجتماعية.",
    },
    {
      de: "in der Mitte",
      ar: "في الوسط",
      noteAr: "تعبير مكاني ثابت. وأخواته: links (يسار)، rechts (يمين)، oben (أعلى)، unten (أسفل) — وكلّها مفيدة لوصف الصور.",
    },
    {
      de: "weit weg",
      ar: "بعيد",
      noteAr: "تعبير من كلمتين، وضدّه in der Nähe (قريب). وتُستعمل مع sein: Die Familie ist weit weg.",
    },
    {
      de: "telefonieren mit",
      ar: "يتّصل هاتفياً بـ",
      noteAr: "الحرف mit يجرّ ما بعده حتماً: mit meinen Eltern. وستدرس هذا في باب الجرّ (Dativ).",
    },
    {
      de: "jeden Sonntag",
      ar: "كلّ يوم أحد",
      noteAr: "ظرف زمان في حالة النصب. والنمط عامّ: jeden Tag, jeden Montag, jede Woche.",
    },
    {
      de: "die Geschwister",
      ar: "الإخوة والأخوات",
      noteAr: "جمع فقط؛ والمفرد der Bruder أو die Schwester.",
    },
    {
      de: "vermissen",
      ar: "يشتاق إلى / يفتقد",
      noteAr: "يأخذ مفعوله مباشرة: Ich vermisse sie.",
    },
    {
      de: "alt",
      ar: "قديم / كبير في السن",
      noteAr: "للأشياء قديم، وللأشخاص كبير السن؛ ومقابله neu وjung. وتُستعمل مع Jahre: Sie ist sieben Jahre alt.",
    },
    {
      de: "klein",
      ar: "صغير",
      noteAr: "ومقابله groß؛ وفي النص: Meine Schwester Nour ist noch klein.",
    },
    {
      de: "der Onkel",
      ar: "العم",
      noteAr: "أخو الأب أو الأم؛ والمؤنّث die Tante.",
    },
  ],
  questions: [
    {
      id: "r1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Was ist die Mutter von Beruf?",
      questionAr: "ما مهنة الأم؟",
      options: [
        "Lehrerin",
        "Studentin",
        "Ärztin",
        "Köchin",
      ],
      correctIndex: 2,
      explanation: "الفقرة الثانية: «Meine Mutter ist Ärztin».",
      errorType: "vocabulary",
      paragraph: 2,
      optionExplanations: [
        "لا — «Meine Mutter ist Ärztin und mein Vater ist Lehrer»؛ المعلّم هو الأب.",
        "لا — النصّ لا يذكر أن الأم طالبة؛ «Meine Mutter ist Ärztin».",
        undefined,
        "لا — لم يُذكر الطبخ؛ «Meine Mutter ist Ärztin».",
      ],
    },
    {
      id: "r2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Wer ist nicht auf dem Foto?",
      questionAr: "من ليس في الصورة؟",
      options: [
        "Die Mutter",
        "Der Vater",
        "Ich",
        "Der Onkel",
      ],
      correctIndex: 3,
      explanation: "الفقرة الرابعة: «Er ist nicht auf dem Foto».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        "لا — الأم في الصورة: «Links steht meine Mutter».",
        "لا — الأب على اليمين في الصورة: «rechts sitzt mein Vater».",
        "لا — المتحدث في الوسط: «In der Mitte bin ich».",
        undefined,
      ],
    },
    {
      id: "r3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Wie viele Geschwister hat die Person?",
      questionAr: "كم أخاً أو أختاً لدى الشخص؟",
      options: [
        "Zwei",
        "Drei",
        "Eins",
        "Keine",
      ],
      correctIndex: 0,
      explanation: "الفقرة الثالثة: «zwei Geschwister».",
      errorType: "vocabulary",
      paragraph: 3,
      optionExplanations: [
        undefined,
        "لا — «Ich habe zwei Geschwister: einen Bruder und eine Schwester».",
        "لا — النصّ يقول «zwei Geschwister»، أي أخ وأخت.",
        "لا — النصّ: «Ich habe zwei Geschwister».",
      ],
    },
    {
      id: "r4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Wie alt ist die Schwester Nour?",
      questionAr: "كم عمر الأخت نور؟",
      options: [
        "Zwei Jahre",
        "Sieben Jahre",
        "Siebzehn Jahre",
        "Neun Jahre",
      ],
      correctIndex: 1,
      explanation: "الفقرة الثالثة: «Sie ist sieben Jahre alt».",
      errorType: "comprehension",
      paragraph: 3,
      optionExplanations: [
        "لا — «Sie ist sieben Jahre alt»، لا سنتان.",
        undefined,
        "لا — النصّ يقول «sieben Jahre alt».",
        "لا — الرقم في النصّ «sieben Jahre alt».",
      ],
    },
    {
      id: "r5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الخامسة ثم اختر:",
      questionDe: "Wie hält die Person Kontakt zur Familie?",
      questionAr: "كيف يبقى الشخص على اتصال بعائلته؟",
      options: [
        "Sie schreibt nie",
        "Sie besucht sie jeden Tag",
        "Sie telefoniert jeden Sonntag",
        "Sie wohnt bei ihr",
      ],
      correctIndex: 2,
      explanation: "الفقرة الخامسة: «Jeden Sonntag telefoniere ich mit meiner Familie».",
      errorType: "comprehension",
      paragraph: 5,
      optionExplanations: [
        "لا — النصّ: «Jeden Sonntag telefoniere ich mit meiner Familie»، لا كتابة.",
        "لا — النصّ يذكر الهاتف يوم الأحد: «Jeden Sonntag telefoniere ich»، لا زيارة يومية.",
        undefined,
        "لا — النصّ لا يذكر السكن معهم؛ «Jeden Sonntag telefoniere ich».",
      ],
    },
  ],
  redemittel: [
    {
      de: "Links steht meine Mutter, rechts sitzt mein Vater.",
      ar: "على اليسار تقف أمي، وعلى اليمين يجلس أبي.",
    },
    {
      de: "Ich habe zwei Geschwister: einen Bruder und eine Schwester.",
      ar: "لديّ أخ وأخت.",
    },
    {
      de: "Meine Mutter ist Ärztin und mein Vater ist Lehrer.",
      ar: "أمي طبيبة وأبي معلّم.",
    },
    {
      de: "Meine Eltern sind seit 25 Jahren verheiratet.",
      ar: "والداي متزوجان منذ 25 سنة.",
    },
    {
      de: "Jeden Sonntag telefoniere ich mit meiner Familie.",
      ar: "أتّصل بعائلتي كلّ يوم أحد.",
    },
  ],
  discussionAr: "اكتب أو قل وصفاً لصورة حقيقية أو متخيّلة على منوال أميرة؛ لا حاجة إلى مشاركة صورة شخصية أو معلومات خاصة. ابدأ بـ Das ist ein Foto von …، ثم استخدم links / rechts / in der Mitte، واذكر ما تعرفه عن الأشخاص وصلتهم بك. جرّب mein/meine و sein/ihr في سياق مناسب، ثم راجع: من المالك؟ وما الاسم المملوك؟ وهل الصيغة في حالة الرفع؟",
};

/* 5) الاستماع */
export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "حديث عن العائلة",
        audioNoteAr: "يستخدم هذا المشهد النطق الآلي في المتصفح (TTS)، وليس تسجيلاً بشرياً؛ وقد يختلف الصوت باختلاف الجهاز.",
        lines: [
          {
            speaker: "Mona",
            de: "Hallo Karim! Hast du Geschwister?",
            ar: "مرحباً كريم! هل لديك إخوة أو أخوات؟",
          },
          {
            speaker: "Karim",
            de: "Ja, ich habe einen Bruder und eine Schwester.",
            ar: "نعم، لدي أخ وأخت.",
          },
          { speaker: "Mona", de: "Wie heißen sie?", ar: "ما اسماهما؟" },
          {
            speaker: "Karim",
            de: "Mein Bruder heißt Youssef und meine Schwester heißt Nour.",
            ar: "أخي اسمه يوسف وأختي اسمها نور.",
          },
          { speaker: "Mona", de: "Und deine Eltern?", ar: "ووالداك؟" },
          {
            speaker: "Karim",
            de: "Meine Eltern wohnen in Tunis.",
            ar: "والداي يسكنان في تونس.",
          },
        ],
      },
      {
        id: "l2",
        title: "حوار صوتي: أختي لينا",
        audioNoteAr: "المقاطع مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً.",
        lines: [
          { speaker: "Karim", de: "Hallo Mona! Hast du Geschwister?", ar: "مرحباً منى! هل لديك إخوة أو أخوات؟", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-1.mp3" },
          { speaker: "Mona", de: "Ja, ich habe eine Schwester und einen Bruder.", ar: "نعم، لديّ أخت وأخ.", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-2.mp3" },
          { speaker: "Karim", de: "Wie heißt deine Schwester?", ar: "ما اسم أختك؟", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-3.mp3" },
          { speaker: "Mona", de: "Sie heißt Lina. Sie ist zwölf Jahre alt.", ar: "اسمها لينا. عمرها اثنتا عشرة سنة.", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-4.mp3" },
          { speaker: "Karim", de: "Wo wohnen deine Eltern?", ar: "أين يسكن والداك؟", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-5.mp3" },
          { speaker: "Mona", de: "Sie wohnen in Tunis. Lina wohnt auch dort.", ar: "يسكنان في تونس. ولينا تسكن هناك أيضاً.", audioSrc: "/audio/lessons/a1-02/ls-a1-02-2-6.mp3" },
        ],
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wie viele Geschwister hat Karim?",
        questionAr: "كم أخاً وأختاً لدى كريم؟",
        options: [
          "einen Bruder und eine Schwester",
          "zwei ältere Brüder und keine Schwester",
          "eine kleine Schwester, aber keinen Bruder",
          "gar keine Geschwister, er ist allein",
        ],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — لم يُذكر أخوان ولا صفة «älter»؛ وكريم يقول: «Ja, ich habe einen Bruder und eine Schwester».", "لا — النفي عكسُ المسموع؛ فأخوه مذكورٌ بالاسم: «Mein Bruder heißt Youssef».", "لا — هذا نفيٌ صريح لخلاف المسموع: «Ja, ich habe einen Bruder und eine Schwester»."],
        explanation:
          "قال كريم: ich habe einen Bruder und eine Schwester — أخ واحد وأخت واحدة.",
        errorType: "vocabulary",
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Wo wohnen die Eltern von Karim?",
        questionAr: "أين يسكن والدا كريم؟",
        options: ["in Sousse", "in Tunis", "in Berlin", "in Kairouan"],
        correctIndex: 1,
        optionExplanations: ["لا — سوسة لم تُذكر في الحوار؛ وكريم يقول: «Meine Eltern wohnen in Tunis».", undefined, "لا — برلين لم تُذكر في الحوار؛ والمسموع: «Meine Eltern wohnen in Tunis».", "لا — القيروان لم تُذكر في هذا الحوار؛ والجواب المسموع «in Tunis»."],
        explanation: "قال كريم: Meine Eltern wohnen in Tunis.",
        errorType: "vocabulary",
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "استمع إلى الحوار الثاني واختر الإجابة الصحيحة:",
        questionDe: "Wie heißt Monas Schwester?",
        questionAr: "ما اسم أخت منى؟",
        options: ["Lina", "Leila", "Nour"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — ليلى اسم أميرة في نص القراءة؛ أما منى فتقول: «Sie heißt Lina».", "لا — نور أخت أميرة في نص القراءة؛ أخت منى اسمها لينا."],
        explanation: "تقول منى: «Sie heißt Lina» — اسم أختها لينا.",
        errorType: "vocabulary",
      },
      {
        id: "q4",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "استمع وانتبه إلى العمر المذكور:",
        questionDe: "Wie alt ist Lina?",
        questionAr: "كم عمر لينا؟",
        options: ["Zwölf Jahre", "Sieben Jahre", "Neunzehn Jahre"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — سبع سنوات عمر نور في نص القراءة؛ أما لينا فعمرها «zwölf Jahre». ", "لا — تسعة عشر عاماً عمر يوسف في نص القراءة؛ أما لينا فعمرها اثنتا عشرة سنة."],
        explanation: "تقول منى: «Sie ist zwölf Jahre alt» — عمر لينا اثنتا عشرة سنة.",
        errorType: "vocabulary",
      },
      {
        id: "q5",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "استمع إلى الحوار: أين يسكن والدا منى؟",
        questionDe: "Wo wohnen Monas Eltern?",
        questionAr: "أين يسكن والدا منى؟",
        options: ["In Tunis", "In Berlin", "In Kairouan"],
        correctIndex: 0,
        optionExplanations: [undefined, "لا — برلين لم تُذكر في الحوار؛ والدا منى يسكنان في تونس حسب قولها.", "لا — القيروان مدينة جدّي أميرة في نص القراءة؛ والدا منى يسكنان في تونس."],
        explanation: "تجيب منى: «Sie wohnen in Tunis» — يسكن والداها في تونس.",
        errorType: "vocabulary",
      },
    ],
  };

/* 6) النطق */
export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "أصوات الأسرة: ch و sch و w",
    minimalPairs: [
      {
        id: "mp-a1-02-ch",
        title: "ch مقابل sch مقابل ach",
        titleDe: "ch vs. sch vs. ach",
        explanationAr: "ch في Kirche و ich صوت خفيف (ç) بعد الحركة الأمامية، أما sch في Kirsche فهي الشين. وفي ach يكون الصوت خلفياً.",
        pairs: [
        { a: "Kirche", aAr: "كنيسة", b: "Kirsche", bAr: "كرزة", note: "Kirche: ch خفيفة (ç). Kirsche: sch = ش." },
        { a: "ich", aAr: "أنا", b: "ach", bAr: "آه", note: "ich: ç أمامية خفيفة. ach: x خلفية (من الحلق)." },
        { a: "Lache", aAr: "بركة / ضحكة", b: "Lasche", bAr: "لسانة (قطعة جلد)", note: "Lache: ch خفيفة. Lasche: sch = ش." },
        ],
      },
    ],
    items: [
      {
        de: "ich",
        ar: "أنا",
        note: "[ɪç]: احتكاك حنكي خفيف بعد i. لا يطابق الشين [ʃ] ولا الخاء العربية الخلفية [x] تماماً؛ استمع إلى الصوت وقلّده برفق.",
      },
      { de: "Bruder", ar: "الأخ", note: "النطق التقريبي [ˈbʁuːdɐ]؛ u طويلة، و r الأخيرة تختلف باختلاف اللهجة." },
      { de: "Schwester", ar: "الأخت", note: "[ˈʃvɛstɐ]: sch مثل ش، و e قصيرة [ɛ] لا ياء طويلة؛ w تُنطق قريباً من ڤ." },
      { de: "Tochter", ar: "الابنة", note: "[ˈtɔxtɐ]: ch هنا [x]، قريب من الخاء العربية، و o قصيرة." },
      {
        de: "Geschwister",
        ar: "الإخوة والأخوات",
        note: "[ɡəˈʃvɪstɐ]: يبدأ المقطع بـg ألمانية [ɡ] ثم sch؛ لا يُنطق غيناً [ɣ].",
      },
    ],
    tip: "يوجد في الألمانية صوتان كتابيان لـch: Ich-Laut [ç] بعد الحركات الأمامية مثل i، و Ach-Laut [x] غالباً بعد الحركات الخلفية مثل a/o/u. هذه تقريبات صوتية؛ لا تساوِ [ç] بالشين أو بالخاء العربية.",
    shadowing: [
      {
        de: "Mein Bruder heißt Youssef.",
        ar: "أخي اسمه يوسف.",
        tip: "Mein = مايْن (ei = آي)",
      },
      {
        de: "Meine Schwester heißt Nour.",
        ar: "أختي اسمها نور.",
        tip: "Meine = ماي-نِه",
      },
      {
        de: "Meine Eltern wohnen in Tunis.",
        ar: "والداي يسكنان في تونس.",
        tip: "wohnen = ڤوه-نِن (wo تنطق ڤو)",
      },
      {
        de: "Das ist meine Familie!",
        ar: "هذه عائلتي!",
        tip: "Familie = فا-مي-ليِه (3 مقاطع)",
      },
    ],
  };

/* 7) الكتابة */
export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "اكتب جملة كاملة عن والد أميرة مستخدماً الاسم المعطى:",
      prompt: "Das ist mein Vater. Er heißt Ahmed. (أعد كتابة المعلومتين بجملة تبدأ بـ „Mein Vater …“)",
      acceptedAnswers: [
        "Mein Vater heißt Ahmed",
        "Mein Vater heißt Ahmed.",
      ],
      sampleAnswer: "Mein Vater heißt Ahmed.",
      explanation:
        "يُذكر الاسم بالفعل heißen: Mein Vater heißt Ahmed. الاسم Ahmed موجود في نص السؤال، لذا لا تحتاج إلى تخمينه.",
      errorType: "grammar",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل بـ mein أو meine:",
      template: "Das ist ___ Vater. Das ist ___ Mutter. Das ist ___ Kind.",
      blanks: [
        { correct: "mein", options: ["mein", "meine"] },
        { correct: "meine", options: ["mein", "meine"] },
        { correct: "mein", options: ["mein", "meine"] },
      ],
      explanation: "Vater مذكر → mein. Mutter مؤنث → meine. Kind محايد → mein.",
      errorType: "gender",
    },
  ];
