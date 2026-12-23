/**
 * حارس دفعة الإغلاق (§0.54): س45 — دوران متتاليان للطبيب في حوار a2-01-arzt.
 */
import {describe, expect, it} from "vitest";
import {existsSync, readFileSync, statSync} from "node:fs";
import {join} from "node:path";
import {DAILY_DIALOGUES} from "@/data/dialogues";
import {dialogueTurnAudioSrc} from "@/data/dialogues/audio";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

describe("س45: حوار a2-01-arzt بلا دورين متتاليين لنفس المتكلم", () => {
  it("الأدوار متناوبة طوال الحوار", () => {
    const d = DAILY_DIALOGUES.find((x) => x.id === "a2-01-arzt");
    expect(d).toBeTruthy();
    const roles = d!.turns.map((t) => t.role);
    for (let i = 1; i < roles.length; i++) {
      expect(roles[i], `الدور ${i + 1} يكرّر ${roles[i - 1]}`).not.toBe(roles[i - 1]);
    }
  });

  it("الدور المُدرَج «Was muss ich jetzt machen?» موجود، والنصيحة بقيت كما هي", () => {
    const src = read("src/data/dialogues/a2/part1.ts");
    expect(src).toContain('de: "Was muss ich jetzt machen?"');
    expect(src).toContain('de: "Ich verschreibe Ihnen Medikamente. Trinken Sie viel und ruhen Sie sich aus."');
  });

  it("كل أدوار الحوار لها ملف صوت موجود، ومقطع 7 يحمل الأصلي", () => {
    const d = DAILY_DIALOGUES.find((x) => x.id === "a2-01-arzt")!;
    d.turns.forEach((_, i) => {
      const src = dialogueTurnAudioSrc(d, i + 1);
      expect(src).toBeTruthy();
      expect(existsSync(join(process.cwd(), "public", src!))).toBe(true);
    });
    expect(statSync(join(process.cwd(), "public/audio/dialogues-a2/a2-01-arzt-7.mp3")).size).toBeGreaterThan(1000);
  });

  it("ملاحظة الصوت تُفصح عن TTS للمقطع المولَّد", () => {
    const src = read("src/data/dialogues/a2/part1.ts");
    expect(src).toContain("المقطع 6 مولَّد آلياً (TTS)");
  });
});
