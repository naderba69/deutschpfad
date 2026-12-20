import {describe, it, expect} from "vitest";
import {numberToGermanWord, foldGermanSpelling, scorePronunciation} from "./scoring";

describe("M-5: الأرقام تُقارَن ككلمات", () => {
  it("الأعداد 0–19", () => {
    expect(numberToGermanWord("0")).toBe("null");
    expect(numberToGermanWord("4")).toBe("vier");
    expect(numberToGermanWord("12")).toBe("zwoelf");
  });
  it("العقود والمركّبات", () => {
    expect(numberToGermanWord("20")).toBe("zwanzig");
    expect(numberToGermanWord("21")).toBe("einundzwanzig");
    expect(numberToGermanWord("35")).toBe("fuenfunddreissig");
  });
  it("غير الأرقام تبقى كما هي", () => {
    expect(numberToGermanWord("Straße")).toBe("Straße");
    expect(numberToGermanWord("123")).toBe("123");
  });
  it("الطيّ يحوّل الرقم ثم يوحّد الحروف للمقارنة", () => {
    expect(foldGermanSpelling("4")).toBe("vier");
    expect(foldGermanSpelling("Straße")).toBe("Strasse");
  });
  it("نطق «vier» يُقبل حين يعيد التعرّف الرقم «4»", () => {
    const score = scorePronunciation("vier", "4");
    expect(score.matchedWords).toContain("vier");
    expect(score.missedWords).not.toContain("vier");
  });
});
