import {describe, expect, it} from "vitest";

import {B1_EXTRA2_VOCAB_1} from "@/data/vocabulary/b1-extra2/part1";
import {B2_TOP500} from "@/data/vocabulary/b2-top500";
import {B2_TOPIC_ALL} from "@/data/vocabulary/b2-topics";

// المرجع: PONS (de→ar) لـ Treibhauseffekt: der، «ظاهرة الاحتباس الحراري».
// الكلمة نفسها تظهر في ثلاث قوائم؛ يجب أن تتطابق ترجمتها ونوعها في الثلاث.
describe("der Treibhauseffekt — ترجمة واحدة في كل القوائم", () => {
  const sources = {
    "b1-extra2/part1": B1_EXTRA2_VOCAB_1,
    "b2-top500": B2_TOP500,
    "b2-topics": B2_TOPIC_ALL,
  } as const;

  for (const [name, list] of Object.entries(sources)) {
    it(`${name}: الترجمة «ظاهرة الاحتباس الحراري»`, () => {
      const entry = (list as Array<{ de: string; ar: string }>).find(
        (e) => e.de === "der Treibhauseffekt",
      );
      expect(entry?.ar).toBe("ظاهرة الاحتباس الحراري");
    });
  }
});
