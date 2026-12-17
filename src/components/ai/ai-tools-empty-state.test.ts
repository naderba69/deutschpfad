import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

describe("حالة الأدوات الذكية الفارغة", () => {
  it("لا توجه المستخدم العادي إلى ملف .env.local", () => {
    const src = readFileSync(path.resolve(__dirname, "./ai-tools-client.tsx"), "utf8");
    expect(src).not.toMatch(/\.env\.local/);
    expect(src).toMatch(/href="\/settings"/);
  });
});
