/**
 * حارس ب7 (docs/ALL-OPEN-ITEMS-AR.md، §0.31): نقطة التبديل A1→A2 في a2-01 لها مراجعة داخل الدرس.
 * المرجع: Duden، «Perfektbildung mit haben oder sein»:
 *   فعل الحركة مع اتجاه/مكان محدد يأخذ sein، والأصل haben.
 */
import { describe, expect, it } from "vitest";

import { review } from "@/data/lessons/a2/a2-01/intro";

describe("ب7: مراجعة نقطة التبديل A1→A2 في a2-01", () => {
  const items = review ?? [];

  it("المراجعة تحوي عناصر من A1 متعددة، ومعرّفاتها فريدة", () => {
    const ids = items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(items.filter((i) => i.instructionAr.includes("مراجعة من A1")).length).toBeGreaterThanOrEqual(4);
  });

  it("مراجعة Perfekt (a1-14) تستعمل sein مع فعل حركة له اتجاه محدد", () => {
    const item = items.find((i) => i.id === "r4");
    expect(item).toBeDefined();
    expect(item?.type).toBe("multiple-choice");
    if (item?.type !== "multiple-choice") return;
    expect(item.options[item.correctIndex]).toBe("bin … gefahren");
    expect(item.options.filter((o) => o === "bin … gefahren")).toHaveLength(1);
    expect(item.instructionAr).toContain("a1-14");
  });
});
