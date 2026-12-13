/**
 * ═══════════════════════════════════════════════════════════
 *  نموذج تدريبي (2) — قراءة B1 (البنية الرسمية لـ Goethe-Zertifikat B1)
 *  ⚠️ نموذج تدريبي من إعداد المنصة، وليس نصاً رسمياً من Goethe-Institut.
 *  Lesen: 5 أجزاء · 65 دقيقة · 30 عنصراً (6 + 6 + 7 + 7 + 4)
 *  Teil 1: 6 اختيار من 3 · Teil 2: 6 Richtig/Falsch · Teil 3: 7 ↔ إعلانات A–J + X
 *  Teil 4: 7 Richtig/Falsch · Teil 5: 4 فجوات (اختيار من 3)
 *  ترتيب الأنواع متطابق في النماذج الثلاثة: mcq · rf · zuordnung · rf · mcq (قرار المالك)
 * ═══════════════════════════════════════════════════════════
 */
import type { ExamLesenTeil } from "@/types/exam";

export const B1_MODEL2_LESEN: ExamLesenTeil[] = [
  /* ═══════════ Teil 1 — Mitteilung an alle Mitarbeiter: Auswahl a / b / c ═══════════ */
  {
    teil: 1,
    title: "Teil 1 — Mitteilung im Betrieb",
    titleAr: "الجزء 1 — تعميم داخل الشركة",
    minutes: 10,
    points: 20,
    kind: "mcq",
    introAr: "اقرأ التعميم. لكل سؤال اختر الجواب الصحيح: a أو b أو c.",
    text:
      "Mitteilung an alle Mitarbeiter\n" +
      "Liebe Kolleginnen und Kollegen,\n" +
      "das Teammeeting am Donnerstag um 10 Uhr findet nicht im Raum 3 statt, sondern im Konferenzraum im zweiten Stock. Der Raum 3 ist wegen einer Reparatur der Heizung gesperrt.\n" +
      "Die Kantine ist vom 20. bis 24. Oktober geschlossen. In dieser Woche bekommen Sie Essensgutscheine für das Restaurant gegenüber.\n" +
      "Ab nächstem Monat müssen Sie Ihre Arbeitszeit digital erfassen. Eine Schulung dazu gibt es am Dienstag, den 4. November, um 14 Uhr. Die Teilnahme ist Pflicht.\n" +
      "Urlaubsanträge geben Sie bitte bis Ende des Monats im Personalbüro ab, nicht mehr per E-Mail.\n" +
      "Mit freundlichen Grüßen\nIhre Personalabteilung",
    questions: [
      {
        id: "m2b1l1-q1",
        q: "Warum findet das Meeting nicht im Raum 3 statt?",
        qAr: "لماذا لا يُعقد الاجتماع في الغرفة 3؟",
        options: ["Der Raum ist wegen einer Reparatur gesperrt.", "Der Chef wollte lieber einen anderen Raum.", "Die meisten Kollegen konnten nicht kommen."],
        correct: 0,
        whyAr: "قيل: Der Raum 3 ist wegen einer Reparatur der Heizung gesperrt.",
      },
      {
        id: "m2b1l1-q2",
        q: "Wann ist die Kantine geschlossen?",
        qAr: "متى تكون الكافتيريا مغلقة؟",
        options: ["Vom 20. bis 24. Oktober.", "Am Donnerstag um zehn Uhr.", "Ab dem nächsten Monat."],
        correct: 0,
        whyAr: "قيل: Die Kantine ist vom 20. bis 24. Oktober geschlossen.",
      },
      {
        id: "m2b1l1-q3",
        q: "Was bekommen die Mitarbeiter in dieser Woche?",
        qAr: "ماذا يحصل عليه الموظفون في هذا الأسبوع؟",
        options: ["Essensgutscheine für ein Restaurant.", "Eine neue Kantine im Gebäude.", "Einen zusätzlichen freien Tag."],
        correct: 0,
        whyAr: "قيل: bekommen Sie Essensgutscheine für das Restaurant gegenüber.",
      },
      {
        id: "m2b1l1-q4",
        q: "Was müssen alle ab dem nächsten Monat tun?",
        qAr: "ماذا يجب على الجميع فعله ابتداءً من الشهر القادم؟",
        options: ["Ihre Arbeitszeit digital erfassen.", "Eine Pause im Büro einplanen.", "Die Kantine wieder öffnen lassen."],
        correct: 0,
        whyAr: "قيل: müssen Sie Ihre Arbeitszeit digital erfassen.",
      },
      {
        id: "m2b1l1-q5",
        q: "Wie sollen Urlaubsanträge abgegeben werden?",
        qAr: "كيف تُقدَّم طلبات الإجازة؟",
        options: ["Im Personalbüro, nicht per E-Mail.", "Per E-Mail an die Geschäftsleitung.", "Am Telefon bei der Kantine."],
        correct: 0,
        whyAr: "قيل: im Personalbüro ab, nicht mehr per E-Mail.",
      },
      {
        id: "m2b1l1-q6",
        q: "Wann findet die Schulung statt?",
        qAr: "متى تُعقد الدورة التدريبية؟",
        options: ["Am Dienstag um 14 Uhr im Konferenzraum.", "Am Donnerstag um zehn Uhr im Büro.", "Am Montag um neun Uhr im Konferenzraum."],
        correct: 0,
        whyAr: "قيل: Eine Schulung dazu gibt es am Dienstag, den 4. November, um 14 Uhr.",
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
      "Elektroautos im Stadtverkehr\n" +
      "In vielen deutschen Städten fahren inzwischen mehr Elektroautos als früher. Vor allem Carsharing-Anbieter setzen auf elektrische Fahrzeuge, weil sie leise sind und keine Abgase ausstoßen.\n" +
      "Viele Autofahrer haben aber noch Angst, dass die Batterie während der Fahrt leer wird. Experten sagen, dass die Reichweite für den Alltag in der Stadt meistens ausreicht. Wer längere Strecken fährt, sollte allerdings vorher planen, wo er laden kann.\n" +
      "Die Preise für Elektroautos sind immer noch höher als für Benziner. Doch der Staat fördert den Kauf, und die Wartung ist günstiger, weil es weniger bewegliche Teile gibt.\n" +
      "Ein Problem bleibt die Ladeinfrastruktur. In manchen Wohnvierteln gibt es kaum Ladestationen, und Mieter können oft nicht selbst eine Wallbox installieren.",
    statements: [
      { id: "m2b1l2-s1", de: "Carsharing-Firmen nutzen oft Elektroautos.", ar: "شركات تقاسم السيارات تستعمل غالباً السيارات الكهربائية.", isTrue: true, whyAr: "قيل: setzen auf elektrische Fahrzeuge." },
      { id: "m2b1l2-s2", de: "Die Reichweite reicht für die Stadt meistens nicht aus.", ar: "المدى لا يكفي في المدينة في أغلب الأحيان.", isTrue: false, whyAr: "قيل: die Reichweite ... meistens ausreicht." },
      { id: "m2b1l2-s3", de: "Elektroautos sind bei der Anschaffung teurer als Benziner.", ar: "السيارات الكهربائية أغلى عند الشراء من البنزين.", isTrue: true, whyAr: "قيل: Die Preise für Elektroautos sind immer noch höher." },
      { id: "m2b1l2-s4", de: "Die Wartung von Elektroautos ist teurer.", ar: "صيانة السيارات الكهربائية أغلى.", isTrue: false, whyAr: "قيل: die Wartung ist günstiger." },
      { id: "m2b1l2-s5", de: "In manchen Wohnvierteln gibt es wenige Ladestationen.", ar: "في بعض الأحياء السكنية توجد محطات شحن قليلة.", isTrue: true, whyAr: "قيل: In manchen Wohnvierteln gibt es kaum Ladestationen." },
      { id: "m2b1l2-s6", de: "Mieter dürfen überall eine Wallbox installieren.", ar: "المستأجرون يحق لهم تركيب Wallbox في كل مكان.", isTrue: false, whyAr: "قيل: Mieter können oft nicht selbst eine Wallbox installieren." },
    ],
  },

  /* ═══════════ Teil 3 — Kursangebote: Zuordnung A–J / X ═══════════ */
  {
    teil: 3,
    title: "Teil 3 — Angebote",
    titleAr: "الجزء 3 — عروض",
    minutes: 10,
    points: 23,
    kind: "zuordnung",
    introAr:
      "تقرأ سبع حالات (13–19) وعشرة عروض (A–J). لكل حالة اختر العرض المناسب. لا يُستعمل العرض إلا مرة واحدة. إن لم يوجد عرض مناسب فاختر X.",
    allowRepeat: false,
    categories: [
      { id: "a", de: "A — Sprachreise Berlin: Intensivkurs Deutsch, vier Wochen, Unterkunft in einer Gastfamilie.", ar: "A — رحلة لغوية إلى برلين: دورة ألمانية مكثفة، أربعة أسابيع، والسكن عند عائلة مضيفة." },
      { id: "b", de: "B — Yoga für Anfänger: abends um 19 Uhr im Park, bei Regen im Gemeindesaal.", ar: "B — يوغا للمبتدئين: مساءً الساعة 19 في الحديقة، وعند المطر في قاعة المجتمع." },
      { id: "c", de: "C — Bibliothek Nord: Lesekreis für Erwachsene, jeden ersten Mittwoch im Monat.", ar: "C — مكتبة الشمال: حلقة قراءة للبالغين، أول أربعاء من كل شهر." },
      { id: "d", de: "D — Städtereisen mit Führung: Wochenende, Hotel inklusive, ab 199 Euro.", ar: "D — رحلات مدن مع مرشد: عطلة الأسبوع، الفندق مشمول، من 199 يورو." },
      { id: "e", de: "E — Bewerbungstraining: Lebenslauf schreiben und Vorstellungsgespräch üben, auch online.", ar: "E — تدريب على التقديم: كتابة السيرة الذاتية والتدرّب على المقابلة، ويمكن أونلاين." },
      { id: "f", de: "F — Ferienbetreuung für Schulkinder: täglich von 8 bis 16 Uhr, Mittagessen inklusive.", ar: "F — رعاية الأطفال في العطلة: يومياً من 8 إلى 16، والغداء مشمول." },
      { id: "g", de: "G — Gartenverein Sonnenhof: Parzellen zu vermieten, Wartezeit etwa ein Jahr.", ar: "G — جمعية حدائق «سونهوف»: قطع أرض للإيجار، وفترة الانتظار نحو سنة." },
      { id: "h", de: "H — Klavierunterricht für Kinder und Erwachsene, auch samstags möglich.", ar: "H — دروس البيانو للأطفال والبالغين، وممكنة أيضاً يوم السبت." },
      { id: "i", de: "I — Kochabend für Paare: italienische Küche, Freitag um 18 Uhr, Anmeldung bis Mittwoch.", ar: "I — أمسية طبخ للأزواج: المطبخ الإيطالي، الجمعة الساعة 18، التسجيل حتى الأربعاء." },
      { id: "j", de: "J — Schwimmkurs für Erwachsene: Anfänger willkommen, dienstags und donnerstags.", ar: "J — دورة سباحة للبالغين: المبتدئون مرحّب بهم، الثلاثاء والخميس." },
      { id: "x", de: "X — Kein Angebot passt.", ar: "X — لا يوجد عرض مناسب." },
    ],
    items: [
      { id: "m2b1l3-p1", de: "13. Frau Demir möchte Deutsch in einem anderen Land lernen.", ar: "13. السيدة ديمير تريد تعلّم الألمانية في بلد آخر.", categoryId: "a" },
      { id: "m2b1l3-p2", de: "14. Herr Krüger möchte nach der Arbeit entspannen, am liebsten mit Atemübungen.", ar: "14. السيد كروغر يريد الاسترخاء بعد العمل، ويفضّل تمارين التنفس.", categoryId: "b" },
      { id: "m2b1l3-p3", de: "15. Ein Rentner sucht Menschen, mit denen er Bücher besprechen kann.", ar: "15. متقاعد يبحث عن أناس يتحدث معهم عن الكتب.", categoryId: "c" },
      { id: "m2b1l3-p4", de: "16. Familie Lehmann braucht im Sommer eine Betreuung für die Kinder bis 16 Uhr.", ar: "16. عائلة ليمان تحتاج رعاية للأطفال حتى الساعة 16 في الصيف.", categoryId: "f" },
      { id: "m2b1l3-p5", de: "17. Anna möchte bald eine Stelle finden und ihre Unterlagen verbessern.", ar: "17. آنا تريد أن تجد عملاً قريباً وتحسّن أوراقها.", categoryId: "e" },
      { id: "m2b1l3-p6", de: "18. Herr Yilmaz möchte selbst ein Instrument lernen und hat am Samstag Zeit.", ar: "18. السيد يلماز يريد أن يتعلم آلة موسيقية بنفسه، ولديه وقت يوم السبت.", categoryId: "h" },
      { id: "m2b1l3-p7", de: "19. Eine Studentin sucht eine Stelle als Übersetzerin für Französisch.", ar: "19. طالبة تبحث عن وظيفة مترجمة من الفرنسية.", categoryId: "x" },
    ],
  },

  /* ═══════════ Teil 4 — Forum: Richtig / Falsch ═══════════ */
  {
    teil: 4,
    title: "Teil 4 — Forum: Homeoffice",
    titleAr: "الجزء 4 — منتدى: العمل من المنزل",
    minutes: 15,
    points: 23,
    kind: "rf",
    introAr:
      "اقرأ آراء الأشخاص في المنتدى حول العمل من المنزل. لكل عبارة حدّد Richtig (صحيحة) أو Falsch (خاطئة) حسب ما ورد في النص.",
    text:
      "Forum: Homeoffice – gut oder schlecht?\n\n" +
      "Nina: Im Homeoffice spare ich jeden Tag zwei Stunden Fahrzeit. Das ist für mich der größte Vorteil.\n" +
      "Tobias: Zu Hause kann ich mich schlecht konzentrieren. Meine Kinder sind laut, und ich vermisse die Kollegen.\n" +
      "Petra: Ich finde, man sollte selbst wählen dürfen, wo man arbeitet. Die Firma sollte das aber schriftlich regeln.\n" +
      "Karim: Für Teamprojekte ist das Büro besser. Man klärt Dinge schneller, wenn man zusammen sitzt.",
    statements: [
      { id: "m2b1l4-s1", de: "Nina freut sich über die gesparte Fahrzeit.", ar: "نينا سعيدة بالوقت الذي توفره من الطريق.", isTrue: true, whyAr: "قالت: spare ich jeden Tag zwei Stunden Fahrzeit." },
      { id: "m2b1l4-s2", de: "Tobias arbeitet zu Hause sehr konzentriert.", ar: "توبياس يعمل بتركيز كبير في البيت.", isTrue: false, whyAr: "قال: Zu Hause kann ich mich schlecht konzentrieren." },
      { id: "m2b1l4-s3", de: "Tobias vermisst seine Kollegen.", ar: "توبياس يفتقد زملاءه.", isTrue: true, whyAr: "قال: ich vermisse die Kollegen." },
      { id: "m2b1l4-s4", de: "Petra möchte selbst entscheiden, wo sie arbeitet.", ar: "بيترا تريد أن تقرر بنفسها مكان عملها.", isTrue: true, whyAr: "قالت: man sollte selbst wählen dürfen, wo man arbeitet." },
      { id: "m2b1l4-s5", de: "Petra meint, die Firma braucht keine schriftliche Regel.", ar: "بيترا ترى أن الشركة لا تحتاج قاعدة مكتوبة.", isTrue: false, whyAr: "قالت: Die Firma sollte das aber schriftlich regeln." },
      { id: "m2b1l4-s6", de: "Karim findet das Büro für Teamarbeit besser.", ar: "كريم يرى أن المكتب أفضل للعمل الجماعي.", isTrue: true, whyAr: "قال: Für Teamprojekte ist das Büro besser." },
      { id: "m2b1l4-s7", de: "Karim sagt, Entscheidungen dauern im Büro länger.", ar: "كريم يقول إن القرارات تستغرق وقتاً أطول في المكتب.", isTrue: false, whyAr: "قال: Man klärt Dinge schneller, wenn man zusammen sitzt." },
    ],
  },

  /* ═══════════ Teil 5 — Brief an die Vermieterin: Lückentext a / b / c ═══════════ */
  {
    teil: 5,
    title: "Teil 5 — Brief an die Vermieterin",
    titleAr: "الجزء 5 — رسالة إلى المؤجِّرة",
    minutes: 10,
    points: 14,
    kind: "mcq",
    introAr: "اقرأ الرسالة. für die Lücken 27–30 wählen Sie das passende Wort a, b oder c.",
    text:
      "Sehr geehrte Frau Berger,\n" +
      "seit Montag funktioniert die Heizung in meiner Wohnung nicht. Bitte schicken Sie ___(27)___ einen Techniker.\n" +
      "Ich habe die Nachbarn ___(28)___ informiert, damit sie wissen, was los ist.\n" +
      "Ich bin ___(29)___ Freitag den ganzen Tag zu Hause.\n" +
      "Ich hoffe auf eine ___(30)___ Antwort.\n" +
      "Mit freundlichen Grüßen\nMarion Keller",
    questions: [
      {
        id: "m2b1l5-q1",
        q: "Lücke (27): Welches Wort passt?",
        qAr: "الفراغ (27): أي كلمة مناسبة؟",
        options: ["sofort", "gestern", "vorgestern"],
        correct: 0,
        whyAr: "المعنى: يُرسَل فنيّ فوراً — sofort.",
      },
      {
        id: "m2b1l5-q2",
        q: "Lücke (28): Welches Wort passt?",
        qAr: "الفراغ (28): أي كلمة مناسبة؟",
        options: ["schon", "noch", "nie"],
        correct: 0,
        whyAr: "المعنى: أبلغت الجيران بالفعل — schon.",
      },
      {
        id: "m2b1l5-q3",
        q: "Lücke (29): Welches Wort passt?",
        qAr: "الفراغ (29): أي كلمة مناسبة؟",
        options: ["am", "im", "um"],
        correct: 0,
        whyAr: "التعبير الزمني الصحيح مع اليوم: am Freitag.",
      },
      {
        id: "m2b1l5-q4",
        q: "Lücke (30): Welches Wort passt?",
        qAr: "الفراغ (30): أي كلمة مناسبة؟",
        options: ["baldige", "gestrige", "vergangene"],
        correct: 0,
        whyAr: "المعنى: إجابة قريبة — baldige Antwort.",
      },
    ],
  },
];
