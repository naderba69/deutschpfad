/**
 * ب4 — توجيه نطق عربي للأصوات الألمانية الصعبة في بطاقات المفردات:
 * ü، ö، eu/äu، ei، و ch (ich-Laut / ach-Laut).
 *
 * القواعد مأخوذة من مرجعين:
 *  - Duden (Die Grammatik) كما تنقلها مصادر تعليمية تستشهد به:
 *    ach-Laut [x] بعد a وo وu وau؛ ich-Laut [ç] بعد e وi وä وö وü وei وeu وäu
 *    وبعد l وn وr، وفي لاحقة -chen.
 *  - Goethe-Institut (GER A2، Wortschatz und Aussprache): ich-Laut في -chen وفي
 *    ch- بداية الكلمة قبل الحروف الأمامية، وch في -chs تُنطق [ks].
 *
 * الحدود المعلنة (لا تُخمَّن هنا):
 *  - لا تُعطى توجيهات لـ ch في أول الكلمة (Chef وChemie وChor) ولا لـ chs ولا لـ sch،
 *    لأن نطقها يتوقف على أصل الكلمة وليس على الحرف الذي قبلها.
 *  - الكلمات المنتهية بـ -chen بعد صائت خلفي (rauchen مقابل Frauchen) تُتخطّى.
 *  - Euro يُنطق بصائت مفرد لا بمزدوج؛ تُتخطّى.
 *  - الموضع الدقيق للنبر والطول لا يُستنتج من النص؛ التوجيه يصف الصوت فقط.
 *  - -ig في آخر الكلمة تُنطق [ç] (König، richtig) فتُعامَل كـ ich-Laut؛ أما -ige/-igen
 *    فتُنطق بـ[g] فلا تُعطى هنا. (في الجنوب الألماني والنمسا قد تُنطق [ɪk]؛ لا يُعمَّم ذلك.)
 *    مصدر القاعدة: GfdS (gfds.de/ig): -ig في آخر الكلمة [ç] في الألمانية المعيارية.
 *  - -steig (Bahnsteig) تُنطق نهايتها [k] (Duden/DWDS: [ˈbaːnʃtaɪ̯k]) فلا تُعامَل كـ -ig.
 *  - eu في Museum وFriseur وIngenieur ليست المزدوجة [ɔʏ̯] بل مقطع طويل ([uː]/[øː])
 *    كما في Duden/Wiktionary: Museum [muˈzeːʊm]، Friseur [fʁiˈzøːɐ̯]؛ تُتخطّى هذه الكلمات.
 */

export type GermanSoundKey = "ü" | "ö" | "eu" | "ei" | "ich" | "ach";

export interface GermanSoundHint {
  sound: GermanSoundKey;
  /** الرمز الصوتي الدولي للصوت المقصود */
  ipa: string;
  /** وصف عربي قصير للنطق */
  ar: string;
}

const HINT_BY_SOUND: Record<GermanSoundKey, Omit<GermanSoundHint, "sound">> = {
  ü: {
    ipa: "[y] / [ʏ]",
    ar: "قُل «إي» بلسان مرتفع ثم دوّر الشفتين كأنك تقول «و»؛ لا تقلها «يو».",
  },
  ö: {
    ipa: "[ø] / [œ]",
    ar: "قُل «إي» (موضع e) ودوّر الشفتين كأنك تقول «أو»؛ لا تقلها «أو» مفردة.",
  },
  eu: {
    ipa: "[ɔʏ̯]",
    ar: "مزدوجة «أُوي»: ابدأ بـ«أو» ثم انزلق إلى «ي» (neu = نُوي).",
  },
  ei: {
    ipa: "[aɪ̯]",
    ar: "مزدوجة «آي» (Zeit = تسايت)؛ ليست «إي» ولا «أي» قصيرة.",
  },
  ich: {
    ipa: "[ç]",
    ar: "احتكاك خفيف بمقدّمة اللسان نحو الحنك، لا شين ولا كاف (ich، Milch).",
  },
  ach: {
    ipa: "[x]",
    ar: "خاء ألمانية خلفية احتكاكية، لا كاف ولا شين (Buch، Nacht).",
  },
};

