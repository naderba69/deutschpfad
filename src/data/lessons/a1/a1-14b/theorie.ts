/**
 * a1-14b — الشرح النظري (الجزء الثاني «theorie»)
 * فُصل من a1-14.ts في الدفعة 93 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const theory: NonNullable<Lesson["theory"]> = [
    {
      id: "t3",
      titleAr: "Partizip II في الأفعال المنفصلة وغير المنفصلة وفي -ieren",
      titleDe: "Partizip II bei trennbaren, untrennbaren und -ieren-Verben",
      explanationAr:
        "في Partizip II تظهر أنماط مختلفة بحسب نوع الفعل وبنيته؛ لا تستنتج موضع ge- من النبر وحده.\n\n**1) فعل ذو بادئة منفصلة:** تبقى البادئة جزءاً من الفعل المركب؛ وفي Partizip II يأتي ge- بينها وبين الجذع: **auf|stehen → aufgestanden**, **an|rufen → angerufen**, **ein|kaufen → eingekauft**. وفي المضارع قد تنفصل البادئة في الجملة الرئيسية (**Ich stehe früh auf**)، بينما تكتب متصلة في المصدر و Partizip II (**aufstehen, aufgestanden**).\n\n**2) بادئات غير منفصلة شائعة:** **be-, emp-, ent-, er-, ge-, miss-, ver-, zer-**. لا يضاف ge- آخر إلى Partizip II لهذه الأفعال: **besuchen → besucht, verstehen → verstanden, erzählen → erzählt, bekommen → bekommen**. تعلّم الفعل وصيغته؛ فالتغيّر بين الجذر والPartizip يختلف من فعل إلى آخر.\n\n**3) الأفعال المنتهية بـ-ieren:** لا تأخذ ge- في Partizip II، وتنتهي كثير من صيغها بـ-t: **studieren → studiert, telefonieren → telefoniert, fotografieren → fotografiert, reparieren → repariert**.\n\n**الخلاصة:** موقع ge- أو غيابها مرتبط ببنية الفعل وبادئته ونمطه الصرفي؛ قد يساعد النبر في التمييز بين بعض البوادئ، لكنه ليس قاعدةً شاملةً تحكم كل الأفعال. راجع قوائم الأفعال ودوّن المصدر و Partizip II معاً.",
      whyAr:
        "في الأفعال ذات البادئة المنفصلة، يوضع ge- بعد البادئة وقبل الجذع في Partizip II؛ أما البادئات غير المنفصلة فتشغل موضع البادئة ولا يضاف معها ge- أخرى، وأفعال -ieren تتبع نمطاً صرفياً بلا ge-. يصف IDS Grammis هذه الفئات ويذكر النبر/التنغيم ضمن العوامل ذات الصلة ببناء Partizip II؛ لا يختزل القاعدة في «كل فعل غير منبور في أوله لا يأخذ ge-». كما أن البادئة المنفصلة جزء من الفعل المركب وليست كلمةً مستقلة خارجه: انفصالها في بعض الجمل تصريفٌ نحوي، لا دليل على أنها ليست جزءاً من الفعل.",
      table: {
        title: "أين تذهب ge-؟",
        columns: ["العائلة", "العلامة", "المصدر ⟵ Partizip II", "النبر في هذه الأمثلة"],
        rows: [
          { label: "عاديّ", cells: ["ge- في الأوّل", "lernen ⟵ gelernt", "LER-nen"] },
          { label: "منفصل", cells: ["ge- في الوسط", "aufstehen ⟵ aufgestanden", "AUF-stehen"] },
          { label: "منفصل", cells: ["ge- في الوسط", "anrufen ⟵ angerufen", "AN-rufen"] },
          { label: "بادئة غير منفصلة", cells: ["بلا ge- إضافية", "besuchen ⟵ besucht", "be-SU-chen"] },
          { label: "بادئة غير منفصلة", cells: ["بلا ge- إضافية", "verstehen ⟵ verstanden", "ver-STE-hen"] },
          { label: "‎-ieren", cells: ["بلا ge-، والنهاية -t", "studieren ⟵ studiert", "stu-DIE-ren"] },
        ],
      },
      examples: [
        { de: "Ich bin heute um sechs Uhr aufgestanden.", ar: "نهضتُ اليوم في السادسة. (ge- في الوسط + sein)" },
        { de: "Hast du deine Mutter angerufen?", ar: "هل اتّصلتَ بأمّك؟ (anrufen ⟵ angerufen)" },
        { de: "Wir haben gestern eingekauft.", ar: "تسوّقنا أمس. (einkaufen ⟵ eingekauft)" },
        { de: "Ich habe meine Großmutter besucht.", ar: "زرتُ جدّتي. (be- ⟵ بلا ge-)" },
        { de: "Entschuldigung, ich habe das nicht verstanden.", ar: "عذراً، لم أفهم ذلك. (جملة إنقاذٍ في Hören و Sprechen)" },
        { de: "Sie hat in Deutschland studiert.", ar: "درستْ في ألمانيا. (‎-ieren ⟵ studiert)" },
        { de: "Ich habe eine E-Mail bekommen.", ar: "وصلتني رسالة. (bekommen: الصورتان متطابقتان)" },
        { de: "Wir haben zwei Stunden telefoniert.", ar: "تحدّثنا هاتفياً ساعتين. (telefoniert)" },
      ],
      comparisonWithArabic:
        "قد تساعد مقارنة اللواصق في اللغتين على ملاحظة أن شكل الكلمة يتغيّر، لكن لا تقابل ge- زائدةً عربية بعينها ولا تفترض أنها لا تحمل إلا معنى الزمن في كل استعمال. لهذا الدرس، تعلّم الفعل الألماني مع Partizip II ومساعده بوصفها صيغة معجمية؛ مثل *besuchen → hat besucht* و*aufstehen → ist aufgestanden*. هذه المقارنة التذكّرية ليست قاعدةً شاملة عن الصرف العربي.",
      eselsbruecke:
        "احفظ ثلاثة أمثلة مع عائلاتها: aufstehen → aufgestanden (ge- بين البادئة والجذع)، besuchen → besucht (بادئة غير منفصلة)، و studieren → studiert (-ieren). قد يساند النبر التعرّف إلى البادئة، لكن راجع البنية والصيغة المعجمية ولا تستعمل النبر وحده حكماً.",
      commonMistakes: [
        {
          wrong: "Ich habe meine Oma gebesucht.",
          right: "Ich habe meine Oma besucht.",
          whyAr: "besuchen يبدأ بالبادئة غير المنفصلة be-، وصيغة Partizip II القياسية besucht بلا ge- إضافية.",
        },
        {
          wrong: "Ich habe in Tunis gestudiert.",
          right: "Ich habe in Tunis studiert.",
          whyAr: "studieren ينتهي بـ-ieren؛ صيغة Partizip II هي studiert بلا ge-.",
        },
        {
          wrong: "Ich habe geaufstanden.",
          right: "Ich bin aufgestanden.",
          whyAr: "الصيغة aufstehen → aufgestanden تضع ge- بين البادئة والجذع، ويأخذ الفعل المساعد sein في هذا الاستعمال.",
        },
        {
          wrong: "Hast du mich angeruft?",
          right: "Hast du mich angerufen?",
          whyAr: "صيغة rufen القوية في Partizip II هي gerufen؛ ومع البادئة المنفصلة an- تصبح angerufen. المساعد هنا haben.",
        },
        {
          wrong: "Ich habe das nicht verstehen.",
          right: "Ich habe das nicht verstanden.",
          whyAr: "بعد haben في Perfekt نستخدم Partizip II: verstanden، لا المصدر verstehen. تعلّم هذه الصيغة القوية مع الفعل.",
        },
      ],
      relatedRuleComparison: {
        title: "البادئة المنفصلة في المضارع مقابل Perfekt",
        content:
          "قارن استعمال الفعل المنفصل في جملتين: **Ich stehe um sechs auf** (المضارع المصرف؛ تنفصل البادئة في الجملة الرئيسية) و**Ich bin um sechs aufgestanden** (Partizip II؛ تكتب البادئة متصلة ويقع ge- بينها وبين الجذع). وفي المصدر بعد الفعل الناقص تكتب متصلة أيضاً: **Ich muss früh aufstehen**. الانفصال هنا سمة تركيبية في بعض التصاريف؛ لا يعني أن البادئة ليست جزءاً من الفعل.",
      },
    },
    {
      id: "t4",
      titleAr: "wollen و sollen — إتمام الأفعال الناقصة",
      titleDe: "Die Modalverben wollen und sollen",
      explanationAr:
        "**wollen** و**sollen** من الأفعال الناقصة الشائعة. يتصرّف الفعل الناقص في الجملة الرئيسية، ويأتي مصدر الفعل الآخر عادةً في نهاية المجال الفعلي:\n\n**wollen** يعبّر في أمثلة كثيرة عن رغبة أو إرادة أو نيّة: **Ich will Deutsch lernen.** قوّة الطلب ودرجة مباشرته تتأثران بالسياق والعلاقة والنبرة، فلا يوصف كل استعمال لـwollen بالفظاظة.\n\n**sollen** يعبّر، بحسب السياق، عن تكليف أو نصيحة أو توصية أو أمر منقول/متوقّع: **Der Arzt gibt mir einen Rat: „Du sollst genug Wasser trinken.“** لا توجد مطابقة آلية بين sollen و«أمر الغير» أو بين müssen و«ضرورة داخلية»؛ فكلاهما قد يتأثر بمصدر الإلزام وطريقة عرضه.\n\n**تصريف الحاضر:** *ich will, du willst, er/sie/es will, wir wollen, ihr wollt, sie/Sie wollen*؛ و*ich soll, du sollst, er/sie/es soll, wir sollen, ihr sollt, sie/Sie sollen*. لاحظ في المثالين أن صيغة ich و er متطابقة بلا نهاية شخصية ظاهرة، لكن لا تعمّم ذلك على كل فعل ألماني.\n\n**mögen و möchte:** mögen أحد الأفعال الناقصة الستة؛ ومن تصريفاته **ich mag**. وتُستعمل صيغة Konjunktiv II **möchte** كثيراً في الطلب المهذّب: **Ich möchte bitte einen Kaffee.** وهي خيار شائع، لا الصيغة المهذّبة الوحيدة. أما **Ich will einen Kaffee** فجملة صحيحة نحوياً وقد تبدو أكثر مباشرة في بعض مواقف الخدمة، وليست خطأ مطلقاً.\n\n**تنبيه للناطق بالإنجليزية:** *will* هنا صيغة مضارع من **wollen** تعبّر عن الرغبة/النية، وليست الأداة النحوية لتكوين Futur I كما في الإنجليزية. يمكن للألمانية أن تستعمل المضارع مع ظرف زمني لخطة مستقبلية (**Ich fahre morgen nach Berlin**)، ويُبنى Futur I بـ**werden + Infinitiv** عند الحاجة؛ لا يلزم تحويل كل مستقبل إلى Futur I.",
      whyAr:
        "للتعلّم العملي، راجع تصريف الفعل والسياق الذي يقدّمه المثال. في الحاضر تتطابق هنا صيغتا **ich will / er will** و**ich soll / er soll**؛ هذه ملاحظة على هذين الفعلين في هذه الصيغة، لا قصة تاريخية تفسّر كل أوجه تصريف الأفعال الناقصة. يسرد IDS Grammis الأفعال الناقصة الستة ومعانيها السياقية، ويذكر أن mögen يظهر كثيراً في صيغة Konjunktiv II möchte. كما يميّز بين استعمال modal للتعبير عن الإرادة/التكليف/التوصية وبين أداة Futur: لا تُترجم الألمانية *will* آلياً إلى مستقبل إنجليزي. أما sollen و müssen فلا تختزل العلاقة بينهما في ثنائية «إلزام من الخارج/ضرورة من الداخل»؛ فشدة الالتزام ومصدره والسياق عوامل مؤثرة.",
      table: {
        title: "الأفعال الناقصة الستّة — نظرة إلى صيغ شائعة",
        columns: ["الفعل", "المعنى", "ich / er", "المثال"],
        rows: [
          { label: "können", cells: ["يستطيع", "kann", "Ich kann schwimmen."] },
          { label: "mögen", cells: ["يحب؛ وتشيع صيغة الطلب möchte", "mag", "Ich mag Tee. · Ich möchte einen Kaffee."] },
          { label: "müssen", cells: ["يجب (ضرورة)", "muss", "Ich muss arbeiten."] },
          { label: "dürfen", cells: ["يُسمح له", "darf", "Hier darf man nicht rauchen."] },
          { label: "wollen", cells: ["يريد (عزم)", "will", "Ich will Deutsch lernen."] },
          { label: "sollen", cells: ["ينبغي/تكليف أو توصية بحسب السياق", "soll", "Ich soll Wasser trinken."] },
        ],
      },
      examples: [
        { de: "Ich will nächstes Jahr nach Deutschland ziehen.", ar: "أنوي الانتقال إلى ألمانيا العام القادم. (عزم ⟵ wollen)" },
        { de: "Was willst du am Wochenende machen?", ar: "ماذا تريد أن تفعل في العطلة؟ (willst بنهاية -st)" },
        { de: "Wir wollen heute Abend ins Kino gehen.", ar: "نريد الذهاب إلى السينما هذا المساء." },
        { de: "Der Lehrer sagt, wir sollen die Übung machen.", ar: "يقول المعلّم إنّ علينا عمل التمرين. (نقل أمر الغير ⟵ sollen)" },
        { de: "Soll ich das Fenster öffnen?", ar: "هل أفتح النافذة؟ (قد تأتي سؤالاً لعرض المساعدة أو طلب التوجيه بحسب السياق)" },
        { de: "Du sollst nicht so viel Zucker essen.", ar: "لا ينبغي أن تأكل سكّراً كثيراً." },
        { de: "Ich möchte bitte einen Kaffee.", ar: "أودّ قهوةً من فضلك. صيغة شائعة للطلب المهذّب." },
        { de: "Ich will gehen.", ar: "أريد/أنوي الذهاب؛ *will* صيغة من wollen وليست أداة Futur I الألمانية." },
      ],
      comparisonWithArabic:
        "في أمثلة الأفعال الناقصة، تأتي صيغة الفعل الناقص مصرّفةً ويتبعها مصدر بلا zu: **Ich will Deutsch lernen**. هذا تقريب بنيوي لمثال محدد؛ فلا نفترض أن كل استعمال عربي لـ«أريد/ينبغي أن» يطابق wollen أو sollen. قد تساعد «أريد أن أتعلم» و«ينبغي أن أشرب» في تذكّر المعنى، لكن ترجمة sollen و müssen و wollen تتغير مع السياق. وكذلك لا تساوِ الألمانية will بالمستقبل الإنجليزي: هنا هي صيغة من wollen، وقد تعبّر عن نية تتجه إلى المستقبل من غير أن تكون علامة Futur I.",
      eselsbruecke:
        "wollen تعبّر هنا عن رغبة أو نيّة؛ sollen قد تعرض نصيحة أو تكليفاً أو توقعاً بحسب السياق؛ و möchte صيغة شائعة مهذبة للطلب. احفظ التصريف ومصدر الفعل، ولا تجعلها مقابلات عربية أو درجات أدب ثابتة.",
      commonMistakes: [
        {
          wrong: "Er willt nach Berlin fahren.",
          right: "Er will nach Berlin fahren.",
          whyAr: "في هذا التصريف نقول er will بلا t؛ طابق صيغة الفعل مع الفاعل.",
        },
        {
          wrong: "Ich will lernen Deutsch.",
          right: "Ich will Deutsch lernen.",
          whyAr: "في جملة رئيسية خبرية مع فعل ناقص، يأتي المصدر المتعلق به عادةً في نهاية المجال الفعلي: Ich will Deutsch lernen.",
        },
        {
          wrong: "Du soll mehr für die Prüfung lernen.",
          right: "Du sollst mehr für die Prüfung lernen.",
          whyAr: "مع du نضيف -st في صيغة الحاضر هنا: du sollst. أما sollen في جملة النصيحة فهو اختيار سياقي لا تعريف وحيد للفعل.",
        },
      ],
      relatedRuleComparison: {
        title: "القوالب الثلاثة التي تُغلق الجملة",
        content:
          "في الجمل الرئيسية الخبرية المحايدة، تقارن هذه الأمثلة بين الفعل المصرف في V2 وما يتبعه: **Ich will Deutsch lernen** (مصدر)، **Ich habe Deutsch gelernt** (Partizip II)، و**Ich stehe früh auf** (بادئة منفصلة في المضارع). هذا نمط مفيد في الأمثلة، لا قاعدة تقول إن الألمانية وحدها تضع كل متمم في آخر الجملة. وفي الجملة الفرعية يتغير ترتيب الأفعال؛ راجع أمثلة كل تركيب على حدة.",
      },
    },
  ];
