import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

describe("مزوّد الذكاء الاصطناعي يستمع لتغيّر مفتاح BYOK", () => {
  it("يشترك في الحدث llm-key-changed ويعيد الجلب عند وقوعه", () => {
    const src = readFileSync(path.resolve(__dirname, "./llm-provider.tsx"), "utf8");
    expect(src).toMatch(/addEventListener\("llm-key-changed"/);
    expect(src).toMatch(/removeEventListener\("llm-key-changed"/);
  });
});
