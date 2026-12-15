import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { A2_HOEREN } from "@/data/exams/a2-hoeren";
import { A2_MODEL2_HOEREN } from "@/data/exams/a2-model2-hoeren";
import { A2_MODEL3_HOEREN } from "@/data/exams/a2-model3-hoeren";
import type { ExamHoerenTeil } from "@/types/exam";

/* صور A2 Hören — Teil 2 (الأنشطة) وTeil 3 (الخيارات).
 * كل صورة مرجعية يجب أن تكون ملفاً موجوداً في public/، وكل فئة/خيار صورة. */

const MODELS: Array<{ name: string; dir: string; teile: ExamHoerenTeil[] }> = [
  { name: "Modell 1", dir: "m1", teile: A2_HOEREN },
  { name: "Modell 2", dir: "m2", teile: A2_MODEL2_HOEREN },
  { name: "Modell 3", dir: "m3", teile: A2_MODEL3_HOEREN },
];

const publicPath = (src: string) => join(process.cwd(), "public", src);

describe.each(MODELS)("A2 Hören Bilder — $name", ({ dir, teile }) => {
  const teil2 = teile.find((t) => t.teil === 2);
  const teil3 = teile.find((t) => t.teil === 3);

  it("Teil 2: jede Aktivität hat ein Bild (a–i) im Modellordner", () => {
    const cats = teil2?.categories ?? [];
    expect(cats.map((c) => c.id)).toEqual(["a", "b", "c", "d", "e", "f", "g", "h", "i"]);
    for (const c of cats) {
      expect(c.image, `category ${c.id}`).toBe(`/images/exam-a2/${dir}/t2-${c.id}.jpg`);
      expect(existsSync(publicPath(c.image as string)), c.image).toBe(true);
    }
  });

  it("Teil 3: jede Frage hat drei Bilder in der Reihenfolge der Optionen", () => {
    const qs = teil3?.questions ?? [];
    expect(qs).toHaveLength(5);
    qs.forEach((q, qi) => {
      expect(q.optionImages, q.id).toHaveLength(q.options.length);
      q.optionImages?.forEach((src, oi) => {
        expect(src).toBe(`/images/exam-a2/${dir}/t3-q${qi + 1}-${oi}.jpg`);
        expect(existsSync(publicPath(src)), src).toBe(true);
      });
    });
  });
});
