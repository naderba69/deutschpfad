"use client";

import * as React from "react";
import {Loader2, Volume2} from "lucide-react";

import {Button} from "@/components/ui/button";
import {getPreferredRate} from "@/lib/preferences/audio";
import {waitForGermanVoice} from "@/lib/speech/voices";
import {fetchAiSpeechUrl, isAiVoiceEnabled} from "@/lib/speech/ai-tts";
import {cn} from "@/lib/utils";
import {createFlashTimer} from "@/lib/ui/flash-timer";

interface SpeakButtonProps {
  /** النص الألماني المراد نطقه */
  text: string;
  /** سرعة النطق (0.75 = بطيء، 1 = عادي، 1.25 = سريع) */
  rate?: number;
  /** عنصر تحكم بالحجم */
  size?: "sm" | "default" | "lg" | "icon";
  variant?: "ghost" | "outline" | "default" | "gold";
  className?: string;
  label?: string;
  /** اسم وصول مستقل عند ضرورة إخفاء النص المرئي/المسموع قبل كشفه. */
  ariaLabel?: string;
  /** ملف صوت محلي (مثل /audio/dialogues-a1/…mp3)؛ مصدره غير مُعلن هنا ولا يُفترض أنه بشري. إن تعذّر تشغيله يُستعمل صوت الجهاز. */
  audioSrc?: string;
}

/** المقطع الحالي — حتى لا يتداخل صوتان */
let currentClip: HTMLAudioElement | null = null;

/**
 * زر الاستماع — يولّد Web Speech API (SpeechSynthesis) صوتاً ألمانياً بطلب de-DE.
 * جودة الصوت واللكنة يعتمدان على الأصوات المتاحة في المتصفح والجهاز.
 */
export function SpeakButton({
  text,
  rate = 1,
  size = "icon",
  variant = "ghost",
  className,
  label,
  ariaLabel,
  audioSrc,
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = React.useState(false);
  const [noVoice, setNoVoice] = React.useState(false);
  // مؤقت الرسالة يُلغى عند إلغاء تركيب المكوّن (كان setTimeout بلا تنظيف)
  const flash = React.useMemo(() => createFlashTimer(setNoVoice), []);
  React.useEffect(() => () => flash.cancel(), [flash]);

  const speak = React.useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (audioSrc) {
        try {
          currentClip?.pause();
          const clip = new Audio(audioSrc);
          currentClip = clip;
          await clip.play();
          return;
        } catch {
          // لا يوجد ملف أو تعذّر التشغيل: نرجع إلى صوت الجهاز
        }
      }
      // الصوت الذكي (اختياري، مغلق افتراضياً): إن فشل يبقى صوت المتصفح أدناه
      if (isAiVoiceEnabled()) {
        setSpeaking(true);
        const aiUrl = await fetchAiSpeechUrl(text);
        if (aiUrl) {
          try {
            currentClip?.pause();
            const clip = new Audio(aiUrl);
            currentClip = clip;
            clip.onended = () => setSpeaking(false);
            clip.onerror = () => setSpeaking(false);
            await clip.play();
            return;
          } catch {
            setSpeaking(false);
          }
        } else {
          setSpeaking(false);
        }
      }
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        flash.show(3000);
        return;
      }

      // Firefox/بعض أنظمة الحاسوب قد يعرض أصواتاً إنجليزية أولاً ثم يحمّل الألمانية لاحقاً.
      // انتظر صوت de فعلياً ولا تنطق النص الألماني بصوت إنجليزي بديل.
      const germanVoice = await waitForGermanVoice();
      if (!germanVoice) {
        flash.show(5000);
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      // تطبيق سرعة الاستماع المفضلة (إعداد عام) على السرعة الأساسية
      const pref = getPreferredRate();
      utterance.rate = Math.min(1.5, Math.max(0.5, rate * pref));
      utterance.pitch = 1;

      try {
        utterance.voice = germanVoice;
      } catch {
        // لا تسمح بصوت افتراضي قد يكون إنجليزياً إذا رفض المتصفح الصوت الألماني.
        flash.show(5000);
        return;
      }

      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [text, rate, audioSrc, flash],
  );

  return (
    <div className="inline-flex items-center gap-1">
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={speak}
        /* 2.5.3: إن كان للزر نص مرئي («استمع للفعل») فلا بد أن يكون جزءاً من
           الاسم الميسور، وإلا لم يجده من يستخدم الإدخال الصوتي بما ينطقه. */
        aria-label={ariaLabel ?? (label ? `${label}: ${text}` : `استمع: ${text}`)}
        title={ariaLabel ?? (label ? `${label}: ${text}` : `استمع: ${text}`)}
        className={cn("shrink-0", className)}
      >
        {speaking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
        {label ? <span className="text-xs">{label}</span> : null}
      </Button>
      {noVoice && (
        <span
          className="max-w-40 rounded-md border border-gold/40 bg-gold/10 px-1.5 py-0.5 text-[11px] font-bold leading-tight text-gold-strong"
          role="status"
        >
          لا يوجد صوت ألماني مثبت على الجهاز — ثبّت حزمة صوت ألماني ثم أعد المحاولة
        </span>
      )}
    </div>
  );
}
