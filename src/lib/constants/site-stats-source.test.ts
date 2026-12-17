import {describe, it, expect} from "vitest";
import {STATS} from "./site-content";
import {TOTAL_WORDS} from "./curriculum";

describe("عدد الكلمات في الإحصاءات مشتقّ من TOTAL_WORDS", () => {
  it("قيمة الكلمات تطابق المصدر الواحد", () => {
    expect(STATS.find((s) => s.label === "كلمة ومصطلح")?.value).toBe(`${TOTAL_WORDS}+`);
  });
});
