/**
 * الإنتاج الحر (ب1، docs/ALL-OPEN-ITEMS-AR.md §0.29 المرحلة 1 و§0.63).
 * تمرين إنتاجي واحد لكل درس من الدروس الـ54 المسجّلة. لا يُصحَّح آلياً ولا يدخل الدرجة.
 * النماذج الألمانية كُتبت للمراجعة الذاتية، ولم يراجعها مراجع ألماني بشري (يُذكر في §0.63).
 */
import type { Lesson, ProductionExercise } from "@/types/lesson";

type Row = [lessonId: string, task: string, modelAnswer: string, criteria: [string, string]];

const INSTRUCTION =
  "إنتاج حر: اكتب إجابتك بالألمانية أولاً، ثم اكشف النموذج وقارن. لا يُصحَّح آلياً ولا يُحتسب في الدرجة.";

const ROWS: Row[] = [
  ["a1-00", "Buchstabieren Sie Ihren Vornamen. Schreiben Sie danach einen Satz mit „Mein Name ist …“.", "Mein Name ist Lina: L-I-N-A.", ["كتبتَ الحروف بالترتيب الصحيح", "استعملتَ «Mein Name ist»"]],
  ["a1-01", "Stellen Sie sich vor: Wie heißen Sie, woher kommen Sie und wo wohnen Sie?", "Ich heiße Sami. Ich komme aus Tunesien und wohne in Tunis.", ["الفعل في الموضع الثاني", "تصريف heißen وkommen وwohnen مع ich صحيح"]],
  ["a1-01b", "Schreiben Sie eine Frage mit „Woher“ und eine mit „Wo“, und antworten Sie auf beide.", "Woher kommst du? – Ich komme aus Tunesien. Wo wohnst du? – Ich wohne in Tunis.", ["الفعل في الموضع الثاني في السؤال", "تصريف الفعل مع du صحيح"]],
  ["a1-02", "Beschreiben Sie Ihre Familie in drei Sätzen: Geschwister, Mutter und Alter.", "Ich habe zwei Geschwister. Meine Mutter heißt Fatma. Mein Bruder ist 15 Jahre alt.", ["استعملتَ haben مع الضمير الصحيح", "الصفة الملكية (mein/meine) مطابقة للاسم"]],
  ["a1-03", "Was essen und trinken Sie zum Frühstück? Schreiben Sie zwei Sätze.", "Zum Frühstück esse ich Brot und trinke einen Tee.", ["أدخلتَ الفعل في الموضع الثاني", "استعملتَ Akkusativ مع einen/eine"]],
  ["a1-04", "Beschreiben Sie Ihre Wohnung: Wie viele Zimmer gibt es und was steht in einem Zimmer?", "Meine Wohnung hat drei Zimmer. Im Zimmer steht ein großes Sofa.", ["استعملتَ haben للوصف", "استعملتَ الموقع (im/in) مع steht"]],
  ["a1-05", "Was machen Sie um 7 Uhr und danach? Verwenden Sie trennbare Verben.", "Um sieben Uhr stehe ich auf. Dann frühstücke ich und fahre zur Arbeit.", ["الجزء المنفصل من الفعل في آخر الجملة", "الفعل في الموضع الثاني بعد Dann"]],
  ["a1-06", "Was machen Sie am Wochenende? Schreiben Sie zwei Sätze mit „gern“.", "Am Wochenende spiele ich gern Fußball. Am Samstag lese ich gern ein Buch.", ["استعملتَ gern بعد الفعل", "الفعل في الموضع الثاني"]],
  ["a1-07", "Schreiben Sie eine Einkaufsliste mit drei Dingen und einen Satz mit „Ich möchte …“.", "Ich möchte Brot, Milch und Äpfel kaufen.", ["استعملتَ möchte مع المصدر في النهاية", "الأسماء بعد الفعل مكتوبة بحرف كبير"]],
  ["a1-08", "Was tragen Sie heute? Beschreiben Sie Ihre Kleidung mit einer Farbe.", "Heute trage ich eine blaue Jacke und schwarze Schuhe.", ["استعملتَ einen/eine مع الاسم في Akkusativ", "نهاية الصفة تطابق الاسم"]],
  ["a1-09", "Schreiben Sie einen Termin mit Wochentag und Uhrzeit.", "Am Montag um 10 Uhr habe ich einen Termin beim Arzt.", ["كتبتَ am مع اليوم وum مع الساعة", "الفعل في الموضع الثاني"]],
  ["a1-10", "Was sind Sie von Beruf? Wo arbeiten Sie? Schreiben Sie drei Sätze.", "Ich bin Lehrer. Ich arbeite in einer Schule. Ich arbeite von Montag bis Freitag.", ["استعملتَ sein للمهنة", "استعملتَ arbeiten مع in وvon … bis"]],
  ["a1-11", "Beschreiben Sie den Weg zum Bahnhof mit zwei Richtungsangaben.", "Gehen Sie geradeaus und dann links. Der Bahnhof ist rechts neben der Bank.", ["استعملتَ صيغة الأمر بـSie", "استعملتَ Richtungswörter (links/rechts/geradeaus)"]],
  ["a1-12", "Beschreiben Sie das Wetter heute und sagen Sie, welche Jahreszeit Sie am liebsten mögen.", "Heute ist es kalt. Die Sonne scheint. Am liebsten mag ich den Sommer.", ["استعملتَ es ist مع وصف الطقس", "كتبتَ Lieblingsjahreszeit مع der/die/das الصحيح"]],
  ["a1-13", "Stellen Sie sich in vier Sätzen vor: Name, Herkunft, Wohnort, Beruf oder Hobby.", "Ich heiße Sami und komme aus Tunesien. Ich wohne in Tunis und bin Student. Ich lerne gern Deutsch und spiele Fußball.", ["تنوّعت الجمل بين sein وhaben والأفعال المنتظمة", "الفعل في الموضع الثاني في كل جملة"]],
  ["a1-14", "Was haben Sie gestern gemacht? Schreiben Sie zwei Sätze im Perfekt.", "Gestern habe ich Deutsch gelernt. Ich bin um acht Uhr nach Hause gegangen.", ["استعملتَ haben أو sein مع Partizip II", "وضعتَ Partizip II في آخر الجملة"]],
  ["a1-14b", "Was machst du am Wochenende? Schreib zwei Sätze: einen mit wollen oder sollen, einen im Perfekt mit einem trennbaren Verb.", "Am Wochenende will ich ausschlafen. Gestern bin ich um sieben aufgestanden.", ["استعملتَ Perfekt مع المساعد الصحيح وPartizip II في آخر الجملة", "استعملتَ wollen أو sollen مع المصدر في آخر الجملة"]],
  ["a2-01", "Schreiben Sie drei Sätze über Ihren letzten Urlaub im Perfekt.", "Letzten Sommer bin ich nach Italien gefahren. Wir haben in einem kleinen Hotel gewohnt. Das Essen war sehr gut.", ["اخترتَ sein للحركة وhaben للباقي", "Partizip II صحيح"]],
  ["a2-02", "Beschreiben Sie Ihre Beschwerden und bitten Sie um einen Termin.", "Ich habe seit zwei Tagen Kopfschmerzen. Könnten Sie mir bitte einen Termin für morgen geben?", ["وصفتَ الأعراض بـhaben أو haben + Substantiv", "استعملتَ Könnten Sie … (höfliche Bitte)"]],
  ["a2-03", "Bestellen Sie höflich: Vorspeise und Hauptgericht, mit „Ich hätte gern …“.", "Ich hätte gern eine Suppe als Vorspeise und dann das Schnitzel mit Pommes.", ["استعملتَ hätte gern للطلب المهذب", "الترتيب بالعبارة als/dann صحيح"]],
  ["a2-04", "Antworten Sie auf eine Wohnungsanzeige: Interesse zeigen und nach der Miete fragen.", "Sehr geehrte Damen und Herren, ich interessiere mich für die Wohnung. Wie hoch ist die Miete?", ["استعملتَ sich interessieren für", "صغت سؤالاً بـWie hoch"]],
  ["a2-05", "Schreiben Sie eine kurze E-Mail: Sie können einen Termin nicht einhalten und schlagen einen neuen vor.", "Sehr geehrte Frau Schmidt, leider kann ich den Termin nicht einhalten. Könnten wir uns am Mittwoch treffen?", ["استعملتَ عبارة اعتذار مهذبة", "اقتراح موعد بصيغة Könnten wir"]],
  ["a2-06", "Was sehen oder lesen Sie gern? Schreiben Sie einen Satz mit „weil“.", "Ich sehe gern Nachrichten, weil ich mich über aktuelle Themen informieren möchte.", ["الفعل المتصرّف في آخر جملة weil", "استعملتَ sich informieren über"]],
  ["a2-07", "Schreiben Sie einen Satz über Sparen mit „um … zu“ und einen mit „wenn“.", "Ich spare jeden Monat Geld, um ein Auto zu kaufen. Wenn ich mehr verdiene, eröffne ich ein Sparkonto.", ["استعملتَ um … zu مع المصدر", "الفعل المتصرّف آخراً في جملة wenn"]],
  ["a2-08", "Wie kommen Sie zur Arbeit? Verwenden Sie „fahren“ und einen Satz mit „weil“.", "Ich fahre mit dem Bus zur Arbeit, weil das Auto kaputt ist.", ["استعملتَ mit dem مع وسيلة النقل", "الفعل المتصرّف في آخر جملة weil"]],
  ["a2-09", "Beschreiben Sie ein Fest: Was feiert man, wer kommt und was gibt es zu essen?", "Wir feiern das Fest des Fastenbrechens. Viele Freunde kommen zu uns. Wir essen Couscous und süßes Gebäck.", ["استعملتَ الفعل المتصرّف في الموضع الثاني", "أدخلتَ الصفة المطابقة لـGebäck (süßes)"]],
  ["a2-10", "Wie lernen Sie Deutsch am besten? Schreiben Sie drei Sätze mit „Ich finde …, weil …“.", "Ich finde Übungen am Computer gut, weil ich sie jederzeit machen kann.", ["استعملتَ Ich finde … gut", "الفعل المتصرّف في آخر جملة weil"]],
  ["a2-11", "Bitten Sie eine Firma um einen Reparaturtermin mit „Könnten Sie bitte …?“.", "Könnten Sie bitte einen Termin für die Reparatur meiner Waschmaschine vereinbaren?", ["استعملتَ Könnten Sie bitte", "المفعول في Akkusativ"]],
  ["a2-12", "Wie reagieren Sie, wenn ein Freund zu spät kommt? Verwenden Sie „würde“ und „hätte“.", "Ich würde nicht böse sein, aber ich hätte gern eine kurze Nachricht vorher.", ["استعملتَ würde مع المصدر أو sein", "استعملتَ hätte gern"]],
  ["a2-13", "Schreiben Sie vier Sätze über Ihren Alltag: einen Satz mit „weil“ und einen Perfektsatz.", "Ich arbeite viel, weil ich eine neue Wohnung brauche. Gestern habe ich einen Freund besucht. Am Wochenende koche ich gern für meine Familie. Nächsten Monat möchte ich einen Deutschkurs machen.", ["استعملتَ weil مع الفعل في آخر الجملة", "استعملتَ Perfekt بشكل صحيح"]],
  ["b1-01", "Schreiben Sie drei Sätze über Ihre Ausbildung oder Ihr Studium mit einer Begründung und einem Plan.", "Ich studiere Informatik, weil ich mich für Technik interessiere. Nach dem Abschluss möchte ich ein Praktikum machen.", ["استعملتَ weil وnach dem", "عبّرتَ عن خطة بصيغة würde أو möchte"]],
  ["b1-02", "Schreiben Sie drei Sätze über Vor- und Nachteile von Homeoffice mit „einerseits … andererseits“.", "Einerseits spart Homeoffice viel Zeit, andererseits fehlt der persönliche Kontakt zu den Kollegen.", ["استعملتَ einerseits … andererseits", "الفعل في الموضع الثاني بعد andererseits"]],
  ["b1-03", "Was kann man für den Klimaschutz tun? Schreiben Sie drei Vorschläge mit „man könnte“ und „man würde“.", "Man könnte öfter mit dem Fahrrad fahren. Man würde weniger Plastik verwenden.", ["استعملتَ man könnte / man würde", "الفعل المنتهي بالمصدر في نهاية الجملة"]],
  ["b1-04", "Schreiben Sie Ihre Meinung zu sozialen Medien: eine Meinung, ein Argument mit „weil“, ein Vorschlag mit „sollte“.", "Ich finde, soziale Medien sind wichtig, weil man schnell Informationen bekommt. Man sollte aber nicht zu viel Zeit online verbringen.", ["عبّرتَ عن رأي بـ«Ich finde»", "استعملتَ sollte مع المصدر"]],
  ["b1-05", "Geben Sie einem Freund drei Ratschläge für einen gesunden Alltag.", "Du solltest mehr Gemüse essen. Geh jeden Tag eine halbe Stunde spazieren. Schlaf genug.", ["استعملتَ sollte أو الأمر بـdu", "صيغة الأمر للفعل المنفصل والمنتظم صحيحة"]],
  ["b1-06", "Beschreiben Sie einen Film oder ein Buch: Handlung, Ihre Meinung und eine Empfehlung.", "Der Film handelt von einer jungen Frau, die ihre Heimat verlässt. Ich fand ihn sehr berührend, deshalb kann ich ihn empfehlen.", ["استعملتَ Relativsatz بـ«die»", "استعملتَ deshalb مع الفعل في الموضع الثاني"]],
  ["b1-07", "Was sollte die Regierung für junge Menschen tun? Schreiben Sie drei Sätze mit „sollte“ und Konjunktiv II.", "Die Regierung sollte mehr Wohnungen bauen. Sie müsste die Ausbildung verbessern.", ["استعملتَ sollte مع المصدر", "استعملتَ Konjunktiv II مثل müsste/wäre"]],
  ["b1-08", "Beschreiben Sie Vorteile und Nachteile eines Smartphones mit „zwar … aber“.", "Das Smartphone ist zwar praktisch, aber man ist oft abgelenkt.", ["استعملتَ zwar … aber", "الفعل في الموضع الثاني بعد zwar"]],
  ["b1-09", "Wie können Menschen sich ehrenamtlich engagieren? Schreiben Sie zwei Sätze mit „zu“ + Infinitiv.", "Man kann Zeit finden, um alten Menschen zu helfen. Viele Vereine suchen Helfer, um Kinder beim Lernen zu unterstützen.", ["استعملتَ um … zu مع المصدر", "وضعتَ zu قبل المصدر بشكل صحيح"]],
  ["b1-10", "Schreiben Sie drei Sätze über Ihre Pläne für die nächsten fünf Jahre mit „werden“.", "In fünf Jahren werde ich einen Abschluss haben. Ich werde wahrscheinlich in einer größeren Stadt wohnen.", ["استعملتَ werden + Infinitiv", "استعملتَ ظرف الزمن في بداية الجملة"]],
  ["b1-11", "Schreiben Sie einen kurzen Brief an eine Firma: Bitte, Grund mit „weil“ und eine Frage.", "Sehr geehrte Damen und Herren, ich würde gern ein Praktikum bei Ihnen machen, weil ich mein Studium ergänzen möchte. Könnten Sie mir Informationen schicken?", ["استعملتَ تحية وصيغة رسمية", "استعملتَ weil وKönnten Sie"]],
  ["b1-12", "Schreiben Sie drei Sätze über Ihre Ziele mit „um … zu“ und „damit“.", "Ich lerne Deutsch, um in Deutschland zu arbeiten. Ich spare Geld, damit ich reisen kann.", ["استعملتَ um … zu للهدف", "استعملتَ damit مع الفعل المتصرّف في آخر الجملة"]],
  ["b2-01", "Fassen Sie einen Forschungsbefund in drei Sätzen zusammen, mit Passiv und einem Nebensatz.", "In der Studie wurde untersucht, wie Schlaf das Gedächtnis beeinflusst. Die Ergebnisse wurden veröffentlicht, obwohl die Stichprobe klein war.", ["استعملتَ Passiv بـwurde/wurden + Partizip II", "استعملتَ obwohl مع الفعل في آخر الجملة"]],
  ["b2-02", "Schreiben Sie drei Sätze über einen Wirtschaftstrend mit „wegen“ + Genitiv.", "Wegen der steigenden Preise sparen viele Haushalte mehr.", ["استعملتَ wegen مع Genitiv", "الفعل في الموضع الثاني بعد الجملة الظرفية"]],
  ["b2-03", "Erklären Sie eine Regel im Mietrecht mit einem Relativsatz und einem Konjunktiv II.", "Der Vermieter, der die Kaution verlangt, muss sie nach dem Auszug zurückgeben. Wenn der Mieter nicht zahlen würde, könnte der Vermieter kündigen.", ["استعملتَ Relativsatz بالحالة الصحيحة", "استعملتَ Konjunktiv II مع würde أو könnte"]],
  ["b2-04", "Beschreiben Sie die Hauptfigur eines Romans mit einem Partizip als Attribut.", "Die von Armut geprägte Hauptfigur kämpft um ihre Zukunft.", ["استعملتَ Partizip II كصفة قبل الاسم", "نهاية الصفة تطابق الاسم"]],
  ["b2-05", "Beschreiben Sie, wie man in einem Streit ruhig bleiben kann, mit „indem“ und einem Konjunktiv II.", "Man kann ruhig bleiben, indem man zuerst zuhört. Man könnte auch eine Pause vorschlagen.", ["استعملتَ indem مع الفعل في آخر الجملة", "استعملتَ könnte/sollte بصيغة مهذبة"]],
  ["b2-06", "Schreiben Sie drei Sätze für ein Bewerbungsgespräch mit einem Relativsatz.", "Meine größte Stärke ist die Teamarbeit, die ich in mehreren Projekten entwickelt habe. Mein Ziel ist es, Verantwortung zu übernehmen.", ["استعملتَ Relativsatz مع الفعل في آخره", "استعملتَ es ist … zu + Infinitiv"]],
  ["b2-07", "Schreiben Sie drei Sätze über Technik und Lebensqualität mit „zwar … jedoch“ und einer fremden Meinung im Konjunktiv I.", "Technik macht das Leben zwar bequemer, jedoch verliert man manchmal die Geduld. Ein Experte meint, er sei nicht sicher.", ["استعملتَ zwar … jedoch", "استعملتَ Konjunktiv I مثل sei"]],
  ["b2-08", "Erklären Sie in drei Sätzen, warum Sie eine Fremdsprache lernen, mit „sowohl … als auch“.", "Ich lerne Deutsch, sowohl für meine Arbeit als auch für meine Reisen.", ["استعملتَ sowohl … als auch", "تطابق الجمل المتوازية في البنية"]],
  ["b2-09", "Schreiben Sie einen Satz im Passiv über einen Bewerbungsprozess und einen Satz mit „nachdem“.", "Die Bewerbungen werden von der Personalabteilung geprüft. Nachdem die Unterlagen gesichtet wurden, werden die Kandidaten eingeladen.", ["استعملتَ Passiv Präsens", "استعملتَ nachdem مع Plusquamperfekt أو Perfekt"]],
  ["b2-10", "Schreiben Sie drei Sätze über Studienbedingungen mit „je … desto“.", "Je besser man Deutsch spricht, desto leichter fällt das Studium.", ["استعملتَ je … desto مع المقارنة", "الصفة المقارنة صحيحة"]],
  ["b2-11", "Schreiben Sie zwei Sätze mit dem doppelten Infinitiv, zum Beispiel „habe … gehen müssen“.", "Ich habe gestern früh gehen müssen. Ich habe meine Schwester nicht warten lassen.", ["استعملتَ الفعل المساعد haben مع doppelten Infinitiv", "وضعتَ الأفعال بالترتيب الصحيح"]],
  ["b2-12", "Beschreiben Sie eine geplante Weiterbildung mit Konjunktiv II oder Passiv.", "Ich würde gern einen Kurs für Projektmanagement besuchen. Dieser Kurs wird von der Firma bezahlt.", ["استعملتَ würde مع المصدر", "استعملتَ Passiv بـwird + Partizip II"]],
  ["b2-13", "Schreiben Sie drei Sätze über Vorteile und Risiken von KI mit „einerseits … andererseits“ und einem Passiv.", "Einerseits können Routineaufgaben schneller von Maschinen erledigt werden. Andererseits müssen persönliche Daten gut geschützt werden.", ["استعملتَ einerseits … andererseits", "استعملتَ Passiv مع müssen وwerden"]],
];

const byId = new Map<string, ProductionExercise>();
for (const [lessonId, task, modelAnswer, criteria] of ROWS) {
  byId.set(lessonId, {
    id: `prod-${lessonId}`,
    type: "production",
    instructionAr: INSTRUCTION,
    explanation: "",
    errorType: "grammar",
    task,
    modelAnswer,
    criteria: [...criteria],
  });
}

/** التمرين الإنتاجي المعتمد لكل درس (مفتاحه معرّف الدرس) */
export const PRODUCTION_TASKS: ReadonlyMap<string, ProductionExercise> = byId;

/**
 * يُضيف التمرين الإنتاجي إلى بنك الدرس، ويحذف أي تمرين إنتاجي سابق (حتى لا يتكرر).
 * لا يمسّ أي تمرين آخر في البنك.
 */
export function withProductionTask(lesson: Lesson): Lesson {
  const task = PRODUCTION_TASKS.get(lesson.id);
  if (!task || !lesson.practiceBank) return lesson;
  const rest = lesson.practiceBank.filter((e) => e.type !== "production");
  return { ...lesson, practiceBank: [...rest, task] };
}
