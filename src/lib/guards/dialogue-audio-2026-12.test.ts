/**
 * حارس اكتمال صوت الحوارات (§0.37، قرار المالك: أعد توليد الحوارات إن كانت ناقصة).
 * النتيجة المقاسة: كل سطر في الحوارات الأربعة له ملف صوت موجود على القرص، ولا حاجة لإعادة التوليد.
 */
import {describe, expect, it} from "vitest";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {DAILY_DIALOGUES} from "@/data/dialogues";
import {dialogueTurnAudioSrc} from "@/data/dialogues/audio";

describe("اكتمال صوت الحوارات (كل سطر مربوط بملف موجود)", () => {
  it("لا سطر بلا ملف صوت في المستويات الأربعة", () => {
    const missing: string[] = [];
    let total = 0;
    for (const d of DAILY_DIALOGUES) {
      d.turns.forEach((_, i) => {
        const src = dialogueTurnAudioSrc(d, i + 1);
        if (!src) return;
        total++;
        if (!existsSync(join(process.cwd(), "public", src))) missing.push(src);
      });
    }
    expect(missing).toEqual([]);
    expect(total).toBeGreaterThan(0);
  });

  it("الدفعة الأولى المُعاد توليدها لم تُضَف (الحوارات كاملة أصلاً)", () => {
    const d = DAILY_DIALOGUES.find((x) => x.id === "b2-01-gehaltsverhandlung");
    expect(d?.turns.every((t) => !t.audioSrc)).toBe(true);
  });
});
