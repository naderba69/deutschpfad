import {describe, expect, it} from "vitest";

import {B1_EXTRA_VOCAB} from "@/data/vocabulary/b1-extra";

// المرجع: PONS — raten: «نصح» (شخصاً بشيء)، و«خمّن/حزر» (بلا مفعول شخص).
describe("raten في B1-extra", () => {
  it("الإدخال يذكر المعنيين دون عبارة مبتورة", () => {
    const entry = B1_EXTRA_VOCAB.find((e) => e.de === "jemandem zu + Dat. raten");
    expect(entry?.ar).toBe("ينصح شخصاً بشيء؛ ويعني أيضاً «يخمّن» (بلا مفعول شخص)");
    expect(entry?.ar).not.toContain("بـ؛");
  });
});

// المرجع: PONS — süchtig: «مدمن». الترجمة تذكر المعنى دون عبارة مبهمة.
describe("süchtig في B1-extra", () => {
  it("الإدخال واضح ولا يحوي عبارة «بحسب السياق»", () => {
    const entry = B1_EXTRA_VOCAB.find((e) => e.de === "süchtig (nach + Dat.) sein");
    expect(entry?.ar).toBe("مدمن (على شيء)");
    expect(entry?.ar).not.toContain("بحسب السياق");
  });
});
