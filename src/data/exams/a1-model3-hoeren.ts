/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — استماع A1 بالبنية الرسمية (G4، قرار المالك 9)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen الإصدار 1 سبتمبر 2025: 15 نقطة كحد أقصى):
 *    3 أجزاء · 15 عنصراً · نحو 20 دقيقة · نقطة لكل عنصر
 *    الجزء 1: 6 حوارات قصيرة، اختيار من 3 (يُشغَّل مرتين)
 *    الجزء 2: 4 إعلانات، richtig/falsch (يُشغَّل مرة واحدة)
 *    الجزء 3: 5 رسائل هاتفية، اختيار من 3 (يُشغَّل مرتين)
 *  الصوت: 18 مقطعاً مسجّلاً في `public/audio/exam-a1/m3/` (مقطع لكل دور في الحوار
 *  بصوت امرأة أو رجل، ومقطع لكل رسالة). الخطة في `MODEL3_FILE_PLAN` بترتيب `audioSegments`.
 *  والنطق الآلي احتياط معلَن عند غياب الملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A1_MODEL3_HOEREN: ExamHoerenTeil[] = [
  /* ═══════════ Teil 1 — kurze Gespräche: Auswahl (zweimal gespielt) ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Kurze Gespräche",
    titleAr: "الجزء 1 — حوارات قصيرة",
    minutes: 7,
    points: 6,
    kind: "mcq",
    introAr: "تسمع 6 حوارات قصيرة. لكل حوار سؤال واحد: اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Gespräch 1. Entschuldigung, wann fährt der nächste Bus ins Zentrum? In zehn Minuten, an Haltestelle zwei. " +
      "Gespräch 2. Hast du die Hausaufgaben? Nein, ich habe sie zu Hause vergessen. " +
      "Gespräch 3. Was kostet die Jacke? Dreißig Euro. Im Sommer kostet sie zwanzig. " +
      "Gespräch 4. Kommst du mit ins Kino? Heute nicht, ich muss arbeiten. Am Sonntag gern. " +
      "Gespräch 5. Mann: Wo kann ich hier Geld wechseln? Frau: Bei der Bank gegenüber vom Bahnhof. " +
      "Gespräch 6. Frau: Hast du morgen Zeit für einen Kaffee? Mann: Morgen nicht, aber am Mittwoch gern.",
    audioSegments: [
      "Entschuldigung, wann fährt der nächste Bus ins Zentrum?",
      "In zehn Minuten, an Haltestelle zwei.",
      "Hast du die Hausaufgaben?",
      "Nein, ich habe sie zu Hause vergessen.",
      "Was kostet die Jacke?",
      "Dreißig Euro. Im Sommer kostet sie zwanzig.",
      "Kommst du mit ins Kino?",
      "Heute nicht, ich muss arbeiten. Am Sonntag gern.",
      "Wo kann ich hier Geld wechseln?",
      "Bei der Bank gegenüber vom Bahnhof.",
      "Hast du morgen Zeit für einen Kaffee?",
      "Morgen nicht, aber am Mittwoch gern.",
    ],
    questions: [
      { id: "m3h2-q1", q: "Wann fährt der nächste Bus?", qAr: "متى تنطلق الحافلة التالية؟", options: ["In zehn Minuten", "In zwanzig Minuten", "Morgen früh"], correct: 0, whyAr: "قيل: In zehn Minuten, an Haltestelle zwei." },
      { id: "m3h2-q2", q: "Was hat die Frau vergessen?", qAr: "ماذا نسيت المرأة؟", options: ["Den Schlüssel", "Die Hausaufgaben", "Das Buch"], correct: 1, whyAr: "قالت: ich habe sie zu Hause vergessen — و«sie» تعود على die Hausaufgaben." },
      { id: "m3h2-q3", q: "Was kostet die Jacke jetzt?", qAr: "كم تكلف الجاكيت الآن؟", options: ["Zwanzig Euro", "Dreißig Euro", "Vierzig Euro"], correct: 1, whyAr: "قيل: Dreißig Euro. (العشرون في الصيف فقط)" },
      { id: "m3h2-q4", q: "Wann kommt die Frau ins Kino mit?", qAr: "متى ستأتي المرأة إلى السينما؟", options: ["Heute", "Am Sonntag", "Am Montag"], correct: 1, whyAr: "قالت: Heute nicht … Am Sonntag gern." },
      { id: "m3h2-q5", q: "Wo kann man Geld wechseln?", qAr: "أين يمكن استبدال النقود؟", options: ["Bei der Bank", "Im Kino", "Im Supermarkt"], correct: 0, whyAr: "قيل: Bei der Bank gegenüber vom Bahnhof." },
      { id: "m3h2-q6", q: "Wann treffen sie sich?", qAr: "متى سيلتقيان؟", options: ["Morgen", "Am Mittwoch", "Am Freitag"], correct: 1, whyAr: "قال: Morgen nicht, aber am Mittwoch gern." },
    ],
  },

  /* ═══════════ Teil 2 — Durchsagen: richtig / falsch (einmal gespielt) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Kurze Ansagen",
    titleAr: "الجزء 2 — إعلانات قصيرة",
    minutes: 7,
    points: 4,
    kind: "rf",
    introAr: "تسمع 4 إعلانات قصيرة. لكل إعلان عبارة واحدة: حدّد Richtig أو Falsch. يُشغَّل الجزء مرة واحدة فقط.",
    allowRepeat: false,
    audioText:
      "Ansage 1: Der Zug nach Wien fährt heute um neun Uhr von Gleis zwei. " +
      "Ansage 2: Die Stadtbibliothek öffnet am Samstag um zehn Uhr. " +
      "Ansage 3: Doktor Lang ist heute nicht in der Praxis. Sie ist am Freitag wieder offen. " +
      "Ansage 4: Das Schwimmbad ist am Montag geschlossen.",
    audioSegments: [
      "Ansage 1: Der Zug nach Wien fährt heute um neun Uhr von Gleis zwei. " +
        "Ansage 2: Die Stadtbibliothek öffnet am Samstag um zehn Uhr. " +
        "Ansage 3: Doktor Lang ist heute nicht in der Praxis. Sie ist am Freitag wieder offen. " +
        "Ansage 4: Das Schwimmbad ist am Montag geschlossen.",
    ],
    statements: [
      { id: "m3h1-s1", de: "Der Zug nach Wien fährt um neun Uhr.", ar: "قطار فيينا ينطلق الساعة التاسعة.", isTrue: true, whyAr: "قيل: fährt heute um neun Uhr von Gleis zwei." },
      { id: "m3h1-s2", de: "Die Bibliothek öffnet am Samstag um elf Uhr.", ar: "المكتبة تفتح السبت الساعة الحادية عشرة.", isTrue: false, whyAr: "قيل: öffnet am Samstag um zehn Uhr، أي العاشرة لا الحادية عشرة." },
      { id: "m3h1-s3", de: "Man kann heute zu Doktor Lang gehen.", ar: "يمكن اليوم الذهاب إلى الدكتور لانغ.", isTrue: false, whyAr: "قيل: Doktor Lang ist heute nicht in der Praxis، أي ليس موجوداً اليوم." },
      { id: "m3h1-s4", de: "Das Schwimmbad ist am Montag zu.", ar: "المسبح مغلق يوم الاثنين.", isTrue: true, whyAr: "قيل: am Montag geschlossen." },
    ],
  },

  /* ═══════════ Teil 3 — Telefonansagen: Auswahl (zweimal gespielt) ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Telefonansagen",
    titleAr: "الجزء 3 — رسائل هاتفية",
    minutes: 6,
    points: 5,
    kind: "mcq",
    introAr: "تسمع 5 رسائل هاتفية قصيرة. لكل رسالة سؤال واحد: اختر الإجابة الصحيحة من بين 3 خيارات. يُشغَّل الجزء مرتين.",
    allowRepeat: true,
    audioText:
      "Hallo Omar, hier ist Lena. Am Samstag mache ich eine Party. " +
      "Sie beginnt um sieben Uhr bei mir zu Hause. Bitte bring einen Salat mit. " +
      "Ich wohne in der Blumenstraße acht. Ruf mich an, wenn du nicht kommen kannst. " +
      "Hallo Tom, hier ist Sara. Der Film beginnt um zwanzig Uhr. Bitte sei pünktlich! " +
      "Guten Tag, hier ist das Fundbüro. Ihr Schlüssel liegt bei uns am Schalter. " +
      "Hier spricht Herr Berg. Das Konzert ist leider verschoben. Es findet im Mai statt. " +
      "Hallo, ich bin's, Julia. Ich komme zehn Minuten später. Warte bitte am Eingang!",
    audioSegments: [
      "Hallo Omar, hier ist Lena. Am Samstag mache ich eine Party. " +
        "Sie beginnt um sieben Uhr bei mir zu Hause. Bitte bring einen Salat mit. " +
        "Ich wohne in der Blumenstraße acht. Ruf mich an, wenn du nicht kommen kannst.",
      "Hallo Tom, hier ist Sara. Der Film beginnt um zwanzig Uhr. Bitte sei pünktlich!",
      "Guten Tag, hier ist das Fundbüro. Ihr Schlüssel liegt bei uns am Schalter.",
      "Hier spricht Herr Berg. Das Konzert ist leider verschoben. Es findet im Mai statt.",
      "Hallo, ich bin's, Julia. Ich komme zehn Minuten später. Warte bitte am Eingang!",
    ],
    questions: [
      { id: "m3h3-q2", q: "Wann beginnt die Party?", qAr: "متى تبدأ الحفلة؟", options: ["Um sechs Uhr", "Um sieben Uhr", "Um acht Uhr"], correct: 1, whyAr: "قالت: Sie beginnt um sieben Uhr." },
      { id: "m3h3-q5", q: "Wann beginnt der Film?", qAr: "متى يبدأ الفيلم؟", options: ["Um achtzehn Uhr", "Um zwanzig Uhr", "Um zweiundzwanzig Uhr"], correct: 1, whyAr: "قالت: Der Film beginnt um zwanzig Uhr." },
      { id: "m3h3-q6", q: "Wo liegt der Schlüssel?", qAr: "أين يوجد المفتاح؟", options: ["Am Schalter", "Im Auto am Hof", "Zu Hause"], correct: 0, whyAr: "قيل: Ihr Schlüssel liegt bei uns am Schalter." },
      { id: "m3h3-q7", q: "Wann findet das Konzert statt?", qAr: "متى يُقام الحفل؟", options: ["Im April", "Im Mai", "Im Juni"], correct: 1, whyAr: "قيل: Es findet im Mai statt." },
      { id: "m3h3-q8", q: "Was soll der Hörer tun?", qAr: "ماذا يجب على المستمع أن يفعل؟", options: ["Am Eingang warten", "Nach Hause gehen", "Die Tür öffnen"], correct: 0, whyAr: "قالت: Warte bitte am Eingang!" },
    ],
  },
];
