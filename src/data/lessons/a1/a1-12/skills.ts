/**
 * a1-12 — المهارات: قراءة واستماع ونطق وكتابة (الجزء «skills»)
 * فُصل من a1-12.ts في المرحلة 4 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-12",
  titleDe: "Wetter in den vier Jahreszeiten",
  titleAr: "الطقس في الفصول الأربعة",
  textType: "blog",
  paragraphs: [
    "Amine wohnt seit einem Jahr in Hamburg. Er schreibt einen Blog über das Wetter.",
    "Der Sommer in Hamburg ist schön, aber kurz. Im Juli sind es oft zwanzig Grad.",
    "Im Herbst nehme ich immer einen Regenschirm mit, denn das Wetter ändert sich schnell.",
    "Der Winter ist kalt. In der Nacht sind es minus fünf Grad. Mir ist kalt, aber ich trage eine warme Jacke. Es ist wirklich kalt.",
    "Der Frühling ist meine Lieblingsjahreszeit. Ab März wird es wärmer und die Blumen blühen.",
    "Morgen regnet es. Nimm einen Regenschirm mit! Das Wetter wird bald besser. Das Wetter in Hamburg ist anders als in Tunesien.",
  ],
  paragraphsAr: [
    "يسكن أمين في هامبورغ منذ سنة. وهو يكتب مدونة عن الطقس.",
    "الصيف في هامبورغ جميل، لكنه قصير. في يوليو تكون الحرارة عشرين درجة غالباً.",
    "في الخريف آخذ دائماً مظلة معي، لأن الطقس يتغير بسرعة.",
    "الشتاء بارد. في الليل تكون الحرارة تحت الصفر بخمس درجات. أشعر بالبرد، لكني أرتدي سترة دافئة. الجوّ بارد حقاً.",
    "الربيع فصلي المفضل. منذ مارس يصبح الجو أدفأ وتتفتح الأزهار.",
    "غداً تمطر. خذ مظلة معك! سيتحسّن الطقس قريباً. الطقس في هامبورغ مختلف عن تونس.",
  ],
  glossary: [
    {
      de: "das Wetter ändert sich",
      ar: "الطقس يتبدّل",
      noteAr: "فعل انعكاسيّ: sich ändern.",
    },
    {
      de: "minus fünf Grad",
      ar: "خمس درجات تحت الصفر",
      noteAr: "في قياس الحرارة المعتاد يشيع fünf Grad؛ وللاسم جمع Grade في استعمالات أخرى.",
    },
    {
      de: "mir ist kalt",
      ar: "أشعر بالبرد",
      noteAr: "تعبير ألماني عن الإحساس؛ لا يعني أن Ich bin kalt خطأ مطلق أو أن حالة Dativ تقابل إعراباً عربياً بعينه.",
    },
    {
      de: "in der Nacht",
      ar: "في الليل",
      noteAr: "تركيب زمني مألوف يُحفظ كما هو.",
    },
    {
      de: "ab März",
      ar: "ابتداءً من مارس",
      noteAr: "مدى مفتوح.",
    },
    {
      de: "die Lieblingsjahreszeit",
      ar: "الفصل المفضّل",
      noteAr: "Lieblings- مكوّن أول في مركّب يدلّ على «المفضّل»؛ وفي المثال يعني الفصل المفضّل.",
    },
    {
      de: "der Regenschirm",
      ar: "المظلّة",
      noteAr: "مركّبة: Regen (مطر) + Schirm.",
    },
    {
      de: "der Sommer",
      ar: "الصيف",
      noteAr: "مذكّر؛ وفي النص: Der Sommer in Hamburg ist schön.",
    },
    {
      de: "der Winter",
      ar: "الشتاء",
      noteAr: "مذكّر؛ وفي النص: Der Winter ist kalt.",
    },
    {
      de: "der Frühling",
      ar: "الربيع",
      noteAr: "مذكّر؛ وفي النص: Der Frühling ist meine Lieblingsjahreszeit.",
    },
    {
      de: "der Herbst",
      ar: "الخريف",
      noteAr: "مذكّر؛ وفي النص: Im Herbst nehme ich immer einen Regenschirm mit.",
    },
    {
      de: "warm",
      ar: "دافئ / حار",
      noteAr: "صفة؛ وبصيغة المقارنة: wärmer (أدفأ).",
    },
    {
      de: "der Blog",
      ar: "المدونة",
      noteAr: "مذكّر؛ وفي النص: Er schreibt einen Blog über das Wetter.",
    },
  ],
  questions: [
    {
      id: "rq1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Wie lange wohnt Amine schon in Hamburg?",
      questionAr: "منذ متى يسكن أمين في هامبورغ؟",
      options: [
        "Seit zwei Monaten",
        "Seit einer Woche",
        "Seit einem Jahr",
        "Seit dem Winter",
      ],
      correctIndex: 2,
      explanation: "الفقرة الأولى: «seit einem Jahr».",
      errorType: "vocabulary",
      paragraph: 1,
      optionExplanations: [
        "لا — النصّ: «seit einem Jahr».",
        "لا — النصّ: «seit einem Jahr»، لا «Seit einer Woche».",
        undefined,
        "لا — الشتاء ليس مدة الإقامة؛ النصّ: «seit einem Jahr».",
      ],
    },
    {
      id: "rq2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Was sagt Amine über den Sommer in Hamburg?",
      questionAr: "ماذا يقول أمين عن الصيف في هامبورغ؟",
      options: [
        "Er ist kalt und lang",
        "Er regnet nie",
        "Er ist sehr heiß",
        "Er ist schön, aber kurz",
      ],
      correctIndex: 3,
      explanation: "الفقرة الثانية: «schön, aber kurz».",
      errorType: "comprehension",
      paragraph: 2,
      optionExplanations: [
        "لا — النصّ يقول «schön, aber kurz»، لا «kalt und lang».",
        "لا — النصّ لا يقول «Er regnet nie»؛ بل «Morgen regnet es».",
        "لا — ليس حاراً جداً؛ «im Juli sind es oft zwanzig Grad».",
        undefined,
      ],
    },
    {
      id: "rq3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Warum nimmt Amine im Herbst immer einen Regenschirm mit?",
      questionAr: "لماذا يأخذ أمين مظلة في الخريف دائماً؟",
      options: [
        "Denn das Wetter ändert sich schnell",
        "Weil er gern nass wird",
        "Weil es im Herbst nie regnet",
        "Weil der Schirm billig ist",
      ],
      correctIndex: 0,
      explanation: "الفقرة الثالثة: «denn das Wetter ändert sich schnell» (denn = لأن).",
      errorType: "vocabulary",
      paragraph: 3,
      optionExplanations: [
        undefined,
        "لا — لم يُذكر أنه يحب أن يتبلل.",
        "لا — النصّ يقول إنه يأخذ المظلة، فلا يعني أن الخريف لا يمطر أبداً.",
        "لا — لم يُذكر سعر المظلة.",
      ],
    },
    {
      id: "rq4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Wie kalt ist es im Winter in der Nacht?",
      questionAr: "كم تكون البرودة في الليل شتاءً؟",
      options: [
        "Fünf Grad plus",
        "Minus fünf Grad",
        "Zwanzig Grad",
        "Minus zwanzig Grad",
      ],
      correctIndex: 1,
      explanation: "الفقرة الرابعة: «In der Nacht sind es minus fünf Grad».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        "لا — «Fünf Grad plus» تعني خمس درجات فوق الصفر، والنص: «minus fünf Grad».",
        undefined,
        "لا — عشرون درجة ذُكرت للصيف في يوليو، لا للشتاء.",
        "لا — النصّ: «minus fünf Grad»، لا عشرين.",
      ],
    },
    {
      id: "rq5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الخامسة ثم اختر:",
      questionDe: "Welche Jahreszeit mag Amine am liebsten?",
      questionAr: "أي فصل يحب أمين أكثر؟",
      options: [
        "Den kalten Winter",
        "Den Herbst",
        "Den Frühling",
        "Den Sommer",
      ],
      correctIndex: 2,
      explanation: "الفقرة الخامسة: «Der Frühling ist meine Lieblingsjahreszeit».",
      errorType: "vocabulary",
      paragraph: 5,
      optionExplanations: [
        "لا — الشتاء وصفه بأنه بارد، لا المفضّل.",
        "لا — الخريف ذُكر ولم يُعتبر المفضّل.",
        undefined,
        "لا — الصيف ذُكر بأنه قصير، لا المفضّل.",
      ],
    },
  ],
  redemittel: [
    {
      de: "Im Juli sind es oft zwanzig Grad.",
      ar: "في يوليو تكون الحرارة عشرين درجة غالباً.",
    },
    {
      de: "Mir ist kalt, aber ich trage eine warme Jacke.",
      ar: "أشعر بالبرد، لكني أرتدي سترة دافئة.",
    },
    {
      de: "Ab März wird es wärmer und die Blumen blühen.",
      ar: "من مارس يصبح الجو أدفأ وتتفتح الأزهار.",
    },
    {
      de: "Morgen regnet es.",
      ar: "غداً تمطر.",
    },
    {
      de: "Nimm einen Regenschirm mit!",
      ar: "خذ مظلة معك!",
    },
    {
      de: "In der Nacht sind es minus fünf Grad.",
      ar: "في الليل تكون الحرارة خمس درجات تحت الصفر.",
    },
  ],
  discussionAr: "تدريب كتابة حرّ اختياري غير مسجّل كدليل على هدف كتابة: صف طقس بلدك في الفصول الأربعة، واذكر الفصل المفضّل لديك ولماذا. يمكنك ربط جملك بـund و aber و denn واستعمال werden للتعبير عن التحوّل.",
};

export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "تقرير الطقس",
        audioNoteAr: "يُشغَّل النص بصوت مولّد آلياً (TTS) من المتصفح، وليس تسجيلاً بشرياً. يعتمد الصوت المتاح على جهازك ومتصفحك؛ لم نتحقق من وضوح النطق أو طبيعته.",
        lines: [
          {
            speaker: "Sprecherin",
            de: "Guten Morgen! Das Wetter heute in Berlin: Am Morgen ist es kalt und windig.",
            ar: "صباح الخير! طقس اليوم في برلين: صباحاً الجو بارد وعاصف.",
          },
          {
            speaker: "Sprecherin",
            de: "Am Nachmittag scheint die Sonne und es wird warm.",
            ar: "بعد الظهر تشرق الشمس ويصبح الجو دافئاً.",
          },
          {
            speaker: "Sprecherin",
            de: "Am Abend regnet es in Berlin.",
            ar: "مساءً تمطر في برلين.",
          },
          {
            speaker: "Sprecherin",
            de: "Und morgen? Morgen schneit es in den Bergen.",
            ar: "وغداً؟ غداً تثلج في الجبال.",
          },
        ],
      },
      {
        id: "l2",
        title: "الطقس والفصول",
        audioNoteAr: "يُشغَّل النص بصوت مولّد آلياً (TTS) من المتصفح، وليس تسجيلاً بشرياً. يعتمد الصوت المتاح على جهازك ومتصفحك؛ لم نتحقق من وضوح النطق أو طبيعته.",
        lines: [
          {
            speaker: "Mona",
            de: "Wie ist das Wetter im Sommer in Tunesien?",
            ar: "كيف الطقس صيفاً في تونس؟",
          },
          {
            speaker: "Sami",
            de: "Bei uns in Tunesien ist es im Sommer oft sehr heiß und sonnig.",
            ar: "عندنا في تونس يكون الجو في الصيف حاراً جداً ومشمساً غالباً.",
          },
          { speaker: "Mona", de: "Und im Winter?", ar: "وفي الشتاء؟" },
          {
            speaker: "Sami",
            de: "Bei uns in Tunesien ist es im Winter oft kalt, und manchmal regnet es.",
            ar: "عندنا في تونس يكون الجو في الشتاء بارداً غالباً، وأحياناً تمطر.",
          },
        ],
      },
      {
        id: "l3",
        title: "Wetter am Wochenende",
        lines: [
          { speaker: "Moderatorin", de: "Wie wird das Wetter am Samstag?", ar: "كيف سيكون الطقس يوم السبت؟", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-1.mp3" },
          { speaker: "Meteorologe", de: "Am Morgen ist es bewölkt und kühl.", ar: "صباحاً سيكون الجو غائماً وبارداً قليلاً.", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-2.mp3" },
          { speaker: "Moderatorin", de: "Regnet es auch?", ar: "وهل ستمطر أيضاً؟", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-3.mp3" },
          { speaker: "Meteorologe", de: "Nein, es bleibt trocken.", ar: "لا، سيبقى الجو جافاً.", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-4.mp3" },
          { speaker: "Moderatorin", de: "Und wie wird es am Nachmittag?", ar: "وكيف سيكون بعد الظهر؟", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-5.mp3" },
          { speaker: "Meteorologe", de: "Dann scheint die Sonne und es wird wärmer.", ar: "عندئذ ستشرق الشمس وسيصبح الجو أدفأ.", audioSrc: "/audio/lessons/a1-12/ls-a1-12-3-6.mp3" },
        ],
        audioNoteAr: "المقاطع مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً. لم يُتحقق من مطابقة الصوت للنص أو وضوح النطق وطبيعته، ولا من ثبات هوية الصوت بين الدروس.",
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wie ist das Wetter am Morgen?",
        questionAr: "كيف الجو صباحاً؟",
        options: ["kalt und windig", "warm und sonnig", "heiß", "es schneit"],
        correctIndex: 0,
        explanation: "قالت المذيعة: Am Morgen ist es kalt und windig.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "عكس المذيعة: «Am Morgen ist es kalt und windig».",
          "لم تُذكر الحرارة «heiß» لصباح ذلك اليوم.",
          "لم يُذكر تساقط الثلج «Es schneit» في نشرة الصباح.",
        ],
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Was passiert am Abend in Berlin?",
        questionAr: "ماذا يحدث مساءً في برلين؟",
        options: [
          "Es regnet.",
          "Es schneit.",
          "Die Sonne scheint.",
          "Es ist heiß.",
        ],
        correctIndex: 0,
        explanation: "قالت: Am Abend regnet es in Berlin — تمطر.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "لم يُذكر ثلج «Es schneit»؛ بل «Am Abend regnet es in Berlin».",
          "الشمس «Die Sonne scheint» لم تُذكر لمساء برلين.",
          "لم تُذكر حرارة «heiß» في النشرة المسائية.",
        ],
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wie ist das Wetter im Sommer in Tunesien?",
        questionAr: "كيف الطقس صيفاً في تونس؟",
        options: [
          "oft sehr heiß und sonnig",
          "kalt, und es regnet",
          "windig",
          "es schneit",
        ],
        correctIndex: 0,
        explanation:
          "أجاب سامي عن سؤال الطقس في تونس بقوله Bei uns in Tunesien ist es im Sommer oft sehr heiß und sonnig؛ ينقل البند هذه المعلومة المنطوقة ولا يعمّمها على كل مكان أو وقت.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "عكس قول سامي: «Bei uns in Tunesien ist es im Sommer oft sehr heiß und sonnig».",
          "الرياح «windig» ذُكرت عن صباح النشرة، لا عن صيف تونس.",
          "لم يُذكر ثلج «Es schneit» في الصيف التونسي.",
        ],
      },
      {
        id: "q4", itemId: "l3", type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wie ist das Wetter am Samstagmorgen?", questionAr: "كيف سيكون الطقس صباح السبت؟",
        options: ["bewölkt und kühl", "heiß und sonnig", "windig, es regnet", "es schneit"], correctIndex: 0,
        explanation: "تذكر النشرة أن الصباح غائم وبارد قليلاً.", errorType: "vocabulary",
      },
      {
        id: "q5", itemId: "l3", type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Regnet es am Samstag?", questionAr: "هل ستمطر يوم السبت؟",
        options: ["Nein, es bleibt trocken.", "Ja, am Morgen regnet es.", "Ja, am Nachmittag regnet es.", "Nein, später schneit es."], correctIndex: 0,
        explanation: "يقول خبير الطقس إن الجو سيبقى جافاً.", errorType: "vocabulary",
      },
      {
        id: "q6", itemId: "l3", type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Was passiert am Nachmittag?", questionAr: "ماذا يحدث بعد الظهر؟",
        options: ["Die Sonne scheint, es wird wärmer.", "Der Himmel bleibt grau, es wird kälter.", "Es regnet weiter, und es bleibt kühl.", "Der Wind wird stärker, es bleibt kalt."], correctIndex: 0,
        explanation: "بعد الظهر تشرق الشمس وتصبح الحرارة أدفأ.", errorType: "vocabulary",
      },
    ],
  };


export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "أصوات الطقس: w و sch و g",
    items: [
      {
        de: "das Wetter",
        ar: "الطقس",
        note: "في الألمانية القياسية يبدأ w بصوت قريب من /v/؛ والكتابة العربية تقريب تقريبي فقط.",
      },
      {
        de: "die Sonne",
        ar: "الشمس",
        note: "يورد Duden النطق [ˈzɔnə]: يبدأ الصوت بـ/z/، وفيه حركة قصيرة؛ والتهجئة العربية تقريبية.",
      },
      {
        de: "der Regen",
        ar: "المطر",
        note: "يظهر /eː/ و/g/ في تدوين Duden للمركّب Regenwetter؛ g هنا صوت وقفي مجهور، لا صوت غ /ɣ/ العربي. التقريب العربي غير معياري.",
      },
      {
        de: "der Schnee",
        ar: "الثلج",
        note: "sch يقابل /ʃ/ و ee طويلة في هذا المثال؛ دوّن الصوت ولا تعتمد على نقل عربي حرفي.",
      },
      {
        de: "kalt / warm",
        ar: "بارد / دافئ",
        note: "في warm يبدأ w بالصوت الألماني /v/؛ لا يقابل حرفاً عربياً مطابقاً تماماً.",
      },
      {
        de: "der Wind",
        ar: "الريح",
        note: "w يبدأ بـ/v/؛ و i قصيرة، و d النهائية تُسمع عادةً /t/ في النطق القياسي.",
      },
    ],
    tip:
      "هذه إشارات تقريبية للتدريب وليست تهجئة صوتية معيارية بالعربية؛ لا تستنتج قاعدة عامة عن مضاعفة الحروف من كلمة Schnee وحدها.",
    shadowing: [
      { de: "Es ist kalt.", ar: "الجو بارد.", tip: "kalt = /kalt/ بحركة قصيرة؛ لا تمدّ a. التقريب العربي ليس تدويناً صوتياً معيارياً." },
      {
        de: "Die Sonne scheint.",
        ar: "تشرق الشمس.",
        tip: "scheint = شاينت (ei = آي)",
      },
      {
        de: "Es regnet heute.",
        ar: "تمطر اليوم.",
        tip: "g في regnet صوت /g/ مجهور؛ ليس صوت غ /ɣ/ العربي. التقريب الصوتي بالعربية غير دقيق.",
      },
      {
        de: "Im Winter schneit es.",
        ar: "في الشتاء تثلج.",
        tip: "schneit = شنايت",
      },
    ],
  };


export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr:
        "اكتب جملة كاملة تطابق معطيات الطقس المحددة:",
      prompt: "Beschreibe: heute sonnig und warm.",
      acceptedAnswers: [
        "Heute ist es sonnig und warm.",
        "Es ist heute sonnig und warm.",
        "Das Wetter ist heute sonnig und warm.",
        "Heute scheint die Sonne und es ist warm.",
        "Die Sonne scheint heute und es ist warm.",
        "Heute ist es warm und die Sonne scheint.",
        "Heute ist das Wetter sonnig und warm.",
        "Heute ist es warm und sonnig.",
        "Es ist heute warm und sonnig.",
        "Das Wetter ist heute warm und sonnig.",
      ],
      sampleAnswer: "Heute ist es sonnig und warm.",
      caseSensitive: true,
      explanation:
        "الإجابة المنتظرة جملة كاملة تحفظ المعنيين: اليوم مشمس ودافئ. تقبل الصيغ المدرجة التي تنقل المعطيات نفسها؛ لا تُحتسب الإجابة النموذجية ما لم تطابق إحدى الصيغ المقبولة.",
      errorType: "grammar",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل بتصريف werden:",
      template: "Ich ___ müde. Du ___ schnell müde. Es ___ kalt. Wir ___ alt.",
      blanks: [
        { correct: "werde", options: ["werde", "wirst", "wird"] },
        { correct: "wirst", options: ["werde", "wirst", "wird"] },
        { correct: "wird", options: ["werde", "wirst", "wird"] },
        { correct: "werden", options: ["werden", "werdet", "wirst"] },
      ],
      explanation: "سلم werden: werde، wirst، wird، werden، werdet، werden.",
      errorType: "conjugation",
    },
    {
      id: "w3",
      type: "dictation",
      instructionAr: "استمع واكتب الجملة:",
      audioText: "Im Winter wird es kalt.",
      caseSensitive: true,
      explanation: "في الشتاء يصبح الجو بارداً — wird (werden مع es).",
      errorType: "spelling",
    },
  ];
