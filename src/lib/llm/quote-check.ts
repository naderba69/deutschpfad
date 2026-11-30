/**
 * فحص الاقتباسات لمصحح الكتابة (G-03) — فحص آلي جزئي، لا يقيس جودة التصحيح.
 *
 * الفكرة: المصحح يكتب في «الأخطاء» سطراً بصيغة «الجزء الأصلي ← التصحيح».
 * الجزء الأصلي يجب أن يكون موجوداً حرفياً في نص المتعلم. إن لم يكن، فالمصحح
 * نسب للمتعلم كلاماً لم يكتبه.
 *
 * ما لا يفعله: لا يتحقق من أن التصحيح نفسه صحيح، ولا يكشف الأخطاء الفائتة.
 */

export interface QuoteCheckResult {
  /** عدد الأجزاء المقتبسة التي استُخرجت من ردّ المصحح */
  total: number;
  /** الأجزاء التي لا توجد حرفياً في نص المتعلم */
  missing: string[];
  /** true إذا لم يُختلق أي اقتباس (لا يعني أن التصحيح صحيح) */
  ok: boolean;
}

/** توحيد المسافات وعلامات الاقتباس والتفاف الأطراف، دون تغيير الحروف */
function normalize(s: string): string {
  return s
    .replace(/[\u2018\u2019\u201B\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F\u2033]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/** يستخرج الجزء الأصلي من كل سطر فيه «←» */
export function extractCorrectorQuotes(output: string): string[] {
  const quotes: string[] = [];
  for (const rawLine of output.split(/\r?\n/)) {
    const arrow = rawLine.indexOf("←");
    if (arrow === -1) continue;
    let part = rawLine.slice(0, arrow);
    // إزالة التعداد والنقاط والأقواس الافتتاحية في بداية السطر
    part = part.replace(/^[\s\-•*\d.)(]+/, "");
    // إزالة علامات الاقتباس العربية والإنجليزية المحيطة
    part = part.replace(/^[«"'„“]+/, "").replace(/[»"'”“]+\s*$/, "");
    const cleaned = normalize(part);
    if (cleaned.length > 0) quotes.push(cleaned);
  }
  return quotes;
}

/** يتحقق أن كل جزء مقتبس موجود حرفياً (بعد توحيد المسافات) في نص المتعلم */
export function checkCorrectorQuotes(learnerText: string, correctorOutput: string): QuoteCheckResult {
  const source = normalize(learnerText);
  const quotes = extractCorrectorQuotes(correctorOutput);
  const missing = quotes.filter((q) => !source.includes(q));
  return { total: quotes.length, missing, ok: missing.length === 0 };
}
