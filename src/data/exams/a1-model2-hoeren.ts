/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — استماع A1 بالبنية الرسمية (G4، قرار المالك 9)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  البنية (Durchführungsbestimmungen الإصدار 1 سبتمبر 2025: 15 نقطة كحد أقصى):
 *    3 أجزاء · 15 عنصراً · نحو 20 دقيقة · نقطة لكل عنصر
 *    الجزء 1: 6 حوارات قصيرة، اختيار من 3 (يُشغَّل مرتين)
 *    الجزء 2: 4 إعلانات، richtig/falsch (يُشغَّل مرة واحدة)
 *    الجزء 3: 5 رسائل هاتفية، اختيار من 3 (يُشغَّل مرتين)
 *  الصوت: 19 مقطعاً مسجّلاً في `public/audio/exam-a1/m2/` (مقطع لكل دور في الحوار
 *  بصوت امرأة أو رجل، ومقطع لكل رسالة). الخطة في `MODEL2_FILE_PLAN` بترتيب `audioSegments`.
 *  والنطق الآلي احتياط معلَن عند غياب الملف.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamHoerenTeil } from "@/types/exam";

export const A1_MODEL2_HOEREN: ExamHoerenTeil[] = [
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
      "Gespräch 1. Frau: Guten Tag, ich möchte eine Fahrkarte nach Bonn. Mann: Einfach oder hin und zurück? Frau: Nur einfach, bitte. " +
      "Gespräch 2. Mann: Wann öffnet die Apotheke? Frau: Um neun Uhr. Vorher ist sie zu. " +
      "Gespräch 3. Frau: Hast du am Freitag Zeit? Mann: Am Freitag arbeite ich. Am Samstag ist besser. " +
      "Gespräch 4. Mann: Wie viel kostet das Brot? Frau: Zwei Euro fünfzig. " +
      "Gespräch 5. Frau: Entschuldigung, wo ist die Post? Mann: Die Post ist neben der Bank, am Marktplatz. " +
      "Gespräch 6. Mann: Kommst du heute zum Sport? Frau: Nein, heute kann ich nicht. Ich muss meinen Bruder abholen.",
    audioSegments: [
      "Guten Tag, ich möchte eine Fahrkarte nach Bonn.",
      "Einfach oder hin und zurück?",
      "Nur einfach, bitte.",
      "Wann öffnet die Apotheke?",
      "Um neun Uhr. Vorher ist sie zu.",
      "Hast du am Freitag Zeit?",
      "Am Freitag arbeite ich. Am Samstag ist besser.",
      "Wie viel kostet das Brot?",
      "Zwei Euro fünfzig.",
      "Entschuldigung, wo ist die Post?",
      "Die Post ist neben der Bank, am Marktplatz.",
      "Kommst du heute zum Sport?",
      "Nein, heute kann ich nicht. Ich muss meinen Bruder abholen.",
    ],
    questions: [
      { id: "m2h2-q1", q: "Was möchte die Frau?", qAr: "ماذا تريد المرأة؟", options: ["Eine Fahrkarte nach Bonn", "Eine Fahrkarte nach Berlin", "Ein Buch"], correct: 0, whyAr: "قالت: ich möchte eine Fahrkarte nach Bonn." },
      { id: "m2h2-q2", q: "Wann öffnet die Apotheke?", qAr: "متى تفتح الصيدلية؟", options: ["Um sieben Uhr", "Um neun Uhr", "Um elf Uhr"], correct: 1, whyAr: "قالت: Um neun Uhr." },
      { id: "m2h2-q3", q: "Wann hat der Mann Zeit?", qAr: "متى يكون لدى الرجل وقت؟", options: ["Am Freitag", "Am Samstag", "Am Sonntag"], correct: 1, whyAr: "قال: Am Samstag ist besser." },
      { id: "m2h2-q4", q: "Was kostet das Brot?", qAr: "كم يكلف الخبز؟", options: ["Zwei Euro fünfzig", "Fünf Euro zwanzig", "Zwölf Euro"], correct: 0, whyAr: "قالت: Zwei Euro fünfzig." },
      { id: "m2h1-q5", q: "Wo ist die Post?", qAr: "أين البريد؟", options: ["Neben der Bank", "Am Bahnhof", "Im Stadtpark"], correct: 0, whyAr: "قال: Die Post ist neben der Bank, am Marktplatz." },
      { id: "m2h1-q6", q: "Warum kommt die Frau nicht zum Sport?", qAr: "لماذا لا تأتي المرأة إلى الرياضة؟", options: ["Sie ist sehr müde.", "Sie fährt nach Hause.", "Sie holt ihren Bruder ab."], correct: 2, whyAr: "قالت: Ich muss meinen Bruder abholen." },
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
      "Ansage 1: Der Zug nach Hamburg fährt heute um acht Uhr von Gleis vier. " +
      "Ansage 2: Die Bibliothek ist am Mittwoch geschlossen. Am Donnerstag ist sie wieder offen. " +
      "Ansage 3: Frau Klein bittet alle Patienten, im Wartezimmer zu warten. " +
      "Ansage 4: Die Bäckerei in der Marktstraße ist am Samstag bis sechzehn Uhr offen.",
    audioSegments: [
      "Ansage 1: Der Zug nach Hamburg fährt heute um acht Uhr von Gleis vier. " +
        "Ansage 2: Die Bibliothek ist am Mittwoch geschlossen. Am Donnerstag ist sie wieder offen. " +
        "Ansage 3: Frau Klein bittet alle Patienten, im Wartezimmer zu warten. " +
        "Ansage 4: Die Bäckerei in der Marktstraße ist am Samstag bis sechzehn Uhr offen.",
    ],
    statements: [
      { id: "m2h1-s1", de: "Der Zug fährt um acht Uhr.", ar: "القطار ينطلق الساعة الثامنة.", isTrue: true, whyAr: "قيل: fährt heute um acht Uhr." },
      { id: "m2h1-s2", de: "Die Bibliothek ist am Donnerstag geschlossen.", ar: "المكتبة مغلقة يوم الخميس.", isTrue: false, whyAr: "قيل: am Mittwoch geschlossen، والخميس تعود للعمل." },
      { id: "m2h1-s3", de: "Die Patienten sollen im Wartezimmer warten.", ar: "على المرضى الانتظار في غرفة الانتظار.", isTrue: true, whyAr: "قيل: bittet alle Patienten, im Wartezimmer zu warten." },
      { id: "m2h1-s4", de: "Die Bäckerei ist am Samstag bis sechzehn Uhr offen.", ar: "المخبز مفتوح السبت حتى الرابعة عصراً.", isTrue: true, whyAr: "قيل: bis sechzehn Uhr offen." },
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
      "Guten Tag, hier ist die Praxis Doktor Berger. Ihr Termin am Dienstag um neun Uhr muss leider verschoben werden. " +
      "Der neue Termin ist am Donnerstag um elf Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. " +
      "Wenn Sie nicht kommen können, rufen Sie uns bitte bis Montag an. Vielen Dank. " +
      "Hallo Anna, hier ist Peter. Ich komme heute nicht zum Training. Mein Auto ist kaputt. Bis morgen! " +
      "Guten Tag, hier ist das Restaurant Sonne. Ihr Tisch ist am Freitag reserviert. Bitte kommen Sie um neunzehn Uhr. " +
      "Hier spricht Frau Weber von der Schule. Morgen fällt der Deutschkurs aus. Der Kurs beginnt am Donnerstag wieder. " +
      "Hallo Mama, hier ist Lisa. Ich bringe heute Abend Brot und Käse mit. Bis um sieben!",
    audioSegments: [
      "Guten Tag, hier ist die Praxis Doktor Berger. Ihr Termin am Dienstag um neun Uhr muss leider verschoben werden. " +
        "Der neue Termin ist am Donnerstag um elf Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. " +
        "Wenn Sie nicht kommen können, rufen Sie uns bitte bis Montag an. Vielen Dank.",
      "Hallo Anna, hier ist Peter. Ich komme heute nicht zum Training. Mein Auto ist kaputt. Bis morgen!",
      "Guten Tag, hier ist das Restaurant Sonne. Ihr Tisch ist am Freitag reserviert. Bitte kommen Sie um neunzehn Uhr.",
      "Hier spricht Frau Weber von der Schule. Morgen fällt der Deutschkurs aus. Der Kurs beginnt am Donnerstag wieder.",
      "Hallo Mama, hier ist Lisa. Ich bringe heute Abend Brot und Käse mit. Bis um sieben!",
    ],
    questions: [
      { id: "m2h3-q2", q: "Wann ist der neue Termin?", qAr: "متى الموعد الجديد؟", options: ["Dienstag um neun Uhr", "Donnerstag um elf Uhr", "Montag um neun Uhr"], correct: 1, whyAr: "قيل: Der neue Termin ist am Donnerstag um elf Uhr." },
      { id: "m2h3-q5", q: "Warum kommt Peter nicht zum Training?", qAr: "لماذا لا يأتي بيتر إلى التدريب؟", options: ["Er ist krank.", "Sein Auto ist kaputt.", "Er hat keine Zeit."], correct: 1, whyAr: "قال: Mein Auto ist kaputt." },
      { id: "m2h3-q6", q: "Um wie viel Uhr soll man kommen?", qAr: "في أي ساعة يجب الحضور؟", options: ["Um achtzehn Uhr", "Um neunzehn Uhr", "Um zwanzig Uhr"], correct: 1, whyAr: "قيل: Bitte kommen Sie um neunzehn Uhr." },
      { id: "m2h3-q7", q: "Wann beginnt der Kurs wieder?", qAr: "متى يبدأ الدرس من جديد؟", options: ["Am Donnerstag", "Am Dienstag", "Am Samstag"], correct: 0, whyAr: "قيل: Der Kurs beginnt am Donnerstag wieder." },
      { id: "m2h3-q8", q: "Was bringt Lisa mit?", qAr: "ماذا تحضر ليزا؟", options: ["Brot und Käse", "Milch und Eier", "Kuchen und Tee"], correct: 0, whyAr: "قالت: Ich bringe heute Abend Brot und Käse mit." },
    ],
  },
];
