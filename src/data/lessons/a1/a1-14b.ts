import type { Lesson } from "@/types/lesson";

/**
 * الدرس A1-14b: الجزء الثاني من الماضي المحكيّ (تقسيم ب8، docs/audit/a1-14-split-plan-2026-12.md).
 * Partizip II للأفعال المنفصلة وغير المنفصلة وعلى -ieren، وwollen وsollen.
 * الجزء الأول: a1-14. هذا الجزء بلا قراءة ممتدة (يُخفى قسم القراءة).
 */
import {lernziele, einfuehrung} from "./a1-14b/intro";
import {theory} from "./a1-14b/theorie";
import {listening, pronunciation, writing} from "./a1-14b/skills";
import {practiceBank, fehlerUndTipps} from "./a1-14b/practice";
import {miniTest, flashcards, mediation, interaction} from "./a1-14b/cards";

export const lessonA114B: Lesson = {
  id: "a1-14b",
  unitId: "a1-07",
  level: "A1",
  order: 2.5,
  titleDe: "Das Perfekt II: trennbare Verben und wollen/sollen",
  titleAr: "الماضي المحكيّ (تتمة) — أفعال خاصة وwollen وsollen",
  summary:
    "الجزء الثاني من الماضي المحكيّ: Partizip II للأفعال المنفصلة وغير المنفصلة وعلى -ieren، وأفعال wollen وsollen في جمل قصيرة.",
  wortschatz: [
    { de: "aufgestanden", ar: "نهض (Partizip II من aufstehen)", exampleDe: "Ich bin um sieben aufgestanden.", exampleAr: "نهضتُ في السابعة." },
    { de: "besucht", ar: "زار (Partizip II من besuchen)", exampleDe: "Wir haben Oma besucht.", exampleAr: "زرنا جدّتنا." },
    { de: "studiert", ar: "درس (Partizip II من studieren)", exampleDe: "Sie hat Medizin studiert.", exampleAr: "درسَت الطب." },
    { de: "angerufen", ar: "اتصل (Partizip II من anrufen)", exampleDe: "Ich habe meine Mutter angerufen.", exampleAr: "اتصلتُ بأمي." },
    { de: "wollen", ar: "أراد / يريد", exampleDe: "Ich will heute ins Kino gehen.", exampleAr: "أريد الذهاب إلى السينما اليوم." },
    { de: "sollen", ar: "يجب / عليه أن", exampleDe: "Du sollst den Müll rausbringen.", exampleAr: "يجب أن تُخرج القمامة." },
  ],
  landeskunde: [
    {
      titleAr: "الأفعال على -ieren",
      bodyAr: "معظم الأفعال المنتهية بـ-ieren من أصل لاتيني أو فرنسي (studieren، telefonieren، probieren). تأخذ haben في Perfekt، ولا تأخذ ge- في Partizip II: studiert، telefoniert، probiert.",
    },
  ],

  lernziele,
  einfuehrung,
  theory,
  listening,
  pronunciation,
  writing,
  practiceBank,
  fehlerUndTipps,
  miniTest,
  flashcards,
  mediation,
  interaction,
};
