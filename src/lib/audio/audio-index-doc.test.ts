/**
 * حارس أرقام فهرس الصوت (docs/audit/audio-findings.md البند 5؛ §0.25).
 * كانت الوثيقة تقول 960 صفاً و212 غير مغطى، بينما الـ CSV يحوي 928 صفاً و180 غير مغطى.
 * هذا الاختبار يقرأ الـ CSV ويتحقق من أن أرقام الوثيقة تطابقه.
 */
import {describe, it, expect} from "vitest";
import {readFileSync} from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../../..");
const csv = readFileSync(path.join(ROOT, "docs/AUDIO-INDEX.csv"), "utf8").trim().split("\n");
const header = csv[0].split(",");
const guardCol = header.indexOf("textDurationGuard");
const rows = csv.slice(1).map((l) => l.split(","));
const total = rows.length;
const yes = rows.filter((r) => r[guardCol] === "yes").length;
const no = rows.filter((r) => r[guardCol] === "no").length;
const doc = readFileSync(path.join(ROOT, "docs/AUDIO-INDEX-AR.md"), "utf8");
// سطر التصحيح يذكر الأرقام القديمة عمداً؛ نستثنيه من فحص الأرقام القديمة.
const docNoNote = doc.split("\n").filter((l) => !l.startsWith("> **تصحيح")).join("\n");

describe("أرقام فهرس الصوت تطابق الـ CSV", () => {
  it("عدد الصفوف في الوثيقة = عدد صفوف الـ CSV", () => {
    expect(doc).toContain(`(${total} صفاً`);
  });
  it("المغطى وغير المغطى يطابقان الـ CSV", () => {
    expect(doc).toContain(`**المجموع المغطى:** ${yes} من ${total} ملفاً`);
    expect(doc).toContain(`**غير مغطى:** ${no} (`);
  });
  it("لا تبقى أرقام 960 أو 212 القديمة", () => {
    expect(docNoNote).not.toMatch(/\b960\b/);
    expect(docNoNote).not.toContain("212");
  });
});
