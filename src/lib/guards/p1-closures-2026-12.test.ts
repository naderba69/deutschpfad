/**
 * حارس إغلاقات دفعة P1 (docs/ALL-OPEN-ITEMS-AR.md، §0.27):
 *  - س43: لا يوجد مدخل مكرر في مفردات A2، ومدخل وحدة a2-05 (`der Termin`) غير مكرر في a2-06.
 *  - س61: موضع الإجابة الصحيحة في بنك القراءة موزَّع (الحارس التفصيلي: answer-position.test.ts).
 *  - س214: صف خلاصة مرجعي؛ البنود التي يذكرها موجودة صفوفاً مستقلة في §3.
 *  - A18: خطة التنفيذ الموحدة (Dropbox: /pfad/خطة_التنفيذ_الموحدة_DeutschPfad.pdf) تطابق §3 في الأعداد:
 *    P0 3، P1 36، P2 93، P3 173، المجموع 305.
 * كل فحص يقرأ البيانات أو الوثيقة الفعلية، فيفشل إن عادت المشكلة.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import path from "path";

import { A2_VOCAB } from "@/data/vocabulary/a2";
import { READING_LIBRARY } from "@/data/reading/library";

const REGISTER = path.join(process.cwd(), "docs", "ALL-OPEN-ITEMS-AR.md");

/** صفوف جدول §3 حسب الأولوية. */
function section3Rows(): Record<string, string[]> {
  const lines = readFileSync(REGISTER, "utf8").split("\n");
  const out: Record<string, string[]> = { P0: [], P1: [], P2: [], P3: [] };
  let current: string | null = null;
  for (const line of lines) {
    if (line.startsWith("## 4.")) break;
    const head = /^### 3\.(P[0-3])\b/.exec(line);
    if (head) {
      current = head[1];
      continue;
    }
    if (line.startsWith("## ")) {
      current = null;
      continue;
    }
    if (current && line.startsWith("| ")) {
      const id = line.split("|")[1]?.trim() ?? "";
      if (!id || id === "المعرّف" || /^-+$/.test(id)) continue;
      out[current].push(id);
    }
  }
  return out;
}

describe("س43: لا تكرار في مفردات A2", () => {
  it("لا يتكرر أي مدخل `de` عبر وحدات A2", () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const [unit, entries] of Object.entries(A2_VOCAB)) {
      for (const e of entries) {
        const prev = seen.get(e.de);
        if (prev && prev !== unit) dups.push(`${e.de} (${prev} / ${unit})`);
        seen.set(e.de, unit);
      }
    }
    expect(dups).toEqual([]);
  });

  it("`der Termin` في a2-05 فقط، ولا يظهر في a2-06 (الأسطر 134–138 المذكورة في البند)", () => {
    const a205 = (A2_VOCAB["a2-05"] ?? []).map((e) => e.de);
    const a206 = (A2_VOCAB["a2-06"] ?? []).map((e) => e.de);
    expect(a205).toContain("der Termin");
    expect(a206).not.toContain("der Termin");
    expect(a206.slice(0, 5)).toEqual([
      "das Fernsehen",
      "die Zeitung",
      "das Internet",
      "das Radio",
      "die Nachricht (Pl.: Nachrichten)",
    ]);
  });
});

describe("س61: موضع الإجابة الصحيحة في بنك القراءة", () => {
  it("عدد الأسئلة 51 عبر النصوص الموجودة فيها أسئلة", () => {
    const withQuestions = READING_LIBRARY.filter((t) => (t.questions ?? []).length > 0);
    const total = withQuestions.reduce((n, t) => n + (t.questions ?? []).length, 0);
    expect(total).toBe(51);
    // الوصف الأصلي قال «12 نصاً»، والقياس الفعلي 15 نصاً؛ العدد 51 مطابق.
    expect(withQuestions.length).toBe(15);
  });
});

describe("س214: صف خلاصة مرجعي", () => {
  it("البنود التي يحيل إليها (b2-03 و b2-05 و b2-09) لها صفوف مستقلة في §3", () => {
    const rows = section3Rows();
    const all = [...rows.P0, ...rows.P1, ...rows.P2, ...rows.P3];
    expect(all).toContain("س184");
    expect(all).toContain("س197");
    expect(all).toContain("س215");
  });
});

describe("A18: خطة التنفيذ الموحدة تطابق §3", () => {
  it("الأعداد: P0 3، P1 36، P2 93، P3 173، المجموع 305", () => {
    const rows = section3Rows();
    expect(rows.P0.length).toBe(3);
    expect(rows.P1.length).toBe(36);
    expect(rows.P2.length).toBe(93);
    expect(rows.P3.length).toBe(173);
    const total = rows.P0.length + rows.P1.length + rows.P2.length + rows.P3.length;
    expect(total).toBe(305);
  });
});
