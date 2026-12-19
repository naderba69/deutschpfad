import type {LevelCode} from "@/types/curriculum";

/**
 * المصدر الوحيد لرموز المستويات بترتيبها (A1 → B2).
 * كان يُعرَّف محلياً في نحو 18 ملفاً؛ يحرس `repo-closures-2026-10.test.ts` عدم عودة ذلك.
 */
export const LEVEL_CODES: readonly LevelCode[] = ["A1", "A2", "B1", "B2"];

/** خيارات فلاتر المستوى: «الكل» ثم المستويات. */
export const LEVEL_FILTER_OPTIONS = ["all", ...LEVEL_CODES] as const;
