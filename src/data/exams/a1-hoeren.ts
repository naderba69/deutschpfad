/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — استماع A1 بالبنية الرسمية (G4، قرار المالك 9)
 *  ⚠️ هذا نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen الإصدار 1 سبتمبر 2025: 15 نقطة كحد أقصى):
 *    3 أجزاء · 15 عنصراً · نحو 20 دقيقة · نقطة لكل عنصر
 *    الجزء 1: 6 حوارات قصيرة، اختيار من 3 (يُشغَّل مرتين)
 *    الجزء 2: 4 إعلانات، richtig/falsch (يُشغَّل مرة واحدة)
 *    الجزء 3: 5 رسائل هاتفية، اختيار من 3 (يُشغَّل مرتين)
 *  توزيع العناصر 6/4/5 من مصادر ثانوية متفقة؛ والعدد الكلي 15 والنقاط من الرسمي.
 *  الصوت: 3 ملفات مسجّلة في `public/audio/exam-a1/` (hoeren-a1-t1..t3.mp3)،
 *  بانتظار قبولك لكل ملف. والنطق الآلي احتياط معلَن عند غياب أي ملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A1_HOEREN: ExamHoerenTeil[] = [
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
      "Gespräch 1. Frau: Entschuldigung, wo ist der Bahnhof? Mann: Gehen Sie hier geradeaus, dann links. " +
      "Gespräch 2. Mann: Was möchtest du trinken? Frau: Einen Kaffee, bitte, mit Milch. " +
      "Gespräch 3. Frau: Wann kommst du nach Hause? Mann: Um sechs. Ich habe heute früher Schluss. " +
      "Gespräch 4. Mann: Wie viel kostet das Hemd? Frau: Es kostet fünfzehn Euro. " +
      "Gespräch 5. Frau: Ich möchte einen Apfelsaft, bitte. Mann: Groß oder klein? Frau: Klein, bitte. " +
      "Gespräch 6. Mann: Das Buch kostet zwölf Euro. Frau: Gut, ich nehme es.",
    questions: [
{
        id: "a1h1-q1",
        q: "Wohin geht die Frau?",
        qAr: "إلى أين تذهب المرأة؟",
        options: ["Zum Bahnhof", "Zur Schule", "Ins Kino"],
        correct: 0,
        whyAr: "سألت: Wo ist der Bahnhof، فالجواب Zum Bahnhof.",
      },
{
        id: "a1h1-q2",
        q: "Was trinkt die Frau?",
        qAr: "ماذا تشرب المرأة؟",
        options: ["Ein warmer Tee", "Kaffee mit Milch", "Ein Glas Wasser"],
        correct: 1,
        whyAr: "قالت: Einen Kaffee, bitte, mit Milch.",
      },
{
        id: "a1h1-q3",
        q: "Wann kommt der Mann nach Hause?",
        qAr: "متى يعود الرجل إلى البيت؟",
        options: ["Um vier", "Um sechs", "Um acht"],
        correct: 1,
        whyAr: "قال: Um sechs.",
      },
{
        id: "a1h1-q4",
        q: "Was kostet das Hemd?",
        qAr: "كم يكلف القميص؟",
        options: ["50 Euro", "15 Euro", "5 Euro"],
        correct: 1,
        whyAr: "قالت: Es kostet fünfzehn Euro.",
      },
      {
        id: "a1h1-q5",
        q: "Was bestellt die Frau?",
        qAr: "ماذا تطلب المرأة؟",
        options: ["Einen Apfelsaft", "Einen Kaffee", "Einen Tee"],
        correct: 0,
        whyAr: "قالت: Ich möchte einen Apfelsaft, bitte.",
      },
      {
        id: "a1h1-q6",
        q: "Wie viel kostet das Buch?",
        qAr: "كم يكلف الكتاب؟",
        options: ["Zwölf Euro", "Zwanzig Euro", "Zwei Euro"],
        correct: 0,
        whyAr: "قال: Das Buch kostet zwölf Euro.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Durchsagen: richtig / falsch (einmal gespielt) ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Durchsagen",
    titleAr: "الجزء 2 — إعلانات",
    minutes: 7,
    points: 4,
    kind: "rf",
    introAr: "تسمع 4 إعلانات قصيرة. لكل إعلان عبارة واحدة: حدّد Richtig أو Falsch. يُشغَّل الجزء مرة واحدة فقط.",
    allowRepeat: false,
    audioText:
      "Ansage 1: Der Bus nach Berlin fährt heute um zehn Uhr von Gleis drei. " +
      "Ansage 2: Das Schwimmbad ist am Montag geschlossen. Am Dienstag ist es von acht bis zwanzig Uhr offen. " +
      "Ansage 3: Herr Müller bittet alle Kunden, an der Kasse zu warten. " +
      "Ansage 4: Der Supermarkt in der Hauptstraße hat am Sonntag geöffnet.",
    statements: [
      { id: "a1h2-s1", de: "Der Bus fährt um zehn Uhr.", ar: "الحافلة تنطلق الساعة العاشرة.", isTrue: true, whyAr: "قيل: fährt um zehn Uhr." },
      { id: "a1h2-s2", de: "Das Schwimmbad ist am Dienstag geschlossen.", ar: "المسبح مغلق يوم الثلاثاء.", isTrue: false, whyAr: "قيل: Das Schwimmbad ist am Montag geschlossen، ويفتح يوم الثلاثاء." },
      { id: "a1h2-s3", de: "Herr Müller bittet die Kunden zu warten.", ar: "السيد مولر يطلب من الزبائن الانتظار.", isTrue: true, whyAr: "قيل: bittet alle Kunden, an der Kasse zu warten." },
      { id: "a1h2-s4", de: "Der Supermarkt ist am Sonntag geöffnet.", ar: "السوبرماركت مفتوح يوم الأحد.", isTrue: true, whyAr: "قيل: hat am Sonntag geöffnet." },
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
      "Hier ist Frau Schmidt. Der Termin am Montag ist leider abgesagt. Bitte rufen Sie mich zurück. " +
      "Hallo Tom, hier ist Lisa. Ich komme heute später, um sieben Uhr. Bis dann! " +
      "Guten Tag, hier ist das Kundenzentrum. Ihr Paket ist heute angekommen. Sie können es am Schalter abholen. " +
      "Hallo, hier ist Mehmet. Das Essen für die Party ist fertig. Kannst du den Salat mitbringen? " +
      "Guten Morgen, Herr Lang. Die Wohnung am Markt ist ab nächstem Monat frei. Rufen Sie mich an.",
    questions: [
      {
        id: "a1h3-q1",
        q: "Was ist mit dem Termin am Montag?",
        qAr: "ماذا حدث للموعد يوم الاثنين؟",
        options: ["Er ist abgesagt.", "Er ist um zehn Uhr.", "Er ist im Büro."],
        correct: 0,
        whyAr: "قالت: der Termin ist leider abgesagt.",
      },
      {
        id: "a1h3-q2",
        q: "Wann kommt Lisa?",
        qAr: "متى تصل ليزا؟",
        options: ["Um fünf Uhr", "Um sieben Uhr", "Um neun Uhr"],
        correct: 1,
        whyAr: "قالت: Ich komme heute später, um sieben Uhr.",
      },
      {
        id: "a1h3-q3",
        q: "Wo kann man das Paket abholen?",
        qAr: "أين يمكن استلام الطرد؟",
        options: ["Am Schalter", "Zu Hause", "Im Supermarkt"],
        correct: 0,
        whyAr: "قيل: Sie können es am Schalter abholen.",
      },
      {
        id: "a1h3-q4",
        q: "Was soll man mitbringen?",
        qAr: "ماذا يجب أن يحضر المتصل؟",
        options: ["Den Salat", "Den Kuchen", "Die Getränke"],
        correct: 0,
        whyAr: "قال: Kannst du den Salat mitbringen?",
      },
      {
        id: "a1h3-q5",
        q: "Wann ist die Wohnung frei?",
        qAr: "متى أصبحت الشقة شاغرة؟",
        options: ["Ab nächstem Monat", "Heute", "Ab nächster Woche"],
        correct: 0,
        whyAr: "قيل: ab nächstem Monat frei.",
      },
    ],
  },
];
