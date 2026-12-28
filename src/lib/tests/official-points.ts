/**
 * ═══════════════════════════════════════════════════════════
 *  النقاط الرسمية للامتحانات — تصريح صريح بدل «نسبة فقط»
 *
 *  العطب المقيس (تدقيق داخلي): شاشة النتيجة كانت تعرض
 *  «{صحيح} من {مجموع} ({نسبة}%)» ثم سطراً عاماً «نسب تدريبية وليست درجة
 *  رسمية» — بلا أي صلة بالنموذج الرسمي: لا تحويل نقاط (15 سؤال استماع في A1
 *  = 25 نقطة ⇒ ≈1.67 للسؤال الواحد)، ولا ذكر لحدّ النجاح الرسمي (60 من 100)
 *  ولا لشروط النجاح الإضافية. هذا الملف يصرّح بالنموذج الرسمي لكل مستوى
 *  ويحوّل نتيجتنا إليه **تحويلاً معلَناً**:
 *   · عدد أسئلتنا = العدد الرسمي ⇒ تحويل **دقيق** (وتُعرض قيمة السؤال الواحد).
 *   · عدد أسئلتنا أقل ⇒ تحويل **تناسبي** مع تنبيه صريح بالفرق — فلا يُفهم أن
 *     «20 من 25» تنبؤ بالنتيجة الرسمية.
 *
 *  المصادر الرسمية (Goethe-Institut):
 *   · نتائج A1: https://www.goethe.de/de/spr/prf/pes/pas1.html
 *   · إجراءات A1 (الإصدار 1 سبتمبر 2025): https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf
 *   · نتائج A2: https://goethe.de/en/m/spr/kup/prf/ogf/paa2.html
 *   · تحقّق في هذه المراجعة: A1 من الصفحة والإجراءات كاملة؛ عتبات A2 من مقتطف الصفحة في البحث (لم تُفتح كاملة).
 *   · **متحقق:** عدد أسئلة A2 (20 لكل من القراءة والاستماع × 1.25) من صفحة Prüfungsziele A2
 *     ونموذج Goethe A2 (goethe.de). عدد أسئلة B1 الاستماع (30) من كتيّب Goethe المنقول (مصدر ثانوي).
 *   · **غير متحقق بعد:** ما يخص B2، وتوزيع دقائق B1 على أجزائه.
 *   · **A1 (Start Deutsch 1)**: 100 نقطة · النجاح 60 من 100 · كل جزء 25 نقطة
 *     (الكتابي 75 = استماع + قراءة + كتابة، والتحدث 25) · **استماع 15 سؤالاً
 *     (15 × 1.66 = 25)** وقراءة 15 سؤالاً · **غير وحداتي**: المجموع هو الفيصل
 *     ولا عتبة لكل جزء (والأجزاء الأربعة تُقدَّم كلها).
 *   · **A2 (Goethe-Zertifikat A2)**: 100 نقطة · النجاح 60 **+** عتبتان
 *     إلزاميتان: 45 من 75 كتابيًّا و15 من 25 شفويًّا · قراءة/استماع 20 سؤالاً
 *     × 1.25 = 25 · كتابة وتحدث بالمعايير · غير وحداتي.
 *   · **B1 / B2**: امتحان **وحداتي**؛ كل مكوّن 100 نقطة والنجاح 60 فيه،
 *     ولا يعوّض مكوّنٌ مكوّناً (B2: استماع 30 سؤالاً وقراءة 30 سؤالاً —
 *     وهو عدد أسئلتنا نفسها ⇒ تحويل دقيق).
 *
 *  **B1** (Durchführungsbestimmungen B1، Stand 1 Sep 2025، من مقتطف المصدر لا من الملف كاملاً): 30 سؤالاً
 *  لكل من الاستماع والقراءة، والتحويل إلى 100 بجدول رسمي (30 ⇒ 100، 29 ⇒ 97،
 *  …، 18 ⇒ 60). وهذا الجدول هو نفسه ما يُحسب بـ round(k × 100 / 30) — مُختبر
 *  لكل القيم الواحدة والثلاثين في `official-points.test.ts`.
 * ═══════════════════════════════════════════════════════════
 */

export type OfficialLevel = "A1" | "A2" | "B1" | "B2";

export type ExamModuleKey = "hoeren" | "lesen" | "schreiben" | "sprechen";

export interface OfficialModuleSpec {
  /** سقف نقاط المكوّن في النموذج الرسمي */
  max: number;
  /** هل يُقاس المكوّن بأسئلة موضوعية عندنا (استماع/قراءة)؟ */
  itemsBased: boolean;
  /** عدد أسئلة المكوّن في النموذج الرسمي — يغيب حين لا يجزم المصدر */
  officialItems?: number;
}

export interface OfficialExamModel {
  /** وحداتي: يُنجح كل مكوّن وحده (B1/B2) — غير وحداتي: المجموع (A1/A2) */
  modular: boolean;
  /** سقف المجموع الرسمي */
  total: number;
  /** حدّ النجاح الرسمي */
  pass: number;
  /** قاعدة النجاح تُعرض للمتعلم */
  passRuleAr: string;
  /** عتبات إلزامية إضافية (A2) */
  hurdlesAr: readonly string[];
  modules: Record<ExamModuleKey, OfficialModuleSpec>;
}

