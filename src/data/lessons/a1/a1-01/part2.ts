/**
 * a1-01b — نصّ القراءة الخاص بالجزء الثاني (مستقلّ عن قراءة a1-01)
 * فُصل في المرحلة 5. نصّ A1 بسيط: أسئلة W وترتيب الجملة وتصريف الأفعال المنتظمة.
 */
import type { ReadingText } from "@/types/lesson";

export const readingA1B: ReadingText = {
  id: "read-a1-01b",
  titleDe: "Ein neuer Kurs beginnt",
  titleAr: "دورة جديدة تبدأ",
  textType: "erzaehlung",
  paragraphs: [
    "Sara kommt aus Tunesien. Sie wohnt in Kreuzberg und lernt Deutsch. Ihr Deutschkurs beginnt bald.",
    "Milan kommt aus Italien. Er arbeitet in einem Café in Kreuzberg. Er spricht schon ein bisschen Deutsch.",
    "Sara schreibt nach dem Kurs eine Nachricht an ihre Freundin: Woher kommst du? Wo wohnst du? Sie fragt auch: Kommst du heute zum Kurs? Sara ist glücklich.",
    "Fragen mit W: wo, wann, warum, woher. Das Verb steht in der zweiten Position: Wo wohnst du? Wann lernst du? Man lernt die Fragen mit W am besten mit Beispielen. Das ist einfach.",
  ],
  paragraphsAr: [
    "سارة من تونس. تسكن في كرويتسبرغ وتتعلّم الألمانية. دورتها الألمانية تبدأ قريباً.",
    "ميلان من إيطاليا. يعمل في مقهى في كرويتسبرغ. يتكلم بعض الألمانية منذ الآن.",
    "تكتب سارة بعد الدرس رسالة إلى صديقتها: من أين أنتِ؟ أين تسكنين؟ وتسأل أيضاً: هل تأتين اليوم إلى الدورة؟ ساره سعيدة.",
    "أسئلة بحرف W: wo وwann وwarum وwoher. يقع الفعل في الموقع الثاني: Wo wohnst du? Wann lernst du? أفضل طريقة لتعلم أسئلة W هي بالأمثلة. وهذا سهل.",
  ],
  glossary: [
    {
      de: "der Kurs",
      ar: "الدورة",
      noteAr: "مذكّر: der Kurs، والجمع die Kurse.",
    },
    {
      de: "beginnen",
      ar: "يبدأ",
      noteAr: "في الحاضر: ich beginne · du beginnst · er beginnt؛ لكنه فعل قوي في أزمنة ماضية مثل begann و begonnen.",
    },
    {
      de: "kommen",
      ar: "يأتي / يكون من",
      noteAr: "في الحاضر: ich komme · du kommst · er kommt؛ ومع aus يعني «من أصل»: Sara kommt aus Tunesien.",
    },
    {
      de: "wohnen",
      ar: "يسكن",
      noteAr: "فعل منتظم: ich wohne · du wohnst · er wohnt؛ والسؤال عنه Wo wohnst du؟",
    },
    {
      de: "lernen",
      ar: "يتعلّم",
      noteAr: "فعل منتظم: ich lerne · du lernst · er lernt.",
    },
    {
      de: "arbeiten",
      ar: "يعمل",
      noteAr: "جذعه ينتهي بـt فيأخذ وصلة ‑e‑ مع du: du arbeitest.",
    },
    {
      de: "das Café",
      ar: "المقهى",
      noteAr: "مذكّر في الأصل: der Kaffee؛ والجمع die Cafés.",
    },
    {
      de: "die Nachricht",
      ar: "الرسالة",
      noteAr: "مؤنّثة: die Nachricht، والجمع die Nachrichten.",
    },
    {
      de: "die Freundin",
      ar: "الصديقة",
      noteAr: "مؤنّثة؛ والمذكّر der Freund.",
    },
    {
      de: "die Frage",
      ar: "السؤال",
      noteAr: "مؤنّثة: die Frage، والجمع die Fragen.",
    },
  ],
  questions: [
    {
      id: "rq1",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Woher kommt Sara?",
      questionAr: "من أين تأتي سارة؟",
      options: [
        "Aus Italien",
        "Aus Frankreich",
        "Aus Tunesien",
        "Aus Leipzig",
      ],
      correctIndex: 2,
      optionExplanations: [
        "لا — «Sara kommt aus Tunesien»؛ إيطاليا بلد ميلان.",
        "لا — «Sara kommt aus Tunesien»، لا فرنسا.",
        undefined,
        "لا — لا علاقة لليبتسيغ بأصل ساره؛ النصّ: «Sara kommt aus Tunesien».",
      ],
      explanation: "الفقرة الأولى: «Sara kommt aus Tunesien».",
      errorType: "vocabulary",
      paragraph: 1,
    },
    {
      id: "rq2",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الأولى ثم اختر:",
      questionDe: "Wo wohnt Sara?",
      questionAr: "أين تسكن سارة؟",
      options: [
        "In Tunesien",
        "In einem Café",
        "In Italien",
        "In Kreuzberg",
      ],
      correctIndex: 3,
      optionExplanations: [
        "لا — ساره من تونس، لكن النصّ: «Sie wohnt in Kreuzberg».",
        "لا — الكافيه مكان عمل ميلان: «Er arbeitet in einem Café»، لا مكان سكن ساره.",
        "لا — إيطاليا بلد ميلان: «Milan kommt aus Italien»، أما ساره فتسكن «in Kreuzberg».",
        undefined,
      ],
      explanation: "الفقرة الأولى: «Sie wohnt in Kreuzberg».",
      errorType: "vocabulary",
      paragraph: 1,
    },
    {
      id: "rq3",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثانية ثم اختر:",
      questionDe: "Was macht Milan in Kreuzberg?",
      questionAr: "ماذا يفعل ميلان في كرويتسبرغ؟",
      options: [
        "Er arbeitet in einem Café",
        "Er lernt in einer Schule",
        "Er wohnt in Tunesien",
        "Er studiert an der Universität",
      ],
      correctIndex: 0,
      optionExplanations: [
        undefined,
        "لا — النصّ: «Er arbeitet in einem Café»، أي في مقهى، لا أنه يتعلم في مدرسة.",
        "لا — ميلان من إيطاليا، ولم يُذكر أنه يسكن في تونس.",
        "لا — النصّ لا يذكر جامعة؛ «Er arbeitet in einem Café».",
      ],
      explanation: "الفقرة الثانية: «Er arbeitet in einem Café».",
      errorType: "comprehension",
      paragraph: 2,
    },
    {
      id: "rq4",
      type: "multiple-choice",
      instructionAr: "اقرأ الفقرة الثالثة ثم اختر:",
      questionDe: "Was schreibt Sara nach dem Kurs?",
      questionAr: "ماذا تكتب سارة بعد الدرس؟",
      options: [
        "Einen Brief an die Lehrerin",
        "Eine Nachricht an ihre Freundin",
        "Eine Rechnung",
        "Ein Formular",
      ],
      correctIndex: 1,
      optionExplanations: [
        "لا — النصّ: «eine Nachricht an ihre Freundin»، لا رسالة إلى المعلمة.",
        undefined,
        "لا — «Rechnung» فاتورة، ولم تكتب ساره فاتورة؛ النصّ: «eine Nachricht an ihre Freundin».",
        "لا — لا توجد استمارة في النصّ؛ «eine Nachricht an ihre Freundin».",
      ],
      explanation: "الفقرة الثالثة: «eine Nachricht an ihre Freundin».",
      errorType: "comprehension",
      paragraph: 3,
    },
  ],
  redemittel: [
    {
      de: "Woher kommst du?",
      ar: "من أين أنت؟",
    },
    {
      de: "Wo wohnst du?",
      ar: "أين تسكن؟",
    },
    {
      de: "Wann lernst du?",
      ar: "متى تتعلّم؟",
    },
    {
      de: "Woher kommst du?",
      ar: "من أين أنت؟",
    },
    {
      de: "Wo wohnst du?",
      ar: "أين تسكن؟",
    },
  ],
  discussionAr: "اكتب ثلاثة أسئلة استفهام تسأل بها زميلاً في الصف: عن اسمه، ومن أين هو، وأين يسكن. ثم أجب عن سؤالين منها بجمل كاملة، ولا تنسَ ترتيب سؤال W: الأداة أولاً، ثم الفعل المصرَّف، ثم الفاعل.",
};
