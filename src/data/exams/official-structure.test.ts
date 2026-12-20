/**
 * حارس بنية الامتحانات الرسمية (الأرقام من المصدر، لا من ذاكرة المساعد):
 *  - A1 Hören:   3 أجزاء، 15 نقطة — Goethe Start Deutsch 1، Durchführungsbestimmungen (2025) §4.1 + النموذج الرسمي (Hören: «Dieser Test hat drei Teile»، «Teil 1–3 … 0 von 15 Punkten»).
 *  - A1 Lesen:   3 أجزاء، 15 نقطة — Durchführungsbestimmungen (2025) §4.2 («maximal 15 Punkte»، «Teil 1 … 5 Punkte»)، والنموذج («Dieser Test hat drei Teile»).
 *  - B1 Lesen:   5 أجزاء، 30 بنداً — Durchführungsbestimmungen B1 (Stand 1. September 2025) §4.1 («Im Modul LESEN gibt es 30 Items»، «Teil 1–5»).
 *  - B1 Schreiben: 3 مهام — Durchführungsbestimmungen B1 (2025)، «Aufgaben zum Modul SCHREIBEN (Teil 1–3)».
 * يُحرس هذا الملف بنية البيانات الفعلية، فإن تغيّر عدد الأجزاء أو البنود يفشل الاختبار.
 */
import {describe, it, expect} from "vitest";
import {A1_HOEREN} from "./a1-hoeren";
import {A1_LESEN} from "./a1-lesen";
import {B1_LESEN} from "./b1-lesen";
import {B1_SCHREIBEN} from "./b1-schreiben";

type Part = {teil: number; points: number; questions?: unknown[]; statements?: unknown[]; items?: unknown[]};

/** عدد البنود القابلة للتسجيل في الجزء: الأسئلة أو العبارات أو العناصر المُوزَّعة. */
const itemCount = (p: Part) => (p.questions?.length ?? 0) + (p.statements?.length ?? 0) + (p.items?.length ?? 0);

describe("بنية الامتحانات الرسمية (المصدر: Goethe Durchführungsbestimmungen)", () => {
  it("A1 Hören: 3 أجزاء و15 نقطة", () => {
    const parts = A1_HOEREN as unknown as Part[];
    expect(parts.map((p) => p.teil)).toEqual([1, 2, 3]);
    expect(parts.reduce((s, p) => s + itemCount(p), 0)).toBe(15);
  });

  it("A1 Lesen: 3 أجزاء و15 بنداً", () => {
    const parts = A1_LESEN as unknown as Part[];
    expect(parts.map((p) => p.teil)).toEqual([1, 2, 3]);
    expect(parts.reduce((s, p) => s + itemCount(p), 0)).toBe(15);
  });

  it("B1 Lesen: 5 أجزاء و30 بنداً (Items)", () => {
    const parts = B1_LESEN as unknown as Part[];
    expect(parts.map((p) => p.teil)).toEqual([1, 2, 3, 4, 5]);
    expect(parts.reduce((s, p) => s + itemCount(p), 0)).toBe(30);
  });

  it("B1 Schreiben: 3 مهام (Teil 1–3)", () => {
    expect(B1_SCHREIBEN.map((t) => t.teil)).toEqual([1, 2, 3]);
  });
});
