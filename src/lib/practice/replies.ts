/**
 * ردود المتعلم في مهام التفاعل والوساطة — G-04.
 *
 * ما يفعله هذا الملف:
 *  - يحفظ نص ردّ المتعلم (مكتوباً أو منطوقاً عبر تعرّف المتصفح) كحدث على الجهاز فقط.
 *  - يقرأ الردود المحفوظة لمهمة واحدة ليعرضها للمتعلم، ويحذف ردّاً بعينه.
 *
 * ما لا يفعله:
 *  - لا يصحّح الرد ولا يقيّم قواعده أو معناه، ولا يعطي درجة.
 *  - لا يرسل شيئاً إلى أي خادم؛ التخزين في IndexedDB على هذا الجهاز.
 */

import {deleteEventRecord} from "@/lib/storage/db";
import {getAllEventsResult, recordEvent} from "@/lib/analytics/events";
import type {AnalyticsEvent} from "@/types/analytics";

/** أقصى عدد أحرف يُحفظ من الرد */
export const MAX_REPLY_CHARS = 600;

/** عدد الردود المعروضة للمهمة الواحدة */
export const REPLY_HISTORY_LIMIT = 5;

export type ReplyMode = "typed" | "spoken";
export type ReplyKind = "interaction-reply" | "mediation-reply";

export interface NormalizedReply {
  text: string;
  words: number;
}

/** يقص المسافات الزائدة ويحدّ الطول. يعيد null إن لم يحتوِ النص على أي حرف. */
export function normalizeReply(raw: string): NormalizedReply | null {
  const collapsed = raw.replace(/\s+/g, " ").trim();
  if (!/\p{L}/u.test(collapsed)) return null;
  const text = collapsed.slice(0, MAX_REPLY_CHARS).trim();
  const words = text.split(" ").filter(Boolean).length;
  return {text, words};
}

/** يحفظ ردّ التفاعل لجولة واحدة. */
export async function saveInteractionReply(input: {
  lessonId: string;
  taskId: string;
  roundIndex: number;
  raw: string;
  mode: ReplyMode;
}): Promise<boolean> {
  const reply = normalizeReply(input.raw);
  if (!reply) return false;
  return recordEvent({
    type: "interaction-reply",
    lessonId: input.lessonId,
    taskId: input.taskId,
    roundIndex: input.roundIndex,
    text: reply.text,
    words: reply.words,
    mode: input.mode,
  });
}

/** يحفظ نص الوساطة لمهمة واحدة. */
export async function saveMediationReply(input: {
  lessonId: string;
  taskId: string;
  raw: string;
  mode: ReplyMode;
}): Promise<boolean> {
  const reply = normalizeReply(input.raw);
  if (!reply) return false;
  return recordEvent({
    type: "mediation-reply",
    lessonId: input.lessonId,
    taskId: input.taskId,
    text: reply.text,
    words: reply.words,
    mode: input.mode,
  });
}

export type StoredReply = Extract<AnalyticsEvent, {type: ReplyKind}> & {id: number};

/** الردود المحفوظة لمهمة واحدة، الأحدث أولاً. يعيد ok:false إن تعذرت القراءة. */
export async function getTaskReplies(
  kind: ReplyKind,
  lessonId: string,
  taskId: string,
  options: {roundIndex?: number; limit?: number} = {},
): Promise<{ok: true; replies: StoredReply[]} | {ok: false; replies: []}> {
  const result = await getAllEventsResult();
  if (!result.ok) return {ok: false, replies: []};
  const limit = options.limit ?? REPLY_HISTORY_LIMIT;
  const replies = result.events
    .filter((e): e is StoredReply =>
      e.type === kind && e.lessonId === lessonId && e.taskId === taskId && typeof e.id === "number" &&
      (options.roundIndex === undefined || (e.type === "interaction-reply" && e.roundIndex === options.roundIndex)))
    .sort((a, b) => b.ts - a.ts || b.id - a.id) // ties in ts: newest id first
    .slice(0, limit);
  return {ok: true, replies};
}

/** حذف ردّ محفوظ واحد بمعرّفه. */
export async function deleteReply(id: number): Promise<void> {
  await deleteEventRecord(id);
}
