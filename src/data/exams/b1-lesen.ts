/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي — قراءة B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 5 أجزاء · 65 دقيقة · 30 عنصراً (6 + 6 + 7 + 7 + 4) — العدد الرسمي (Stand 1.9.2025)
 *  Teil 1: 6 Richtig/Falsch · Teil 2: 6 اختيار من 3 · Teil 3: 7 ↔ إعلانات A–J + X
 *  Teil 4: 7 Ja/Nein · Teil 5: 4 فجوات (اختيار من 3)
 *  درجات الأجزاء (20+20+23+23+14 = 100) تقريب لـ 30 عنصراً × 3.33؛ التحويل الرسمي في `official-points.ts`.
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const B1_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — persönliche Mitteilung: Richtig / Falsch ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Persönliche Mitteilung",
    titleAr: "الجزء 1 — رسالة شخصية",
    minutes: 10,
    points: 20,
    kind: "rf",
    introAr: "اقرأ الرسالة. لكل عبارة حدّد Richtig (صحيحة) أو Falsch (خاطئة) حسب ما ورد في النص.",
    text:
      "Lieber Jonas,\n" +
      "vielen Dank für deine Einladung zu deinem Geburtstag am Samstag. Leider kann ich nicht kommen, weil ich am Wochenende nach Hamburg fahre. Meine Schwester heiratet dort. Ich habe schon einen Zug gebucht, er fährt am Freitagabend um 18 Uhr.\n" +
      "Ich bin aber sehr froh über deine Nachricht. Ich möchte dir ein Geschenk schicken. Außerdem habe ich schon mit Paul gesprochen. Er kommt bestimmt, und er bringt seine Gitarre mit.\n" +
      "Liebe Grüße\nLena",
    statements: [
      { id: "b1l1-s1", de: "Lena kommt zu Jonas' Geburtstag.", ar: "لينا ستحضر عيد ميلاد جوناس.", isTrue: false, whyAr: "قيل: Leider kann ich nicht kommen." },
      { id: "b1l1-s2", de: "Lena fährt am Wochenende nach Hamburg.", ar: "لينا تسافر إلى هامبورغ في عطلة الأسبوع.", isTrue: true, whyAr: "قيل: weil ich am Wochenende nach Hamburg fahre." },
      { id: "b1l1-s3", de: "Die Hochzeit findet in Hamburg statt.", ar: "حفل الزفاف يُقام في هامبورغ.", isTrue: true, whyAr: "قيل: Meine Schwester heiratet dort." },
      { id: "b1l1-s4", de: "Lena fährt schon am Freitagmorgen ab.", ar: "لينا تغادر صباح الجمعة.", isTrue: false, whyAr: "قيل: der Zug fährt am Freitagabend um 18 Uhr." },
      { id: "b1l1-s5", de: "Paul bringt ein Musikinstrument mit.", ar: "بول يحضر آلة موسيقية.", isTrue: true, whyAr: "قيل: er bringt seine Gitarre mit." },
      { id: "b1l1-s6", de: "Lena hat Paul noch nicht gefragt.", ar: "لينا لم تسأل بول بعد.", isTrue: false, whyAr: "قيل: habe ich schon mit Paul gesprochen." },
    ],
  },

  /* ═══════════ Teil 2 — Presseartikel: Auswahl a / b / c ═══════════ */
  {
    teil: 2,
    title: "Teil 2 — Presseartikel",
    titleAr: "الجزء 2 — مقالات صحفية",
    minutes: 20,
    points: 20,
    kind: "mcq",
    introAr: "اقرأ النصّين. أسئلة النص الأول 7–9، وأسئلة النص الثاني 10–12. اختر a أو b أو c.",
    text:
      "Text 1: Kürzere Arbeitswoche\n" +
      "Ein Betrieb in Bremen hat seit Januar eine Vier-Tage-Woche eingeführt. Die Beschäftigten arbeiten jeden Tag etwas länger, haben dafür aber freitags frei. Die Geschäftsführung berichtet, dass die Zahl der Krankmeldungen gesunken ist. Die Produktion ist dagegen nicht zurückgegangen.\n\n" +
      "Text 2: Hunde im Stadtpark\n" +
      "Im Kölner Stadtpark müssen Hunde seit diesem Sommer an der Leine geführt werden. Die Stadt möchte damit die Vögel schützen, die im Frühjahr im Gebüsch brüten. Viele Hundebesitzer finden die Regel übertrieben. Eine Umfrage zeigt aber, dass die Mehrheit der Kölner die Regel unterstützt.",
    questions: [
      {
        id: "b1l2-q1",
        q: "Was ist seit Januar neu in dem Betrieb?",
        qAr: "ما الجديد في الشركة منذ يناير؟",
        options: ["Die Arbeitszeit ist länger geworden.", "Die Beschäftigten haben freitags frei.", "Die Firma hat neue Maschinen gekauft."],
        correct: 1,
        whyAr: "قيل: haben dafür aber freitags frei.",
      },
      {
        id: "b1l2-q2",
        q: "Was berichtet die Geschäftsführung über die Krankmeldungen?",
        qAr: "ماذا تقول الإدارة عن الإجازات المرضية؟",
        options: ["Sie sind mehr geworden.", "Sie sind gleich geblieben.", "Sie sind gesunken."],
        correct: 2,
        whyAr: "قيل: die Zahl der Krankmeldungen gesunken ist.",
      },
      {
        id: "b1l2-q3",
        q: "Wie hat sich die Produktion entwickelt?",
        qAr: "كيف تطوّر الإنتاج؟",
        options: ["Sie ist deutlich gesunken.", "Sie ist nicht zurückgegangen.", "Sie hat sich verdoppelt."],
        correct: 1,
        whyAr: "قيل: Die Produktion ist dagegen nicht zurückgegangen.",
      },
      {
        id: "b1l2-q4",
        q: "Warum müssen Hunde im Kölner Stadtpark an der Leine bleiben?",
        qAr: "لماذا يجب أن تبقى الكلاب مربوطة في حديقة كولن؟",
        options: ["Damit die Vögel im Frühjahr geschützt sind.", "Weil es im Park zu wenig Platz gibt.", "Damit die Hunde keinen Ärger machen."],
        correct: 0,
        whyAr: "قيل: Die Stadt möchte damit die Vögel schützen.",
      },
      {
        id: "b1l2-q5",
        q: "Was finden viele Hundebesitzer über die Regel?",
        qAr: "ماذا يرى كثير من أصحاب الكلاب في القاعدة؟",
        options: ["Sie finden sie übertrieben.", "Sie finden sie sehr gut.", "Sie kennen die Regel nicht."],
        correct: 0,
        whyAr: "قيل: Viele Hundebesitzer finden die Regel übertrieben.",
      },
      {
        id: "b1l2-q6",
        q: "Was zeigt die Umfrage?",
        qAr: "ماذا تُظهر الاستطلاعات؟",
        options: ["Die Mehrheit ist gegen die Regel.", "Die Mehrheit unterstützt die Regel.", "Es gibt keine Umfrage dazu."],
        correct: 1,
        whyAr: "قيل: die Mehrheit der Kölner die Regel unterstützt.",
      },
    ],
  },

  /* ═══════════ Teil 3 — Anzeigen: Zuordnung A–J / X ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Anzeigen",
    titleAr: "الجزء 3 — إعلانات",
    minutes: 10,
    points: 23,
    kind: "zuordnung",
    introAr:
      "تقرأ سبع حالات (13–19) وعشرة إعلانات (A–J). لكل حالة اختر الإعلان المناسب. لا يُستعمل الإعلان إلا مرة واحدة. إن لم يوجد إعلان مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      { id: "a", de: "A — Sprachschule Abend: Deutsch für Berufstätige, dienstags und donnerstags 18–20 Uhr, auch online.", ar: "A — مدرسة لغات مسائية: ألمانية للعاملين، الثلاثاء والخميس 18–20، وأونلاين أيضاً." },
      { id: "b", de: "B — Fahrschule Blitz: Führerschein Klasse B, Theorie am Wochenende, Ratenzahlung möglich.", ar: "B — مدرسة قيادة «بليتس»: رخصة الفئة B، النظري في عطلة الأسبوع، والدفع بالأقساط ممكن." },
      { id: "c", de: "C — Wohnung zu vermieten: zwei Zimmer, Balkon, ab 1. März, 750 Euro, keine Haustiere.", ar: "C — شقة للإيجار: غرفتان، شرفة، من 1 مارس، 750 يورو، بلا حيوانات أليفة." },
      { id: "d", de: "D — Gebrauchtwagen: Kleinwagen, Baujahr 2016, Automatik, 8.000 Euro, Tausch möglich.", ar: "D — سيارة مستعملة: صغيرة، سنة 2016، أوتوماتيك، 8000 يورو، والمقايضة ممكنة." },
      { id: "e", de: "E — Kochkurs für Anfänger: Samstagvormittag, vegetarische Küche, 30 Euro.", ar: "E — دورة طبخ للمبتدئين: صباح السبت، مطبخ نباتي، 30 يورو." },
      { id: "f", de: "F — Nachhilfe Mathematik: für Schüler ab Klasse 8, zu Hause oder online, auch in den Ferien.", ar: "F — دروس دعم في الرياضيات: للتلاميذ من الصف 8، في البيت أو أونلاين، وفي العطلة أيضاً." },
      { id: "g", de: "G — Fitnessstudio Aktiv: Kurse ab 6 Uhr morgens, Sauna inklusive, ab 25 Euro im Monat.", ar: "G — نادٍ رياضي «أكتيف»: دروس من الساعة 6 صباحاً، ساونا مشمولة، من 25 يورو شهرياً." },
      { id: "h", de: "H — Tierarztpraxis: Notdienst rund um die Uhr für Katzen und Hunde, auch am Wochenende.", ar: "H — عيادة بيطرية: خدمة طوارئ على مدار الساعة للقطط والكلاب، وفي عطلة الأسبوع أيضاً." },
      { id: "i", de: "I — Haushaltshilfe gesucht: Putzen zweimal pro Woche, vormittags, gute Deutschkenntnisse erwünscht.", ar: "I — مطلوب عاملة منزل: تنظيف مرتين في الأسبوع صباحاً، ومعرفة جيدة بالألمانية مطلوبة." },
      { id: "j", de: "J — Fotokurs im Freien: Landschaftsfotografie am Wochenende, Kamera wird gestellt.", ar: "J — دورة تصوير في الهواء الطلق: تصوير المناظر في عطلة الأسبوع، والكاميرا مقدَّمة." },
      { id: "x", de: "X — Keine Anzeige passt.", ar: "X — لا يوجد إعلان مناسب." },
    ],
    items: [
      { id: "b1l3-p1", de: "13. Herr Wagner arbeitet im Schichtdienst und möchte abends Deutsch lernen.", ar: "13. السيد فاغنر يعمل بنظام الورديات ويريد تعلّم الألمانية مساءً.", categoryId: "a" },
      { id: "b1l3-p2", de: "14. Frau Koç will bald den Führerschein machen und die Theorie am Wochenende lernen.", ar: "14. السيدة كوتش تريد الحصول على الرخصة قريباً وتتعلم النظري في عطلة الأسبوع.", categoryId: "b" },
      { id: "b1l3-p3", de: "15. Eine Familie mit einem Hund sucht ab März eine Wohnung mit zwei Zimmern.", ar: "15. عائلة لديها كلب تبحث عن شقة بغرفتين ابتداءً من مارس.", categoryId: "x" },
      { id: "b1l3-p4", de: "16. Tim ist vierzehn Jahre alt und braucht Hilfe in Mathe, am liebsten online.", ar: "16. تيم عمره أربعة عشر عاماً ويحتاج مساعدة في الرياضيات، ويفضّل أن تكون أونلاين.", categoryId: "f" },
      { id: "b1l3-p5", de: "17. Herr Adler sucht ein günstiges Auto mit Automatik und ist offen für einen Tausch.", ar: "17. السيد أدلر يبحث عن سيارة رخيصة بأوتوماتيك ويقبل المقايضة.", categoryId: "d" },
      { id: "b1l3-p6", de: "18. Frau Schmitz arbeitet früh und möchte vor der Arbeit ab sechs Uhr Sport treiben.", ar: "18. السيدة شميتز تعمل مبكراً وتريد ممارسة الرياضة قبل العمل من الساعة السادسة.", categoryId: "g" },
      { id: "b1l3-p7", de: "19. Eine Studentin möchte im Freien lernen, wie man Landschaften fotografiert.", ar: "19. طالبة تريد أن تتعلم في الهواء الطلق تصوير المناظر الطبيعية.", categoryId: "j" },
    ],
  },

  /* ═══════════ Teil 4 — Forum-Meinungen: Ja / Nein ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Forum: Handys in der Schule",
    titleAr: "الجزء 4 — منتدى: الهواتف في المدرسة",
    minutes: 15,
    points: 23,
    kind: "rf",
    introAr:
      "اقرأ تعليقات المنتدى على السؤال: «هل يجب منع الهواتف في المدرسة؟». لكل عبارة حدّد Richtig (ja: الشخص مع المنع) أو Falsch (nein: الشخص ضد المنع).",
    text:
      "Forum: Sollen Handys im Unterricht verboten werden?\n\n" +
      "Mia: Ich finde das Verbot richtig. Im Unterricht hört doch keiner mehr zu, wenn alle auf das Display schauen.\n" +
      "Jonas: Ein Verbot bringt nichts. Die Schüler lernen dann nur, sich zu verstecken. Besser wäre ein Unterricht, der sie interessiert.\n" +
      "Sara: Handys sind wichtig, zum Beispiel für Wörterbücher und Recherchen. Man sollte sie nicht ganz verbieten, sondern klare Regeln machen.\n" +
      "Lukas: Ich bin dafür. Im Unterricht sind Handys eine echte Störung, das habe ich oft erlebt.\n" +
      "Ahmed: Ich verstehe die Lehrer, aber ein Verbot halte ich für übertrieben. Man muss nur lernen, mit dem Handy richtig umzugehen.\n" +
      "Clara: Das Verbot ist sinnvoll, weil Kinder in der Schule nicht ständig erreichbar sein müssen.\n" +
      "Ben: Ich finde, die Schule soll das selbst entscheiden. Manche Klassen brauchen das Handy, andere nicht.",
    statements: [
      { id: "b1l4-s1", de: "Mia ist für ein Verbot.", ar: "ميا مع المنع.", isTrue: true, whyAr: "قالت: Ich finde das Verbot richtig." },
      { id: "b1l4-s2", de: "Jonas ist für ein Verbot.", ar: "جوناس مع المنع.", isTrue: false, whyAr: "قال: Ein Verbot bringt nichts." },
      { id: "b1l4-s3", de: "Sara möchte Handys ganz verbieten.", ar: "سارة تريد منع الهواتف تماماً.", isTrue: false, whyAr: "قالت: sondern klare Regeln machen." },
      { id: "b1l4-s4", de: "Lukas findet Handys im Unterricht störend.", ar: "لوكاس يرى الهواتف مزعجة في الحصة.", isTrue: true, whyAr: "قال: sind Handys eine echte Störung." },
      { id: "b1l4-s5", de: "Ahmed hält ein Verbot für richtig.", ar: "أحمد يرى المنع صحيحاً.", isTrue: false, whyAr: "قال: ein Verbot halte ich für übertrieben." },
      { id: "b1l4-s6", de: "Clara meint, Kinder müssen in der Schule nicht ständig erreichbar sein.", ar: "كلارا ترى أن الأطفال لا يحتاجون إلى أن يكونوا متاحين باستمرار في المدرسة.", isTrue: true, whyAr: "قالت: nicht ständig erreichbar sein müssen." },
      { id: "b1l4-s7", de: "Ben möchte ein allgemeines Verbot von der Schule.", ar: "بن يريد منعاً عاماً تفرضه المدرسة.", isTrue: false, whyAr: "قال: die Schule soll das selbst entscheiden." },
    ],
  },

  /* ═══════════ Teil 5 — Hausordnung: Lückentext a / b / c ═══════════ */
  {
    teil: 5,
    title: "Teil 5 — Hausordnung",
    titleAr: "الجزء 5 — نظام البيت",
    minutes: 10,
    points: 14,
    kind: "mcq",
    introAr: "اقرأ die Hausordnung. Für die Lücken 27–30 wählen Sie das passende Wort a, b oder c.",
    text:
      "Hausordnung – Wohnanlage Lindenweg 12\n" +
      "Ruhezeiten: Von 22:00 bis 6:00 Uhr gilt im ganzen Haus Nachtruhe. ___(27)___ Sie eine Feier planen, informieren Sie bitte rechtzeitig Ihre Nachbarn.\n" +
      "Treppenhaus: Der Fluchtweg muss im Notfall frei bleiben. Fahrräder, Kinderwagen und Schuhe dürfen deshalb nicht im Treppenhaus ___(28)___ werden.\n" +
      "Müll: Altglas bringen Sie bitte selbst zum Container an der Straße. Die Mülltonnen stehen im Hof, ___(29)___ Sie den Müll dort trennen können.\n" +
      "Waschküche: Tragen Sie Ihren Namen bitte in die Liste ein, ___(30)___ andere Mieter wissen, wann Sie waschen.\n" +
      "Ihre Hausverwaltung",
    questions: [
      {
        id: "b1l5-q1",
        q: "Lücke (27): Welches Wort passt?",
        qAr: "الفراغ (27): أي كلمة مناسبة؟",
        options: ["Wenn", "Ob", "Dass"],
        correct: 0,
        whyAr: "الجملة: Wenn Sie eine Feier planen — شرط زمني.",
      },
      {
        id: "b1l5-q2",
        q: "Lücke (28): Welche Form passt?",
        qAr: "الفراغ (28): أي صيغة مناسبة؟",
        options: ["abstellen", "abgestellt", "abzustellen"],
        correct: 1,
        whyAr: "الصيغة: dürfen ... abgestellt werden — المبني للمجهول مع Modalverb.",
      },
      {
        id: "b1l5-q3",
        q: "Lücke (29): Welche Konjunktion passt?",
        qAr: "الفراغ (29): أي أداة ربط مناسبة؟",
        options: ["trotzdem", "obwohl", "damit"],
        correct: 2,
        whyAr: "المعنى: Die Mülltonnen stehen im Hof, damit Sie den Müll dort trennen können.",
      },
      {
        id: "b1l5-q4",
        q: "Lücke (30): Welche Konjunktion passt?",
        qAr: "الفراغ (30): أي أداة ربط مناسبة؟",
        options: ["bevor", "damit", "als"],
        correct: 1,
        whyAr: "المعنى: Tragen Sie Ihren Namen ein, damit andere Mieter wissen, wann Sie waschen.",
      },
    ],
  },
];
