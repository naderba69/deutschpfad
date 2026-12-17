import type { Metadata } from "next";

import { GoetheA1Exam } from "@/components/tests/goethe-a1-exam";
import { ExamStructureNote } from "@/components/tests/exam-structure-note";

export const metadata: Metadata = {
  title: "نموذج تدريبي A1 — DeutschPfad",
  description:
    "نموذج تدريبي بنية Start Deutsch 1: استماع مسجّل، وقراءة مصحّحة آلياً، وكتابة تقيّمها بنفسك. ليس امتحاناً رسمياً.",
};

export default function A1ExamPage() {
  return (
    <>
      <ExamStructureNote />
      <GoetheA1Exam />
    </>
  );
}
