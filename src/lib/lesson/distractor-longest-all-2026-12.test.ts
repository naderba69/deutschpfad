/**
 * ب3 — حارس الاستبعاد بالطول عبر كل تمارين الاختيار، لا التمارين فقط (docs/ALL-OPEN-ITEMS-AR.md §0.83).
 *
 * المقياس: نسبة الأسئلة التي يكون فيها الخيار الصحيح **الأطول وحده** (بلا تعادل في الطول).
 * يشمل: practiceBank، miniTest، reading، listening، review، وأي مصفوفة خيارات أخرى في الدرس.
 * الحدّ 25%. القياس نفسه يجب أن يعيد الأرقام المسجّلة في §0.83 لا أرقاماً ملفّقة.
 *
 * ملاحظة: هذا الحارس لا يصلح بتطويل المشتّتات آلياً؛ كل تعديل فيه كُتب يدوياً بحيث يبقى
 * المشتّت خاطئاً بحسب النص، وشرحه الخاص (optionExplanations) يتّسق معه.
 */
import { describe, expect, it } from "vitest";

import { LESSONS } from "@/data/lessons";

type Node = unknown;
type Bucket = "practiceBank" | "miniTest" | "reading" | "listening" | "review" | "other";

const BUCKETS = new Set(["practiceBank", "miniTest", "reading", "listening", "review"]);

function collect(node: Node, bucket: Bucket, out: { bucket: Bucket; options: string[]; correctIndex: number }[]): void {
  if (Array.isArray(node)) {
    for (const x of node) collect(x, bucket, out);
    return;
  }
  if (!node || typeof node !== "object") return;
  const o = node as Record<string, unknown>;
  if (
    Array.isArray(o.options) &&
    typeof o.correctIndex === "number" &&
    o.options.every((x) => typeof x === "string")
  ) {
    out.push({ bucket, options: o.options as string[], correctIndex: o.correctIndex });
    return;
  }
  for (const v of Object.values(o)) collect(v, bucket, out);
}

function allChoiceItems() {
  const out: { bucket: Bucket; options: string[]; correctIndex: number }[] = [];
  for (const lesson of LESSONS as unknown as Record<string, unknown>[]) {
    for (const key of Object.keys(lesson)) {
      if (["id", "unitId", "level", "order", "titleDe", "titleAr", "summary"].includes(key)) continue;
      const bucket: Bucket = BUCKETS.has(key) ? (key as Bucket) : "other";
      collect(lesson[key], bucket, out);
    }
  }
  return out;
}

function correctIsUniqueLongest(options: string[], correctIndex: number): boolean {
  const lens = options.map((o) => o.length);
  const max = Math.max(...lens);
  return lens[correctIndex] === max && lens.filter((l) => l === max).length === 1;
}

describe("ب3: الخيار الصحيح الأطول وحده — كل تمارين الاختيار", () => {
  const items = allChoiceItems();

  it("القياس يغطي التمارين كلها (1000+ سؤال اختيار)", () => {
    expect(items.length).toBeGreaterThanOrEqual(1000);
  });

  it("النسبة الإجمالية ≤ 25%", () => {
    const longest = items.filter((x) => correctIsUniqueLongest(x.options, x.correctIndex)).length;
    const ratio = longest / items.length;
    expect(ratio).toBeLessThanOrEqual(0.25);
  });
});
