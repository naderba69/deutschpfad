/**
 * a1-14b — أهداف الجزء الثاني (تقسيم ب8). الأهداف مأخوذة من a1-14 مع تقليص الأدلة إلى تمارين هذا الجزء. هدف z2 (Partizip II العام) في الجزء الأول، وهنا z8 يركّز على -ieren والسوابق غير المنفصلة. z7 مقسوم: نص الاستماع الثالث هنا.
 */
import type { Lesson } from "@/types/lesson";

export const lernziele: NonNullable<Lesson["lernziele"]> = [

    {
      id: "z8",
      de: "Ich kann Partizip II bei Verben auf -ieren und bei untrennbaren Vorsilben ohne ge- bilden und das passende Hilfsverb wählen.",
      ar: "أن أكوّن Partizip II بلا ge- مع الأفعال المنتهية بـ-ieren والأفعال ذات السوابق غير المنفصلة، وأختار المساعد الصحيح.",
      evidence: {
        exerciseIds: ["e20", "e24", "e27", "e28"],
        taskIds: ["practice:a1-14b:e20", "practice:a1-14b:e24", "practice:a1-14b:e27", "practice:a1-14b:e28"],
        labelAr: "تمييز سبب غياب ge- في studieren، ومطابقة الفعل مع مساعده وصيغته، واختيار جملة Perfekt الصحيحة.",
        completion: "all-correct",
      },
    },
    {
      id: "z4",
      de: "Ich kann wollen und sollen in einfachen Sätzen passend konjugieren, den Infinitiv ans Ende stellen und eine häufige höfliche Bitte erkennen.",
      ar: "أن أستعمل wollen و sollen في مطالب قصيرة، وأضع المصدر في آخر الجملة، وأتعرف على صيغة طلب مهذبة شائعة.",
      evidence: {
        exerciseIds: ["e15", "e16", "e17", "e18", "e19", "mt-a1-14b-5"],
        taskIds: ["practice:a1-14b:e15", "practice:a1-14b:e16", "practice:a1-14b:e17", "practice:a1-14b:e18", "practice:a1-14b:e19", "mini-test:a1-14b:mt-a1-14b-5"],
        labelAr: "إتمام تصريفات وجمل سياقية، واختيار عبارة طلب شائعة، وترتيب جملة ناقص مع مصدر.",
        completion: "all-correct",
      },
    },
    {
      id: "z5",
      de: "Ich kann vorgegebene Perfektformen in einer kurzen E-Mail-Vorlage ergänzen.",
      ar: "أن أُكمل المساعدات وصيغ Partizip II المعطاة داخل قالب بريد قصير.",
      evidence: {
        exerciseIds: ["wr-a1-14-3"],
        taskIds: ["writing:a1-14b:wr-a1-14-3"],
        labelAr: "إتمام جميع الفراغات في قالب البريد؛ لا يثبت هذا وحده القدرة على إنشاء بريد حر.",
        completion: "all-correct",
      },
    },
    {
      id: "z7",
      de: "Ich kann zentrale Angaben aus einem kurzen Hörtext entnehmen.",
      ar: "أن أستخرج معلومات أساسية من نص استماع قصير واحد (ls-3)، والنصّان الآخران في الجزء الأول.",
      evidence: {
        exerciseIds: ["lsq-a1-14-7", "lsq-a1-14-8", "lsq-a1-14-9"],
        taskIds: ["listening:ls-a1-14-3:lsq-a1-14-7", "listening:ls-a1-14-3:lsq-a1-14-8", "listening:ls-a1-14-3:lsq-a1-14-9"],
        labelAr: "استخراج معلومات من نص الاستماع ls-3 (ثلاثة أسئلة).",
        completion: "all-correct",
      },
    },  ];

export const einfuehrung: NonNullable<Lesson["einfuehrung"]> = {
    motivatingQuestionAr: "ماذا فعلتَ بعد الظهر؟ نتدرّب هنا على صيغ Partizip II التي تحتاج انتباهاً: الأفعال المنفصلة، وغير المنفصلة، وعلى -ieren، وعلى wollen وsollen.",
    motivatingQuestionDe: "Was hast du heute Nachmittag gemacht?",
    contextAr: "في الجزء الأول تعلّمنا haben وsein مع Partizip II الأساسي. هنا نرى الحالات التي تحتاج تذكّراً خاصاً: aufstehen يأخذ sein، وbesuchen وstudieren بلا ge-، ثم wollen وsollen لكلام الرغبة والواجب.",
    contextDe: "Ich bin um sieben aufgestanden und habe meine Freunde besucht.",
    connectionToPreviousAr: "يكمل هذا الدرس ما بدأه a1-14، ويستعمل الأفعال نفسها في سياقات جديدة.",
    activateVocabulary: [
      { de: "aufgestanden", ar: "نهض (Partizip II من aufstehen)" },
      { de: "besucht", ar: "زار (Partizip II من besuchen)" },
      { de: "studiert", ar: "درس (Partizip II من studieren)" },
      { de: "wollen", ar: "أراد" },
      { de: "sollen", ar: "يجب، عليه أن" },
    ],
  };

