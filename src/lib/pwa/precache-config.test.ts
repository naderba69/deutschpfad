import {describe, it, expect} from "vitest";
import {readFileSync, existsSync} from "fs";
import path from "path";

const root = path.resolve(__dirname, "../../..");
const config = readFileSync(path.join(root, "next.config.mjs"), "utf8");

describe("إعداد التخزين المسبق لخدمة العمل (Service Worker)", () => {
  it("لا يُخزَّن الصوت (~38MB) مسبقاً عند أول زيارة", () => {
    expect(config).toMatch(/publicExcludes:\s*\[[^\]]*"!audio\/\*\*\/\*"/);
  });
  it("صفحة /offline البديلة موجودة ومربوطة بالـ fallback", () => {
    expect(config).toMatch(/document:\s*"\/offline"/);
    expect(existsSync(path.join(root, "src/app/offline/page.tsx"))).toBe(true);
  });
});
