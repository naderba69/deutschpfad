"use client";

import * as React from "react";
import {Mic, MicOff, Trash2} from "lucide-react";

import {Button} from "@/components/ui/button";
import {
  createRecognitionEngine,
  isRecognitionSupported,
  type RecognitionEngine,
} from "@/lib/speech/speech-recognition";
import {
  deleteReply,
  getTaskReplies,
  saveInteractionReply,
  saveMediationReply,
  type ReplyKind,
  type ReplyMode,
  type StoredReply,
} from "@/lib/practice/replies";
import {cn} from "@/lib/utils";

/**
 * صندوق ردّ المتعلم — G-04.
 * يكتب المتعلم ردّه بنفسه (كتابة أو نطق عبر تعرّف المتصفح) ثم يحفظه على الجهاز.
 * لا يُصحَّح الرد ولا يُقيَّم. الردود المحفوظة تُعرض له ويمكنه حذف أي منها.
 */
export interface ReplyBoxProps {
  kind: ReplyKind;
  lessonId: string;
  taskId: string;
  /** رقم الجولة (للتفاعل فقط) */
  roundIndex?: number;
  /** لغة التعرف على الكلام، مثل de-DE أو ar */
  recognitionLang: string;
  /** لغة النص المكتوب للاتجاه والوسم */
  textLang: "de" | "ar";
  label: string;
  placeholder: string;
  /** يُستدعى بعد الحفظ أو عند التخطي (للتفاعل: لإظهار الخيارات) */
  onDone?: (saved: boolean) => void;
  /** نص زر التخطي؛ إن لم يُمرَّر لا يظهر الزر */
  skipLabel?: string;
}

