import type { Metadata } from "next";

import {FlashcardsClient} from "@/components/flashcards/flashcards-client";

export const metadata: Metadata = {
  title: "بطاقات المراجعة — المراجعة الذكية (إبنغهاوس)",
  description:
    "نظام البطاقات الذكي (SRS) في درب الألمانية: نموذج إبنغهاوس للمراجعة المتباعدة مع مؤشر أداء شخصي، ومراجعة يومية للبطاقات المستحقة.",
};

export default function FlashcardsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">
          بطاقات المراجعة الذكية
        </h1>
        <p className="mt-2 max-w-2xl text-balance text-muted-foreground">
          نموذج إبنغهاوس تُذكّرك بكل بطاقة <span className="font-bold">لحظة اقتراب نسيانها</span> —
          لا مراجعة مكررة مملة ولا نسيان. تقييمك الذاتي (نسيت/صعب/حسن/سهل) يضبط الفواصل تلقائياً.
        </p>
      </div>
      <FlashcardsClient />
    </div>
  );
}
