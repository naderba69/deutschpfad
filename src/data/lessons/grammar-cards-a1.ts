/**
 * بطاقات القواعد لدروس A1 (ب6 — توسيع، §0.82).
 *
 * كل بطاقة تعلّم نقطة نحوية واحدة من عنوان نظرية الدرس. تُضاف إلى بطاقات الدرس
 * بعد تحميله (withGrammarCards)، وتحمل kind="grammar"، فتُجدوَل تلقائياً عند إتمام
 * الدرس (ב7، src/lib/srs/grammar-schedule.ts). المراجعة بالمصادر وفق §0.36؛ صيغة
 * essen → isst مؤكدة في Duden («du isst»، وPerfekt بـ«hat»). بلا مراجع بشرية (موافقة المالك).
 */
import type {Flashcard, Lesson} from "@/types/lesson";
import {GRAMMAR_CARDS_A2} from "./grammar-cards-a2";

const card = (
  id: string,
  de: string,
  ar: string,
  example: string,
  exampleAr: string,
): Flashcard => ({id, de, ar, example, exampleAr, level: "A1", kind: "grammar"});

export const GRAMMAR_CARDS_A1: Record<string, Flashcard[]> = {
  "a1-01": [
    card(
      "gr-a1-01-1",
      "sein: ich bin · du bist · er/sie/es ist",
      "فعل sein (يكون) في المضارع: أنا أكون، أنتَ تكون، هو/هي تكون.",
      "Ich bin Lena. Du bist Tarek, nicht wahr?",
      "أنا لينا. أنتَ طارق، أليس كذلك؟",
    ),
  ],
  "a1-01b": [
    card(
      "gr-a1-01b-1",
      "Verb an Position 2: Heute lerne ich Deutsch.",
      "في الجملة الخبرية يقف الفعل المصرَّف في الموقع الثاني، حتى لو بدأت الجملة بظرف أو بكلمة أخرى.",
      "Heute lerne ich Deutsch.",
      "اليوم أتعلّم الألمانية.",
    ),
  ],
  "a1-02": [
    card(
      "gr-a1-02-1",
      "mein / meine: mein Vater, meine Mutter",
      "mein يتبع الاسم في الجنس والعدد: mein للمذكر والمحايد، وmeine للمؤنث والجمع.",
      "Das ist meine Schwester.",
      "هذه أختي.",
    ),
  ],
  "a1-03": [
    card(
      "gr-a1-03-1",
      "Akkusativ: der → den, ein → einen (direktes Objekt)",
      "المفعول به المباشر يأخذ Akkusativ، وفي المذكر وحده يتغيّر المحدد: der → den، ein → einen.",
      "Ich trinke einen Kaffee.",
      "أشرب قهوة.",
    ),
  ],
  "a1-04": [
    card(
      "gr-a1-04-1",
      "wo? + Dativ: in dem → im, an dem → am",
      "مع سؤال «أين؟» تأخذ حروف الجر in وan وauf الـ Dativ: in dem تصبح im.",
      "Der Stuhl steht im Zimmer.",
      "الكرسي في الغرفة.",
    ),
  ],
  "a1-05": [
    card(
      "gr-a1-05-1",
      "trennbare Verben: aufstehen → Ich stehe um 7 Uhr auf.",
      "في الجملة الخبرية يقف الفعل المصرَّف في الموقع الثاني، والجزء المنفصل (auf) في آخر الجملة.",
      "Ich stehe um sieben Uhr auf.",
      "أنهض الساعة السابعة.",
    ),
  ],
  "a1-06": [
    card(
      "gr-a1-06-1",
      "Stammvokalwechsel: lesen → du liest, essen → du isst",
      "بعض الأفعال تغيّر حرف الجذر في du وer/sie/es فقط: lesen بـ e → ie، وessen بـ e → i.",
      "Er liest gern Bücher.",
      "يقرأ الكتب بحب.",
    ),
    card(
      "gr-a1-06-2",
      "können + Infinitiv am Ende: Kannst du gut schwimmen?",
      "مع الفعل الناقص können يأتي الفعل الأصلي (Infinitiv) في آخر الجملة.",
      "Kannst du gut schwimmen?",
      "هل تستطيع السباحة جيداً؟",
    ),
  ],
  "a1-07": [
    card(
      "gr-a1-07-1",
      "Plural: das Auto → die Autos, die Frau → die Frauen",
      "الجمع لا يتبع قاعدة واحدة، فيُحفظ مع الاسم: das Auto → die Autos، die Frau → die Frauen.",
      "Ich kaufe zwei Äpfel.",
      "أشتري تفاحتين.",
    ),
  ],
  "a1-08": [
    card(
      "gr-a1-08-1",
      "Adjektiv nach sein: Die Jacke ist rot.",
      "الصفة بعد sein لا تأخذ نهاية: Die Jacke ist rot، بلا -e.",
      "Die Jacke ist rot.",
      "السترة حمراء.",
    ),
  ],
  "a1-09": [
    card(
      "gr-a1-09-1",
      "Datum: am dritten Mai",
      "التاريخ يُكتب بالرقم الترتيبي، ويأتي بعد am: am dritten Mai.",
      "Mein Geburtstag ist am dritten Mai.",
      "عيد ميلادي في الثالث من مايو.",
    ),
  ],
  "a1-10": [
    card(
      "gr-a1-10-1",
      "kein statt nicht: Ich habe keinen Job.",
      "لنفي الاسم يُستعمل kein (وkeine للمؤنث والجمع) بدل nicht.",
      "Ich habe keinen Job.",
      "ليس لدي عمل.",
    ),
  ],
  "a1-11": [
    card(
      "gr-a1-11-1",
      "wo? → in der Stadt (Dativ); wohin? → in die Stadt (Akkusativ)",
      "«أين؟» تأخذ الحروف الـ Dativ، و«إلى أين؟» تأخذ الـ Akkusativ بالحرف نفسه.",
      "Ich bin in der Stadt. Ich fahre in die Stadt.",
      "أنا في المدينة. أذهب إلى المدينة.",
    ),
  ],
  "a1-12": [
    card(
      "gr-a1-12-1",
      "werden: ich werde, du wirst, er wird",
      "فعل werden يعني «يصير» ويعبّر عن تغيّر الحال: Es wird kalt.",
      "Im Winter wird es kalt.",
      "في الشتاء يصبح الجو بارداً.",
    ),
  ],
};

/** يضيف بطاقات القواعد (A1 وA2) إلى بطاقات الدرس دون تكرار المعرّف. */
export function withGrammarCards(lesson: Lesson): Lesson {
  const extra = GRAMMAR_CARDS_A1[lesson.id] ?? GRAMMAR_CARDS_A2[lesson.id];
  if (!extra) return lesson;
  const base = lesson.flashcards ?? [];
  const ids = new Set(base.map((c) => c.id));
  return {...lesson, flashcards: [...base, ...extra.filter((c) => !ids.has(c.id))]};
}