export function ReplyBox(props: ReplyBoxProps) {
  const {kind, lessonId, taskId, roundIndex, recognitionLang, textLang, label, placeholder, onDone, skipLabel} = props;

  const [draft, setDraft] = React.useState("");
  const [listening, setListening] = React.useState(false);
  const [supported, setSupported] = React.useState(false);
  const [status, setStatus] = React.useState<string | null>(null);
  const [history, setHistory] = React.useState<StoredReply[]>([]);
  const [historyOk, setHistoryOk] = React.useState(true);
  const usedVoiceRef = React.useRef(false);
  const engineRef = React.useRef<RecognitionEngine | null>(null);
  const draftRef = React.useRef("");

  React.useEffect(() => {
    setSupported(isRecognitionSupported());
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  const loadHistory = React.useCallback(async () => {
    const res = await getTaskReplies(kind, lessonId, taskId, {roundIndex});
    setHistoryOk(res.ok);
    setHistory(res.replies);
  }, [kind, lessonId, taskId, roundIndex]);

  React.useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  // عند تغيير الجولة أو المهمة نفرغ المسودة ونوقف التعرف.
  React.useEffect(() => {
    engineRef.current?.abort();
    setListening(false);
    setDraft("");
    draftRef.current = "";
    usedVoiceRef.current = false;
    setStatus(null);
  }, [taskId, roundIndex]);

  const updateDraft = (value: string) => {
    draftRef.current = value;
    setDraft(value);
  };

  const toggleMic = () => {
    if (listening) {
      engineRef.current?.stop();
      setListening(false);
      return;
    }
    const engine = createRecognitionEngine({
      onResult: (text, isFinal) => {
        if (!isFinal) return;
        usedVoiceRef.current = true;
        const base = draftRef.current.trim();
        updateDraft(base ? `${base} ${text.trim()}` : text.trim());
      },
      onEnd: () => setListening(false),
      onError: (message) => {
        setListening(false);
        setStatus(`تعذّر التعرف على الكلام: ${message}`);
      },
    });
    if (!engine) {
      setSupported(false);
      return;
    }
    engineRef.current?.destroy();
    engineRef.current = engine;
    setStatus(null);
    engine.start(recognitionLang);
    setListening(true);
  };

  const save = async () => {
    const mode: ReplyMode = usedVoiceRef.current ? "spoken" : "typed";
    const ok = kind === "interaction-reply"
      ? await saveInteractionReply({lessonId, taskId, roundIndex: roundIndex ?? 0, raw: draft, mode})
      : await saveMediationReply({lessonId, taskId, raw: draft, mode});
    if (!ok) {
      setStatus("لم يُحفظ الرد: اكتب جملة تحتوي على كلمات.");
      return;
    }
    setStatus("حُفظ الرد على هذا الجهاز.");
    updateDraft("");
    usedVoiceRef.current = false;
    await loadHistory();
    onDone?.(true);
  };

  const remove = async (id: number) => {
    await deleteReply(id);
    await loadHistory();
  };

  const isEmpty = draft.trim().length === 0;

  return (
    <div className="space-y-2 rounded-xl border bg-card p-3">
      <label htmlFor={`reply-${kind}-${taskId}-${roundIndex ?? 0}`} className="text-xs font-bold text-muted-foreground">
        {label}
      </label>
      <textarea
        id={`reply-${kind}-${taskId}-${roundIndex ?? 0}`}
        value={draft}
        onChange={(e) => updateDraft(e.target.value)}
        placeholder={placeholder}
        rows={3}
        maxLength={600}
        dir={textLang === "de" ? "ltr" : "rtl"}
        lang={textLang}
        className={cn(
          "w-full rounded-lg border bg-background p-2 text-sm",
          textLang === "de" && "font-de",
        )}
      />
      <div className="flex flex-wrap items-center gap-2">
        {supported && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={toggleMic}
            aria-pressed={listening}
          >
            {listening ? <MicOff className="me-1 h-4 w-4" aria-hidden="true" /> : <Mic className="me-1 h-4 w-4" aria-hidden="true" />}
            {listening ? "أوقف التسجيل" : "انطق ردّك"}
          </Button>
        )}
        <Button type="button" size="sm" onClick={save} disabled={isEmpty}>
          احفظ ردّي على هذا الجهاز
        </Button>
        {skipLabel && onDone && (
          <Button type="button" size="sm" variant="ghost" onClick={() => onDone(false)}>
            {skipLabel}
          </Button>
        )}
      </div>
      {status && <p role="status" className="text-xs text-muted-foreground">{status}</p>}

      <div className="pt-1">
        <p className="text-xs font-bold text-muted-foreground">ردودك السابقة لهذه المهمة على هذا الجهاز</p>
        {!historyOk && <p className="text-xs text-destructive">تعذّرت قراءة الردود المحفوظة.</p>}
        {historyOk && history.length === 0 && <p className="text-xs text-muted-foreground">لا توجد ردود محفوظة بعد.</p>}
        <ul className="mt-1 space-y-1">
          {history.map((r) => (
            <li key={r.id} className="flex items-start gap-2 rounded-lg bg-muted/30 p-2 text-xs">
              <span className="min-w-0 flex-1">
                <span className={cn("block", textLang === "de" && "font-de")} dir={textLang === "de" ? "ltr" : "rtl"} lang={textLang}>
                  {r.text}
                </span>
                <span className="text-muted-foreground">
                  {r.mode === "spoken" ? "منطوق" : "مكتوب"} · {new Date(r.ts).toLocaleString("ar", {dateStyle: "short", timeStyle: "short"})}
                </span>
              </span>
              <button
                type="button"
                onClick={() => void remove(r.id)}
                className="shrink-0 rounded p-1 text-muted-foreground hover:text-destructive"
                aria-label="احذف هذا الرد من الجهاز"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
          تُحفظ الردود على هذا الجهاز فقط ولا تُرسل إلى أي خادم. لا يُصحَّح الرد آلياً ولا يُعطى له تقييم.
          التعرف على الكلام يعتمد على المتصفح، وقد يختلف دعمه ودقته من جهاز إلى آخر.
        </p>
      </div>
    </div>
  );
}
