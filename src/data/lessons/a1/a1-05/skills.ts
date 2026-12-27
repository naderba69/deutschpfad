/**
 * a1-05 — المهارات: قراءة واستماع ونطق وكتابة (الجزء «skills»)
 * فُصل من a1-05.ts في المرحلة 4 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-05",
  titleDe: "Ein ganz normaler Dienstag",
  titleAr: "ثلاثاء عادي جداً",
  textType: "blog",
  paragraphs: [
    "Ich heiße Tarek. Heute ist Dienstag. Mein Tag beginnt um halb sechs, denn ich arbeite als Krankenpfleger. Ich stehe früh auf. Der Wecker klingelt um halb sechs. Zuerst dusche ich.",
    "Meine Schicht fängt um sieben Uhr an und ist um sechzehn Uhr zu Ende. Ich fahre mit der U-Bahn zur Arbeit. Die Fahrt dauert zwanzig Minuten. Das Krankenhaus ist groß. Um Viertel vor sechs frühstücke ich schnell.",
    "In der Mittagspause esse ich in der Kantine. Am Abend sehe ich fern. Am Wochenende möchte ich lange fernsehen.",
    "Zweimal pro Woche gehe ich ins Fitnessstudio. Montags bin ich immer müde, weil die Woche lang ist.",
    "Ich rufe meine Mutter fast jeden Tag an. Um Mitternacht gehe ich selten ins Bett.",
  ],
  paragraphsAr: [
    "اسمي طارق. اليوم الثلاثاء. يبدأ يومي في الخامسة والنصف، لأني أعمل ممرضاً. أستيقظ مبكراً. يرنّ المنبّه في الخامسة والنصف. أستحم أولاً.",
    "تبدأ نوبتي في السابعة وتنتهي في الرابعة عصراً. أذهب إلى العمل بالمترو. الرحلة تستغرق عشرين دقيقة. المستشفى كبير. أفطر في السادسة إلا ربعاً بسرعة.",
    "في استراحة الظهر آكل في المقصف. في المساء أشاهد التلفاز. في عطلة نهاية الأسبوع أريد أن أشاهد التلفاز طويلاً.",
    "مرتين في الأسبوع أذهب إلى النادي الرياضي. أكون دائماً متعباً أيام الإثنين لأن الأسبوع طويل.",
    "أتصل بأمي تقريباً كل يوم. نادراً ما أذهب إلى السرير بعد منتصف الليل.",
  ],
  glossary: [
    {
      de: "der Krankenpfleger",
      ar: "الممرّض",
      noteAr: "مركّب من krank (مريض) و Pfleger (مقدّم رعاية)، والمؤنّث Krankenpflegerin. وتُستعمل أيضاً die Pflegefachkraft؛ وهي مؤنثة نحوياً، ويورد Duden أن المسمّى المهني في ألمانيا منذ 2020 هو Pflegefachfrau أو Pflegefachmann.",
    },
    {
      de: "die Schicht",
      ar: "نوبة العمل",
      noteAr: "مؤنّثة. من مركّباتها Frühschicht (نوبة صباحية) و Spätschicht (مسائية) و Nachtschicht (ليلية). وتشيع المناوبات في بعض وظائف التمريض، لكن طبيعة الدوام تختلف بحسب الوظيفة ومكان العمل.",
    },
    {
      de: "die U-Bahn",
      ar: "المترو / قطار الأنفاق",
      noteAr: "اختصار Untergrundbahn، ومؤنّثة لأنّ die Bahn مؤنّثة. ويصحبها mit + Dativ: mit der U-Bahn fahren.",
    },
    {
      de: "die Fahrt dauert …",
      ar: "تستغرق الرحلة…",
      noteAr: "يصف مدّة الرحلة أو الحدث: Die Fahrt dauert 20 Minuten. ولذكر الوقت الذي يحتاجه شخص، نقول غالباً: Ich brauche 20 Minuten.",
    },
    {
      de: "das Fitnessstudio",
      ar: "النادي الرياضي / صالة اللياقة البدنية",
      noteAr: "المكان الذي تُمارَس فيه تمارين اللياقة؛ ويستعمل Duden أيضاً Fitnesscenter مرادفاً.",
    },
    {
      de: "die Mittagspause",
      ar: "استراحة الغداء",
      noteAr: "مؤنّثة. من التراكيب الشائعة eine Pause machen و eine Pause einlegen؛ احفظ التركيب الكامل ولا تنقل صياغة تعبير إنجليزي إلى الألمانية حرفياً.",
    },
    {
      de: "die Kantine",
      ar: "المقصف / مطعم المؤسّسة",
      noteAr: "تعني مطعم المؤسسة أو المقصف؛ ولا تدل الكلمة وحدها على أن الطعام مدعوم السعر.",
    },
    {
      de: "zu Ende sein",
      ar: "ينتهي",
      noteAr: "تعبير ثابت: Die Schicht ist zu Ende. ومرادفه الفعل enden أو aufhören (وهو منفصل: Es hört auf).",
    },
    {
      de: "fernsehen",
      ar: "يشاهد التلفاز",
      noteAr: "فعل قابل للفصل: ich sehe fern؛ وهنا: Am Abend sehe ich fern.",
    },
    {
      de: "die Mitternacht",
      ar: "منتصف الليل",
      noteAr: "مؤنّثة؛ وفي النص: Um Mitternacht gehe ich selten ins Bett.",
    },
    {
      de: "früh",
      ar: "مبكراً / في الصباح الباكر",
      noteAr: "ظرف زمان؛ وفي النص: Ich stehe früh auf.",
    },
  ],
  questions: [
    {
      id: "r1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Wann steht Tarek auf?",
      questionAr: "متى يستيقظ طارق؟",
      options: [
        "Um sieben Uhr",
        "Um Mitternacht",
        "Um halb sechs",
        "Um sechzehn Uhr",
      ],
      correctIndex: 2,
      explanation: "الفقرة الأولى: «Mein Tag beginnt um halb sechs» (halb sechs = 5:30).",
      errorType: "vocabulary",
      paragraph: 1,
      optionExplanations: [
        "لا — «Um sieben Uhr» بداية النوبة لا الاستيقاظ: «Meine Schicht fängt um sieben Uhr an».",
        "لا — «Um Mitternacht gehe ich selten ins Bett»، وقت النوم لا الاستيقاظ.",
        undefined,
        "لا — «Um sechzehn Uhr» نهاية النوبة: «ist um sechzehn Uhr zu Ende».",
      ],
    },
    {
      id: "r2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الخامسة ثم اختر:",
      questionDe: "Wie oft telefoniert Tarek mit seiner Mutter?",
      questionAr: "كم مرة يتصل طارق بأمه؟",
      options: [
        "Nie",
        "Einmal im Jahr",
        "Zweimal pro Woche",
        "Fast jeden Tag",
      ],
      correctIndex: 3,
      explanation: "الفقرة الخامسة: «Ich rufe meine Mutter fast jeden Tag an».",
      errorType: "comprehension",
      paragraph: 5,
      optionExplanations: [
        "لا — النصّ: «Ich rufe meine Mutter fast jeden Tag an».",
        "لا — «Einmal im Jahr» لم يُذكر؛ النصّ: «fast jeden Tag».",
        "لا — «Zweimal pro Woche» يخص النادي الرياضي: «Zweimal pro Woche gehe ich ins Fitnessstudio».",
        undefined,
      ],
    },
    {
      id: "r3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Wie fühlt sich Tarek montags?",
      questionAr: "كيف يشعر طارق أيام الإثنين؟",
      options: [
        "Immer müde",
        "Immer glücklich",
        "Sehr nervös",
        "Krank",
      ],
      correctIndex: 0,
      explanation: "الفقرة الرابعة: «Montags bin ich immer müde».",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        undefined,
        "لا — النصّ: «Montags bin ich immer müde»، لا سعيداً.",
        "لا — «Sehr nervös» لم يُذكر؛ النصّ: «Montags bin ich immer müde».",
        "لا — «Krank» لم يُذكر؛ النصّ: «Montags bin ich immer müde, weil die Woche lang ist».",
      ],
    },
    {
      id: "r4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Welcher Teil des Verbs steht am Satzende in „Ich stehe früh auf“?",
      questionAr: "أي جزء من الفعل يقع في آخر الجملة؟",
      options: [
        "stehe",
        "auf",
        "früh",
        "Ich",
      ],
      correctIndex: 1,
      explanation: "الفعل المنفصل aufstehen: الجزء auf يقع في آخر الجملة.",
      errorType: "word-order",
      paragraph: 1,
      optionExplanations: [
        "لا — «stehe» الفعل المصرّف في الوسط، لا الجزء الأخير.",
        undefined,
        "لا — «früh» ظرف في وسط الجملة: «Ich stehe früh auf».",
        "لا — «Ich» الفاعل في أول الجملة، لا في آخرها.",
      ],
    },
    {
      id: "r5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Wie lange dauert die Fahrt zur Arbeit?",
      questionAr: "كم تستغرق الرحلة إلى العمل؟",
      options: [
        "Zehn Minuten",
        "Eine Stunde",
        "Zwanzig Minuten",
        "Sechzehn Minuten",
      ],
      correctIndex: 2,
      explanation: "الفقرة الثانية: «Die Fahrt dauert zwanzig Minuten».",
      errorType: "comprehension",
      paragraph: 2,
      optionExplanations: [
        "لا — النصّ: «Die Fahrt dauert zwanzig Minuten»، لا عشر دقائق.",
        "لا — الرحلة «zwanzig Minuten»، لا ساعة.",
        undefined,
        "لا — «sechzehn» وقت نهاية النوبة، لا مدة الرحلة: «Die Fahrt dauert zwanzig Minuten».",
      ],
    },
  ],
  redemittel: [
    {
      de: "Mein Tag beginnt um halb sechs.",
      ar: "يبدأ يومي في الخامسة والنصف.",
    },
    {
      de: "Ich stehe früh auf.",
      ar: "أستيقظ مبكراً.",
    },
    {
      de: "Meine Schicht fängt um sieben Uhr an und ist um sechzehn Uhr zu Ende.",
      ar: "تبدأ نوبتي في السابعة وتنتهي في الرابعة عصراً.",
    },
    {
      de: "Ich fahre mit der U-Bahn zur Arbeit.",
      ar: "أذهب إلى العمل بمترو الأنفاق.",
    },
    {
      de: "Die Fahrt dauert zwanzig Minuten.",
      ar: "الرحلة تستغرق عشرين دقيقة.",
    },
    {
      de: "Zweimal pro Woche gehe ich ins Fitnessstudio.",
      ar: "مرتين في الأسبوع أذهب إلى النادي الرياضي.",
    },
    {
      de: "Um Mitternacht gehe ich selten ins Bett.",
      ar: "نادراً ما أذهب إلى السرير عند منتصف الليل.",
    },
  ],
  discussionAr: "اكتب أو قل ثلاثاً أو أربع جمل قصيرة عن يوم عادي: اذكر نشاطاً صباحاً وآخر مساءً، واستعمل فعلاً منفصلاً ووقتاً أو ظرف تكرار. يمكنك اختيار الأوقات والأنشطة التي تناسبك.",
};

export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "l1",
        title: "يوم سامي",
        audioNoteAr: "النص يُنطق آلياً عبر أصوات المتصفح (TTS)، وليس تسجيلاً بشرياً؛ وقد تختلف الأصوات حسب الجهاز.",
        lines: [
          {
            speaker: "Sami",
            de: "Ich stehe am Morgen um sechs Uhr auf.",
            ar: "أنهض صباحاً في السادسة.",
          },
          {
            speaker: "Sami",
            de: "Dann frühstücke ich um halb sieben.",
            ar: "ثم أتناول الفطور في السادسة والنصف.",
          },
          {
            speaker: "Sami",
            de: "Um acht Uhr fange ich mit der Arbeit an.",
            ar: "في الثامنة أبدأ العمل.",
          },
          {
            speaker: "Sami",
            de: "Um zwölf Uhr esse ich zu Mittag.",
            ar: "أتناول الغداء في الثانية عشرة.",
          },
          {
            speaker: "Sami",
            de: "Am Abend sehe ich fern oder lese ein Buch.",
            ar: "مساءً أشاهد التلفاز أو أقرأ كتاباً.",
          },
        ],
      },
      {
        id: "l2",
        title: "أسئلة عن اليوم",
        audioNoteAr: "النص يُنطق آلياً عبر أصوات المتصفح (TTS)، وليس تسجيلاً بشرياً؛ وقد تختلف الأصوات حسب الجهاز.",
        lines: [
          { speaker: "Mona", de: "Wann stehst du auf?", ar: "متى تنهض؟" },
          {
            speaker: "Karim",
            de: "Ich stehe um sieben Uhr auf.",
            ar: "أنهض في السابعة.",
          },
          {
            speaker: "Mona",
            de: "Und was machst du am Abend?",
            ar: "وماذا تفعل مساءً؟",
          },
          {
            speaker: "Karim",
            de: "Ich räume das Zimmer auf und sehe fern.",
            ar: "أرتّب الغرفة وأشاهد التلفاز.",
          },
        ],
      },
      {
        id: "l3",
        title: "روتين يوم السبت",
        audioNoteAr: "المقاطع مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً. الحوار مثال تدريبي خيالي.",
        lines: [
          { speaker: "Mona", de: "Wann stehst du am Samstag auf?", ar: "متى تنهض يوم السبت؟", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-1.mp3" },
          { speaker: "Karim", de: "Am Samstag stehe ich um acht Uhr auf.", ar: "أنهض يوم السبت في الثامنة.", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-2.mp3" },
          { speaker: "Mona", de: "Was machst du am Vormittag?", ar: "ماذا تفعل قبل الظهر؟", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-3.mp3" },
          { speaker: "Karim", de: "Ich kaufe ein und räume mein Zimmer auf.", ar: "أتسوّق وأرتّب غرفتي.", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-4.mp3" },
          { speaker: "Mona", de: "Und was machst du am Abend?", ar: "وماذا تفعل مساءً؟", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-5.mp3" },
          { speaker: "Karim", de: "Am Abend sehe ich fern.", ar: "أشاهد التلفاز مساءً.", audioSrc: "/audio/lessons/a1-05/ls-a1-05-3-6.mp3" },
        ],
      },
    ],
    questions: [
      {
        id: "q1",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wann steht Sami auf?",
        questionAr: "متى ينهض سامي؟",
        options: [
          "um sechs Uhr",
          "um sieben Uhr",
          "um acht Uhr",
          "um zwölf Uhr",
        ],
        correctIndex: 0,
        explanation:
          "قال: Ich stehe am Morgen um sechs Uhr auf — السادسة صباحاً.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "السابعة غير مذكورة؛ والفطور «um halb sieben» = 6:30، والنهوض «um sechs Uhr».",
          "الثامنة بداية العمل: «Um acht Uhr fange ich mit der Arbeit an»، لا وقت النهوض.",
          "الثانية عشرة وقت الغداء: «Um zwölf Uhr esse ich zu Mittag».",
        ],
      },
      {
        id: "q2",
        itemId: "l1",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Was macht Sami am Abend?",
        questionAr: "ماذا يفعل سامي مساءً؟",
        options: [
          "fernsehen oder lesen",
          "arbeiten",
          "frühstücken",
          "schlafen bis zum Mittag",
        ],
        correctIndex: 0,
        explanation: "قال: Am Abend sehe ich fern oder lese ein Buch.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "العمل صباحاً: «Um acht Uhr fange ich mit der Arbeit an»، لا مساءً.",
          "الفطور في الصباح: «Dann frühstücke ich um halb sieben».",
          "لم يُذكر النوم حتى الظهر «schlafen bis zum Mittag»؛ بل قال «Am Abend sehe ich fern oder lese ein Buch».",
        ],
      },
      {
        id: "q3",
        itemId: "l2",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Wann steht Karim auf?",
        questionAr: "متى ينهض كريم؟",
        options: [
          "um sieben Uhr",
          "um sechs Uhr",
          "um viertel nach neun",
          "um halb acht",
        ],
        correctIndex: 0,
        explanation: "قال كريم: Ich stehe um sieben Uhr auf.",
        errorType: "vocabulary",
        optionExplanations: [
          undefined,
          "السادسة وقت سامي «Ich stehe … um sechs Uhr auf»، لا وقت كريم.",
          "لم تُذكر التاسعة وربعاً «um viertel nach neun» في الحوار.",
          "«halb acht» = 7:30، وكريم قال «um sieben Uhr» أي 7:00 بالضبط.",
        ],
      },
      {
        id: "q4",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة بعد الاستماع:",
        questionDe: "Wann steht Karim am Samstag auf?",
        questionAr: "متى ينهض كريم يوم السبت؟",
        options: ["um acht Uhr", "um sieben Uhr", "um neun Uhr", "um halb acht"],
        correctIndex: 0,
        optionExplanations: [undefined, "السابعة وقتٌ غير المذكور؛ قال كريم إنه ينهض في الثامنة.", "لم يقل إنه ينهض في التاسعة.", "«halb acht» تعني السابعة والنصف، لكن كريم قال «um acht Uhr»."],
        explanation: "قال: Am Samstag stehe ich um acht Uhr auf.",
        errorType: "vocabulary",
      },
      {
        id: "q5",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Was macht Karim am Vormittag?",
        questionAr: "ماذا يفعل كريم قبل الظهر؟",
        options: ["Er kauft ein und räumt sein Zimmer auf", "Er arbeitet und lernt heute Deutsch", "Er besucht seine Freunde und kocht", "Er schläft lange und sieht fern"],
        correctIndex: 0,
        optionExplanations: [undefined, "لم يذكر العمل أو تعلّم الألمانية؛ قال إنه يتسوّق ويرتّب غرفته.", "لم يذكر زيارة الأصدقاء أو الطبخ.", "النوم ومشاهدة التلفاز ليسا نشاطيه في الصباح؛ يشاهد التلفاز مساءً."],
        explanation: "قال: Ich kaufe ein und räume mein Zimmer auf.",
        errorType: "vocabulary",
      },
      {
        id: "q6",
        itemId: "l3",
        type: "multiple-choice",
        instructionAr: "اختر الإجابة الصحيحة:",
        questionDe: "Was macht Karim am Abend?",
        questionAr: "ماذا يفعل كريم مساءً؟",
        options: ["Er sieht am Abend fern", "Er liest lange ein Buch", "Er macht seine Hausaufgaben", "Er geht um sieben schlafen"],
        correctIndex: 0,
        optionExplanations: [undefined, "لم يذكر قراءة كتاب؛ قال إنه يشاهد التلفاز مساءً.", "الواجبات غير مذكورة في الحوار.", "لم يقل إنه ينام في السابعة؛ نشاطه المذكور هو مشاهدة التلفاز."],
        explanation: "أجاب: Am Abend sehe ich fern.",
        errorType: "vocabulary",
      },
    ],
  };


export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "p1",
    title: "أصوات اليوم: st، ch، و ü",
    minimalPairs: [
      {
        id: "mp-a1-05-ue",
        title: "الحرف ü: طويل وقصير",
        titleDe: "ü: lang und kurz",
        explanationAr: "ü تُنطق بشفتين مستديرتين ولسان للأمام، فلا تشبه u ولا o. انتبه إلى الفرق بين Hüte الطويلة و Hütte القصيرة.",
        pairs: [
        { a: "Bühne", aAr: "مسرح", b: "Bohne", bAr: "فاصوليا", note: "ü مقابل o: الشفتان مستديرتان في الاثنين، لكن ü لسانها للأمام." },
        { a: "Hüte", aAr: "قبعات (جمع Hut)", b: "Hütte", bAr: "كوخ", note: "Hüte: ü طويلة. Hütte: ü قصيرة." },
        { a: "Schuh", aAr: "حذاء", b: "Schuss", bAr: "طلقة / دفعة", note: "Schuh: u طويلة. Schuss: u قصيرة." },
        ],
      },
    ],
    items: [
      {
        de: "aufstehen",
        ar: "ينهض من الفراش",
        note: "في بداية المقطع stehen يُنطق st في الألمانية القياسية /ʃt/ تقريباً «شت»",
      },
      {
        de: "frühstücken",
        ar: "يتناول الفطور",
        note: "ü في früh طويلة /yː/، وفي Stück قصيرة /ʏ/؛ و st في بداية Stück يُنطق /ʃt/ في الألمانية القياسية",
      },
      { de: "die Nacht", ar: "الليل", note: "ch بعد a صوت احتكاكي خلفي /x/، قريب من خ العربية" },
      { de: "der Morgen", ar: "الصباح", note: "في نطق شائع [ˈmɔʁɡn̩]؛ تختلف أصوات r باختلاف اللهجة" },
      {
        de: "fernsehen",
        ar: "يشاهد التلفاز",
        note: "في بداية المقطع في sehen يُنطق s غالباً /z/ في الألمانية القياسية؛ ليس السبب وقوعه بين حرفَي علة",
      },
      {
        de: "das Frühstück",
        ar: "الفطور",
        note: "في Frühstück، ü الأولى طويلة /yː/ والثانية قصيرة /ʏ/؛ انتبه إلى فرق طول الحركة",
      },
    ],
    tip: "Morgen اسم بمعنى الصباح فيُكتب بحرف كبير؛ أما morgen فظرف بمعنى غداً ويُكتب بحرف صغير.",
    shadowing: [
      {
        de: "Ich stehe um sechs Uhr auf.",
        ar: "أنهض في السادسة.",
        tip: "auf في نهاية الجملة — هذا هو «الذيل»!",
      },
      {
        de: "Wir sehen am Abend fern.",
        ar: "نشاهد التلفاز مساءً.",
        tip: "fern في النهاية أيضاً",
      },
      {
        de: "Ich räume das Zimmer auf.",
        ar: "أرتّب الغرفة.",
        tip: "äu في räume تُنطق /ɔʏ̯/ تقريباً؛ استمع إلى الحركة المركبة في النموذج",
      },
      {
        de: "Der Kurs fängt um neun an.",
        ar: "الدورة تبدأ في التاسعة.",
        tip: "ä في fängt حركة قصيرة قريبة من /ɛ/؛ وتأتي البادئة an في نهاية الجملة",
      },
    ],
  };


export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "w1",
      type: "transformation",
      instructionAr: "اختر ساعة من الخيارات واكتب جملة كاملة عن وقت نهوضك:",
      prompt: "Wann stehst du auf? (Wähle: 6, 7 oder 8 Uhr. / اختر: 6 أو 7 أو 8)",
      acceptedAnswers: [
        "Ich stehe um sieben Uhr auf",
        "Ich stehe um sechs Uhr auf",
        "Ich stehe um acht Uhr auf",
        "Ich stehe um 6 Uhr auf",
        "Ich stehe um 7 Uhr auf",
        "Ich stehe um 8 Uhr auf",
      ],
      sampleAnswer: "Ich stehe um sieben Uhr auf.",
      explanation:
        "البنية: Ich stehe (فعل متصرف) + um + ساعة + auf (البادئة في النهاية).",
      errorType: "word-order",
    },
    {
      id: "w2",
      type: "fill-blank",
      instructionAr: "أكمل الفراغات بالبادئة الصحيحة (auf/fern/an/ein):",
      template:
        "Ich stehe um 7 ___. Wir sehen abends ___. Der Kurs fängt um 9 ___. Sie kauft heute ___.",
      blanks: [
        { correct: "auf", options: ["auf", "fern", "an", "ein"] },
        { correct: "fern", options: ["auf", "fern", "an", "ein"] },
        { correct: "an", options: ["auf", "fern", "an", "ein"] },
        { correct: "ein", options: ["auf", "fern", "an", "ein"] },
      ],
      explanation:
        "aufstehen (ينهض/يقوم من السرير) + fernsehen (يشاهد التلفاز) + anfangen (يبدأ) + einkaufen (يتسوّق).",
      errorType: "vocabulary",
    },
    {
      id: "w3",
      type: "dictation",
      instructionAr: "استمع إلى النطق الآلي في المتصفح واكتب الجملة:",
      audioText: "Ich stehe am Morgen um halb sieben auf.",
      explanation: "أنهض صباحاً في السادسة والنصف — halb sieben تعني 6:30.",
      errorType: "spelling",
    },
    {
      id: "w4",
      type: "fill-blank",
      instructionAr: "أكمل الدقائق بالألمانية وفق الوقت بين القوسين:",
      template: "Es ist ___ nach acht. (8:05) · Es ist ___ vor neun. (8:40).",
      blanks: [
        { correct: "fünf", options: ["fünf", "zehn", "zwanzig"] },
        { correct: "zwanzig", options: ["fünf", "zwanzig", "vierzig"] },
      ],
      explanation: "fünf nach acht = 8:05، و zwanzig vor neun = 8:40.",
      errorType: "vocabulary",
    },
    {
      id: "w5",
      type: "fill-blank",
      instructionAr: "أكمل كل وقت من أوقات اليوم بحرف الجر المناسب:",
      template: "___ Morgen stehe ich auf. ___ Nachmittag lerne ich Deutsch. ___ Abend sehe ich fern.",
      blanks: [
        { correct: "Am", options: ["Am", "Um", "Im"] },
        { correct: "Am", options: ["Am", "Um", "Im"] },
        { correct: "Am", options: ["Am", "Um", "Im"] },
      ],
      explanation: "في هذه التعابير نقول am Morgen، am Nachmittag، am Abend.",
      errorType: "preposition",
    },
  ];
