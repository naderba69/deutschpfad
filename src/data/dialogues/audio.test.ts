import {existsSync} from "node:fs";
import {join} from "node:path";

import {describe, expect, it} from "vitest";

import {dialogueTurnAudioSrc} from "./audio";
import {DAILY_DIALOGUES} from "./index";

function getDialogue(id: string) {
  const dialogue = DAILY_DIALOGUES.find((item) => item.id === id);
  if (!dialogue) throw new Error(`Missing dialogue fixture: ${id}`);
  return dialogue;
}

describe("dialogue audio alignment safeguards", () => {
  it("uses disclosed AI voice clips instead of known mismatched B2 passport clips", () => {
    const dialogue = getDialogue("b2-05-pass-verloren");
    expect(dialogueTurnAudioSrc(dialogue, 2)).toBe("/audio/dialogues-b2/b2-05-pass-verloren-2.mp3");
    for (const turn of [3, 4, 5]) {
      expect(dialogueTurnAudioSrc(dialogue, turn)).toBe(`/audio/dialogues-b2/ai/b2-05-pass-verloren-${turn}.mp3`);
    }
    expect(dialogue.audioNoteAr).toContain("صوتاً اصطناعياً");
    expect(dialogue.audioNoteAr).toContain("ولم يُسمع بالأذن");
  });

  it("suppresses only the contract and heating clips with large repeatable ASR mismatches", () => {
    const employment = getDialogue("b2-07-bewerbung-vertrag");
    expect(dialogueTurnAudioSrc(employment, 4)).toBe("/audio/dialogues-b2/b2-07-bewerbung-vertrag-4.mp3");
    expect(dialogueTurnAudioSrc(employment, 5)).toBe("/audio/dialogues-b2/ai/b2-07-bewerbung-vertrag-5.mp3");

    const heating = getDialogue("b2-09-wohnungsvertrag");
    expect(dialogueTurnAudioSrc(heating, 2)).toBe("/audio/dialogues-b2/b2-09-wohnungsvertrag-2.mp3");
    expect(dialogueTurnAudioSrc(heating, 3)).toBe("/audio/dialogues-b2/ai/b2-09-wohnungsvertrag-3.mp3");
    expect(dialogueTurnAudioSrc(heating, 5)).toBe("/audio/dialogues-b2/ai/b2-09-wohnungsvertrag-5.mp3");
  });

  it("every AI-voice clip for the six previously silent B2 turns exists on disk", () => {
    const publicDir = join(process.cwd(), "public");
    const dialogues = [getDialogue("b2-05-pass-verloren"), getDialogue("b2-07-bewerbung-vertrag"), getDialogue("b2-09-wohnungsvertrag")];
    const turns: [string, number][] = [["b2-05-pass-verloren", 3], ["b2-05-pass-verloren", 4], ["b2-05-pass-verloren", 5], ["b2-07-bewerbung-vertrag", 5], ["b2-09-wohnungsvertrag", 3], ["b2-09-wohnungsvertrag", 5]];
    let count = 0;
    for (const [id, turn] of turns) {
      const dialogue = dialogues.find((d) => d.id === id)!;
      const src = dialogueTurnAudioSrc(dialogue, turn);
      expect(src, `${id}#${turn}`).toMatch(/^\/audio\/dialogues-b2\/ai\/.+\.mp3$/);
      expect(existsSync(join(publicDir, src!)), src).toBe(true);
      count += 1;
    }
    expect(count).toBe(6);
  });

  it("keeps conventional paths and rejects invalid turns", () => {
    const a1 = getDialogue("a1-01-begruessung");
    expect(dialogueTurnAudioSrc(a1, 1)).toBe("/audio/dialogues-a1/a1-01-begruessung-1.mp3");
    const explicit = {...a1, turns: a1.turns.map((turn, index) => index === 0 ? {...turn, audioSrc: "/audio/custom.mp3"} : turn)};
    expect(dialogueTurnAudioSrc(explicit, 1)).toBe("/audio/custom.mp3");
    expect(dialogueTurnAudioSrc(a1, 0)).toBeUndefined();
    expect(dialogueTurnAudioSrc(a1, a1.turns.length + 1)).toBeUndefined();
  });
});
