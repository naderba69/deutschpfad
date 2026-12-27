/**
 * a1-08 — المهارات: قراءة واستماع ونطق وكتابة (الجزء «skills»)
 * فُصل من a1-08.ts في المرحلة 4 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "r1",
  titleDe: "Ein Nachmittag im Kaufhaus",
  titleAr: "عصرٌ في المتجر الكبير",
  textType: "erzaehlung",
  paragraphs: [
    "Amira probiert im Kaufhaus eine Jacke an: Wie findest du diese Jacke? Sie steht vor dem Spiegel und fragt ihre Freundin nach ihrer ehrlichen Meinung. Im Herbst braucht man eine Jacke.",
    "Die schwarze Jacke gefällt mir sehr. Aber sie kostet 120 Euro. Das ist zu teuer, und ich kaufe sie heute nicht, auch wenn sie schön aussieht.",
    "Die blaue Jacke ist schön, aber sie passt mir nicht. Sie ist zu klein. Haben Sie Größe 38? Die Verkäuferin geht ins Lager und sucht eine größere Jacke.",
    "Die Verkäuferin: Gefällt Ihnen die grüne Jacke nicht? Sie steht Ihnen sehr gut! Die Farbe passt auch gut zu Ihren Augen und zu Ihrer Tasche.",
    "Amira: Doch, die grüne Jacke gefällt mir! Ich nehme sie. Sie probiert sie noch einmal vor dem Spiegel an und sagt, dass die Größe jetzt richtig ist. Die Verkäuferin lächelt zufrieden.",
    "An der Kasse: Die grüne Jacke kostet 45 Euro. Amira bezahlt mit 50 Euro und bekommt 5 Euro zurück. Sie sagt freundlich: Vielen Dank, auf Wiedersehen!",
  ],
  paragraphsAr: [
    "تجرّب أميرة جاكيتاً في المتجر الكبير: كيف تجدين هذه الجاكيت؟ تقف أمام المرآة وتسأل صديقتها عن رأيها الصريح. في الخريف يحتاج المرء سترة.",
    "الجاكيت السوداء تعجبني كثيراً. لكنها تكلّف 120 يورو. هذا غالٍ جداً، ولن أشتريها اليوم، رغم أنها تبدو جميلة.",
    "الجاكيت الزرقاء جميلة، لكنها لا تناسبني. للأسف مقاسها أصغر من اللازم. هل عندكم المقاس 38؟ تذهب البائعة إلى المخزن لتبحث عن جاكيت أكبر.",
    "البائعة: ألا تعجبك الجاكيت الخضراء؟ إنها تناسبك جداً! ولونها يتناسق أيضاً مع عينيك ومع حقيبتك.",
    "أميرة: بلى، الجاكيت الخضراء تعجبني! سآخذها. تجرّبها مرة أخرى أمام المرآة وتقول إن المقاس صار مناسباً الآن. البائعة تبتسم بارتياح.",
    "عند الصندوق: الجاكيت الخضراء تكلّف 45 يورو. تدفع أميرة بـ50 يورو وتستلم 5 يورو باقياً. تقول بلطف: شكراً جزيلاً، إلى اللقاء!",
  ],
  glossary: [
    {
      de: "das Kaufhaus",
      ar: "المتجر الكبير (متعدّد الأقسام)",
      noteAr: "مركّب من kaufen (يشتري) + Haus (بيت).",
    },
    {
      de: "probiert … an (anprobieren)",
      ar: "يُجرّب (ملابس)",
      noteAr: "فعل منفصل: sie probiert die Jacke an.",
    },
    {
      de: "die Verkäuferin",
      ar: "البائعة",
      noteAr: "المذكّر der Verkäufer؛ اللاحقة -in تصنع المؤنّث.",
    },
    {
      de: "die Größe",
      ar: "المقاس",
      noteAr: "Welche Größe haben Sie? طريقة مهذبة شائعة للسؤال عن المقاس.",
    },
    {
      de: "passt (passen)",
      ar: "يناسب (مقاساً)",
      noteAr: "مع الدّاتيف: Die Jacke passt mir.",
    },
    {
      de: "gefällt (gefallen)",
      ar: "يعجب",
      noteAr: "مع الدّاتيف: Der Mantel gefällt mir.",
    },
    {
      de: "steht (stehen)",
      ar: "يليق بـ",
      noteAr: "Blau steht dir gut — ليس معناه هنا «يقف».",
    },
    {
      de: "die Kasse",
      ar: "الصندوق (مكان الدفع)",
      noteAr: "an der Kasse bezahlen — يدفع عند الصندوق.",
    },
    {
      de: "bekommt … zurück (zurückbekommen)",
      ar: "يستلم الباقي",
      noteAr: "فعل منفصل: sie bekommt fünf Euro zurück.",
    },
    {
      de: "doch",
      ar: "بلى",
      noteAr: "تُستعمل هنا لرفض النفي والإجابة بالإيجاب؛ أما nein فيؤكد النفي.",
    },
    {
      de: "die Jacke",
      ar: "السترة / الجاكيت",
      noteAr: "مؤنّثة: die Jacke، والجمع die Jacken.",
    },
    {
      de: "der Spiegel",
      ar: "المرآة",
      noteAr: "مذكّر؛ وفي النص: vor dem Spiegel.",
    },
    {
      de: "die Farbe",
      ar: "اللون",
      noteAr: "مؤنّثة؛ وفي النص: Die Farbe passt auch gut zu Ihren Augen.",
    },
    {
      de: "das Lager",
      ar: "المخزن",
      noteAr: "محايد: das Lager؛ وفي النص: Die Verkäuferin geht ins Lager.",
    },
  ],
  questions: [
    {
      id: "rq1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Warum kauft Amira die schwarze Jacke nicht?",
      questionAr: "لماذا لا تشتري أميرة الجاكيت السوداء؟",
      options: [
        "Sie ist zu klein",
        "Sie gefällt ihr nicht",
        "Sie ist zu teuer",
        "Sie ist kaputt",
      ],
      correctIndex: 2,
      explanation: "الفقرة الثانية: «Das ist zu teuer».",
      errorType: "comprehension",
      paragraph: 2,
      optionExplanations: [
        "لا — «zu klein» تخص الجاكيت الزرقاء في الفقرة الثالثة، لا السوداء.",
        "لا — الجاكيت السوداء «gefällt mir sehr»، فهي تعجبها.",
        undefined,
        "لا — لم يُذكر أن الجاكيت مكسورة؛ النصّ: «Sie kostet 120 Euro».",
      ],
    },
    {
      id: "rq2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Was ist das Problem mit der blauen Jacke?",
      questionAr: "ما مشكلة الجاكيت الزرقاء؟",
      options: [
        "Sie ist zu teuer",
        "Sie ist zu groß",
        "Sie ist schmutzig",
        "Sie ist zu klein",
      ],
      correctIndex: 3,
      explanation: "الفقرة الثالثة: «Sie ist zu klein» — مقاسها أصغر من المطلوب، لا أكبر من اللازم.",
      errorType: "comprehension",
      paragraph: 3,
      optionExplanations: [
        "لا — السعر 120 Euro للجاكيت السوداء، لا للزرقاء.",
        "لا — النصّ: «Sie ist zu klein»، لا كبيرة.",
        "لا — لم يُذكر أن الجاكيت «Sie ist schmutzig»؛ النصّ: «Sie ist zu klein».",
        undefined,
      ],
    },
    {
      id: "rq3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرتين الرابعة والخامسة ثم اختر:",
      questionDe: "Warum antwortet Amira mit „Doch“?",
      questionAr: "لماذا ترد أميرة بـ«Doch»؟",
      options: [
        "Weil die Frage negativ war und die Jacke ihr gefällt",
        "Weil sie die Frage auf Deutsch nicht ganz versteht",
        "Weil die Jacke für sie zu teuer ist und sie kein Geld hat",
        "Weil sie keine Größe hat",
      ],
      correctIndex: 0,
      explanation: "«Doch» تُستعمل للرد بالإيجاب على سؤال منفي.",
      errorType: "grammar",
      paragraph: 5,
      optionExplanations: [
        undefined,
        "لا — النصّ لا يذكر أنها لم تفهم السؤال؛ «Doch» جواب على سؤال منفي.",
        "لا — الجاكيت الخضراء سعرها 45 Euro، ولم تقل إنها غالية أو إن المال ينقصها.",
        "لا — الحجم مناسب الآن: «die Größe jetzt richtig ist».",
      ],
    },
    {
      id: "rq4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأخيرة ثم اختر:",
      questionDe: "Wie viel Geld bekommt Amira an der Kasse zurück?",
      questionAr: "كم باقياً تستلم أميرة عند الصندوق؟",
      options: [
        "Zehn Euro",
        "Fünf Euro",
        "Fünfzig Euro",
        "Vierzig Euro",
      ],
      correctIndex: 1,
      explanation: "الفقرة الأخيرة: «bezahlt mit 50 Euro und bekommt 5 Euro zurück».",
      errorType: "comprehension",
      paragraph: 6,
      optionExplanations: [
        "لا — الباقي 5 Euro: 50 − 45 = 5.",
        undefined,
        "لا — 50 Euro هو المبلغ الذي دفعته أميرة، لا الباقي.",
        "لا — 40 Euro لا تطابق 50 − 45.",
      ],
    },
    {
      id: "rq5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Welches Verb passt zur Größe?",
      questionAr: "أي فعل يناسب المقاس؟",
      options: [
        "kosten",
        "tragen",
        "passen",
        "kaufen",
      ],
      correctIndex: 2,
      explanation: "«Die blaue Jacke passt mir nicht»: passen يُستعمل مع المقاس والملابس.",
      errorType: "vocabulary",
      paragraph: 3,
      optionExplanations: [
        "لا — «kosten» تعني السعر، لا المقاس.",
        "لا — «tragen» تعني الارتداء، والمعنى هنا عن المقاس.",
        undefined,
        "لا — «kaufen» تعني الشراء، وهنا المعنى عن المقاس: «sie passt mir nicht».",
      ],
    },
  ],
  redemittel: [
    {
      de: "Wie findest du diese Jacke?",
      ar: "ما رأيك في هذه السترة؟",
    },
    {
      de: "Die blaue Jacke ist schön, aber sie passt mir nicht.",
      ar: "الجاكيت الزرقاء جميلة، لكنها لا تناسبني.",
    },
    {
      de: "Haben Sie Größe 38?",
      ar: "هل عندكم المقاس 38؟",
    },
    {
      de: "Das ist zu teuer.",
      ar: "هذا غالٍ جداً.",
    },
    {
      de: "Doch, die grüne Jacke gefällt mir!",
      ar: "بلى، الجاكيت الخضراء تعجبني!",
    },
    {
      de: "Vielen Dank, auf Wiedersehen!",
      ar: "شكراً جزيلاً، مع السلامة!",
    },
  ],
  discussionAr: "لو كنتَ مكان أميرة، اكتب أو جرّب أن تقول جملتين: الأولى تعبّر عن الإعجاب بـgefallen، والثانية عن المقاس بـpassen أو السعر. هذا السؤال مفتوح للتدريب ولا يُسجَّل دليلاً على أداء شفهي أو نطق.",
};

export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "في متجر الملابس",
        audioNoteAr: "يُنطق الحوار عبر TTS المدمج في المتصفح، لا عبر تسجيل بشري؛ وقد يختلف الصوت باختلاف الجهاز والمتصفح. لم يُختبر وضوح النطق أو مطابقته للنص.",
        lines: [
          {
            speaker: "Verkäuferin",
            de: "Guten Tag! Kann ich Ihnen helfen?",
            ar: "طاب يومك! هل أستطيع مساعدتك؟",
          },
          {
            speaker: "Mona",
            de: "Ja, ich suche eine Jacke.",
            ar: "نعم، أبحث عن سترة.",
          },
          {
            speaker: "Verkäuferin",
            de: "Welche Farbe möchten Sie?",
            ar: "أي لون تريدين؟",
          },
          {
            speaker: "Mona",
            de: "Blau, bitte.",
            ar: "باللون الأزرق، من فضلك.",
          },
          {
            speaker: "Verkäuferin",
            de: "Hier ist eine Jacke in Blau. Wie finden Sie sie?",
            ar: "هذه سترة باللون الأزرق. ما رأيك بها؟",
          },
          {
            speaker: "Mona",
            de: "Ich finde sie sehr schön! Was kostet sie?",
            ar: "أجدها جميلة جداً! بكم؟",
          },
          {
            speaker: "Verkäuferin",
            de: "Neununddreißig Euro.",
            ar: "تسعة وثلاثون يورو.",
          },
        ],
      },
      {
        id: "l2",
        title: "وصف ما يرتديه الأصدقاء",
        audioNoteAr: "يُنطق الحوار عبر TTS المدمج في المتصفح، لا عبر تسجيل بشري؛ وقد يختلف الصوت باختلاف الجهاز والمتصفح. لم يُختبر وضوح النطق أو مطابقته للنص.",
        lines: [
          {
            speaker: "Karim",
            de: "Schau mal! Ich habe ein Hemd.",
            ar: "انظر! لدي قميص.",
          },
          {
            speaker: "Anna",
            de: "Oh, sehr schön! Es ist rot, oder?",
            ar: "أوه، جميل جداً! إنه أحمر، صحيح؟",
          },
          {
            speaker: "Karim",
            de: "Ja, Rot ist meine Lieblingsfarbe.",
            ar: "نعم، الأحمر لوني المفضل.",
          },
          {
            speaker: "Anna",
            de: "Und ich trage heute ein Kleid. Das Kleid ist blau.",
            ar: "وأنا أرتدي اليوم فستاناً. الفستان أزرق.",
          },
          {
            speaker: "Karim",
            de: "Das Kleid finde ich sehr elegant!",
            ar: "أجد الفستان أنيقاً جداً!",
          },
        ],
      },
      {
        id: "l3",
        title: "Ein schwarzes T-Shirt kaufen",
        audioNoteAr: "بحسب بيانات المشروع، هذه المقاطع مولّدة آلياً (TTS) وليست تسجيلاً بشرياً. لا توجد بيانات موثقة عن هوية الأصوات، ولم تُتحقق مطابقة المقاطع للنص أو جودة النطق.",
        lines: [
          { speaker: "Verkäuferin", de: "Guten Tag! Kann ich Ihnen helfen?", ar: "طاب يومك! هل أستطيع مساعدتك؟", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-1.mp3" },
          { speaker: "Karim", de: "Ja, ich suche ein T-Shirt.", ar: "نعم، أبحث عن قميص قصير الأكمام.", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-2.mp3" },
          { speaker: "Verkäuferin", de: "Welche Farbe möchten Sie?", ar: "أي لون تريد؟", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-3.mp3" },
          { speaker: "Karim", de: "Ich möchte ein schwarzes T-Shirt, bitte.", ar: "أريد قميصاً أسود، من فضلك.", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-4.mp3" },
          { speaker: "Verkäuferin", de: "Hier ist ein schwarzes T-Shirt. Es kostet fünfzehn Euro.", ar: "هذا قميص أسود. ثمنه خمسة عشر يورو.", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-5.mp3" },
          { speaker: "Karim", de: "Das gefällt mir. Ich nehme es.", ar: "هذا يعجبني. سآخذه.", audioSrc: "/audio/lessons/a1-08/ls-a1-08-3-6.mp3" },
        ],
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Was sucht Mona?",
        questionAr: "ماذا تبحث منى؟",
        options: [
          "eine Jacke in Blau",
          "ein Hemd aus Baumwolle",
          "ein Kleid",
          "Schuhe aus Leder",
        ],
        correctIndex: 0,
        explanation: "أجابت Mona: Blau, bitte، ثم عرضت البائعة eine Jacke in Blau.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "لا — «ein Hemd aus Baumwolle» لم تطلبه منى؛ القميص ظهر في كلام الطرف الآخر، لا في طلبها «ich suche eine Jacke».",
          "الفستان «ein Kleid» في الجملة الأخيرة عن آنا، لا عن بحث منى.",
          "لم تُذكر أحذية جلدية «Schuhe aus Leder» في الحوار.",
        ],
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Was kostet die Jacke?",
        questionAr: "بكم السترة؟",
        options: ["39 Euro", "30 Euro", "33 Euro", "90 Euro"],
        correctIndex: 0,
        explanation: "قالت البائعة: Neununddreißig Euro = 39.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "الثلاثون «dreißig» غير منطوق؛ والجواب «Neununddreißig Euro» = 39.",
          "«dreiunddreißig» = 33؛ والمنطوق «neununddreißig» = 39.",
          "التسعون «neunzig»؛ والرقم المسموع تسعةٌ وثلاثون.",
        ],
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Was trägt Anna?",
        questionAr: "ماذا ترتدي آنا؟",
        options: [
          "ein Kleid",
          "ein Hemd",
          "eine Jacke",
          "eine Mütze",
        ],
        correctIndex: 0,
        explanation: "قالت آنا: Ich trage heute ein Kleid. Das Kleid ist blau.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "القميص «Ich habe ein Hemd» قاله المتحدث الآخر؛ وآنا قالت «ich trage heute ein Kleid».",
          "السترة ما بحثت عنه منى «ich suche eine Jacke»، لا ما ترتديه آنا.",
          "لم تُذكر قبعة «eine Mütze» في الحوار.",
        ],
      },
      {
        id: "q4",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Was sucht Karim?",
        questionAr: "عمّ يبحث كريم؟",
        options: ["Er sucht ein T-Shirt", "Er sucht eine Jacke", "Er sucht ein langes Hemd", "Er sucht ein Kleid"],
        correctIndex: 0,
        explanation: "قال كريم: Ja, ich suche ein T-Shirt.",
        errorType: "vocabulary",
        optionExplanations: [undefined, "السترة ظهرت في الحوار الآخر؛ كريم يبحث عن ein T-Shirt.", "لا — «ein langes Hemd» لم يُطلب؛ والقميص ذُكر في وصف ملابس كريم، لا في طلبه هنا.", "الفستان في حوار آنا؛ أما كريم فيبحث عن قميص قصير الأكمام."],
      },
      {
        id: "q5",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Welche Farbe möchte Karim?",
        questionAr: "أي لون يريد كريم؟",
        options: ["Die Farbe ist schwarz", "Die Farbe ist blau", "Die Farbe ist rot", "Die Farbe ist grün"],
        correctIndex: 0,
        explanation: "قال كريم: Ich möchte ein schwarzes T-Shirt, bitte.",
        errorType: "vocabulary",
        optionExplanations: [undefined, "الأزرق لون السترة في حوار منى والفستان في الحوار الآخر، لا طلب كريم.", "الأحمر لون قميص كريم المذكور في حوار الأصدقاء، لا لون ما يشتريه هنا.", "الأخضر لم يُذكر؛ طلب كريم اللون الأسود."],
      },
      {
        id: "q6",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Wie viel kostet das schwarze T-Shirt?",
        questionAr: "كم ثمن القميص الأسود؟",
        options: ["fünfzehn Euro", "zwanzig Euro", "zwölf Euro", "fünfundzwanzig Euro"],
        correctIndex: 0,
        explanation: "قالت البائعة: Es kostet fünfzehn Euro.",
        errorType: "vocabulary",
        optionExplanations: [undefined, "عشرون يورو لم تُذكر؛ السعر المسموع fünfzehn Euro.", "اثنا عشر يورو ليس السعر الذي قالته البائعة.", "لا — خمسة وعشرون يورو لم تُذكر؛ السعر المسموع fünfzehn Euro."],
      },
    ],
  };


export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "نطق الألوان والملابس: ei، au، ü، sch وطول الصوت",
    minimalPairs: [
      {
        id: "mp-a1-08-laenge",
        title: "طول الحركة: قصير مقابل طويل",
        titleDe: "Vokallänge: lang und kurz",
        explanationAr: "في الألمانية طول الحركة يغيّر المعنى. الحركة الطويلة تُمدّ قليلاً، والقصيرة تُنطق بسرعة وتتبعها غالباً أكثر من حرف ساكن.",
        pairs: [
        { a: "Miete", aAr: "إيجار", b: "Mitte", bAr: "منتصف", note: "Miete: i طويلة. Mitte: i قصيرة." },
        { a: "Staat", aAr: "دولة", b: "Stadt", bAr: "مدينة", note: "Staat: a طويلة. Stadt: a قصيرة." },
        { a: "Ofen", aAr: "فرن", b: "offen", bAr: "مفتوح", note: "Ofen: o طويلة. offen: o قصيرة." },
        { a: "Bett", aAr: "سرير", b: "Beet", bAr: "حوض زهور", note: "Bett: e قصيرة. Beet: e طويلة." },
        ],
      },
    ],
    items: [
      { de: "weiß", ar: "أبيض", note: "تقريباً /vaɪ̯s/: ei مثل /aɪ̯/، و ß صوت /s/ واحد، لا سّ مشددة؛ ڤايس تقريب كتابي." },
      { de: "blau", ar: "أزرق", note: "au يقترب من /aʊ̯/؛ «بلاو» تقريب كتابي للصوت." },
      { de: "grün", ar: "أخضر", note: "ü هو /yː/: اجعل اللسان قريباً من وضع /i/ مع تدوير الشفتين كما في /u/؛ لا يطابق ياءً عربية تماماً." },
      { de: "gelb", ar: "أصفر", note: "g في البداية /g/ (گ)، لا غ؛ e قصيرة، و b في آخر الكلمة تُنطق قريباً من p." },
      { de: "schwarz", ar: "أسود", note: "sch = /ʃ/ (ش)، w = /v/ (ڤ)، و z = /t͡s/؛ «شڤارتس» تقريب كتابي." },
      { de: "die Schuhe", ar: "الأحذية", note: "Schuh: /ʃuː/؛ h لا يُنطق ويشير هنا إلى طول u، و e الأخيرة في Schuhe صوت ضعيف /ə/." },
    ],
    tip: "أزرار الاستماع تستخدم TTS في المتصفح لا تسجيلاً بشرياً، وقد يختلف الصوت بحسب الجهاز. تدرّب على فروق واضحة: ei في weiß، au في blau، ü في grün، و sch/w/z في schwarz. التقريب العربي لا يطابق الصوت تماماً؛ استمع إلى النطق الآلي بوصفه نموذجاً مساعداً فقط.",
    shadowing: [
      {
        de: "Das Hemd ist rot.",
        ar: "القميص أحمر.",
        tip: "rot = /roːt/: o طويلة، لا قصيرة.",
      },
      {
        de: "Meine Jacke ist blau.",
        ar: "سترتي زرقاء.",
        tip: "blau = بلاو (au = آو)",
      },
      {
        de: "Wie findest du das Kleid?",
        ar: "ما رأيك في الفستان؟",
        tip: "Kleid = كلايت (ei = آي)",
      },
      {
        de: "Die Schuhe sind schwarz.",
        ar: "الأحذية سوداء.",
        tip: "schwarz = /ʃvaʁt͡s/؛ sch=/ʃ/، w=/v/، z=/t͡s/.",
      },
    ],
  };


export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "ترجم إلى الألمانية بجملتين كاملتين:",
      prompt: "أرتدي سترة. السترة زرقاء.",
      acceptedAnswers: [
        "Ich trage eine Jacke. Die Jacke ist blau.",
        "Ich trage eine Jacke. Sie ist blau.",
      ],
      sampleAnswer: "Ich trage eine Jacke. Die Jacke ist blau.",
      explanation:
        "اكتب جملة عن اللباس بـIch trage، ثم جملة خبرية عن اللون بـsein. الصفة الخبرية بعد sein تبقى بلا نهاية.",
      errorType: "grammar",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل بالألوان الصحيحة (rot/blau/grün):",
      template:
        "Der Himmel ist ___ (أزرق). Das Gras ist ___ (أخضر). Blut ist ___ (أحمر).",
      blanks: [
        { correct: "blau", options: ["blau", "grün", "rot"] },
        { correct: "grün", options: ["blau", "grün", "rot"] },
        { correct: "rot", options: ["blau", "grün", "rot"] },
      ],
      explanation: "السماء زرقاء (blau)، العشب أخضر (grün)، الدم أحمر (rot).",
      errorType: "vocabulary",
    },
    {
      id: "w3",
      type: "dictation",
      instructionAr: "استمع واكتب الجملة:",
      audioText: "Ich finde das Kleid sehr schön.",
      explanation: "أجد الفستان جميلاً جداً — Ich finde + الاسم + صفة الرأي.",
      errorType: "spelling",
    },
  ];
