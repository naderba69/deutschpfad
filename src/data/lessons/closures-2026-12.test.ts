/**
 * حارس إغلاقات §0.32 (docs/ALL-OPEN-ITEMS-AR.md):
 * - C14: الحقل `order` مفتاح فرز داخل الوحدة (sort في index.ts و level-loaders.ts)، وليس تسلسلاً عاماً 1..52.
 *   المطلوب: لا تكرار للقيمة داخل وحدة واحدة.
 * - I2: عدد الدروس المشتق من البيانات 55 (لا 52).
 * - F2: تاريخ lastmod في الخريطة ليس في المستقبل.
 */
import { describe, expect, it } from "vitest";

import { LESSONS } from "@/data/lessons";
import { LESSON_META } from "@/data/lessons/meta";
import sitemap from "@/app/sitemap";

describe("C14: order داخل كل وحدة فريد", () => {
  it("لا تتكرر قيمة order داخل وحدة واحدة", () => {
    const byUnit = new Map<string, number[]>();
    for (const lesson of LESSONS) {
      const list = byUnit.get(lesson.unitId) ?? [];
      list.push(lesson.order);
      byUnit.set(lesson.unitId, list);
    }
    const duplicated = [...byUnit.entries()].filter(([, orders]) => new Set(orders).size !== orders.length);
    expect(duplicated.map(([unit]) => unit)).toEqual([]);
  });
});

describe("I2: عدد الدروس 55 من البيانات", () => {
  it("LESSON_META يحوي 55 درساً بمعرّفات فريدة", () => {
    const ids = LESSON_META.map((lesson) => lesson.id);
    expect(ids).toHaveLength(55);
    expect(new Set(ids).size).toBe(55);
  });
});

describe("F2: lastmod ليس في المستقبل", () => {
  it("كل إدخال في الخريطة له lastModified لا يتجاوز الآن", () => {
    const now = Date.now();
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.lastModified, entry.url).toBeInstanceOf(Date);
      expect((entry.lastModified as Date).getTime(), entry.url).toBeLessThanOrEqual(now);
    }
  });
});