/** كلمات معروفة يخالف نطقها القاعدة الحرفية؛ تُتخطّى كلها. */
const SKIP_WORDS = new Set(["euro"]);

/** كلمات اقتراض تُنطق فيها eu طويلةً ([uː]/[øː]) لا مزدوجةً؛ تُتخطّى eu فيها فقط. */
const EU_LOAN_PREFIXES = ["museum", "friseur", "ingenieur"];

/**
 * بادئات مركّبة تُقرأ فيها ch صوتاً ach-Laut مع st بعدها (Buch + Stabe)، لا [ks].
 * قاعدة chs العامة تُطبَّق على الكلمات الأخرى (Wachs، Lachs، sechs).
 */
const CHS_IS_COMPOUND_PREFIXES = ["buchst"];

/** الكلمات التي تحوي ch في موضع لا يصلح للتعميم (أصل يوناني/لاتيني أو chs). */
function isChAmbiguous(word: string, index: number): boolean {
  // ch في أول الكلمة: Chef/Chemie/Chor/Charakter
  if (index === 0) return true;
  // ch متبوعة بـ s: chs تُنطق [ks] إلا في مركّب Buch+st
  if (word[index + 2] === "s" && !CHS_IS_COMPOUND_PREFIXES.some((p) => word.startsWith(p))) return true;
  // sch: ch هنا جزء من [ʃ]
  if (word[index - 1] === "s") return true;
  return false;
}

function chSoundAt(word: string, index: number): GermanSoundKey | null {
  if (isChAmbiguous(word, index)) return null;
  // لاحقة -chen: ich-Laut بعد الصوائت الأمامية؛ بعد الخلفية تُتخطّى (rauchen/Frauchen)
  if (word.slice(index) === "chen") {
    const before = word.slice(0, index);
    if (/(a|o|u|au)$/.test(before)) return null;
    return "ich";
  }
  const before = word.slice(0, index);
  // المزدوجات أولاً: eu/äu تنتهي بـ u فتُخلط بالصائت الخلفي لو فُحصت الحروف المفردة أولاً
  if (/(ei|eu|äu)$/.test(before)) return "ich";
  if (/au$/.test(before) || /[aou]$/.test(before)) return "ach";
  if (/[aeiouäöüy]$/.test(before)) return "ich";
  if (/[lnr]$/.test(before)) return "ich";
  return null;
}

/**
 * يعيد توجيهات النطق لكل صوت صعب يرد في الكلمة (بلا تكرار).
 * الإدخال يمكن أن يكون كلمة أو عبارة قصيرة؛ تُحلَّل كل كلمة على حدة.
 */
export function getGermanSoundHints(text: string): GermanSoundHint[] {
  const found = new Set<GermanSoundKey>();
  const words = text
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter(Boolean);

  for (const word of words) {
    if (SKIP_WORDS.has(word)) continue;
    if (word.includes("ü")) found.add("ü");
    if (word.includes("ö")) found.add("ö");
    const isEuLoan = EU_LOAN_PREFIXES.some((p) => word.startsWith(p));
    if (word.includes("äu") || (word.includes("eu") && !isEuLoan)) found.add("eu");
    if (word.includes("ei")) found.add("ei");

    let i = word.indexOf("ch");
    while (i !== -1) {
      const sound = chSoundAt(word, i);
      if (sound) found.add(sound);
      i = word.indexOf("ch", i + 1);
    }

    // -ig في آخر الكلمة تُنطق [ç] (König، richtig، billig) فتُعامَل كـ ich-Laut.
    // -ige وإن كانت -igen لا تنتهي بـ ig فتبقى [g] فلا تُعطى هنا.
    // -steig (Bahnsteig) تُنطق نهايتها [k]؛ لذا تُستثنى.
    if (word.length > 2 && word.endsWith("ig") && !word.endsWith("steig")) found.add("ich");
  }

  const order: GermanSoundKey[] = ["ü", "ö", "eu", "ei", "ich", "ach"];
  return order
    .filter((s) => found.has(s))
    .map((sound) => ({sound, ...HINT_BY_SOUND[sound]}));
}
