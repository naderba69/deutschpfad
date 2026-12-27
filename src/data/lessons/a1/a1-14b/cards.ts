/**
 * a1-14b — الاختبار الصغير و البطاقات و الوساطة و التفاعل (الجزء «cards»)
 * فُصل من a1-14.ts في الدفعة 93 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const miniTest: NonNullable<Lesson["miniTest"]> = [
    {
      id: "mt-a1-14b-1",
      type: "multiple-choice",
      instructionAr: "اختر صيغة الفعل الصحيحة مع ich",
      questionDe: "Ich ___ heute Abend ins Kino gehen.",
      options: ["will", "willst", "wollen", "wollt"],
      correctIndex: 0,
      optionExplanations: [undefined, "willst للمخاطَب «du»، وليس «ich».", "wollen للجمع (wir/sie)، لا للمتكلّم المفرد.", "wollt لـ«ihr»."],
      explanation: "مع ich تكون صيغة wollen: will. وتعبّر هنا عن نية.",
      errorType: "conjugation",
    },
    {
      id: "mt-a1-14b-2",
      type: "multiple-choice",
      instructionAr: "اختر صيغة sollen المناسبة لـ du",
      questionDe: "Du ___ den Müll heute rausbringen.",
      options: ["sollst", "soll", "sollt", "sollen"],
      correctIndex: 0,
      optionExplanations: [undefined, "soll لـ«er/sie/es» وليس لـ«du».", "sollt لـ«ihr».", "sollen لـ«wir/sie»."],
      explanation: "مع du تكون صيغة sollen: sollst، وتعبّر عن واجب أو توجيه.",
      errorType: "conjugation",
    },
    {
      id: "mt-a1-14b-3",
      type: "word-ordering",
      instructionAr: "رتّب الجملة: الفعل المساعد في الموضع الثاني، وPartizip II في آخر الجملة",
      tokens: ["Wir", "sind", "gestern", "spät", "nach", "Hause", "gefahren"],
      correctSentence: "Wir sind gestern spät nach Hause gefahren",
      explanation: "sein هو المساعد لأن fahren فعل حركة ينتقل إلى مكان؛ و gefahren في آخر الجملة.",
      errorType: "word-order",
    },
    {
      id: "mt-a1-14b-4",
      type: "error-correction",
      instructionAr: "صحّح الخطأ في الجملة",
      wrongSentence: "Ich habe um acht Uhr aufgestanden.",
      wrongWord: "habe",
      correctWord: "bin",
      options: ["bin", "habe", "ist", "sein"],
      explanation: "aufstehen يصف تغيّر الوضع من النوم إلى الوقوف، فيأخذ sein: Ich bin um acht Uhr aufgestanden.",
      errorType: "grammar",
    },
    {
      id: "mt-a1-14b-5",
      type: "true-false",
      instructionAr: "اقرأ ثمّ احكم على العبارات",
      textDe: "Am Samstag bin ich mit dem Bus in die Stadt gefahren. Dort habe ich ein Buch gekauft und Freunde getroffen. Abends bin ich zu Hause geblieben.",
      statements: [
        { id: "s1", de: "Die Person ist mit dem Bus gefahren.", ar: "سافر الشخص بالحافلة.", isTrue: true, whyAr: "النصّ: «mit dem Bus … gefahren» مع sein." },
        { id: "s2", de: "Die Person hat ein Buch gekauft.", ar: "اشترى الشخص كتاباً.", isTrue: true, whyAr: "النصّ: «ein Buch gekauft» مع haben." },
        { id: "s3", de: "Die Person ist am Abend ausgegangen.", ar: "خرج الشخص مساءً.", isTrue: false, whyAr: "النصّ يقول: «Abends bin ich zu Hause geblieben»، أي بقي في البيت." },
      ],
      explanation: "haben مع المفعول المباشر ein Buch، و sein مع فعل الحركة و مع bleiben (بقي).",
      errorType: "comprehension",
    },
  ];

export const flashcards: NonNullable<Lesson["flashcards"]> = [
    { id: "fc11", de: "angerufen (anrufen)", ar: "اتّصل هاتفياً", example: "Ich habe meine Mutter angerufen.", exampleAr: "اتّصلتُ بأمّي.", level: "A1" },
    { id: "fc12", de: "besucht (besuchen)", ar: "زار", example: "Wir haben unsere Oma besucht.", exampleAr: "زرنا جدّتنا.", level: "A1" },
    { id: "fc13", de: "verstanden (verstehen)", ar: "فهِم", example: "Ich habe das nicht verstanden.", exampleAr: "لم أفهم ذلك.", level: "A1" },
    { id: "fc14", de: "studiert (studieren)", ar: "درس في الجامعة", example: "Sie hat in Tunis studiert.", exampleAr: "درستْ في تونس.", level: "A1" },
    { id: "fc15", de: "wollen", ar: "يريد/ينوي بحسب السياق", example: "Ich will Deutsch lernen.", exampleAr: "أريد أن أتعلّم الألمانية.", level: "A1" },
    { id: "fc16", de: "sollen", ar: "ينبغي/يُطلب منه بحسب السياق", example: "Der Arzt sagt, ich soll Wasser trinken.", exampleAr: "يقول الطبيب إنّ عليّ شرب الماء.", level: "A1" },
    { id: "fc17", de: "gestern", ar: "أمس", example: "Gestern habe ich viel gearbeitet.", exampleAr: "أمس عملتُ كثيراً.", level: "A1" },
    { id: "fc18", de: "letztes Wochenende", ar: "عطلة الأسبوع الماضية", example: "Letztes Wochenende bin ich gereist.", exampleAr: "عطلة الأسبوع الماضية سافرتُ.", level: "A1" },
    { id: "fc19", de: "gefallen (hat gefallen)", ar: "أعجب", example: "Berlin hat mir sehr gefallen.", exampleAr: "أعجبتني برلين كثيراً.", level: "A1" },
    { id: "fc20", de: "die Fahrt", ar: "الرحلة، السفرة", example: "Die Fahrt hat vier Stunden gedauert.", exampleAr: "استغرقت الرحلة أربع ساعات.", level: "A1" },
    { id: "fc21", de: "treffen", ar: "يقابل، يلتقي", example: "In Berlin habe ich Nadia getroffen.", exampleAr: "في برلين قابلتُ نادية.", level: "A1" },
    { id: "fc22", de: "probieren", ar: "يجرّب، يذوق", example: "Ich habe eine Currywurst probiert.", exampleAr: "جرّبتُ الكاري فورست.", level: "A1" },
    { id: "fc23", de: "schmecken", ar: "يكون مذاقه (طيباً أو غير ذلك بحسب السياق)", example: "Es hat mir gut geschmeckt.", exampleAr: "كان مذاقه طيباً بالنسبة إليّ.", level: "A1" },
    { id: "fc24", de: "deshalb", ar: "لذلك، لهذا السبب", example: "Es hat geregnet, deshalb sind wir ins Museum gegangen.", exampleAr: "أمطرت، لذلك ذهبنا إلى المتحف.", level: "A1" },
    { id: "fc25", de: "das Museum", ar: "المتحف", example: "Im Museum habe ich viel gelernt.", exampleAr: "في المتحف تعلّمتُ كثيراً.", level: "A1" },
    { id: "gr3", de: "anrufen → angerufen", ar: "منفصل: ge- بين البادئة والجذر.", example: "Ich habe meine Mutter angerufen.", exampleAr: "اتصلتُ بأمي.", level: "A1", kind: "grammar", transition: true },

  ];

export const mediation: NonNullable<Lesson["mediation"]> = [
    {
      id: "med-a1-14b-1",
      type: "summarize-de-to-ar",
      titleAr: "لخّص رسالة صديقك بالعربية",
      sourceDe: "Hallo! Am Samstag bin ich früh aufgestanden und bin nach Köln gefahren. Dort habe ich meinen Bruder besucht. Wir haben zusammen gegessen und sind am Rhein spazieren gegangen. Am Sonntag hat es geregnet, deshalb bin ich zu Hause geblieben.",
      taskAr: "صديقك لا يعرف الألمانية. لخّص له بالعربية ما فعله كاتب الرسالة يومَي السبت والأحد — ثلاث جملٍ تكفي.",
      modelAnswerAr: "«يوم السبت نهض مبكّراً وسافر إلى كولونيا وزار أخاه هناك. أكلا معاً وتمشّيا على نهر الراين. ويوم الأحد أمطرت فبقي في البيت.»",
      keyPointsAr: ["ذكرتَ السفر إلى كولونيا وزيارة الأخ", "ذكرتَ الأكل والتنزّه على النهر", "ذكرتَ المطر يوم الأحد والبقاء في البيت"],
    },
  ];

export const interaction: NonNullable<Lesson["interaction"]> = [
    {
      id: "int-a1-14b-1",
      scenarioAr: "زميلك في دورة اللغة يسألك يوم الاثنين عن عطلة أسبوعك.",
      scenarioDe: "Am Montag im Kurs: Ein Mitschüler fragt dich nach deinem Wochenende.",
      strategyAr: "الاستراتيجية: أجب بجملةٍ في Perfekt، ثمّ أضف تفصيلاً، ثمّ أعد السؤال إليه بـ«Und du?».",
      rounds: [
        {
          speakerDe: "Hallo! Was hast du am Wochenende gemacht?",
          speakerAr: "أهلاً! ماذا فعلتَ في عطلة الأسبوع؟",
          options: [
            { de: "Ich bin nach Hamburg gefahren und habe Freunde besucht.",
              ar: "سافرتُ إلى هامبورغ وزرتُ أصدقاء.", best: true, replyDe: "Oh, schön! Wie war das Wetter dort?", replyAr: "أوه، جميل! كيف كان الطقس هناك؟" },
            { de: "Ich habe nach Hamburg gefahren.", ar: "سافرتُ إلى هامبورغ. (بمساعدٍ خاطئ)", best: false, replyDe: "Du meinst „ich bin gefahren“, oder? Aber erzähl weiter!", replyAr: "تقصد «ich bin gefahren»، أليس كذلك؟ لكن أكمل!" },
          ],
        },
        {
          speakerDe: "Wie war das Wetter dort?",
          speakerAr: "كيف كان الطقس هناك؟",
          options: [
            { de: "Am Samstag hat es geregnet, aber am Sonntag hat die Sonne geschienen.",
              ar: "يوم السبت أمطرت، لكن يوم الأحد أشرقت الشمس.", best: true, replyDe: "Da hattest du Glück! Und was habt ihr gemacht?", replyAr: "كنتَ محظوظاً! وماذا فعلتم؟" },
            { de: "Das Wetter gut.", ar: "الطقس جيّد. (بلا فعل)", best: false, replyDe: "Du meinst, das Wetter war gut?", replyAr: "تقصد أنّ الطقس كان جيّداً؟" },
          ],
        },
        {
          speakerDe: "Und was habt ihr zusammen gemacht?",
          speakerAr: "وماذا فعلتم معاً؟",
          options: [
            { de: "Wir sind in die Stadt gegangen und haben in einem Café gefrühstückt.",
              ar: "ذهبنا إلى المدينة وتناولنا الفطور في مقهى.", best: true, replyDe: "Das klingt super! Und du, willst du bald wieder hinfahren?", replyAr: "يبدو رائعاً! وهل تريد السفر إلى هناك قريباً مرّةً أخرى؟" },
            { de: "Wir haben in die Stadt gegangen.", ar: "ذهبنا إلى المدينة. (بمساعدٍ خاطئ)", best: false, replyDe: "„Wir sind gegangen“ — gehen steht mit sein. Aber weiter!", replyAr: "«wir sind gegangen» — فـgehen مع sein. لكن أكمل!" },
          ],
        },
        {
          speakerDe: "Willst du bald wieder hinfahren?",
          speakerAr: "هل تريد السفر إلى هناك قريباً مرّةً أخرى؟",
          options: [
            { de: "Ja, ich will im Sommer wieder nach Hamburg fahren.",
              ar: "نعم، أريد السفر إلى هامبورغ ثانيةً في الصيف.", best: true, replyDe: "Super! Viel Spaß dann!", replyAr: "رائع! استمتع إذن!" },
            { de: "Ja, ich will fahren wieder.", ar: "نعم، أريد أسافر ثانيةً. (المصدر في غير موضعه)", best: false, replyDe: "Fast! Der Infinitiv steht am Ende, und „wieder“ kommt davor: „Ja, ich will im Sommer wieder nach Hamburg fahren.“", replyAr: "قريب! المصدر يأتي في الآخر: «wieder fahren»." },
          ],
        },
      ],
    },
  ];