export const OFFICIAL_MODELS: Record<OfficialLevel, OfficialExamModel> = {
  A1: {
    modular: false,
    total: 100,
    pass: 60,
    passRuleAr: "النجاح الرسمي: 60 من 100 في المجموع (الكتابي 75 + التحدث 25).",
    hurdlesAr: [
      "الأجزاء الأربعة تُقدَّم كلها — ولا عتبة لكل جزء على حدة.",
      "35 على الأقل من 75 في الكتابي (استماع + قراءة + كتابة)؛ دونها لا يُنصح بالتحدث.",
    ],
    modules: {
      hoeren: { max: 25, itemsBased: true, officialItems: 15 },
      lesen: { max: 25, itemsBased: true, officialItems: 15 },
      schreiben: { max: 25, itemsBased: false },
      sprechen: { max: 25, itemsBased: false },
    },
  },
  A2: {
    modular: false,
    total: 100,
    pass: 60,
    passRuleAr: "النجاح الرسمي: 60 من 100 في المجموع، مع عتبتين إلزاميتين:",
    hurdlesAr: [
      "45 من 75 في الكتابي (قراءة + استماع + كتابة)",
      "15 من 25 في التحدث",
    ],
    modules: {
      hoeren: { max: 25, itemsBased: true, officialItems: 20 },
      lesen: { max: 25, itemsBased: true, officialItems: 20 },
      schreiben: { max: 25, itemsBased: false },
      sprechen: { max: 25, itemsBased: false },
    },
  },
  B1: {
    modular: true,
    total: 100,
    pass: 60,
    passRuleAr: "النجاح الرسمي: امتحان وحداتي — 60 من 100 في كل مكوّن على حدة.",
    hurdlesAr: ["لا يعوّض مكوّنٌ مكوّناً: لكل مكوّن شهادة منفصلة."],
    modules: {
      hoeren: { max: 100, itemsBased: true, officialItems: 30 },
      lesen: { max: 100, itemsBased: true, officialItems: 30 },
      schreiben: { max: 100, itemsBased: false },
      sprechen: { max: 100, itemsBased: false },
    },
  },
  B2: {
    modular: true,
    total: 100,
    pass: 60,
    passRuleAr: "النجاح الرسمي: امتحان وحداتي — 60 من 100 في كل مكوّن على حدة.",
    hurdlesAr: ["لا يعوّض مكوّنٌ مكوّناً: لكل مكوّن شهادة منفصلة."],
    modules: {
      hoeren: { max: 100, itemsBased: true, officialItems: 30 },
      lesen: { max: 100, itemsBased: true, officialItems: 30 },
      schreiben: { max: 100, itemsBased: false },
      sprechen: { max: 100, itemsBased: false },
    },
  },
};

/** نتيجة تحويل مكوّن إلى النقاط الرسمية */
export interface OfficialConversion {
  /** النقاط المحوَّلة في النموذج الرسمي (منزلة عشرية واحدة) */
  points: number;
  /** سقف المكوّن الرسمي */
  max: number;
  /** تحويل دقيق: عدد أسئلتنا = العدد الرسمي */
  exact: boolean;
  /** قيمة السؤال الواحد (تُعرض فقط عند التحويل الدقيق) */
  perItem?: number;
  /** تنبيه الفرق في عدد الأسئلة — يُعرض مع التحويل التناسبي */
  noteAr?: string;
}

/**
 * تحويل نتيجة مكوّن موضوعي (استماع/قراءة) إلى النقاط الرسمية.
 * تعيد `null` للمكوّنات المقيَّمة بمعايير (كتابة/تحدث) وللمجموع الصفري —
 * فلا تُعرض نقطة رسمية لمكوّن لا نقيسه بأسئلة.
 */
export function officialModulePoints(
  level: OfficialLevel,
  key: ExamModuleKey,
  score: { correct: number; total: number },
): OfficialConversion | null {
  const spec = OFFICIAL_MODELS[level].modules[key];
  if (!spec.itemsBased || score.total <= 0) return null;

  const exact = spec.officialItems !== undefined && score.total === spec.officialItems;
  // B1/B2 (وحداتي من 100): التحويل الرسمي بجدول مقرّب إلى عدد صحيح، وهو round(k×100/30).
  // بقية المستويات تُحسب كما هي (A2: ×1.25 دقيقة عند 20 سؤالاً).
  const isHundredScale = spec.max === 100;
  const points =
    exact && isHundredScale
      ? Math.round((spec.max * score.correct) / (spec.officialItems as number))
      : Math.round(((spec.max * score.correct) / score.total) * 10) / 10;
  const perItem = exact
    ? Math.round((spec.max / (spec.officialItems as number)) * 100) / 100
    : undefined;

  let noteAr: string | undefined;
  if (!exact) {
    noteAr =
      spec.officialItems !== undefined
        ? `عدد أسئلتنا ${score.total} مقابل ${spec.officialItems} في النموذج الرسمي — النقاط محوَّلة تناسبيّاً.`
        : "عدد أسئلة النموذج الرسمي يختلف عن عدد أسئلتنا — النقاط محوَّلة تناسبيّاً (نموذج تدريبي مبسَّط).";
  }

  return { points, max: spec.max, exact, perItem, noteAr };
}

/** سطر أمانة ثابت أسفل شاشة النتيجة */
export const HONESTY_NOTE_AR =
  "محاكاة تدريبية لا امتحان رسمي: حيث يقلّ عدد أسئلتنا عن النموذج الرسمي فالنقاط محوَّلة تناسبيّاً، والنتيجة الرسمية تُحدَّد في الامتحان وحده.";
