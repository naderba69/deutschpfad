/**
 * يتحقق أن بنك أسئلة الاختبار يغطي كل أجزاء A2 الداخلي. بدون ذلك يصبح شرط الإنجاز
 * مستحيلاً على المتعلّم، فيُسقط كل محاولة A2 دون سبب.
 */
import {describe, expect, it} from "vitest";

import {TEST_BANK} from "@/data/tests/question-banks";

import {A2_PARTS} from "./verdict";

describe("بنك A2 يغطي كل أجزاء الاختبار", () => {
  const a2 = TEST_BANK.filter((q) => q.level === "A2");

  for (const [part, skills] of Object.entries(A2_PARTS)) {
    it(`الجزء ${part} فيه أسئلة`, () => {
      expect(a2.filter((q) => skills.includes(q.skill)).length).toBeGreaterThan(0);
    });
  }
});
