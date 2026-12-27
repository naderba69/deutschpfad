/**
 * بطاقات القواعد لدروس A2 (ب6 — توسيع، §0.85).
 *
 * بطاقة واحدة لكل درس يحمل نقطة نحوية من عناوين نظريته. لا بطاقة لـa2-13 لأنه درس
 * جسر ومراجعة بلا نقطة جديدة (كما في a1-13). تُدمج مع بطاقات A1 عبر withGrammarCards،
 * وتحمل kind="grammar" فتُجدوَل عند إتمام الدرس. المراجعة بالمصادر وفق §0.36؛ بلا مراجع بشرية.
 */
import type {Flashcard} from "@/types/lesson";

const card = (id: string, de: string, ar: string, example: string, exampleAr: string): Flashcard => ({
  id,
  de,
  ar,
  example,
  exampleAr,
  level: "A2",
  kind: "grammar",
});

export const GRAMMAR_CARDS_A2: Record<string, Flashcard[]> = {
  "a2-01": [
    card(
      "gr-a2-01-1",
      "fahren → fuhr → gefahren (Ablaut)",
      "الفعل القوي يغيّر حرف الجذر في الماضي وفي Partizip II: fahren → fuhr → gefahren.",
      "Gestern sind wir nach Hammamet gefahren.",
      "أمس ذهبنا إلى الحمامات بالسيارة.",
    ),
  ],
  "a2-02": [
    card(
      "gr-a2-02-1",
      "nicht dürfen = verboten · nicht müssen = nicht nötig",
      "nicht dürfen يعني «ممنوع»، أما nicht müssen فيعني «ليس ضرورياً». لا يتطابقان في المعنى.",
      "Hier darf man nicht rauchen. Du musst nicht kommen.",
      "هنا لا يُسمح بالتدخين. لست مضطراً إلى الحضور.",
    ),
  ],
  "a2-03": [
    card(
      "gr-a2-03-1",
      "Das schmeckt mir. — Dativ der Person",
      "الأفعال schmecken وgefallen وpassen تأخذ الشخص في Dativ: Das schmeckt mir (طعمه يعجبني).",
      "Der Salat schmeckt mir. Das Kleid gefällt ihr.",
      "السلطة تعجبني طعماً. الفستان يعجبها.",
    ),
  ],
  "a2-04": [
    card(
      "gr-a2-04-1",
      "wo? → Dativ · wohin? → Akkusativ: in der Küche / in die Küche",
      "حروف الجر التسعة تأخذ Dativ مع «أين؟» (الموضع) وAkkusativ مع «إلى أين؟» (الحركة نحو المكان).",
      "Das Bad ist in der Küche. Wir stellen den Tisch in die Küche.",
      "الحمّام في المطبخ. نضع الطاولة في المطبخ.",
    ),
  ],
  "a2-05": [
    card(
      "gr-a2-05-1",
      "sein → war · haben → hatte",
      "الماضي البسيط (Präteritum) للفعلين sein وhaben يُستعمل أكثر من Perfekt: war وhatte.",
      "Gestern war ich im Büro. Ich hatte viel zu tun.",
      "أمس كنت في المكتب. كان لديّ الكثير لأنجزه.",
    ),
  ],
  "a2-06": [
    card(
      "gr-a2-06-1",
      "Ich glaube, dass er kommt. — Verb am Ende",
      "جملة dass هي جملة تابعة، والفعل المصرّف يأتي في آخرها.",
      "Ich glaube, dass die Nachricht stimmt.",
      "أظن أن الخبر صحيح.",
    ),
  ],
  "a2-07": [
    card(
      "gr-a2-07-1",
      "Es gibt + Akkusativ: Es gibt einen Park.",
      "بعد «Es gibt» يأتي الاسم في Akkusativ: der Park → einen Park.",
      "Es gibt einen Park im Stadtzentrum.",
      "يوجد حديقة في وسط المدينة.",
    ),
  ],
  "a2-08": [
    card(
      "gr-a2-08-1",
      "schnell → schneller → am schnellsten",
      "المقارنة تأخذ -er للتفضيل، وam ... -sten للأعلى درجة: schnell → schneller → am schnellsten.",
      "Der Zug ist schneller als der Bus.",
      "القطار أسرع من الحافلة.",
    ),
  ],
  "a2-09": [
    card(
      "gr-a2-09-1",
      "helfen + Dativ: Ich helfe dir.",
      "بعض الأفعال تأخذ مفعولاً في Dativ لا Akkusativ، ومنها helfen: Ich helfe dir.",
      "Kannst du mir beim Kuchen helfen?",
      "هل تستطيع مساعدتي في تحضير الكعكة؟",
    ),
  ],
  "a2-10": [
    card(
      "gr-a2-10-1",
      "weil + Verb am Ende",
      "بعد weil يأتي الفعل المصرّف في آخر الجملة التابعة: Ich lerne, weil ich ... .",
      "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
      "أتعلّم الألمانية لأنني أريد العمل في ألمانيا.",
    ),
  ],
  "a2-11": [
    card(
      "gr-a2-11-1",
      "sich freuen → Ich freue mich.",
      "الفعل الانعكاسي يأخذ ضميراً في Akkusativ: ich freue mich، du freust dich.",
      "Ich freue mich auf den Urlaub.",
      "أنا أتطلّع إلى العطلة بشوق.",
    ),
  ],
  "a2-12": [
    card(
      "gr-a2-12-1",
      "deshalb / trotzdem + Verb auf Position 2",
      "بعد الرابط الظرفي deshalb أو trotzdem يأتي الفعل في الموقع الثاني مباشرة.",
      "Ich bin müde, deshalb gehe ich früh schlafen.",
      "أنا متعب، لذلك أذهب إلى النوم مبكراً.",
    ),
  ],
};
