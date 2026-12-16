import { describe, expect, it } from "vitest";

import { lessonHref, mockExamHref, sealExamHref, unitTestHref } from "@/lib/learning-path/training-links";

describe("training-links — مصدر واحد للروابط", () => {
  it("اختبار المستوى يستخدم رمز المستوى بحروف صغيرة", () => {
    expect(mockExamHref("A2")).toBe("/tests/mock?level=a2");
  });
  it("اختبار التقدم الداخلي يستخدم المسار الديناميكي للمستوى", () => {
    expect(sealExamHref("B1")).toBe("/tests/seal/b1");
  });
  it("اختبار الوحدة والدرس يبنيان المسار مباشرة", () => {
    expect(unitTestHref("a1-03")).toBe("/tests/unit/a1-03");
    expect(lessonHref("a1-03-02")).toBe("/lesson/a1-03-02");
  });
});
