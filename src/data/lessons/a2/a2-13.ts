/**
 * الدرس A2-13: A2 kompakt — الجسر إلى B1 (خاتمة المستوى)
 *
 * سبب وجود هذا الدرس (تدقيق 2026-08، بطاقة a2-12): كان A1 يُختم بمراجعة
 * شاملة (a1-13)، و B1 بـ(b1-11)، و B2 بـ(b2-10) — بينما ينتقل المتعلّم من
 * a2-12 إلى b1-01 مباشرةً بلا محطة دمج. فتبقى قواعد A2 الكبرى (Perfekt،
 * الأفعال الناقصة، Dativ، المقارنة، Präteritum) مُدرَّسةً كلٌّ في وحدتها
 * ولا تُجمع في جملة واحدة أبداً. هذا الدرس يجمعها ثم يُسلّمها لـ B1.
 */

import type { Lesson } from "@/types/lesson";

import {lernziele, einfuehrung, review} from "./a2-13/intro";
import {theory} from "./a2-13/theorie";
import {reading, listening, pronunciation, writing} from "./a2-13/skills";
import {practiceBank, fehlerUndTipps} from "./a2-13/practice";
import {miniTest, flashcards, mediation, interaction} from "./a2-13/cards";

export const lessonA213: Lesson = {
  id: "a2-13",
  unitId: "a2-13",
  level: "A2",
  order: 1,
  titleDe: "A2 kompakt — die Brücke nach B1",
  titleAr: "A2 الشاملة — الجسر إلى B1",
  summary: "المراجعة الختامية لمستوى A2: الماضي المركّب (Perfekt)، الأفعال الناقصة، حروف الجر المتغيرة، الماضي البسيط war/hatte، الجمل الثانوية (dass, weil, wenn, ob)، حالة الجر Dativ، المقارنة والتفضيل، والأفعال الانعكاسية — مدموجةً في مواقف حية، مع اختبار تجميعي وتمهيد صريح لما يتغيّر في B1.",
  lernziele,
  einfuehrung,
  review,
  theory,
  reading,
  listening,
  pronunciation,
  writing,
  practiceBank,
  fehlerUndTipps,
  miniTest,
  flashcards,
  mediation,
  interaction,
  oralProduction: [{
    id: "oral-a2-13-routine",
    titleAr: "احكِ عن موقف يومي وخطتك",
    promptAr: "تحدث بالألمانية عن رحلة أو مناسبة قريبة: أين تريد الذهاب؟ مع من؟ ماذا تحتاج أن تفعل أو تحضر؟",
    promptDe: "Erzähl von einem Ausflug oder einer Feier, die du planst. Wohin möchtest du gehen und was musst du vorbereiten?",
    prompts: ["ابدأ بجمل قصيرة عن المكان والوقت.", "اذكر سبباً أو تفضيلاً واحداً.", "اختم بخطة أو اقتراح."],
    selfReview: ["ذكرت المكان أو الوقت.", "أضفت سبباً أو تفضيلاً.", "ربطت أكثر من جملة بطريقة مفهومة."],
  }],
};
