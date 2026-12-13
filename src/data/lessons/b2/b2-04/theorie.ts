/**
 * b2-04 — الشرح النظري (الجزء «theorie»)
 * فُصل من b2-04.ts في المرحلة 5 (سقف الحجم). القيم منقولة حرفياً.
 */
import type { Lesson } from "@/types/lesson";

export const theory: NonNullable<Lesson["theory"]> = [
    {
      id: "t1",
      titleAr: "المشاركات كصفات (Partizipialkonstruktionen)",
      titleDe: "Partizip I und II als Adjektive",
      explanationAr:
        "Partizip I يُبنى بإضافة d إلى المصدر: spielen → spielend، arbeiten → arbeitend. وغالباً ما يصف الاسم وهو يقوم بالفعل، من دون أن يعني ذلك دائماً «نشطاً الآن»: «das spielende Kind» (الطفل الذي يلعب الآن). ولأنه صفة، فإنه يأخذ نهايات الصفات كاملة بحسب الأداة والحالة: ein spielendes Kind، die spielenden Kinder، mit dem spielenden Kind.\n\nأما Partizip II فهو صيغة فعلية تُستخدم أيضاً صفةً، وتُعرف من الماضي المركّب: geschrieben، gelöst، unterschrieben. وقد يدلّ قبل الاسم على نتيجة أو حالة، لكن تفسيره النعتي يتوقف على معنى الفعل والسياق: «der geschriebene Brief» (الرسالة المكتوبة)، «die gelöste Aufgabe» (المهمة المحلولة). ومن الأمثلة الواضحة على هذا التقابل: «das kochende Wasser» ماء يغلي الآن، و«das gekochte Wasser» ماء سُلق وانتهى أمره.\n\nووظيفة هذا التركيب أسلوبية في المقام الأول: إنه يختصر الجملة الموصولة في كلمتين أو ثلاث. «Der Mann, der viel liest, ist mein Lehrer» تصبح «Der viel lesende Mann ist mein Lehrer»، و«Das Buch, das gestern erschienen ist, wurde schnell verkauft» تصبح «Das gestern erschienene Buch wurde schnell verkauft». ولهذا قد يمنح النصَّ صياغةً أكثر اختصاراً، ولا يقتصر استعماله على نوع واحد من النصوص.\n\nويبقى لهذا الاختصار قيدان عمليان: الأول أن المشارك ينبغي أن يكون قابلاً للتفسير بجملة موصولة واضحة، وإلا صارت الجملة غامضة؛ والثاني أن الشطر الطويل يزداد ثقلاً كلما أضفت إليه تفاصيل، ولذلك يحدّ الكتّاب من طول البناء قبل الاسم. والمتعلّم الجيد يعرف أنه يستطيع أن يكتب الجملتين — الطويلة الموصولة للحوار، والمضغوطة للكتابة — وأن الاختيار بينهما قرار أسلوبي لا نحوي.",
      whyAr:
        "لماذا هذا الأسلوب؟ لأنه «مكثف»: كلمة واحدة تعوض جملة كاملة. «der viel gelesene Autor» = الكاتب الذي يُقرأ كثيراً — ثلاث كلمات بدل خمس. وتميل الكتابة الأدبية والصحفية إلى هذا الإيجاز لأنها تريد أن تحمل المعلومة داخل الاسم لا في جملة منفصلة بعده. ولذلك يظهر الفرق جلياً في العنوان الصحفي: «Die gestiegenen Preise beunruhigen die Kunden» أقوى وأسرع من «Die Preise, die gestiegen sind, beunruhigen die Kunden». وقد تكون الجملة الموصولة أوضح في بعض السياقات، بينما يتيح النعت المشتق صياغة أكثر اختصاراً؛ لا توجد قاعدة ثابتة تقسم الاختيار إلى كلام يومي وكتابة. ومن يتقن التركيبين يستطيع أن ينتقل بين الرسمي واليومي بوعي، لا أن يبقى أسير نمط واحد؛ ويمكن اختيار الصياغة بحسب المقام والوضوح المطلوب؛ لا تُعرض هنا بوصفها شرطاً عاماً لمستوى لغوي بعينه.",
      table: {
        title: "Partizip I و II كصفات",
        columns: ["النوع", "التركيب", "مثال", "المعنى"],
        rows: [
          { label: "Partizip I (غالباً دلالته فاعلية)", cells: ["جذر + end", "das spielende Kind", "الطفل اللاعب"] },
          { label: "Partizip II (دلالته بحسب الفعل والسياق)", cells: ["ge + جذر + t/en", "der geschriebene Brief", "الرسالة المكتوبة"] },
          { label: "مع ein", cells: ["تصريف صفة عادي", "ein spielendes Kind", "طفل لاعب"] },
          { label: "اختصار نسبية", cells: ["der, der arbeitet → der arbeitende", "der arbeitende Mann", "الرجل العامل"] },
        ],
      },
      examples: [
        { de: "Das spielende Kind ist glücklich.", ar: "الطفل اللاعب سعيد." },
        { de: "Der geschriebene Brief liegt auf dem Tisch.", ar: "الرسالة المكتوبة على الطاولة." },
        { de: "Die lesende Frau sitzt am Fenster.", ar: "المرأة القارئة تجلس عند النافذة." },
        { de: "Der viel gelesene Autor kommt morgen.", ar: "الكاتب الذي يُقرأ كثيراً يأتي غداً." },
        { de: "Das neu eröffnete Museum ist beeindruckend.", ar: "المتحف المفتوح حديثاً مذهل." },
        { de: "Die in Berlin lebende Schriftstellerin hat einen Preis erhalten.", ar: "الكاتبة المقيمة في برلين حصلت على جائزة." },
      ],
      comparisonWithArabic:
        "«الطفل اللاعب» = das spielende Kind — يقابل صيغة «اسم الفاعل» في العربية. و«الرسالة المكتوبة» = der geschriebene Brief — يقابل «اسم المفعول». فالتقابل قريب جداً، لكن الفرق في التفاصيل: اسم الفاعل العربي لا يُصرَّف بحسب الأداة والحالة، بينما Partizip I صفة كاملة تأخذ النهايات (spielendes، spielenden). والفرق الثاني أن العربية تصوغ اسم الفاعل من الفعل الثلاثي مباشرة (لاعب، كاتب، قارئ) وتحتاج صيغة أخرى مع الفعل المزيد (مُلتقِط، مُتعلّم)، أما الألمانية فقاعدتها واحدة لكل الأفعال: المصدر + d. والفرق الثالث أن العربية تسمح بإدخال معمولات بعد اسم الفاعل («الطفل اللاعب في الحديقة»)، بينما الألمانية تُلزمك بوضع التفاصيل قبل الاسم الموصوف: «das im Garten spielende Kind». ولذلك كثيراً ما ينتج المتعلّم العربي جملاً مفهومة لكنها ثقيلة، لأنه يترجم كلمة بكلمة بدل أن يضغط الجملة الموصولة في صفة واحدة قبل الاسم.",
      eselsbruecke:
        "«-end» مثال شائع على Partizip I، و«ge-...t/en» شكل شائع لـPartizip II. لا تحسم النهايات وحدها معنى الصفة: افحص الفعل والسياق، ثم اسأل هل يصف المثال فاعلاً أم نتيجة/حالة.",
      commonMistakes: [
        { wrong: "das spielend Kind (بدون نهاية صفة)", right: "das spielende Kind", whyAr: "المشارك صفة كاملة، فيجب أن يأخذ نهاية الصفة بحسب الأداة والحالة: das spielende Kind لا das spielend Kind؛ والعربية لا تحتاج نهاية مماثلة، فيضيع المتعلّم الفرق بين الصفة والفعل." },
        { wrong: "der geschrieben Brief", right: "der geschriebene Brief", whyAr: "بعد أداة التعريف der في الرفع المذكّر تأخذ الصفة النهاية -e: der geschriebene Brief، لا der geschrieben Brief. والنهاية ليست زينة بل هي التي تحدّد الحالة والجنس." },
        { wrong: "Partizip I أم II؟", right: "I = في المثال وصفٌ لفعل جارٍ (kochendes Wasser). II = نتيجة/حالة في هذا السياق (gekochtes Wasser)", whyAr: "الفيصل دلالي لا شكلي: هل الاسم الموصوف هو الذي يقوم بالفعل (فـ Partizip I)، أم الذي وقع عليه الفعل وانتهى (فـ Partizip II)؟ والخطأ هنا يقلب المعنى تماماً كما يقلبه استبدال الفاعل بالمفعول." },
      ],
      relatedRuleComparison: {
        title: "الاختصار من النسبية",
        content: "Der Mann, der arbeitet → der arbeitende Mann. Die Frau, die liest → die lesende Frau. في هذين المثالين، العمل والقراءة جاريان فيُستعمل Partizip I؛ وفي سياقات أخرى قد يختلف تفسير Partizip II بحسب الفعل؛ فبعض الأفعال اللازمة تقبله أيضاً، مثل «der angekommene Zug».",
      },
    },
    {
      id: "t2",
      titleAr: "الصفات المشتقة (Partizipialattribute)",
      titleDe: "Partizipialattribute",
      explanationAr: "التركيب نفسه الذي رأيناه في الكتلة الأولى يظهر هنا في جمل كاملة، والفرق أن النظر ينتقل من الكلمة المفردة إلى العبارة كلها: كيف تحوّل جملة موصولة طويلة إلى صفة مسبوقة بمعمولاتها. الصيغة الأساسية: «Der Mann, der arbeitet → der arbeitende Mann» مع Partizip I، و«Das Buch, das gelesen wurde → das gelesene Buch» مع Partizip II. وفي الحالتين ينتقل مضمون الجملة كله إلى ما قبل الاسم.\n\nوالمستوى الثاني هو إدخال المعمولات داخل البناء: «Das vom Chef unterschriebene Dokument» (الوثيقة الموقّعة من المدير)، و«Die in Berlin lebende Schriftstellerin». وهنا يظهر الفرق الأسلوبي الحقيقي، لأن هذه المعمولات كانت في الجملة الموصولة مفردات مستقلة، فصارت الآن كومة متراصّة قبل الاسم.\n\nوالمستوى الثالث هو بنية الوجوب بـ«zu + Partizip I»: «das zu lösende Problem» أي المشكلة التي ينبغي/يجب حلّها بحسب السياق، و«die zu treffende Entscheidung» أي القرار الذي ينبغي اتخاذه. وهي بديل مضغوط للجملة «das Problem, das gelöst werden muss»، وقد تفيد ما ينبغي أو يمكن فعله بحسب السياق، مثل اللوائح والتعليمات، إذ تنقل العلاقة إلى النعت.\n\nوأخيراً: قد تظهر هذه البنية في نصوص متنوعة، وفهمها يساعد على تحليل تركيب الاسم. فالقارئ الذي لم يعتدها يقرأ «die gestiegene Nachfrage» كأنها اسم جديد، ويتوقف عند كل صفة مشتقة ليبحث عن فعلها؛ أما من فهمها فيقرأ الجملة كاملة في نظرة واحدة، لأن عقله يعيد تحويل الصفة تلقائياً إلى الجملة التي جُعلت منها.",
      whyAr: "لماذا؟ قد تظهر البنى المشتقة في نصوص مختلفة، ومنها العبارة «die in der Studie gemessene Veränderung». تساعد إعادة صياغتها بجملة موصولة على إظهار العلاقة بين الفعل والاسم، بينما يدمج النعت المشتق المعلومات داخل المجموعة الاسمية. هذا وصف لفارق تركيبي وأسلـوبي، لا ادعاء بأن فهمه شرط لاجتياز مستوى أو اختبار.",
      table: {
        title: "من الجملة الموصولة إلى الصفة المشتقة",
        columns: ["الأصل", "النوع", "الصفة المشتقة", "المعنى"],
        rows: [
          { label: "der Mann, der arbeitet", cells: ["Partizip I", "der arbeitende Mann", "غالباً دلالة فاعلية بحسب السياق"] },
          { label: "das Buch, das gelesen wurde", cells: ["Partizip II", "das gelesene Buch", "المعنى يتحدد بالفعل والسياق"] },
          { label: "das Kind, das schläft", cells: ["Partizip I", "das schlafende Kind", "غالباً دلالة فاعلية بحسب السياق"] },
          { label: "die Aufgabe, die gelöst wurde", cells: ["Partizip II", "die gelöste Aufgabe", "نتيجة/حالة في هذا السياق"] },
          { label: "das Problem, das gelöst werden muss", cells: ["zu + Partizip I", "das zu lösende Problem", "واجب الحل"] },
        ],
      },
      examples: [
        { de: "Die steigende Arbeitslosigkeit ist ein Problem.", ar: "البطالة المتزايدة مشكلة." }, { de: "Das vorgeschlagene Gesetz wird diskutiert.", ar: "القانون المقترح قيد النقاش." }, { de: "Die steigenden Preise beunruhigen die Kunden.", ar: "الأسعار المرتفعة تقلق الزبائن." }, { de: "Das vom Chef unterschriebene Dokument liegt hier.", ar: "الوثيقة الموقّعة من المدير موجودة هنا." }, { de: "Die zu treffende Entscheidung ist schwierig.", ar: "القرار الواجب اتخاذه صعب." }, { de: "Die in der Studie gemessene Wirkung war überraschend.", ar: "الأثر الذي قِيس في الدراسة كان مفاجئاً." }
      ],
      comparisonWithArabic: "العربية تملك اسم الفاعل (العامل) واسم المفعول (المقروء)، وهو تقابل قريب من Partizip I و Partizip II. الفارق أن الألمانية تسمح بإدخال عبارة كاملة بين الأداة والاسم: das vom Chef unterschriebene Dokument — وهذا التركيب أقل شيوعاً في العربية، فنلجأ غالباً إلى جملة موصولة.",
      eselsbruecke: "Partizip I يُصنع بإضافة d إلى المصدر (arbeiten صار arbeitend) ويدل على فعل جارٍ. و Partizip II قد يدل على نتيجة أو حالة، لكن ليس كل استعمال له اسماً مفعولاً أو حدثاً منتهياً. ثم صرّف كليهما كأي صفة عادية قبل الاسم.",
      commonMistakes: [
        { wrong: "der arbeitend Mann", right: "der arbeitende Mann", whyAr: "الصفة المشتقة تُصرَّف كأي صفة، فتأخذ النهاية في محلّها: der arbeitende Mann في الرفع المذكّر. وحذف النهاية خطأ شائع عند من يعامل المشارك كفعل لا كصفة، لأن الفعل لا يأخذ نهاية." },
        { wrong: "die gelesende Zeitung", right: "die gelesene Zeitung", whyAr: "المقصود أثر منتهٍ فيلزم Partizip II (gelesen) لا Partizip I." },
        { wrong: "das lösende Problem", right: "das zu lösende Problem", whyAr: "للدلالة على الوجوب أو الإمكان تُضاف zu قبل Partizip I: das zu lösende Problem. وبدون zu يتحوّل المعنى من وجوب إلى فاعلية جارية، فتقرأ «das lösende Problem» كأن المشكلة هي التي تحلّ، وهو معنى مغاير تماماً." },
      ],
      relatedRuleComparison: {
        title: "صفة مشتقة أم جملة موصولة؟",
        content: "المعنى واحد لكن الأسلوب يختلف: الصفة المشتقة مكثّفة وسمة للنصوص المكتوبة والصحفية، والجملة الموصولة أوضح وأخفّ وهي المفضّلة في الكلام. السيطرة على التركيب الأول تُظهر تمكّناً أسلوبياً.",
      },
    },
    {
      id: "t3",
      titleAr: "نقد الأفلام والكتب (Filmkritik und Buchrezension)",
      titleDe: "Einen Film oder ein Buch kritisieren",
      explanationAr:
        "النقد الثقافي (Rezension) نوع نصي له بنية مألوفة: عرض العمل (Inhaltsangabe)، ثم تقييم عناصره (Darstellung, Schauspieler, Sprache)، ثم حكم موزون (Fazit). لا يبدأ الناقد بالحكم، بل يمهّد له بوصف ما رآه أو قرأه.\n\n**مفردات التقييم:**\n· الإيجاب: überzeugend (مقنع)، gelungen (ناجح)، fesselnd (آسر)، nuanciert (دقيق/متدرّج)، glaubwürdig (مصداقية).\n· السلبي: vorhersehbar (متوقّع)، übertrieben (مبالغ فيه)، oberflächlich (سطحي)، enttäuschend (مخيّب للآمال)، langatmig (مملّ/مطوّل).\n· المحايد: zurückhaltend (متحفّظ)، ambivalent (ملتبس)، offen (مفتوح للتأويل).\n\n**تراكيب التقييم الموزون:**\n· «Der Film überzeugt durch …» (الفيلم يقنع بـ…) — يبدأ بنقطة قوة.\n· «Weniger gelungen ist …» (الأقل نجاحاً هو …) — نقد مخفّف.\n· «Man mag einwenden, dass …» (قد يُعترض بأن …) — عرض الاعتراض قبل الرد.\n· «Insgesamt …» (في المجمل …) — خاتمة موزونة.\n\n**تنبيه أسلوبي:** النقد الجيد يربط الحكم بالدليل: لا يكتفي بـ«الفيلم مملّ» بل يشرح لماذا («Die zweite Hälfte zieht sich, weil …»). والحكم الشخصي يُعلَّم بصدق («Meiner Ansicht nach») ولا يُقدَّم كحقيقة موضوعية.",
      whyAr:
        "النقد الثقافي مهارة B2 أصيلة: قراءة عمل فني وتقييمه بلغة دقيقة وموزونة. المفردات هنا (überzeugend, vorhersehbar, nuanciert) تظهر في الصحافة الثقافية الألمانية، والتراكيب (Der Film überzeugt durch…, Weniger gelungen ist…) أدوات التقييم المتحفّظ المميزة للنقد الجاد. تعلّمها يفيدك في كتابة مراجعات وقراءة النقد الألماني.",
      table: {
        title: "مفردات التقييم الثقافي",
        columns: ["التقييم", "مفردات", "مثال"],
        rows: [
          { label: "إيجابي", cells: ["überzeugend, gelungen, fesselnd", "Der Film überzeugt durch seine Bilder."] },
          { label: "سلبي", cells: ["vorhersehbar, übertrieben, langatmig", "Die Handlung ist vorhersehbar."] },
          { label: "موزون", cells: ["nuanciert, glaubwürdig, ambivalent", "Die Figuren wirken glaubwürdig."] },
          { label: "تركيب التخفيف", cells: ["weniger gelungen, man mag einwenden", "Weniger gelungen ist das Ende."] },
        ],
      },
      examples: [
        { de: "Der Film überzeugt durch seine ruhigen Bilder.", ar: "الفيلم يقنع بصوره الهادئة." },
        { de: "Die Handlung ist vorhersehbar, aber die Schauspieler sind überzeugend.", ar: "الحبكة متوقّعة، لكن الممثلين مقنعون." },
        { de: "Weniger gelungen ist das offene Ende.", ar: "الأقل نجاحاً هو النهاية المفتوحة." },
        { de: "Man mag einwenden, dass der Roman zu lang ist.", ar: "قد يُعترض بأن الرواية طويلة جداً." },
        { de: "Insgesamt ist das Buch eine nuancierte Darstellung.", ar: "في المجمل، الكتاب عرض دقيق متدرّج." },
        { de: "Meiner Ansicht nach bleibt der Film lange in Erinnerung.", ar: "في رأيي، يبقى الفيلم في الذاكرة طويلاً." },
      ],
      comparisonWithArabic:
        "العربية تملك «نقد» و«مراجعة» بمعنى قريب من Rezension، لكن النقد الألماني يفضّل التقييم المتحفّظ (weniger gelungen بدل «سيّئ») والربط بالدليل. لاحظ أن «überzeugend» لا تعني «مقنع منطقياً» فقط، بل «مؤثّر ومقنع فنياً» في سياق النقد. والفرق الجوهري أن النقد الألماني الجاد يبني الحكم على وصف دقيق للعمل (Inhaltsangabe) قبل التقييم، بينما يميل النقد العربي أحياناً إلى الحكم المباشر. كما أن «Rezension» في الألمانية تشمل مراجعة الكتب والأفلام والمسرحيات، بينما «نقد» في العربية قد تنحصر في النقد الأدبي. و«fesselnd» (آسر) صفة لا مقابل مباشر لها في العربية — نقول «مشوّق» أو «يشدّ الانتباه» بحسب السياق.",
      eselsbruecke:
        "بنية النقد في ثلاث خطوات: اعرض (Inhaltsangabe) ← قيّم (Darstellung) ← اختم (Fazit). واحفظ ثلاثية التقييم: überzeugend (إيجابي) · vorhersehbar (سلبي) · nuanciert (موزون).",
      commonMistakes: [
        { wrong: "Der Film ist schlecht.", right: "Der Film überzeugt nicht.", whyAr: "النقد الجاد يتجنّب الأحكام المطلقة (schlecht) ويستعمل التقييم الموزون: «überzeugt nicht» (لا يقنع) أرقى من «schlecht»." },
        { wrong: "Ich finde den Film langweilig.", right: "Die zweite Hälfte ist langatmig.", whyAr: "النقد الموضوعي يصف العمل لا شعور الناقد: «langatmig» (مطوّل) تصف الفيلم، بينما «langweilig» تصف شعور المشاهد." },
        { wrong: "Der Film ist gut, weil er gut ist.", right: "Der Film überzeugt durch seine Bilder.", whyAr: "التعليل الدائري («جيد لأنه جيد») لا يفيد؛ النقد الجاد يربط الحكم بدليل محدد: «durch seine Bilder» (بصوره)." },
      ],
      relatedRuleComparison: {
        title: "حكم مطلق أم تقييم موزون؟",
        content: "«Der Film ist schlecht» حكم مطلق يغلق النقاش. «Der Film überzeugt durch seine Bilder, weniger gelungen ist das Ende» تقييم موزون يفتح النقاش. النقد الجاد يختار الثاني.",
      },
    },
  ];
