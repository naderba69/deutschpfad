import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

/** لا يُسجَّل حدث «درس مكتمل» إلا من مسار المكافأة الواحد، لمنع العد المزدوج (XP وعداد). */
describe("حدث إكمال الدرس يُسجَّل مرة واحدة", () => {
  const read = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");

  it("الاختبار المصغّر لا يسجّل حدث lesson-completed بنفسه", () => {
    expect(read("./mini-test.tsx")).not.toMatch(/type:\s*"lesson-completed"/);
  });

  it("مسار المكافأة يسجّل الحدث مرة واحدة في كل موضع إتمام", () => {
    const client = read("../lesson-client.tsx");
    const card = read("../lesson-completion-card.tsx");
    expect((client.match(/type:\s*"lesson-completed"/g) ?? []).length).toBe(1);
    expect((card.match(/type:\s*"lesson-completed"/g) ?? []).length).toBe(1);
  });
});
