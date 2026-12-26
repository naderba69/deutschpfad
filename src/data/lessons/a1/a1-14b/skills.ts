/**
 * a1-14b — مهارات الجزء الثاني (الاستماع والنطق والكتابة)
 * منقولة من a1-14 حرفياً، إلا عنوان النطق.
 */
import type { Lesson } from "@/types/lesson";

export const listening: NonNullable<Lesson["listening"]> = {
    items: [
      {
        id: "ls-a1-14-3",
        title: "حوار صوتي: رحلة يوم السبت",
        audioNoteAr: "المقاطع مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً.",
        lines: [
          { speaker: "Nadia", de: "Was hast du letzten Samstag gemacht?", ar: "ماذا فعلتَ يوم السبت الماضي؟", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-1.mp3" },
          { speaker: "Amine", de: "Ich bin mit dem Zug nach Sousse gefahren.", ar: "ذهبتُ بالقطار إلى سوسة.", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-2.mp3" },
          { speaker: "Nadia", de: "Was hast du dort gesehen?", ar: "ماذا رأيتَ هناك؟", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-3.mp3" },
          { speaker: "Amine", de: "Ich habe den Hafen und den Markt besucht.", ar: "زرتُ الميناء والسوق.", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-4.mp3" },
          { speaker: "Nadia", de: "Wo habt ihr zu Mittag gegessen?", ar: "أين تناولتما الغداء؟", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-5.mp3" },
          { speaker: "Amine", de: "Wir haben in einem kleinen Café gegessen.", ar: "أكلنا في مقهى صغير.", audioSrc: "/audio/lessons/a1-14/ls-a1-14-3-6.mp3" },
        ],
      },
    ],
    questions: [
      {
        type: "multiple-choice", id: "lsq-a1-14-7", instructionAr: "استمع واختر الإجابة الصحيحة",
        itemId: "ls-a1-14-3", questionDe: "Wie ist Amine nach Sousse gefahren?", questionAr: "كيف ذهب أمين إلى سوسة؟",
        options: ["Mit dem Zug", "Mit dem Fahrrad", "Mit dem Bus"], correctIndex: 0,
        optionExplanations: [undefined, "لا — الدراجة كانت في قصة نهاية الأسبوع السابقة؛ هنا يقول أمين: «Ich bin mit dem Zug … gefahren».", "لا — الحافلة لم تُذكر؛ ووسيلة السفر المسموعة هي القطار: «mit dem Zug»."],
        errorType: "vocabulary", explanation: "يقول أمين إنه ذهب إلى سوسة بالقطار: «Ich bin mit dem Zug nach Sousse gefahren».",
      },
      {
        type: "multiple-choice", id: "lsq-a1-14-8", instructionAr: "استمع واختر ما زاره أمين",
        itemId: "ls-a1-14-3", questionDe: "Was hat Amine in Sousse besucht?", questionAr: "ماذا زار أمين في سوسة؟",
        options: ["Den Hafen und den Markt", "Ein Museum und einen Park", "Eine Schule und ein Café"], correctIndex: 0,
        optionExplanations: [undefined, "لا — المتحف ورد في الحوار السابق عن نادية، لا في زيارة أمين لسوسة.", "لا — المدرسة لم تُذكر؛ وقد ذكر أمين الميناء والسوق."],
        errorType: "vocabulary", explanation: "يقول أمين: «Ich habe den Hafen und den Markt besucht».",
      },
      {
        type: "multiple-choice", id: "lsq-a1-14-9", instructionAr: "استمع واختر الإجابة الصحيحة",
        itemId: "ls-a1-14-3", questionDe: "Wo haben sie zu Mittag gegessen?", questionAr: "أين تناولا الغداء؟",
        options: ["In einem kleinen Café", "In einem Restaurant am Hafen", "In einem Café am Bahnhof"], correctIndex: 0,
        optionExplanations: [undefined, "لا — الميناء كان مكان زيارة، وليس مكان الغداء في الحوار.", "لا — لم يذكرا العودة إلى البيت لتناول الطعام؛ بل أكلا في مقهى صغير."],
        errorType: "vocabulary", explanation: "يقول أمين: «Wir haben in einem kleinen Café gegessen».",
      },
    ],
  };

export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    id: "pron-a1-14b",
    title: "نطق الأفعال المنفصلة وعلى -ieren",
    items: [
      { de: "aufgestanden", ar: "نهض", note: "تظهر ge- بين بادئة auf وجذع stehen؛ موضع النبر خاصّ بالكلمة ولا يُستنتج منه حكم عام عن ge-." },
      { de: "besucht", ar: "زار", note: "لا ge إضافية مع البادئة غير المنفصلة be-؛ النبر في هذا الفعل على المقطع such." },
      { de: "studiert", ar: "درس", note: "st في بداية الكلمة تُنطق [ʃt]؛ ie تمثل صوتاً طويلاً، والنبر على المقطع -dier-." },
    ],
    tip: "هذه ملاحظات على الكلمات المعروضة لا قاعدة عامة لاستنتاج Partizip II من النبر. زر الاستماع يستخدم TTS المتصفح لا تسجيلاً بشرياً، وقد يختلف الصوت حسب الجهاز والمتصفح؛ ولا يقيس نطقك. حدّد بنية الفعل والبادئة أولاً، واحفظ النطق بالسماع عند توفر الصوت؛ والكتابة العربية تقريبية لا تمثيل صوتي دقيق للألمانية.",
  };

export const writing: NonNullable<Lesson["writing"]> = [
    {
      id: "wr-a1-14-3",
      type: "fill-blank",
      instructionAr: "أكمل قالب البريد بصيغة Perfekt بالمساعدات و Partizip II المناسبة",
      template: "Liebe Salma,\n\nAm Wochenende ___ ich nach Berlin ___. Dort ___ ich meine Freundin Nadia ___. Wir ___ zusammen durch die Stadt ___ und ___ am Abend in einem Restaurant ___.\n\nViele Grüße\nAmine",
      blanks: [
        { correct: "bin", options: ["bin", "habe", "sind", "bist"], errorType: "grammar" },
        { correct: "gefahren", options: ["gefahren", "gefahrt", "gefahrene", "fahren"], errorType: "grammar" },
        { correct: "habe", options: ["habe", "bin", "hat", "war"], errorType: "grammar" },
        { correct: "getroffen", options: ["getroffen", "getrefft", "getroffenet", "treffen"], errorType: "grammar" },
        { correct: "sind", options: ["sind", "haben", "waren", "ist"], errorType: "grammar" },
        { correct: "gelaufen", options: ["gelaufen", "gelauft", "gelaufenet", "laufen"], errorType: "grammar" },
        { correct: "haben", options: ["haben", "sind", "hat", "waren"], errorType: "grammar" },
        { correct: "gegessen", options: ["gegessen", "geesst", "gegessenet", "essen"], errorType: "grammar" },
      ],
      hint: "تذكّر أن المساعد يتبع الفعل ومعناه في الجملة؛ في تركيب Perfekt يأتي Partizip II في نهاية جملة V2.",
      explanation: "Am Wochenende bin ich nach Berlin gefahren. Dort habe ich meine Freundin Nadia getroffen. Wir sind zusammen durch die Stadt gelaufen und haben am Abend in einem Restaurant gegessen. هذا قالب إكمال موجّه، وليس مهمة تأليف بريد حر.",
      errorType: "grammar",
    },
  ];
