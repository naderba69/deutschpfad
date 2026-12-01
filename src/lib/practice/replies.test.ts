/**
 * اختبارات ردود المتعلم (G-04) عبر IndexedDB وهمية.
 * تتحقق من: التطبيع، الحفظ بنوع حدث صريح، القراءة حسب المهمة والجولة،
 * الحذف، وعدم ظهور الرد في إحصاءات العدادات.
 */
import "fake-indexeddb/auto";

import {beforeEach, describe, expect, it, vi} from "vitest";

import {MAX_REPLY_CHARS, normalizeReply} from "./replies";

type Replies = typeof import("./replies");
type Db = typeof import("@/lib/storage/db");

async function fresh(): Promise<{replies: Replies; db: Db}> {
  vi.resetModules();
  const db = await import("@/lib/storage/db");
  await db.closeDb();
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase("deutschpfad");
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
    req.onblocked = () => resolve();
  });
  const replies = await import("./replies");
  return {replies, db};
}

describe("normalizeReply", () => {
  it("يقص المسافات ويحسب الكلمات", () => {
    expect(normalizeReply("   Ich  nehme   den Tee.  ")).toEqual({text: "Ich nehme den Tee.", words: 4});
  });

  it("يرفض النص الذي لا يحتوي على أي حرف", () => {
    expect(normalizeReply("   ")).toBeNull();
    expect(normalizeReply("?! 123")).toBeNull();
  });

  it("يحدّ الطول بالحد الأقصى", () => {
    const long = "wort ".repeat(400);
    const res = normalizeReply(long);
    expect(res).not.toBeNull();
    expect(res!.text.length).toBeLessThanOrEqual(MAX_REPLY_CHARS);
  });

  it("يحفظ الحروف الألمانية والعربية كما هي", () => {
    expect(normalizeReply("Könnten Sie das bitte wiederholen?")?.text).toBe("Könnten Sie das bitte wiederholen?");
    expect(normalizeReply("أعد الجملة من فضلك")?.words).toBe(4);
  });
});

describe("حفظ الردود وقراءتها وحذفها", () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it("يحفظ ردّ التفاعل بنوع حدث صريح ويقرأه حسب المهمة والجولة", async () => {
    const {replies} = await fresh();
    expect(await replies.saveInteractionReply({lessonId: "L1", taskId: "T1", roundIndex: 0, raw: "Ja, gern.", mode: "typed"})).toBe(true);
    expect(await replies.saveInteractionReply({lessonId: "L1", taskId: "T1", roundIndex: 1, raw: "Nein, danke.", mode: "spoken"})).toBe(true);
    expect(await replies.saveInteractionReply({lessonId: "L1", taskId: "T2", roundIndex: 0, raw: "Anderes Szenario.", mode: "typed"})).toBe(true);

    const all = await replies.getTaskReplies("interaction-reply", "L1", "T1");
    expect(all.ok).toBe(true);
    expect(all.replies.map((r) => r.text).sort()).toEqual(["Ja, gern.", "Nein, danke."]);

    const round1 = await replies.getTaskReplies("interaction-reply", "L1", "T1", {roundIndex: 1});
    expect(round1.replies).toHaveLength(1);
    expect(round1.replies[0]).toMatchObject({type: "interaction-reply", mode: "spoken", words: 2, roundIndex: 1});
  });

  it("يحفظ نص الوساطة بنوع حدث منفصل ولا يخلطه مع ردود التفاعل", async () => {
    const {replies} = await fresh();
    expect(await replies.saveMediationReply({lessonId: "L1", taskId: "M1", raw: "Der Termin ist morgen um 9.", mode: "typed"})).toBe(true);
    const med = await replies.getTaskReplies("mediation-reply", "L1", "M1");
    expect(med.replies).toHaveLength(1);
    expect(med.replies[0].type).toBe("mediation-reply");
    const inter = await replies.getTaskReplies("interaction-reply", "L1", "M1");
    expect(inter.replies).toHaveLength(0);
  });

  it("لا يحفظ نصاً فارغاً أو بلا حروف", async () => {
    const {replies} = await fresh();
    expect(await replies.saveMediationReply({lessonId: "L1", taskId: "M1", raw: "   ", mode: "typed"})).toBe(false);
    expect((await replies.getTaskReplies("mediation-reply", "L1", "M1")).replies).toHaveLength(0);
  });

  it("يعرض الأحدث أولاً ويقص القائمة عند الحد", async () => {
    const {replies} = await fresh();
    for (let i = 0; i < 7; i += 1) {
      await replies.saveMediationReply({lessonId: "L1", taskId: "M1", raw: `Antwort Nummer ${i}`, mode: "typed"});
    }
    const res = await replies.getTaskReplies("mediation-reply", "L1", "M1");
    expect(res.replies).toHaveLength(replies.REPLY_HISTORY_LIMIT);
    const ts = res.replies.map((r) => r.ts);
    expect([...ts].sort((a, b) => b - a)).toEqual(ts);
  });

  it("يحذف ردّاً بعينه دون المساس بغيره", async () => {
    const {replies} = await fresh();
    await replies.saveMediationReply({lessonId: "L1", taskId: "M1", raw: "Erster Text hier.", mode: "typed"});
    await replies.saveMediationReply({lessonId: "L1", taskId: "M1", raw: "Zweiter Text hier.", mode: "typed"});
    const before = await replies.getTaskReplies("mediation-reply", "L1", "M1");
    await replies.deleteReply(before.replies[0].id);
    const after = await replies.getTaskReplies("mediation-reply", "L1", "M1");
    expect(after.replies.map((r) => r.text)).toEqual(["Erster Text hier."]);
  });

  it("لا يغيّر العدادات (XP وغيرها) لأن الرد ليس نتيجة تمرين", async () => {
    const {replies} = await fresh();
    const counters = await import("@/lib/gamification/counters");
    const before = await counters.getCounters();
    await replies.saveInteractionReply({lessonId: "L1", taskId: "T1", roundIndex: 0, raw: "Hallo zusammen.", mode: "typed"});
    const after = await counters.getCounters();
    expect(after.xp).toBe(before.xp);
    expect(after.exercisesAnswered).toBe(before.exercisesAnswered);
  });
});
