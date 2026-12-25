/**
 * a1-11 — المهارات: قراءة واستماع ونطق وكتابة (الجزء «skills»)
 * فُصل من a1-11.ts في المرحلة 4 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const reading: NonNullable<Lesson["reading"]> = {
  id: "read-a1-11",
  titleDe: "Der Weg zur Sprachschule",
  titleAr: "الطريق إلى مدرسة اللغة",
  textType: "erzaehlung",
  paragraphs: [
    "Yasmin fragt: Wie komme ich zum Hauptbahnhof? Die Frau sagt: Fahren Sie mit der U-Bahn. Ein Mann mit einem Hund hilft Yasmin.",
    "Gehen Sie geradeaus bis zur Ampel. An der Ampel gehen Sie links.",
    "Nehmen Sie die erste Straße rechts. Die Sprachschule liegt gegenüber der Apotheke.",
    "Yasmin: Wie lange dauert das zu Fuß? Zu Fuß sind es fünfzehn Minuten. Der Bus kommt erst in einer halben Stunde. Es ist erst fünf vor neun.",
    "Yasmin: Können Sie das bitte wiederholen? Vielen Dank! – Nichts zu danken. Zuerst hat sie den Weg nicht verstanden.",
    "Wo ist die Sprachschule? Sie ist in der Stadt. Wohin geht Yasmin? In die Sprachschule. Am Hauptbahnhof steigt Yasmin aus. Am Hauptbahnhof kauft sie eine Fahrkarte.",
  ],
  paragraphsAr: [
    "تسأل ياسمين: كيف أصل إلى المحطة الرئيسية؟ تقول المرأة: اركبي المترو. رجلٌ مع كلب يساعد ياسمين.",
    "امشِ مستقيماً حتى إشارة المرور. عند الإشارة انعطف يساراً.",
    "خذي الشارع الأول على اليمين. مدرسة اللغات تقع مقابل الصيدلية.",
    "ياسمين: كم يستغرق ذلك مشياً على الأقدام؟ مشياً خمس عشرة دقيقة. الحافلة تأتي بعد نصف ساعة فقط. ما زال الوقت التاسعة إلا خمس دقائق.",
    "ياسمين: هل يمكنك إعادة ذلك من فضلك؟ شكراً جزيلاً! – لا شكر على واجب. أولاً لم تفهم الطريق.",
    "أين مدرسة اللغات؟ إنها في المدينة. إلى أين تذهب ياسمين؟ إلى مدرسة اللغات. تنزل ياسمين في المحطة الرئيسية. وفي المحطة الرئيسية تشتري تذكرة.",
  ],
  glossary: [
    {
      de: "der Hauptbahnhof",
      ar: "المحطة المركزية",
      noteAr: "مركّب من Haupt (رئيسي) و Bahnhof.",
    },
    {
      de: "steigt … aus (aussteigen)",
      ar: "تنزل من وسيلة النقل",
      noteAr: "فعل منفصل؛ في الجملة الرئيسية: Sie steigt aus.",
    },
    {
      de: "die Ampel",
      ar: "إشارة المرور",
      noteAr: "an der Ampel = عند إشارة المرور.",
    },
    {
      de: "geradeaus",
      ar: "مباشرةً إلى الأمام",
      noteAr: "ظرف اتجاه لا يتغير هنا.",
    },
    {
      de: "die erste Straße rechts",
      ar: "أول شارع يميناً",
      noteAr: "ترتيبٌ واتجاه في تعليمات الطريق.",
    },
    {
      de: "gegenüber",
      ar: "مقابل",
      noteAr: "في المثال: gegenüber der Apotheke؛ ويأتي Dativ بعد gegenüber.",
    },
    {
      de: "wiederholen",
      ar: "يعيد، يكرر",
      noteAr: "Können Sie das bitte wiederholen? = هل يمكنك إعادة ذلك؟",
    },
    {
      de: "zu Fuß",
      ar: "مشياً على الأقدام",
      noteAr: "تعبير شائع للمشي: zu Fuß gehen.",
    },
    {
      de: "Nichts zu danken.",
      ar: "لا شكر على واجب.",
      noteAr: "رد ممكن على الشكر، وليس الرد الوحيد.",
    },
    {
      de: "die Minute",
      ar: "الدقيقة",
      noteAr: "مؤنّثة، والجمع die Minuten؛ وفي النص: fünfzehn Minuten.",
    },
    {
      de: "die U-Bahn",
      ar: "مترو الأنفاق",
      noteAr: "مؤنّثة؛ وفي النص: Fahren Sie mit der U-Bahn.",
    },
    {
      de: "die Apotheke",
      ar: "الصيدلية",
      noteAr: "مؤنّثة؛ وفي النص: gegenüber der Apotheke.",
    },
    {
      de: "links",
      ar: "إلى اليسار",
      noteAr: "ظرف اتجاه؛ ومقابله rechts (إلى اليمين).",
    },
    {
      de: "der Bus",
      ar: "الحافلة",
      noteAr: "مذكّر، والجمع die Busse؛ وفي النص: Der Bus kommt erst in einer halben Stunde.",
    },
  ],
  questions: [
    {
      id: "rq1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Womit fährt Yasmin zum Hauptbahnhof?",
      questionAr: "بماذا تسافر ياسمين إلى المحطة الرئيسية؟",
      options: [
        "Mit dem Fahrrad",
        "Mit dem Taxi",
        "Mit der U-Bahn",
        "Zu Fuß",
      ],
      correctIndex: 2,
      explanation: "الفقرة الأولى: «Fahren Sie mit der U-Bahn».",
      errorType: "preposition",
      paragraph: 1,
      optionExplanations: [
        "لا — النصّ: «Fahren Sie mit der U-Bahn».",
        "لا — لم يُذكر «Taxi» في النصّ؛ النصّ: «Fahren Sie mit der U-Bahn».",
        undefined,
        "لا — المشي ذُكر وقتاً، لا وسيلة الإرشاد: «Fahren Sie mit der U-Bahn».",
      ],
    },
    {
      id: "rq2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Welche Richtung nennt die Frau nach der Ampel?",
      questionAr: "أي اتجاه تذكره المرأة بعد الإشارة؟",
      options: [
        "rechts",
        "geradeaus",
        "zurück",
        "links",
      ],
      correctIndex: 3,
      explanation: "الفقرة الثانية: «An der Ampel gehen Sie links».",
      errorType: "comprehension",
      paragraph: 2,
      optionExplanations: [
        "لا — «rechts» لم تُذكر؛ عند الإشارة: «gehen Sie links».",
        "لا — «geradeaus» تعني حتى الإشارة، لا عند الإشارة.",
        "لا — «zurück» تعني العودة، ولم تُذكر.",
        undefined,
      ],
    },
    {
      id: "rq3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Wo liegt die Sprachschule?",
      questionAr: "أين تقع مدرسة اللغات؟",
      options: [
        "Gegenüber der Apotheke",
        "Neben dem Bahnhof",
        "Hinter der Ampel",
        "Im Hauptbahnhof",
      ],
      correctIndex: 0,
      explanation: "الفقرة الثالثة: «gegenüber der Apotheke».",
      errorType: "preposition",
      paragraph: 3,
      optionExplanations: [
        undefined,
        "لا — لا تقع المدرسة «neben dem Bahnhof»؛ النص يقول «gegenüber der Apotheke» في الفقرة الثالثة.",
        "لا — «Ampel» تُذكر لتحديد الاتجاه (عند الإشارة انعطفي يساراً)، لا لموقع المدرسة؛ المدرسة «gegenüber der Apotheke».",
        "لا — المحطة الرئيسية هي مكان نزول ياسمين، لا موقع مدرسة اللغات؛ المدرسة «gegenüber der Apotheke».",
      ],
    },
    {
      id: "rq4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الرابعة ثم اختر:",
      questionDe: "Warum wartet Yasmin nicht auf den Bus?",
      questionAr: "لماذا لا تنتظر ياسمين الحافلة؟",
      options: [
        "Der Bus ist kaputt",
        "Zu Fuß kommt sie eher an; der Bus fährt erst später.",
        "Sie hat kein Geld",
        "Die Sprachschule ist heute am Nachmittag geschlossen",
      ],
      correctIndex: 1,
      explanation: "الفقرة الرابعة: المشي يستغرق خمس عشرة دقيقة، والحافلة بعد نصف ساعة.",
      errorType: "comprehension",
      paragraph: 4,
      optionExplanations: [
        "لا — لا يذكر النصّ عطلاً في الحافلة؛ «Der Bus kommt erst in einer halben Stunde».",
        undefined,
        "لا — لم يُذكر «kein Geld»؛ النصّ: «Zu Fuß sind es fünfzehn Minuten».",
        "لا — لم يُذكر إغلاق المدرسة؛ «geschlossen» غير واردة في النصّ.",
      ],
    },
    {
      id: "rq5",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الخامسة ثم اختر:",
      questionDe: "Wie antwortet die Frau auf den Dank?",
      questionAr: "كيف ترد المرأة على الشكر؟",
      options: [
        "Ich habe keine Zeit.",
        "Auf Wiedersehen.",
        "Nichts zu danken.",
        "Das kostet Geld.",
      ],
      correctIndex: 2,
      explanation: "الفقرة الخامسة: «Nichts zu danken».",
      errorType: "vocabulary",
      paragraph: 5,
      optionExplanations: [
        "لا — لم يُذكر أن لدى المتحدث وقتاً قليلاً؛ الرد على الشكر: «Nichts zu danken».",
        "لا — «Auf Wiedersehen» وداع، لا ردّ على الشكر.",
        undefined,
        "لا — لم يُذكر ثمن.",
      ],
    },
  ],
  redemittel: [
    {
      de: "Wie komme ich zum Hauptbahnhof?",
      ar: "كيف أصل إلى المحطة الرئيسية؟",
    },
    {
      de: "Gehen Sie geradeaus bis zur Ampel.",
      ar: "امشِ مستقيماً حتى إشارة المرور.",
    },
    {
      de: "An der Ampel gehen Sie links.",
      ar: "عند الإشارة انعطف يساراً.",
    },
    {
      de: "Nehmen Sie die erste Straße rechts.",
      ar: "خذ أول شارع على اليمين.",
    },
    {
      de: "Die Sprachschule liegt gegenüber der Apotheke.",
      ar: "مدرسة اللغات تقع مقابل الصيدلية.",
    },
    {
      de: "Wie lange dauert das zu Fuß?",
      ar: "كم يستغرق ذلك مشياً على الأقدام؟",
    },
    {
      de: "Nichts zu danken.",
      ar: "لا شكر على واجب.",
    },
  ],
  discussionAr: "ناقش أو اكتب وصفاً قصيراً لطريق تعرفه: ما المعلم الذي تراه أولاً، وأين تنعطف، وهل تذهب مشياً أم بوسيلة نقل؟ هذا سؤال مفتوح للممارسة، ولا يسجل وحده دليلاً على كلام منطوق أو إتقان عام.",
};

export const listening: NonNullable<Lesson["listening"]> = {
    "items": [
      {
        "id": "l1",
        "title": "السؤال عن محطة القطار",
        "audioNoteAr": "يُقرأ هذا الحوار عبر تحويل النص إلى كلام (TTS) في المتصفح؛ وقد يختلف الصوت المتاح بحسب الجهاز والمتصفح.",
        "lines": [
          {
            "speaker": "Sami",
            "de": "Entschuldigung, wo ist der Bahnhof?",
            "ar": "عذراً، أين محطة القطار؟"
          },
          {
            "speaker": "Passantin",
            "de": "Gehen Sie geradeaus und dann links. Der Bahnhof ist neben dem Park.",
            "ar": "اتجه مباشرةً ثم يساراً. تقع محطة القطار بجانب الحديقة."
          },
          {
            "speaker": "Sami",
            "de": "Ist der Bahnhof weit?",
            "ar": "هل محطة القطار بعيدة؟"
          },
          {
            "speaker": "Passantin",
            "de": "Nein, nur fünf Minuten zu Fuß.",
            "ar": "لا، خمس دقائق فقط مشياً."
          },
          {
            "speaker": "Sami",
            "de": "Vielen Dank!",
            "ar": "شكراً جزيلاً!"
          }
        ]
      },
      {
        "id": "l2",
        "title": "الوجهة والموعد",
        "audioNoteAr": "يُقرأ هذا الحوار عبر تحويل النص إلى كلام (TTS) في المتصفح؛ وقد يختلف الصوت المتاح بحسب الجهاز والمتصفح.",
        "lines": [
          {
            "speaker": "Mona",
            "de": "Wohin gehst du?",
            "ar": "إلى أين تذهب؟"
          },
          {
            "speaker": "Karim",
            "de": "Ich gehe in die Stadt. Ich kaufe ein Geschenk.",
            "ar": "أذهب إلى المدينة. أشتري هدية."
          },
          {
            "speaker": "Mona",
            "de": "Und ich fahre nach Hause.",
            "ar": "وأنا أتجه إلى البيت."
          },
          {
            "speaker": "Karim",
            "de": "Bis später! Wir sehen uns im Kino um acht.",
            "ar": "إلى اللقاء! نلتقي في السينما عند الثامنة."
          }
        ]
      },
      {
        "id": "l3",
        "title": "Mit dem Bus zum Museum",
        "lines": [
          { "speaker": "Mona", "de": "Entschuldigung, wie komme ich zum Museum?", "ar": "عذراً، كيف أصل إلى المتحف؟", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-1.mp3" },
          { "speaker": "Passant", "de": "Gehen Sie geradeaus bis zur Ampel.", "ar": "اتجه مباشرةً حتى إشارة المرور.", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-2.mp3" },
          { "speaker": "Mona", "de": "Und dann?", "ar": "ثم ماذا؟", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-3.mp3" },
          { "speaker": "Passant", "de": "Biegen Sie rechts ab. Die Bushaltestelle ist vor der Apotheke.", "ar": "انعطف يميناً. محطة الحافلة أمام الصيدلية.", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-4.mp3" },
          { "speaker": "Mona", "de": "Fährt der Bus direkt zum Museum?", "ar": "هل تصل الحافلة مباشرةً إلى المتحف؟", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-5.mp3" },
          { "speaker": "Passant", "de": "Ja, steigen Sie an der dritten Haltestelle aus.", "ar": "نعم، انزل في المحطة الثالثة.", "audioSrc": "/audio/lessons/a1-11/ls-a1-11-3-6.mp3" }
        ],
        "audioNoteAr": "هذه المقاطع الصوتية مولّدة آلياً (TTS)، وليست تسجيلاً بشرياً. لم يُتحقق هنا من مطابقتها للنص أو من وضوح النطق وطبيعيته."
      }
    ],
    "questions": [
      {
        "id": "q1",
        "itemId": "l1",
        "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الأول ثم اختر الإجابة:",
        "questionDe": "Wo liegt der Bahnhof?",
        "questionAr": "أين تقع محطة القطار؟",
        "options": [
          "neben dem Park",
          "neben der Bank",
          "um die Ecke",
          "in der Stadtmitte"
        ],
        "correctIndex": 0,
        "explanation": "في الحوار يحدد المارّ موقع المحطة بجانب الحديقة.",
        "errorType": "preposition",
        "optionExplanations": [
          undefined,
          "«die Bank» (المقعد أو المصرف) لم تُذكر في الحوار؛ والمذكور الحديقة «neben dem Park».",
          "«um die Ecke» وصفٌ آخر لم يُقل في هذا الحوار.",
          "لم يُذكر مركز المدينة «Stadtmitte» موقعاً للمحطة.",
        ],
      },
      {
        "id": "q2",
        "itemId": "l2",
        "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الثاني ثم اختر الإجابة:",
        "questionDe": "Wohin geht Karim?",
        "questionAr": "إلى أين يذهب كريم؟",
        "options": [
          "in die Stadt",
          "nach Hause",
          "zum Bahnhof",
          "zur Apotheke"
        ],
        "correctIndex": 0,
        "explanation": "يقول كريم إنه ذاهب إلى المدينة لشراء هدية.",
        "errorType": "preposition",
        "optionExplanations": [
          undefined,
          "«nach Hause» عودةٌ إلى البيت؛ وكريم ذاهب إلى المدينة لشراء هدية.",
          "المحطة «zum Bahnhof» ليست وجهته في الحوار الثاني.",
          "الصيدلية «zur Apotheke» لم تُذكر وجهةً لكريم.",
        ],
      },
      {
        "id": "q3",
        "itemId": "l2",
        "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الثاني ثم اختر الإجابة:",
        "questionDe": "Wann sehen sie sich im Kino?",
        "questionAr": "متى سيلتقيان في السينما؟",
        "options": [
          "um acht Uhr",
          "um neun Uhr",
          "am Abend um zehn",
          "um sieben Uhr"
        ],
        "correctIndex": 0,
        "explanation": "يذكر كريم الموعد عند الثامنة؛ لا يحدد الحوار تاريخاً أو مدة أخرى.",
        "errorType": "vocabulary",
        "optionExplanations": [
          undefined,
          "التاسعة «neun Uhr» غير مذكورة؛ والموعد «um acht Uhr».",
          "العاشرة «zehn» لم تُذكر في الحوار.",
          "السابعة «sieben Uhr» ليست الموعد المذكور للسينما.",
        ],
      },
      {
        "id": "q4", "itemId": "l3", "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الثالث ثم اختر الإجابة:",
        "questionDe": "Wohin möchte Mona?", "questionAr": "إلى أين تريد مونا الذهاب؟",
        "options": ["zum Museum", "zum Bahnhof", "zur Apotheke", "nach Hause"], "correctIndex": 0,
        "explanation": "تسأل مونا عن الطريق إلى المتحف.", "errorType": "vocabulary"
      },
      {
        "id": "q5", "itemId": "l3", "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الثالث ثم اختر الإجابة:",
        "questionDe": "Wo ist die Bushaltestelle?", "questionAr": "أين محطة الحافلة؟",
        "options": ["vor der Apotheke", "neben dem Park", "hinter dem Bahnhof", "in der Stadtmitte"], "correctIndex": 0,
        "explanation": "يقول المار إن محطة الحافلة أمام الصيدلية.", "errorType": "preposition"
      },
      {
        "id": "q6", "itemId": "l3", "type": "multiple-choice",
        "instructionAr": "استمع إلى الحوار الثالث ثم اختر الإجابة:",
        "questionDe": "An welcher Haltestelle steigt Mona aus?", "questionAr": "في أي محطة تنزل مونا؟",
        "options": ["an der dritten Haltestelle", "an der ersten Haltestelle", "an der zweiten Haltestelle", "an der fünften Haltestelle"], "correctIndex": 0,
        "explanation": "يوجهها المار إلى النزول في المحطة الثالثة.", "errorType": "vocabulary"
      }
    ]
  };


export const pronunciation: NonNullable<Lesson["pronunciation"]> = {
    "id": "p1",
    "title": "نطق كلمات المدينة: h و st و au و sch و th",
    "items": [
      {
        "de": "der Bahnhof",
        "ar": "محطة القطار",
        "note": "في Bahn يطيل h صوت a ولا يُنطق بذاته؛ أما بداية Hof ففيها h مسموعة. تختلف التفاصيل الصوتية باختلاف المتكلم."
      },
      {
        "de": "die Straße",
        "ar": "الشارع",
        "note": "في النطق الألماني المعياري يبدأ st في هذه الكلمة بصوت قريب من /ʃt/، و ß تمثل صوت /s/؛ a طويلة هنا."
      },
      {
        "de": "geradeaus",
        "ar": "مباشرةً إلى الأمام",
        "note": "g هنا صوت /g/، و au تقارب /aʊ/؛ التمثيل العربي تقريب مساعد لا نقل صوتي دقيق."
      },
      {
        "de": "die Apotheke",
        "ar": "الصيدلية",
        "note": "في هذه الكلمة الألمانية تُنطق th مثل t، لا مثل th الإنجليزية في think."
      },
      {
        "de": "das Krankenhaus",
        "ar": "المستشفى",
        "note": "في Kranken يمثّل nk صوتاً أنفياً يليه k؛ و h في بداية Haus مسموعة لأنها تبدأ المكوّن الثاني."
      },
      {
        "de": "die Ampel",
        "ar": "إشارة المرور",
        "note": "تكتب p مرة واحدة؛ لاحظ تجمع mp وصوت a القصير في المقطع الأول."
      },
      {
        "de": "die Entschuldigung",
        "ar": "الاعتذار/عذراً",
        "note": "sch يقارب /ʃ/، وتنتهي -ung بصوت أنفي /ŋ/ من دون g مستقلة في النهاية."
      }
    ],
    "tip": "الكتابة العربية تقريب للنطق وليست أبجدية صوتية IPA؛ استمع إلى المثال، وراعِ اختلاف الأصوات بين المتكلمين.",
    "shadowing": [
      {
        "de": "Entschuldigung, wo ist die Apotheke?",
        "ar": "عذراً، أين الصيدلية؟",
        "tip": "انتبه إلى sch في Entschuldigung، وإلى th = t في Apotheke؛ الشرح العربي تقريبي."
      },
      {
        "de": "Gehen Sie geradeaus!",
        "ar": "اتجه مباشرةً!",
        "tip": "g ألمانية صلبة /g/، و au تقارب /aʊ/؛ لا تحوّلها إلى ج عربية."
      },
      {
        "de": "Ich gehe in die Stadt.",
        "ar": "أذهب إلى المدينة.",
        "tip": "st في بداية Stadt يبدأ عادةً بصوت /ʃt/، و a قصيرة قبل dt."
      },
      {
        "de": "Der Bahnhof ist weit.",
        "ar": "محطة القطار بعيدة.",
        "tip": "w الألمانية تقارب /v/، و ei تقارب /aɪ/."
      }
    ]
  };


export const writing: NonNullable<Lesson["writing"]> = [
    {
      "id": "w1",
      "type": "transformation",
      "instructionAr": "اختر إحدى الوجهات المذكورة واكتب الجملة النموذجية كاملة:",
      "prompt": "Wohin gehst du heute? Wähle: die Stadt / der Supermarkt / die Apotheke / Tunis / nach Hause.",
      "caseSensitive": true,
      "acceptedAnswers": [
        "Ich gehe in die Stadt.",
        "Ich gehe zum Supermarkt.",
        "Ich gehe zur Apotheke.",
        "Ich fahre nach Tunis.",
        "Ich gehe nach Hause."
      ],
      "sampleAnswer": "Ich gehe in die Stadt.",
      "explanation": "النماذج تربط الوجهة بالتعبير المتدرّب عليه: in die Stadt، zum Supermarkt، zur Apotheke، nach Tunis، nach Hause. هي إجابات هذه المهمة المحددة وليست قائمة بكل جملة صحيحة ممكنة.",
      "errorType": "preposition"
    },
    {
      "id": "w2",
      "type": "fill-blank",
      "instructionAr": "أكمل بحسب القرائن: ألمانيا هي الوجهة؛ سننتظر خارج المحطة؛ ستبقى عند باب الصيدلية؛ وسيدخل الشخص إلى السينما.",
      "template": "Ich fahre ___ Deutschland. Wir gehen ___ Bahnhof und warten draußen vor dem Eingang. Sie geht ___ Apotheke und bleibt vor der Tür stehen. Er geht ___ Kino hinein.",
      "blanks": [
        {
          "correct": "nach",
          "options": [
            "nach",
            "zum",
            "in"
          ]
        },
        {
          "correct": "zum",
          "options": [
            "nach",
            "zum",
            "in den"
          ]
        },
        {
          "correct": "zur",
          "options": [
            "zur",
            "zum",
            "in die"
          ]
        },
        {
          "correct": "ins",
          "options": [
            "ins",
            "zum",
            "in der"
          ]
        }
      ],
      "explanation": "القرائن تحدد معنى الوجهة: nach Deutschland لبلد اسمه بلا أداة، zum Bahnhof للوصول إلى المحطة دون التركيز على دخولها، zur Apotheke مع الوقوف خارجها، و ins Kino hinein للدخول. تتغير حروف الجر عندما تتغير العلاقة المقصودة.",
      "errorType": "preposition"
    },
    {
      "id": "w3",
      "type": "dictation",
      "instructionAr": "استمع واكتب الجملة الألمانية:",
      "audioText": "Die Apotheke ist um die Ecke.",
      "caseSensitive": true,
      "explanation": "um die Ecke تعني حول الزاوية أو قريباً بعدها في وصف الطريق، ولا نترجمها آلياً إلى «خلف الزاوية».",
      "errorType": "spelling"
    }
  ];
