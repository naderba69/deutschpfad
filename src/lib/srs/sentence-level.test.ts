import {describe, expect, it} from "vitest";

import {lessonCefrLevel} from "@/lib/srs/sentence-service";

describe("مستوى جمل الدرس من معرّفه", () => {
  it("يأخذ المستوى من بادئة الدرس", () => {
    expect(lessonCefrLevel("a2-05")).toBe("A2");
    expect(lessonCefrLevel("b1-11")).toBe("B1");
    expect(lessonCefrLevel("b2-03")).toBe("B2");
    expect(lessonCefrLevel("a1-14")).toBe("A1");
  });
  it("الافتراضي A1 إن لم يُعرف المستوى", () => {
    expect(lessonCefrLevel("unknown")).toBe("A1");
    expect(lessonCefrLevel("")).toBe("A1");
  });
});
