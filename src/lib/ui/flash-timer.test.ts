import {describe, it, expect, vi, beforeEach, afterEach} from "vitest";
import {createFlashTimer} from "./flash-timer";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("createFlashTimer (بند 20)", () => {
  it("يظهر ثم يخفي بعد المدة", () => {
    const onChange = vi.fn();
    const t = createFlashTimer(onChange);
    t.show(3000);
    expect(onChange).toHaveBeenLastCalledWith(true);
    vi.advanceTimersByTime(3000);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
  it("الإظهار المتكرر يمدّد المؤقت ولا يُخفي مبكراً", () => {
    const onChange = vi.fn();
    const t = createFlashTimer(onChange);
    t.show(3000);
    vi.advanceTimersByTime(2000);
    t.show(3000);
    vi.advanceTimersByTime(2000);
    expect(onChange).not.toHaveBeenLastCalledWith(false);
    vi.advanceTimersByTime(1000);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
  it("cancel() يمنع أي تحديث بعد إلغاء التركيب", () => {
    const onChange = vi.fn();
    const t = createFlashTimer(onChange);
    t.show(5000);
    t.cancel();
    vi.advanceTimersByTime(10000);
    expect(onChange).toHaveBeenCalledTimes(1); // true فقط، لا false بعد الإلغاء
  });
});
