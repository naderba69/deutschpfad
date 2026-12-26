import {describe, expect, it} from "vitest";

import {LESSONS} from "@/data/lessons";

/**
 * ب8 — الدروس المكتظة. القياس (2026-10-13): أكبر درس 74.4 KB (a1-14)، وa1-11 نحو 71 KB،
 * والقسم الأثقل غالباً "theory". هذا الحارس لا يُقلّص الدروس؛ يمنع أن تكبر أكثر:
 * السقف = أكبر قياس حالي (75 KB، حجم JSON لبيانات الدرس). تقليص الدروس قرار تربوي
 * مفتوح (§0.75)، ولا يُغلق البند بهذا الحارس.
 */
const CEILING_BYTES = 75 * 1024;

describe("ب8: سقف حجم الدرس (لا نمو فوق القياس الحالي)", () => {
  it.each(LESSONS.map((l) => [l.id, JSON.stringify(l).length] as const))(
    "%s لا يتجاوز السقف",
    (_id, bytes) => {
      expect(bytes).toBeLessThanOrEqual(CEILING_BYTES);
    },
  );
});
