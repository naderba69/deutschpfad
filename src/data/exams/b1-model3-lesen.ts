/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (3) — قراءة B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 5 أجزاء · 65 دقيقة · 30 عنصراً (6 + 6 + 7 + 7 + 4)
 *  Teil 1: 6 اختيار من 3 · Teil 2: 6 Richtig/Falsch · Teil 3: 7 ↔ عروض عمل A–J + X
 *  Teil 4: 7 اختيار من 3 (آراء القرّاء) · Teil 5: 4 فجوات (اختيار من 3)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const B1_MODEL3_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — Elternbrief: Auswahl a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Elternbrief",
    titleAr: "الجزء 1 — رسالة إلى الأهل",
    minutes: 10,
    points: 20,
    kind: "mcq",
    introAr: "اقرأ رسالة المدرسة. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Elternbrief der Grundschule Am Park\n" +
      "Liebe Eltern,\n" +
      "am Freitag, dem 17. Oktober, findet kein Unterricht statt, weil die Lehrer an einer Fortbildung teilnehmen. Die Kinder werden in der Schule betreut, wenn Sie das brauchen. Bitte melden Sie sich bis Mittwoch im Sekretariat an.\n" +
      "Der Elternabend für die Klasse 3 wird verschoben. Er findet nicht am 20. Oktober, sondern eine Woche später statt, also am 27. Oktober, um 19 Uhr in der Aula.\n" +
      "Für den Schulausflug brauchen wir noch Begleiter. Wer helfen möchte, kann sich bei Frau Hartmann melden.\n" +
      "Mit herzlichen Grüßen\nDie Schulleitung",
    questions: [
      {
        id: "m3b1l1-q1",
        q: "Was passiert am Freitag, dem 17. Oktober?",
        qAr: "ماذا يحدث يوم الجمعة 17 أكتوبر؟",
        options: ["Die Lehrer machen eine Fortbildung.", "Die Schule wird renoviert.", "Die Eltern machen einen Ausflug."],
        correct: 0,
        whyAr: "قيل: weil die Lehrer an einer Fortbildung teilnehmen.",
      },
      {
        id: "m3b1l1-q2",
        q: "Bis wann sollen sich Eltern für die Betreuung anmelden?",
        qAr: "حتى متى ينبغي على الأهل التسجيل للرعاية؟",
        options: ["Bis Mittwoch im Sekretariat.", "Bis Freitag bei der Lehrerin.", "Bis zum Schulausflug im Herbst."],
        correct: 0,
        whyAr: "قيل: Bitte melden Sie sich bis Mittwoch im Sekretariat an.",
      },
      {
        id: "m3b1l1-q3",
        q: "Wann findet der Elternabend nun statt?",
        qAr: "متى يُعقد اجتماع الأهل الآن؟",
        options: ["Am 27. Oktober um 19 Uhr.", "Am 20. Oktober um 19 Uhr.", "Am 27. Oktober in der Klasse."],
        correct: 0,
        whyAr: "قيل: also am 27. Oktober, um 19 Uhr in der Aula.",
      },
      {
        id: "m3b1l1-q4",
        q: "Wo findet der Elternabend statt?",
        qAr: "أين يُعقد اجتماع الأهل؟",
        options: ["In der Aula der Schule.", "Im Klassenzimmer der Klasse 3.", "Im Sekretariat der Schule."],
        correct: 0,
        whyAr: "قيل: um 19 Uhr in der Aula.",
      },
      {
        id: "m3b1l1-q5",
        q: "Was wird für den Schulausflug gesucht?",
        qAr: "ماذا يُبحث عنه لرحلة المدرسة؟",
        options: ["Begleitpersonen für den Ausflug.", "Geld für den Eintritt.", "Neue Schuhe für die Kinder."],
        correct: 0,
        whyAr: "قيل: Für den Schulausflug brauchen wir noch Begleiter.",
      },
      {
        id: "m3b1l1-q6",
        q: "An wen soll man sich wegen des Ausflugs wenden?",
        qAr: "إلى من ينبغي التوجّه بخصوص الرحلة؟",
        options: ["An Frau Hartmann persönlich.", "An die Schulleitung allein.", "An das Sekretariat am Freitag."],
        correct: 0,
        whyAr: "قيل: kann sich bei Frau Hartmann melden.",
      },
    ],
  },

  /* ═══════════ Teil 2 — Zeitungsartikel: Richtig / Falsch ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Zeitungsartikel",
    titleAr: "الجزء 2 — مقال صحفي",
    minutes: 20,
    points: 20,
    kind: "rf",
    introAr: "اقرأ المقال. لكل عبارة حدّد Richtig أو Falsch.",
    text:
      "Bezahlen ohne Bargeld\n" +
      "Immer mehr Menschen in Deutschland bezahlen mit dem Smartphone. Besonders junge Leute nutzen die Methode, weil sie schnell und praktisch ist. Man braucht keine Karte mehr und muss nicht nach dem Kleingeld suchen.\n" +
      "Kritiker warnen jedoch vor Risiken. Wenn das Handy gestohlen wird, können Betrüger manchmal Zahlungen auslösen. Deshalb raten Experten, das Gerät mit einem starken Code zu schützen.\n" +
      "Kleine Läden haben oft keine Technik für die mobile Zahlung. Viele Bäcker und Friseure nehmen deshalb weiterhin Bargeld an, obwohl die Kunden das gar nicht mehr so häufig mitnehmen wollen.\n" +
      "Die Bundesbank findet das Bargeld trotzdem wichtig, weil nicht jeder ein Smartphone besitzt.",
    statements: [
      { id: "m3b1l2-s1", de: "Vor allem junge Leute zahlen gern mit dem Handy.", ar: "الشباب بخاصة يدفعون بالهاتف بكل سرور.", isTrue: true, whyAr: "قيل: Besonders junge Leute nutzen die Methode." },
      { id: "m3b1l2-s2", de: "Wer mit dem Handy zahlt, braucht immer noch Kleingeld.", ar: "من يدفع بالهاتف يحتاج دائماً إلى الفكة.", isTrue: false, whyAr: "قيل: muss nicht nach dem Kleingeld suchen." },
      { id: "m3b1l2-s3", de: "Das Bezahlen mit dem Handy ist nicht ganz ohne Risiko.", ar: "الدفع بالهاتف لا يخلو تماماً من المخاطر.", isTrue: true, whyAr: "قيل: Kritiker warnen jedoch vor Risiken." },
      { id: "m3b1l2-s4", de: "Experten empfehlen, das Handy nicht zu schützen.", ar: "الخبراء ينصحون بعدم حماية الهاتف.", isTrue: false, whyAr: "قيل: raten Experten, das Gerät mit einem starken Code zu schützen." },
      { id: "m3b1l2-s5", de: "Alle kleinen Läden akzeptieren mobile Zahlung.", ar: "كل المحلات الصغيرة تقبل الدفع بالهاتف.", isTrue: false, whyAr: "قيل: Kleine Läden haben oft keine Technik für die mobile Zahlung." },
      { id: "m3b1l2-s6", de: "Die Bundesbank hält Bargeld für wichtig.", ar: "البنك الاتحادي يرى أن النقد مهم.", isTrue: true, whyAr: "قيل: Die Bundesbank findet das Bargeld trotzdem wichtig." },
    ],
  },

  /* ═══════════ Teil 3 — Stellenangebote: Zuordnung A–J / X ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Stellenangebote",
    titleAr: "الجزء 3 — عروض عمل",
    minutes: 10,
    points: 23,
    kind: "zuordnung",
    introAr:
      "تقرأ سبع حالات (13–19) وعشرة عروض عمل (A–J). لكل حالة اختر العرض المناسب. لا يُستعمل العرض إلا مرة واحدة. إن لم يوجد عرض مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      { id: "a", de: "A — Bürokraft gesucht: Teilzeit, vormittags, Excel-Kenntnisse erwünscht.", ar: "A — مطلوب موظف مكتب: دوام جزئي، صباحاً، ومعرفة بـExcel مرغوبة." },
      { id: "b", de: "B — Lagerarbeiter für die Nachtschicht gesucht, mit Zuschlag für Nachtarbeit.", ar: "B — مطلوب عامل مخزن للوردية الليلية، مع علاوة للعمل ليلاً." },
      { id: "c", de: "C — Pflegehelfer gesucht: Wochenende und Feiertage, keine Ausbildung nötig.", ar: "C — مطلوب مساعد تمريض: عطلة الأسبوع والأعياد، ولا يشترط تدريب." },
      { id: "d", de: "D — Koch für ein Restaurant: Vollzeit, Erfahrung mit italienischer Küche.", ar: "D — طباخ لمطعم: دوام كامل، خبرة في المطبخ الإيطالي." },
      { id: "e", de: "E — Fahrer mit Führerschein Klasse C für Lieferungen, ab sofort.", ar: "E — سائق برخصة الفئة C للتوصيل، ابتداءً من الآن." },
      { id: "f", de: "F — Verkäufer im Supermarkt: Minijob, flexible Arbeitszeiten, auch abends.", ar: "F — بائع في السوبرماركت: عمل صغير، أوقات مرنة، ومنها المساء." },
      { id: "g", de: "G — Reinigungskraft für Büros: abends, zwei Stunden täglich.", ar: "G — عاملة تنظيف للمكاتب: مساءً، ساعتان يومياً." },
      { id: "h", de: "H — Kundenberater am Telefon: sehr gutes Deutsch, Homeoffice möglich.", ar: "H — مستشار عملاء عبر الهاتف: ألمانية ممتازة، والعمل من المنزل ممكن." },
      { id: "i", de: "I — Gärtner für die Parkpflege: Sommerjob, Freude an der Arbeit draußen.", ar: "I — بستاني لصيانة الحدائق: عمل صيفي، ومحبة للعمل في الهواء الطلق." },
      { id: "j", de: "J — Mathelehrer an der Abendschule: Lehramt ist Voraussetzung.", ar: "J — مدرس رياضيات في المدرسة المسائية: الشهادة التعليمية شرط." },
      { id: "x", de: "X — Kein Stellenangebot passt.", ar: "X — لا يوجد عرض عمل مناسب." },
    ],
    items: [
      { id: "m3b1l3-p1", de: "13. Herr Ali hat keine Ausbildung, möchte aber am Wochenende arbeiten.", ar: "13. السيد علي ليس لديه تدريب، لكنه يريد العمل في عطلة الأسبوع.", categoryId: "c" },
      { id: "m3b1l3-p2", de: "14. Frau Schulz arbeitet im Büro und möchte nur vormittags arbeiten.", ar: "14. السيدة شولتس تعمل في مكتب وتريد العمل صباحاً فقط.", categoryId: "a" },
      { id: "m3b1l3-p3", de: "15. Ein junger Mann hat den Führerschein Klasse C und sucht sofort eine Stelle als Fahrer.", ar: "15. شاب يحمل رخصة الفئة C ويبحث فوراً عن عمل كسائق.", categoryId: "e" },
      { id: "m3b1l3-p4", de: "16. Frau Yilmaz sucht einen Job am Abend, zwei Stunden, und kann gut putzen.", ar: "16. السيدة يلماز تبحث عن عمل مسائي لساعتين، وتجيد التنظيف.", categoryId: "g" },
      { id: "m3b1l3-p5", de: "17. Herr Nowak kann gut kochen und sucht eine Vollzeitstelle in einem italienischen Restaurant.", ar: "17. السيد نوفاك يجيد الطبخ ويبحث عن وظيفة بدوام كامل في مطعم إيطالي.", categoryId: "d" },
      { id: "m3b1l3-p6", de: "18. Eine Studentin möchte im Sommer draußen arbeiten und Pflanzen pflegen.", ar: "18. طالبة تريد العمل في الهواء الطلق صيفاً والاعتناء بالنباتات.", categoryId: "i" },
      { id: "m3b1l3-p7", de: "19. Eine Ärztin sucht eine Stelle in einer Praxis, aber nicht im Kundendienst.", ar: "19. طبيبة تبحث عن عمل في عيادة، لكن ليس في خدمة العملاء.", categoryId: "x" },
    ],
  },

  /* ═══════════ Teil 4 — Leserbriefe: Auswahl a / b / c ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Leserbriefe",
    titleAr: "الجزء 4 — رسائل القرّاء",
    minutes: 15,
    points: 23,
    kind: "mcq",
    introAr: "اقرأ die Leserbriefe zum Thema Arbeitszeit. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Leserbriefe zum Thema Arbeitszeit\n" +
      "Ulla (Hamburg): Ich arbeite seit zehn Jahren in der Pflege. Wenn der Dienstplan kurzfristig geändert wird, habe ich kaum Zeit für meine Familie. Ich wünsche mir feste Arbeitszeiten.\n" +
      "Jens (Essen): Ich finde die Vier-Tage-Woche gut. Ich habe dann einen freien Tag mehr für Hobbys und Sport. Die Arbeit wird trotzdem fertig.\n" +
      "Mehmet (Stuttgart): Der Vorschlag ist nicht realistisch. In unserer Firma gibt es jeden Tag Kunden, und die müssen versorgt werden.\n" +
      "Greta (Leipzig): Früher war es normal, bis zum Abend zu arbeiten. Heute sollte man flexibel sein dürfen, zum Beispiel von zu Hause aus.",
    questions: [
      {
        id: "m3b1l4-q1",
        q: "Was stört Ulla an ihrer Arbeit?",
        qAr: "ما الذي يزعج أولا في عملها؟",
        options: ["Der Dienstplan ändert sich kurzfristig.", "Sie bekommt für die Arbeit zu wenig Geld.", "Der Weg zur Arbeit ist für sie sehr lang."],
        correct: 0,
        whyAr: "قالت: Wenn der Dienstplan kurzfristig geändert wird.",
      },
      {
        id: "m3b1l4-q2",
        q: "Was wünscht sich Ulla?",
        qAr: "ماذا تتمنى أولا؟",
        options: ["Feste Arbeitszeiten.", "Mehr Urlaub im Sommer.", "Eine bessere Bezahlung."],
        correct: 0,
        whyAr: "قالت: Ich wünsche mir feste Arbeitszeiten.",
      },
      {
        id: "m3b1l4-q3",
        q: "Was gefällt Jens an der Vier-Tage-Woche?",
        qAr: "ما الذي يعجب ينس في أسبوع الأربعة أيام؟",
        options: ["Er hat einen freien Tag mehr.", "Er verdient mehr Geld.", "Er muss weniger Kunden betreuen."],
        correct: 0,
        whyAr: "قال: Ich habe dann einen freien Tag mehr.",
      },
      {
        id: "m3b1l4-q4",
        q: "Was meint Jens zur Arbeit mit vier Tagen?",
        qAr: "ماذا يرى ينس بخصوص العمل؟",
        options: ["Sie wird trotzdem fertig.", "Sie wird dadurch langweilig.", "Sie wird an Freunde verteilt."],
        correct: 0,
        whyAr: "قال: Die Arbeit wird trotzdem fertig.",
      },
      {
        id: "m3b1l4-q5",
        q: "Warum hält Mehmet den Vorschlag für unrealistisch?",
        qAr: "لماذا يرى مَحمت الاقتراح غير واقعي؟",
        options: ["Die Kunden müssen jeden Tag versorgt werden.", "Die Firma hat keinen Platz für Autos.", "Die Mitarbeiter wollen lieber früher gehen."],
        correct: 0,
        whyAr: "قال: In unserer Firma gibt es jeden Tag Kunden, und die müssen versorgt werden.",
      },
      {
        id: "m3b1l4-q6",
        q: "Was sagt Greta über früher?",
        qAr: "ماذا تقول غريتا عن الماضي؟",
        options: ["Man arbeitete oft bis am Abend.", "Man hatte immer einen freien Samstag.", "Man konnte von zu Hause arbeiten."],
        correct: 0,
        whyAr: "قالت: Früher war es normal, bis zum Abend zu arbeiten.",
      },
      {
        id: "m3b1l4-q7",
        q: "Was wünscht sich Greta heute?",
        qAr: "ماذا تتمنى غريتا اليوم؟",
        options: ["Flexibel arbeiten dürfen, auch zu Hause.", "Mehr Kollegen in ihrer Firma.", "Eine größere Wohnung in Leipzig."],
        correct: 0,
        whyAr: "قالت: Heute sollte man flexibel sein dürfen, zum Beispiel von zu Hause aus.",
      },
    ],
  },

  /* ═══════════ Teil 5 — Mitteilung Fitnessstudio: Lückentext a / b / c ═══════════ */
  {
    teil: 5,
    title: "Teil 5 — Mitteilung des Fitnessstudios",
    titleAr: "الجزء 5 — إعلان النادي الرياضي",
    minutes: 10,
    points: 14,
    kind: "mcq",
    introAr: "اقرأ الإعلان. für die Lücken 27–30 wählen Sie das passende Wort a, b oder c.",
    text:
      "Liebe Mitglieder,\n" +
      "ab nächstem Monat ___(27)___ das Fitnessstudio bis 22 Uhr geöffnet.\n" +
      "Bitte beachten Sie, dass die Sauna ___(28)___ 20 Uhr geschlossen ist.\n" +
      "Die Anmeldung für Kurse ___(29)___ Sie online oder an der Theke vornehmen.\n" +
      "Wenn Sie Ihren Beitrag ändern möchten, ___(30)___ Sie sich bitte an die Anmeldung.\n" +
      "Ihr Team vom Studio Aktiv",
    questions: [
      {
        id: "m3b1l5-q1",
        q: "Lücke (27): Welches Verb passt?",
        qAr: "الفراغ (27): أي فعل مناسب؟",
        options: ["wird", "werde", "wurde"],
        correct: 0,
        whyAr: "البناء: wird ... geöffnet — المبني للمجهول (Vorgangspassiv) في المستقبل.",
      },
      {
        id: "m3b1l5-q2",
        q: "Lücke (28): Welches Wort passt?",
        qAr: "الفراغ (28): أي كلمة مناسبة؟",
        options: ["ab", "um", "bis"],
        correct: 0,
        whyAr: "التعبير: ab 20 Uhr geschlossen — مغلقة من الساعة 20 فصاعداً.",
      },
      {
        id: "m3b1l5-q3",
        q: "Lücke (29): Welches Verb passt?",
        qAr: "الفراغ (29): أي فعل مناسب؟",
        options: ["können", "könnte", "konnten"],
        correct: 0,
        whyAr: "المعنى: يمكنكم التسجيل — Sie können ... vornehmen.",
      },
      {
        id: "m3b1l5-q4",
        q: "Lücke (30): Welches Verb passt?",
        qAr: "الفراغ (30): أي فعل مناسب؟",
        options: ["wenden", "wendet", "gewendet"],
        correct: 0,
        whyAr: "الترتيب: wenden Sie sich — الفعل في المرتبة الثانية بعد الجملة الشرطية.",
      },
    ],
  },
];
