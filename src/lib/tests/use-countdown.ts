"use client";

import * as React from "react";

/**
 * مؤقت تنازلي — يعيد الثواني المتبقية ويستدعي onExpire عند الصفر
 * (يوقف تلقائياً عند الانتهاء)
 *
 * ═══ A-04 (تدقيق 2026-08-15): كان onExpire ضمن dependencies —
 * كل إعادة تصيير تُنشئ دالة جديدة فتُعاد تهيئة المؤقت من جديد ═══
 * الحل: حفظ onExpire في ref مستقر، والمؤقت يعتمد على totalSeconds فقط.
 *
 * ═══ الجولة الحادية عشرة (WCAG 2.2.1 · 2.2.2) ═══
 * أُضيف خيار `paused`: جلسات الدراسة (كبسولة الخمس دقائق، وضع التركيز) كان
 * عدّادها يمضي بلا إيقاف، فلا يمكن للمستخدم إيقافه مؤقتاً — وهو حدّ زمني
 * يضعه المحتوى لا المستخدم. الإيقاف المؤقت يُعطّل العدّاد ويُبقيه عند قيمته
 * الحالية، والاستئناف يُكمل من حيث توقف (لا يعيد الضبط).
 */
/** حالة العدّ مربوطة بمدتها: تغيّر المدة يُعيد العدّ دون أن يظهر صفرٌ قديم. */
export type CountdownState = {total: number; left: number};

/** الثواني المتبقية لحالة معيّنة ومدة حالية. */
export function countdownRemaining(state: CountdownState, total: number): number {
  return state.total === total ? state.left : total;
}

/** الثواني المتبقية حتى موعد نهائي (ms بالساعة الحقيقية)، مقرّبة للأعلى، لا تقل عن 0. */
export function countdownLeftAt(deadlineMs: number, nowMs: number): number {
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}

/** الحالة التالية بعد ثانية واحدة (مُحدِّث نقي). */
export function countdownTick(state: CountdownState, total: number): CountdownState {
  const left = countdownRemaining(state, total);
  return {total, left: Math.max(0, left - 1)};
}

/**
 * هل يجب إطلاق onExpire الآن؟ مرة واحدة لكل مدة.
 * `firedFor` آخر مدة أُطلق لها الحدث (أو null بعد إعادة التسليح).
 */
export function shouldFireExpiry(remaining: number, total: number, firedFor: number | null): boolean {
  return remaining <= 0 && total > 0 && firedFor !== total;
}

export function useCountdown(
  totalSeconds: number,
  onExpire?: () => void,
  options?: {paused?: boolean; initialLeft?: number},
) {
  const paused = options?.paused ?? false;
  // initialLeft: استعادة وقت متبقٍ بعد إعادة تحميل الصفحة (W1-4)، مقيَّد بالمدة
  const startLeft = Math.min(totalSeconds, Math.max(0, options?.initialLeft ?? totalSeconds));
  const [state, setState] = React.useState<CountdownState>({total: totalSeconds, left: startLeft});
  const remaining = countdownRemaining(state, totalSeconds);
  const onExpireRef = React.useRef(onExpire);
  const remainingRef = React.useRef(remaining);
  const firedForRef = React.useRef<number | null>(null);

  // تحديث المرجع عند كل تصيير (بلا إعادة تشغيل المؤقت)
  React.useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  // آخر قيمة متبقية مرئية (تُحدَّث بعد كل تصيير)، ليقرأها المؤقت عند بدئه
  React.useEffect(() => {
    remainingRef.current = remaining;
  });

  // العدّ بالساعة الحقيقية (deadline) لا بعدّ النبضات: تبويب الخلفية يُبطئ
  // المؤقتات، فنحسب المتبقي من الوقت الفعلي عند كل نبضة وعند عودة التبويب.
  React.useEffect(() => {
    if (paused || totalSeconds <= 0) return;
    const deadline = Date.now() + remainingRef.current * 1000;
    const sync = () => {
      const left = countdownLeftAt(deadline, Date.now());
      setState({total: totalSeconds, left});
    };
    sync();
    const timer = setInterval(sync, 1000);
    const onVisible = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") sync();
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
      // عند الإيقاف المؤقت نحفظ القيمة الفعلية لا آخر نبضة
      setState({total: totalSeconds, left: countdownLeftAt(deadline, Date.now())});
    };
  }, [totalSeconds, paused]);

  // الإطلاق خارج مُحدِّث الحالة، ومرة واحدة لكل مدة
  React.useEffect(() => {
    if (remaining > 0) {
      firedForRef.current = null;
      return;
    }
    if (!shouldFireExpiry(remaining, totalSeconds, firedForRef.current)) return;
    firedForRef.current = totalSeconds;
    onExpireRef.current?.();
  }, [remaining, totalSeconds]);

  return remaining;
}
