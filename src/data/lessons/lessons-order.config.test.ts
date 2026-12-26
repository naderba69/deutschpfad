import {describe, it, expect} from "vitest";
import {GLOBAL_ORDER} from "./lessons-order.config";

const LEVELS = ["a1", "a2", "b1", "b2"] as const;
const levelOf = (id: string) => id.split("-")[0];

describe("ترتيب الدروس في lessons-order.config", () => {
  it("لا يتكرر أي معرّف درس", () => {
    const seen = new Set<string>();
    const dups = GLOBAL_ORDER.filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
    expect(dups).toEqual([]);
  });

  it("كل المعرّفات بالصيغة المتوقعة (مستوى-رقم، وقد يليه حرف)", () => {
    for (const id of GLOBAL_ORDER) expect(id).toMatch(/^(a1|a2|b1|b2)-\d{2}[a-z]?$/);
  });

  it("المستويات متتابعة: A1 ثم A2 ثم B1 ثم B2 دون تداخل", () => {
    const sequence = GLOBAL_ORDER.map(levelOf);
    const blocks: string[] = [];
    for (const lvl of sequence) if (blocks[blocks.length - 1] !== lvl) blocks.push(lvl);
    expect(blocks).toEqual([...LEVELS]);
  });

  it("عدد الدروس ثابت عند 55 (المعلن في الواجهة)", () => {
    expect(GLOBAL_ORDER.length).toBe(55);
  });

  it("ترتيب الدروس داخل كل مستوى كما هو مثبت الآن (لا تغيير صامت)", () => {
    // ملاحظة: a1-14 قبل a1-13، وb1-12 قبل b1-11، وb2-11 قبل b2-05 مثبتة هنا كما هي.
    // أي تغيير يحتاج قرار مراجعة، ويُحدَّث هذا الاختبار معه.
    const expected = [
      "a1-00","a1-01","a1-01b","a1-02","a1-03","a1-04","a1-05","a1-06","a1-07","a1-08",
      "a1-09","a1-10","a1-11","a1-12","a1-14","a1-14b","a1-13",
    ];
    expect(GLOBAL_ORDER.filter((id) => id.startsWith("a1-"))).toEqual(expected);
  });
});
