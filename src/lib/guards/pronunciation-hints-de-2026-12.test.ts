import {readFileSync} from "node:fs";
import {join} from "node:path";
import {describe, expect, it} from "vitest";
import {LESSONS} from "@/data/lessons";
import {getGermanSoundHints} from "@/lib/pronunciation/de-sound-hints";

/**
 * ب4 — توجيه نطق البطاقات. هذا الاختبار يتحقق من ربط المنطق بالبيانات الفعلية
 * والواجهة. المراجعة الكاملة لكل بطاقة مقابل Duden/Goethe لم تكتمل بعد؛
 * لذلك البند يبقى مفتوحاً في السجل.
 */
describe("توجيه نطق بطاقات الدروس (ب4)", () => {
  const allCards = LESSONS.flatMap((l) => (l.flashcards ?? []).map((c) => ({lesson: l.id, ...c})));

  it("كل توجيه يحمل رمزاً صوتياً ووصفاً عربياً غير فارغ", () => {
    for (const card of allCards) {
      for (const h of getGermanSoundHints(card.de)) {
        expect(h.ipa.trim().length, `${card.lesson}/${card.id}`).toBeGreaterThan(0);
        expect(h.ar.trim().length, `${card.lesson}/${card.id}`).toBeGreaterThan(0);
      }
    }
  });

  it("تغطية البطاقات: عدد كبير منها يحوي صوتاً يُوجَّه", () => {
    const covered = allCards.filter((c) => getGermanSoundHints(c.de).length > 0);
    // القياس الفعلي عند الإضافة: 366 من 873 بطاقة على الأقل قبل التوجيه الآلي
    expect(covered.length).toBeGreaterThanOrEqual(300);
  });

  it("الواجهة تعرض التوجيه في الوجه الخلفي للبطاقة", () => {
    const src = readFileSync(join(process.cwd(), "src/components/lesson/sections/lernkarten.tsx"), "utf8");
    expect(src).toContain('from "@/lib/pronunciation/de-sound-hints"');
    expect(src).toContain("getGermanSoundHints(card.de)");
    expect(src).toContain('aria-label="توجيه النطق"');
  });
});
