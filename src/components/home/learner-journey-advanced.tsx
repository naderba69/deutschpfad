"use client";

/**
 * ═══════════════════════════════════════════════════════════
 *  الأقسام المتقدّمة من الرحلة (⑤ تطورك، ⑥ أدواتك وتخصيصك) — مستخرجة من learner-journey.tsx
 *  لإبقاء ذلك الملف تحت سقف الـ 600 سطر (حارس file-size-ratchet).
 *  تُغلَّف من الأب: مطوية للزائر الجديد، ومفتوحة للمتعلم العائد (G18).
 * ═══════════════════════════════════════════════════════════
 */

import * as React from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  FileText,
  Images,
  Mic,
  MessagesSquare,
  ShoppingBag,
  Wand2,
} from "lucide-react";

import {WeeklyLeague} from "@/components/home/weekly-league";
import {PredictivePath} from "@/components/home/predictive-path";
import {CertificatePath} from "@/components/home/certificate-path";
import {GrowthDashboard} from "@/components/home/growth-dashboard";
import {StudyPlan} from "@/components/home/study-plan";
import {JourneyPreferences} from "@/components/home/journey-preferences";
import {InviteCard} from "@/components/home/invite-card";
import {BackupCard, JourneySection} from "@/components/home/learner-journey-sections";
import {Button} from "@/components/ui/button";
import type {LearnerProfile} from "@/lib/storage/learner";

export function AdvancedJourneySections({
  profile,
  onProfileSaved,
  Advanced,
}: {
  profile: LearnerProfile;
  onProfileSaved: (p: LearnerProfile) => void;
  Advanced: React.ComponentType<{children: React.ReactNode}>;
}) {
  return (
    <Advanced>
      {/* ⑤ تطورك — نمو مرئي */}
      <JourneySection step="٥" title="تطورك" subtitle="رتبتك ونموك ومصفوفة إتقانك">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <WeeklyLeague />
          <PredictivePath />
        </div>
        <CertificatePath />
        <GrowthDashboard />
      </JourneySection>

      {/* ⑥ أدواتك وتخصيصك */}
      <JourneySection step="٦" title="أدواتك وتخصيصك" subtitle="خطط، خصّص، احفظ، وادعُ">
        {/* روابط سريعة */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/learning-path">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> خارطة المسار
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/tests/level/a1">
              <Award className="h-4 w-4" aria-hidden="true" /> اختبر تقدمك
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/sound-check">
              <Mic className="h-4 w-4" aria-hidden="true" /> فحص الصوت
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/dashboard/report">
              <FileText className="h-4 w-4" aria-hidden="true" /> تقريرك (PDF)
            </Link>
          </Button>
        </div>

        {/* أدوات الإثراء الجديدة (Vercel مجاني 100% — بلا خادم) */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/picture-dictionary">
              <Images className="h-4 w-4 text-primary" aria-hidden="true" /> المعجم المصوّر
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/conversations">
              <MessagesSquare className="h-4 w-4 text-primary" aria-hidden="true" /> حوار تفاعلي
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/umformung">
              <Wand2 className="h-4 w-4 text-primary" aria-hidden="true" /> تحويل الأزمنة
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/shop">
              <ShoppingBag className="h-4 w-4 text-gold-strong" aria-hidden="true" /> سوق الجواهر
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <StudyPlan profile={profile} onSaved={onProfileSaved} />
          <JourneyPreferences />
          <BackupCard />
          <InviteCard />
        </div>
      </JourneySection>
    </Advanced>
  );
}
