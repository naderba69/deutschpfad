import {describe, expect, it} from "vitest";

import {applyEbbinghausReview, policyFor} from "@/lib/srs/ebbinghaus";
import {createCard} from "@/lib/srs/sm2";

describe("مجموع الجودة في الإبنغهاوس لا يُقرَّب مع كل مراجعة", () => {
  it("ثلاث مراجعات بدقة 0.5 تعطي مجموعاً 7.5 لا 6 (كان يقرّب 2.5 إلى 3 كل مرة)", () => {
    let card = createCard({id: "q1", de: "Haus", ar: "منزل", level: "A1", source: "lesson"});
    const now = Date.now();
    card = applyEbbinghausReview(card, 0.5, now, policyFor(false));
    card = applyEbbinghausReview(card, 0.5, now + 1000, policyFor(false));
    card = applyEbbinghausReview(card, 0.5, now + 2000, policyFor(false));
    expect(card.qualityCount).toBe(3);
    expect(card.qualitySum).toBeCloseTo(7.5, 6);
  });
});
