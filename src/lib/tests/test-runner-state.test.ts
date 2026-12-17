import {describe, it, expect} from "vitest";
import {canJumpToSection, isQuestionAnswered} from "./test-runner-state";

describe("حالة مشغّل الاختبار", () => {
  it("سؤال القراءة المتداخل يُحسب مُجاباً إذا أُجيب أي بند منه", () => {
    const answers = new Map<string, unknown>([["r1:2", 0]]);
    expect(isQuestionAnswered(answers, "r1")).toBe(true);
  });

  it("سؤال غير مُجاب لا يُحسب مُجاباً، ولا يطابق سؤالاً بمعرّف يبدأ بنفس الحروف", () => {
    const answers = new Map<string, unknown>([["r10:0", 1]]);
    expect(isQuestionAnswered(answers, "r1")).toBe(false);
    expect(isQuestionAnswered(new Map(), "r1")).toBe(false);
  });

  it("السؤال المباشر المُجاب يُحسب", () => {
    expect(isQuestionAnswered(new Map<string, unknown>([["g1", 2]]), "g1")).toBe(true);
    expect(isQuestionAnswered(new Map<string, unknown>([["g1", ""]]), "g1")).toBe(false);
  });

  it("لا رجوع إلى قسم سابق، والتقدم إلى الأمام مسموح", () => {
    expect(canJumpToSection(2, 1)).toBe(false);
    expect(canJumpToSection(2, 2)).toBe(false);
    expect(canJumpToSection(1, 3)).toBe(true);
  });
});

describe("بوابة التسليم لمرة واحدة", () => {
  it("تسمح بالتسليم مرة واحدة فقط", async () => {
    const {createSubmitGate} = await import("./test-runner-state");
    const gate = createSubmitGate();
    expect(gate.claim()).toBe(true);
    expect(gate.claim()).toBe(false);
    expect(gate.claim()).toBe(false);
  });
  it("تُعاد فتحها بعد reset فقط", async () => {
    const {createSubmitGate} = await import("./test-runner-state");
    const gate = createSubmitGate();
    gate.claim();
    gate.reset();
    expect(gate.claim()).toBe(true);
  });
});
