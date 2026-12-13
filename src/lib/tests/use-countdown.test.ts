import {describe, expect, it} from "vitest";

import {
  countdownLeftAt,
  countdownRemaining,
  countdownTick,
  shouldFireExpiry,
} from "@/lib/tests/use-countdown";

/**
 * منطق العدّ الصرف (إصلاح W1-4): الحدث يُطلق مرة واحدة، والمدة الجديدة لا تُظهر صفراً قديماً.
 */
describe("العدّ بالساعة الحقيقية (س26)", () => {
  it("المتبقي يُحسب من الموعد النهائي لا من عدد النبضات", () => {
    const deadline = 10_000 + 60_000;
    expect(countdownLeftAt(deadline, 10_000)).toBe(60);
    // تبويب في الخلفية: مرّت 45 ثانية دون نبضات، فيظهر 15 لا 59
    expect(countdownLeftAt(deadline, 55_000)).toBe(15);
    expect(countdownLeftAt(deadline, 70_001)).toBe(0);
    expect(countdownLeftAt(deadline, 999_999)).toBe(0);
  });

  it("الكسر الثانوي يُقرَّب للأعلى (لا تظهر 0 قبل الانتهاء)", () => {
    expect(countdownLeftAt(1_500, 0)).toBe(2);
    expect(countdownLeftAt(1_000, 0)).toBe(1);
  });
});

describe("منطق العدّ التنازلي", () => {
  it("يتناقص ثانية لكل خطوة ويتوقف عند الصفر", () => {
    let s = {total: 3, left: 3};
    s = countdownTick(s, 3);
    expect(countdownRemaining(s, 3)).toBe(2);
    s = countdownTick(s, 3);
    s = countdownTick(s, 3);
    expect(countdownRemaining(s, 3)).toBe(0);
    s = countdownTick(s, 3);
    expect(countdownRemaining(s, 3)).toBe(0);
  });

  it("تغيّر المدة يُعيد العدّ من المدة الجديدة لا من صفر قديم", () => {
    const expired = {total: 60, left: 0};
    expect(countdownRemaining(expired, 30)).toBe(30);
  });

  it("يطلق الحدث عند الصفر مرة واحدة لكل مدة", () => {
    expect(shouldFireExpiry(0, 60, null)).toBe(true);
    expect(shouldFireExpiry(0, 60, 60)).toBe(false);
    expect(shouldFireExpiry(0, 30, 60)).toBe(true);
  });

  it("لا يطلق قبل الصفر، ولا لمدة صفرية أو سالبة", () => {
    expect(shouldFireExpiry(1, 60, null)).toBe(false);
    expect(shouldFireExpiry(0, 0, null)).toBe(false);
    expect(shouldFireExpiry(0, -5, null)).toBe(false);
  });
});

describe("استعادة الوقت المتبقي (W1-4)", () => {
  it("الحالة المبدئية بوقت مستعاد تُعيد الوقت المستعاد لا المدة الكاملة", () => {
    expect(countdownRemaining({total: 600, left: 412}, 600)).toBe(412);
  });
});
