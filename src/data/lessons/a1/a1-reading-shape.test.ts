import { describe, expect, it } from "vitest";

import type { ReadingText } from "@/types/lesson";
import { lessonA100 } from "@/data/lessons/a1/a1-00";
import { lessonA101 } from "@/data/lessons/a1/a1-01";
import { lessonA102 } from "@/data/lessons/a1/a1-02";
import { lessonA103 } from "@/data/lessons/a1/a1-03";
import { lessonA104 } from "@/data/lessons/a1/a1-04";
import { lessonA105 } from "@/data/lessons/a1/a1-05";
import { lessonA106 } from "@/data/lessons/a1/a1-06";
import { lessonA107 } from "@/data/lessons/a1/a1-07";
import { lessonA108 } from "@/data/lessons/a1/a1-08";
import { lessonA109 } from "@/data/lessons/a1/a1-09";
import { lessonA110 } from "@/data/lessons/a1/a1-10";
import { lessonA111 } from "@/data/lessons/a1/a1-11";
import { lessonA112 } from "@/data/lessons/a1/a1-12";
import { lessonA113 } from "@/data/lessons/a1/a1-13";
import { lessonA114 } from "@/data/lessons/a1/a1-14";
import { readingA1B } from "@/data/lessons/a1/a1-01/part2";

// Every A1 reading block, including the a1-01b second reading.
const readings: [string, ReadingText | undefined][] = [
  ["a1-00", lessonA100.reading],
  ["a1-01", lessonA101.reading],
  ["a1-01b", readingA1B],
  ["a1-02", lessonA102.reading],
  ["a1-03", lessonA103.reading],
  ["a1-04", lessonA104.reading],
  ["a1-05", lessonA105.reading],
  ["a1-06", lessonA106.reading],
  ["a1-07", lessonA107.reading],
  ["a1-08", lessonA108.reading],
  ["a1-09", lessonA109.reading],
  ["a1-10", lessonA110.reading],
  ["a1-11", lessonA111.reading],
  ["a1-12", lessonA112.reading],
  ["a1-13", lessonA113.reading],
  ["a1-14", lessonA114.reading],
];

// Arabic ordinals used in instructions, e.g. "اقرأ الفقرة الثانية ثم اختر:".
const ORDINALS: Record<string, number> = {
  الأولى: 1,
  الثانية: 2,
  الثالثة: 3,
  الرابعة: 4,
  الخامسة: 5,
  السادسة: 6,
  السابعة: 7,
  الثامنة: 8,
};

function requireReading(reading: ReadingText | undefined, id: string): ReadingText {
  if (!reading) throw new Error(`${id} reading is required`);
  return reading;
}

describe("شكل نصوص A1 القصيرة", () => {
  it.each(readings)("%s: من 3 إلى 8 فقرات ألمانية وعربية بالعدد نفسه دون فقرة فارغة", (id, reading) => {
    const text = requireReading(reading, id);
    expect(text.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(text.paragraphs.length).toBeLessThanOrEqual(8);
    expect(text.paragraphsAr).toHaveLength(text.paragraphs.length);
    for (const paragraph of [...text.paragraphs, ...text.paragraphsAr]) {
      expect(paragraph.trim().length).toBeGreaterThan(0);
    }
  });

  it.each(readings)("%s: فهرس فقرة كل سؤال صحيح (من 1) ويطابق الترتيب المذكور في التعليمة", (id, reading) => {
    const text = requireReading(reading, id);
    for (const question of text.questions) {
      expect(Number.isInteger(question.paragraph), `${question.id} paragraph is an integer`).toBe(true);
      expect(question.paragraph, `${question.id} paragraph >= 1`).toBeGreaterThanOrEqual(1);
      expect(question.paragraph, `${question.id} paragraph within text`).toBeLessThanOrEqual(text.paragraphs.length);

      const cited: number[] = Object.entries(ORDINALS)
        .filter(([word]) => question.instructionAr.includes(word))
        .map(([, n]) => n);
      if (question.instructionAr.includes("الأخيرة")) cited.push(text.paragraphs.length);
      if (cited.length > 0) {
        expect(cited, `${question.id} instruction "${question.instructionAr}"`).toContain(question.paragraph);
      }
    }
  });

  it.each(readings)("%s: خيارات كاملة غير مقتطعة ومتمايزة والإجابة الصحيحة ضمن المدى", (id, reading) => {
    const text = requireReading(reading, id);
    for (const question of text.questions) {
      expect(question.options.length, `${question.id} has at least two options`).toBeGreaterThanOrEqual(2);
      expect(new Set(question.options).size, `${question.id} options are distinct`).toBe(question.options.length);
      for (const option of question.options) {
        expect(option.trim().length, `${question.id} option is not empty`).toBeGreaterThan(0);
        expect(option, `${question.id} option is not truncated`).not.toMatch(/(\.\.\.|…)\s*$/);
      }
      expect(Number.isInteger(question.correctIndex), `${question.id} correctIndex is an integer`).toBe(true);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
    }
  });

  it.each(readings)("%s: إن وُجدت شروح الخيارات فعددها يطابق الخيارات ولكل خيار خاطئ شرح غير فارغ", (id, reading) => {
    const text = requireReading(reading, id);
    for (const question of text.questions) {
      if (question.optionExplanations === undefined) continue;
      expect(question.optionExplanations, `${question.id} optionExplanations length`).toHaveLength(
        question.options.length,
      );
      question.options.forEach((_, index) => {
        if (index === question.correctIndex) return;
        expect(
          question.optionExplanations?.[index]?.trim(),
          `${question.id} wrong option ${index} has an explanation`,
        ).toBeTruthy();
      });
    }
  });
});
