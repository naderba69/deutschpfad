/**
 * مؤقت «إظهار مؤقت» لحالة بوليانية (مثل رسالة «لا صوت ألماني»).
 * كل استدعاء يلغي المؤقت السابق، و`cancel()` يُستدعى عند إلغاء تركيب المكوّن
 * فلا يُنفَّذ setState بعد الإلغاء.
 */
export function createFlashTimer(onChange: (visible: boolean) => void) {
  let id: ReturnType<typeof setTimeout> | undefined;
  return {
    show(ms: number): void {
      if (id !== undefined) clearTimeout(id);
      onChange(true);
      id = setTimeout(() => {
        id = undefined;
        onChange(false);
      }, ms);
    },
    cancel(): void {
      if (id !== undefined) {
        clearTimeout(id);
        id = undefined;
      }
    },
  };
}
