import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

describe("محتوى صفحة الاختبارات", () => {
  it("بطاقة تدريب B2 تظهر مرة واحدة فقط", () => {
    const src = readFileSync(path.resolve(__dirname, "./test-hub.tsx"), "utf8");
    expect(src.split("ابدأ تدريب B2").length - 1).toBe(1);
  });
});
