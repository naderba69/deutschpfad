import {describe, it, expect} from "vitest";
import {readdirSync, readFileSync, statSync} from "fs";
import path from "path";
import {ACCREDITED, ACCREDITATION_STATUS_AR} from "./accreditation";

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|md)$/.test(name) && !/\.test\.tsx?$/.test(name)) out.push(p);
  }
  return out;
}

// عبارات تعني ادعاء اعتماد أو مراجعة بشرية للدروس (لا عبارات النفي)
const CLAIM = /(دروس|الدروس|الدرس|المحتوى)\s+(معتمدة|مُعتمدة|معتمَدة|مراجعة\s+من\s+خبير|مُراجعة\s+بشرياً)|(معتمد|مُعتمد|معتمدة|مُعتمدة)\s+من\s+(Goethe|غوته|خبير|مراجع)/;
// عبارة النفي تسبق الادعاء في المقطع نفسه (مثل: «لا ادعاء بأن هذا الدرس معتمد من Goethe»)
const NEGATION_BEFORE = /(?:^|\s)(لا|ليس|ليست|غير|دون|بلا|لم)\s/;

describe("حالة الاعتماد", () => {
  it("ACCREDITED معطّلة (false) حتى تُرفع العلامة بعد مراجعة بشرية", () => {
    expect(ACCREDITED).toBe(false);
    expect(ACCREDITATION_STATUS_AR).toContain("قيد المراجعة");
  });

  it("لا يوجد في src نص يعلن أن الدروس معتمدة أو مراجعة من خبير", () => {
    const root = path.resolve(__dirname, "..");
    const offenders: string[] = [];
    for (const file of walk(root)) {
      // نتجاهل ملفات الاعتماد نفسها ووثائق التحقق
      if (file.endsWith("accreditation.ts")) continue;
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((line, i) => {
        const m = CLAIM.exec(line);
        if (!m) return;
        const before = line.slice(Math.max(0, m.index - 40), m.index);
        if (NEGATION_BEFORE.test(before)) return;
        offenders.push(`${path.relative(root, file)}:${i + 1}: ${line.trim().slice(0, 140)}`);
      });
    }
    expect(offenders).toEqual([]);
  });
});
