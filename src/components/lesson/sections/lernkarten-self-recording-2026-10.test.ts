import {readFileSync} from "node:fs";
import {join} from "node:path";
import {describe, expect, it} from "vitest";

/**
 * ب10 — بطاقات النطق: المتعلم يسمع النموذج مراراً ولا يسمع نفسه إلا عند فشل التعرف.
 * هذا الحارس يتحقق من أن بطاقات الدروس تعرض زر التسجيل الذاتي دائماً، وأن المكوّن
 * يدعم الخيار. (فحص نصي للربط؛ السلوك في المتصفح يحتاج تحققاً يدوياً.)
 */
describe("ب10: التسجيل الذاتي على بطاقات النطق", () => {
  const cards = readFileSync(join(process.cwd(), "src/components/lesson/sections/lernkarten.tsx"), "utf8");
  const scoring = readFileSync(
    join(process.cwd(), "src/components/lesson/speech/speak-and-score.tsx"),
    "utf8",
  );

  it("البطاقة تمرّر selfRecording إلى SpeakAndScore", () => {
    expect(cards).toContain("<SpeakAndScore target={card.de} compact selfRecording />");
  });

  it("المكوّن يعرض زر التسجيل الذاتي عند selfRecording دون انتظار فشل التعرف", () => {
    expect(scoring).toContain("selfRecording?: boolean");
    expect(scoring).toContain("(showFallback || selfRecording)");
    expect(scoring).toContain("سجّل نطقك واستمع لنفسك");
  });
});
