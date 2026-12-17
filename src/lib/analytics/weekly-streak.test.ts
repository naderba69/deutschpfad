/**
 * انحدار: السلسلة الأسبوعية كانت تقارن مفاتيح الأيام المحلية بـ toISOString (UTC).
 * في تونس (UTC+1) كان نشاط منتصف الليل يُنسب إلى اليوم السابق، فتنحرف السلسلة يوماً كاملاً.
 * نضبط المنطقة الزمنية على تونس ونختبر الحالتين اللتين يختلف فيهما الحساب القديم عن الصحيح.
 */
import {describe, it, expect, vi, beforeEach, afterAll, beforeAll} from "vitest";

const ORIGINAL_TZ = process.env.TZ;

vi.mock("@/lib/analytics/heatmap", () => ({getActivityMap: vi.fn()}));

import {getActivityMap} from "@/lib/analytics/heatmap";
import {computeWeeklyStreak} from "@/lib/analytics/weekly-streak";

beforeAll(() => {
  process.env.TZ = "Africa/Tunis";
});
afterAll(() => {
  if (ORIGINAL_TZ === undefined) delete process.env.TZ;
  else process.env.TZ = ORIGINAL_TZ;
  vi.useRealTimers();
});

beforeEach(() => {
  vi.useFakeTimers({toFake: ["Date"]});
  // الاثنين 21 ديسمبر 2026، 00:30 بتوقيت تونس (منتصف الليل حيث يفترق UTC عن المحلي)
  vi.setSystemTime(new Date("2026-12-21T00:30:00+01:00"));
});

describe("السلسلة الأسبوعية بتوقيت تونس", () => {
  it("نشاط الأحد 27 ديسمبر (الأسبوع الحالي) يُحتسب: السلسلة 1", async () => {
    vi.mocked(getActivityMap).mockResolvedValue(new Map([["2026-12-27", 1]]));
    expect(await computeWeeklyStreak()).toBe(1);
  });

  it("نشاط الأحد 13 ديسمبر ليلاً (أسبوع أقدم بيوم واحد) لا يُحتسب للأسبوع السابق: السلسلة 0", async () => {
    vi.mocked(getActivityMap).mockResolvedValue(new Map([["2026-12-13", 1]]));
    expect(await computeWeeklyStreak()).toBe(0);
  });
});
