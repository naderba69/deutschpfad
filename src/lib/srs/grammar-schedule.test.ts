/**
 * ב7: بطاقات القواعد تُجدوَل تلقائياً عند إتمام الدرس (بلا نقرة من المتعلم).
 */
import "fake-indexeddb/auto";

import {beforeEach, describe, expect, it, vi} from "vitest";

import {lessonA114} from "@/data/lessons/a1/a1-14";
import {lessonA114B} from "@/data/lessons/a1/a1-14b";
import {grammarCardsOf} from "./grammar-schedule";

type Svc = typeof import("./flashcard-service");
type Sched = typeof import("./grammar-schedule");
type Db = typeof import("@/lib/storage/db");

async function fresh(): Promise<{svc: Svc; sched: Sched; db: Db}> {
  vi.resetModules();
  const db = await import("@/lib/storage/db");
  await db.closeDb();
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase("deutschpfad");
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
    req.onblocked = () => resolve();
  });
  const svc = await import("./flashcard-service");
  const sched = await import("./grammar-schedule");
  return {svc, sched, db};
}

describe("grammarCardsOf", () => {
  it("يأخذ بطاقات kind=grammar فقط", () => {
    const cards = [
      {id: "v1", de: "Haus", ar: "بيت", level: "A1" as const},
      {id: "g1", de: "x", ar: "y", level: "A1" as const, kind: "grammar" as const},
      {id: "v2", de: "Tisch", ar: "طاولة", level: "A1" as const, kind: "vocab" as const},
    ];
    expect(grammarCardsOf(cards).map((c) => c.id)).toEqual(["g1"]);
    expect(grammarCardsOf(undefined)).toEqual([]);
  });

  it("بطاقات القواعد في a1-14 وa1-14b كلها معلّمة (gr1–gr3)", () => {
    const grammar = grammarCardsOf([...(lessonA114.flashcards ?? []), ...(lessonA114B.flashcards ?? [])]);
    expect(grammar.map((c) => c.id).sort()).toEqual(["gr1", "gr2", "gr3"]);
  });
});

describe("scheduleLessonGrammar (IndexedDB وهمية)", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("يجدول بطاقات القواعد عند الإتمام، ولا يكرّرها عند إتمام ثانٍ", async () => {
    const {svc, sched, db} = await fresh();
    const added = await sched.scheduleLessonGrammar(lessonA114);
    expect(added).toBe(2);
    const ids = (await svc.getAllCards()).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["gr1", "gr2"]));

    const again = await sched.scheduleLessonGrammar(lessonA114);
    expect(again).toBe(0);
    expect((await svc.getAllCards()).filter((c) => c.id === "gr1")).toHaveLength(1);
    await db.closeDb();
  });

  it("درس بلا بطاقات قواعد لا يضيف شيئاً", async () => {
    const {svc, sched, db} = await fresh();
    expect(await sched.scheduleLessonGrammar({flashcards: [{id: "v1", de: "a", ar: "b", level: "A1"}]})).toBe(0);
    expect(await svc.getAllCards()).toHaveLength(0);
    await db.closeDb();
  });
});
