import {describe, it, expect, vi, beforeEach} from "vitest";
import {eventRetentionCutoff, pruneOldEvents, EVENT_RETENTION_DAYS} from "./events";
import {getDb} from "@/lib/storage/db";

vi.mock("@/lib/storage/db", () => ({getDb: vi.fn()}));

const DAY = 24 * 60 * 60 * 1000;

describe("بند 10: تقليم سجل الأحداث", () => {
  beforeEach(() => vi.mocked(getDb).mockReset());

  it("مدة الاحتفاظ 90 يوماً", () => {
    expect(EVENT_RETENTION_DAYS).toBe(90);
    expect(eventRetentionCutoff(100 * DAY)).toBe(10 * DAY);
  });

  it("يحذف الأحداث الأقدم من 90 يوماً فقط ويعيد عددها", async () => {
    const now = 200 * DAY;
    const rows = [
      {id: 1, ts: now - 91 * DAY}, // يُحذف
      {id: 2, ts: now - 89 * DAY}, // يبقى
      {id: 3, ts: now - 1 * DAY}, // يبقى
    ];
    const deleted: number[] = [];
    let i = 0;
    const cursorFor = (): unknown => {
      if (i >= rows.length) return null;
      const row = rows[i];
      return {
        value: row,
        delete: async () => {
          deleted.push(row.id);
        },
        continue: async () => {
          i++;
          return cursorFor();
        },
      };
    };
    const store = {openCursor: async () => cursorFor()};
    vi.mocked(getDb).mockResolvedValue({
      transaction: () => ({store, done: Promise.resolve()}),
    } as never);

    const removed = await pruneOldEvents(now);
    expect(removed).toBe(1);
    expect(deleted).toEqual([1]);
  });
});
