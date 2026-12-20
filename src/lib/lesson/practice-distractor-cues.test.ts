/**
 * حارس الاستبعاد بالحذف في تمارين الاختيار (ب3، docs/ALL-OPEN-ITEMS-AR.md §0.29 المرحلة 2).
 *
 * القياس السطحي على كل تمارين multiple-choice في `practiceBank` عبر الدروس:
 *  - «الأطول»: الخيار الصحيح هو الأطول بلا تعادل. يُقاس كنسبة من كل التمارين.
 *  - «الصدى»: الخيار الصحيح وحده يشترك في كلمة مع نص السؤال (بعد حذف أدوات الربط والضمائر
 *    والأدوات الشائعة). هذا استبعاد بالحذف بلا فهم، ويُحصى عدده.
 *
 * الحارس لا يدّعي إصلاح الحالات القائمة: هذه قائمة معروفة (docs/audit/practice-echo-2026-12.md)
 * تنتظر إعادة صياغة بمراجعة ألمانية. يفشل الاختبار إن زاد عددها، فلا يتسع الخلل بصمت.
 */
import { describe, expect, it } from "vitest";

import { LESSONS } from "@/data/lessons";

const STOPWORDS = new Set([
  "der", "die", "das", "den", "dem", "des", "dessen", "deren", "ein", "eine", "einen", "einem", "einer",
  "und", "oder", "aber", "ist", "sind", "bin", "bist", "sein", "hat", "haben", "habe", "wird", "werden",
  "nicht", "kein", "keine", "mit", "von", "vom", "für", "auf", "aus", "bei", "nach", "zum", "zur", "wie",
  "was", "wer", "wo", "wann", "warum", "ich", "sie", "er", "es", "wir", "ihr", "mich", "dich", "mir", "dir",
  "man", "mein", "meine", "dein", "sein", "ihre", "unser", "bitte", "dass", "dort", "hier", "sehr", "auch",
  "noch", "schon", "nur", "mal", "gern", "gerne", "kann", "können", "muss", "müssen", "will", "soll",
]);

function contentWords(s: string): Set<string> {
  const words = s
    .toLowerCase()
    .split(/[^a-zäöüß]+/i)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  return new Set(words);
}

type Mcq = { id: string; questionDe: string; options: string[]; correctIndex: number };

function mcqBank(): { lessonId: string; ex: Mcq }[] {
  const out: { lessonId: string; ex: Mcq }[] = [];
  for (const lesson of LESSONS) {
    for (const e of (lesson.practiceBank ?? []) as unknown as Array<Record<string, unknown>>) {
      if (e.type !== "multiple-choice") continue;
      const ex = e as unknown as Mcq;
      if (!ex.options || ex.options.length < 2) continue;
      out.push({ lessonId: lesson.id, ex });
    }
  }
  return out;
}

/** الخيار الصحيح وحده يشترك في كلمة محتوى مع السؤال */
function isEchoOnly(ex: Mcq): boolean {
  const q = contentWords(ex.questionDe ?? "");
  const hits = ex.options.map((o) => [...contentWords(o)].filter((w) => q.has(w)).length);
  const top = Math.max(...hits);
  return top > 0 && hits[ex.correctIndex] === top && hits.filter((h) => h === top).length === 1;
}

describe("ب3: قياس الاستبعاد بالحذف في تمارين الاختيار", () => {
  const bank = mcqBank();

  it("يوجد تمارين اختيار كافية للقياس، من دروس عدة", () => {
    expect(bank.length).toBeGreaterThanOrEqual(200);
    expect(new Set(bank.map((b) => b.lessonId)).size).toBeGreaterThanOrEqual(50);
  });

  it("الخيار الصحيح ليس الأطول بلا تعادل في أكثر من 25% من التمارين", () => {
    const uniqueLongest = bank.filter(({ ex }) => {
      const lens = ex.options.map((o) => o.length);
      const max = Math.max(...lens);
      return lens[ex.correctIndex] === max && lens.filter((l) => l === max).length === 1;
    }).length;
    expect(uniqueLongest / bank.length).toBeLessThanOrEqual(0.25);
  });

  it("تمارين «الصدى» المتبقية معروفة وموثقة، ولا تزيد عنها", () => {
    const echoes = bank.filter(({ ex }) => isEchoOnly(ex)).map(({ lessonId, ex }) => `${lessonId}/${ex.id}`);
    // حالتان متبقيتان بقرار تعليمي موثق في docs/audit/practice-echo-2026-12.md:
    //  - a2-01/e9: الجملة في السؤال هي المثال الذي تشرحه الخيارات.
    //  - a2-03/e16: السؤال يسمّي التركيب المستهدف، وتغييره يجعل «möchte» إجابة صحيحة أيضاً.
    expect(echoes.sort()).toEqual(["a2-01/e9", "a2-03/e16"]);
  });
});
