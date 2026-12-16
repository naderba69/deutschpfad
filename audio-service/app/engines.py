"""المحركات الثلاثة خلف واجهات بسيطة. كل محرك اختياري ويُحمَّل بكسل.

- Piper: تحويل النص إلى كلام (WAV)
- Vosk: تحويل الكلام إلى نص (WAV 16 kHz، mono، 16-bit)
- Pronunciada: تقييم النطق على مستوى الصوت والكلمة والجملة
"""

from __future__ import annotations

import io
import json
import os
import wave
from dataclasses import dataclass
from typing import Any, Protocol

from .settings import Settings


class InputError(ValueError):
    """الملف لا يطابق ما يحتاجه المحرك (مثلاً صيغة صوت غير مدعومة)."""


class TtsEngine(Protocol):
    def synthesize_wav(self, text: str) -> bytes: ...


class AsrEngine(Protocol):
    def transcribe_wav(self, wav: bytes) -> str: ...


class AssessEngine(Protocol):
    def assess(self, audio: bytes, text: str) -> dict[str, Any]: ...


# ── تحقق من صيغة الصوت قبل تمريره إلى Vosk ─────────────────────────

VOSK_RATE = 16_000


def check_vosk_wav(wav: bytes) -> wave.Wave_read:
    """يعيد قارئ WAV بعد التحقق من 16 kHz mono 16-bit. يرفض غير ذلك بدل تحويل صامت."""
    try:
        reader = wave.open(io.BytesIO(wav), "rb")
    except (wave.Error, EOFError) as exc:
        raise InputError("الملف ليس WAV صالحاً") from exc
    if reader.getnchannels() != 1 or reader.getsampwidth() != 2 or reader.getframerate() != VOSK_RATE:
        reader.close()
        raise InputError("أرسل WAV بقناة واحدة و16 bit و16 kHz")
    return reader


# ── Piper ─────────────────────────────────────────────────────────

class PiperTts:
    def __init__(self, model: str, config: str | None) -> None:
        try:
            from piper_tts import PiperVoice  # type: ignore[import-not-found]
        except ImportError:  # الاسم القديم للحزمة
            from piper import PiperVoice  # type: ignore[import-not-found]
        self._voice = PiperVoice.load(model, config_path=config)

    def synthesize_wav(self, text: str) -> bytes:
        buf = io.BytesIO()
        with wave.open(buf, "wb") as wf:
            self._voice.synthesize_wav(text, wf)
        return buf.getvalue()


# ── Vosk ──────────────────────────────────────────────────────────

class VoskAsr:
    def __init__(self, model_dir: str) -> None:
        import vosk  # type: ignore[import-not-found]

        vosk.SetLogLevel(-1)
        self._vosk = vosk
        self._model = vosk.Model(model_dir)

    def transcribe_wav(self, wav: bytes) -> str:
        reader = check_vosk_wav(wav)
        try:
            rec = self._vosk.KaldiRecognizer(self._model, VOSK_RATE)
            while True:
                chunk = reader.readframes(4000)
                if not chunk:
                    break
                rec.AcceptWaveform(chunk)
            return str(json.loads(rec.FinalResult()).get("text", "")).strip()
        finally:
            reader.close()


# ── Pronunciada ───────────────────────────────────────────────────

def _r(value: float | None, digits: int = 3) -> float | None:
    return None if value is None else round(float(value), digits)


def assessment_to_dict(res: Any) -> dict[str, Any]:
    """تحويل نتيجة Pronunciada إلى JSON ثابت. يقرأ الحقول الموثّقة فقط."""
    return {
        "lang": res.lang,
        "text": res.text,
        "score": _r(res.prob),
        "fluency": _r(getattr(res, "fluency", None)),
        "completeness": _r(getattr(res, "completeness", None)),
        "words": [
            {
                "text": w.text,
                "score": _r(w.prob),
                "start": _r(w.start, 2),
                "end": _r(w.end, 2),
                "omitted": bool(w.omitted),
                "phones": [
                    {"ipa": p.ipa, "score": _r(p.prob), "start": _r(p.start, 2), "end": _r(p.end, 2)}
                    for p in w.phones
                ],
            }
            for w in res.words
        ],
        "warnings": list(res.warnings),
    }


class PronunciadaAssess:
    def __init__(self, lang: str) -> None:
        import pronunciada  # type: ignore[import-not-found]

        self._scorer = pronunciada.Scorer(lang)
        self._error = pronunciada.AudioError

    def assess(self, audio: bytes, text: str) -> dict[str, Any]:
        try:
            res = self._scorer.score(audio, text)
        except self._error as exc:
            raise InputError("تعذّرت قراءة الصوت") from exc
        return assessment_to_dict(res)


# ── التحميل ───────────────────────────────────────────────────────

@dataclass
class Engines:
    tts: TtsEngine | None = None
    asr: AsrEngine | None = None
    assess: AssessEngine | None = None
    # سبب تعطيل كل محرك (رموز قصيرة بلا تفاصيل داخلية) لعرضها في /health
    problems: dict[str, str] | None = None

    def status(self) -> dict[str, bool]:
        return {"tts": self.tts is not None, "asr": self.asr is not None, "pronunciation": self.assess is not None}


def _try(name: str, problems: dict[str, str], factory) -> Any:
    try:
        return factory()
    except ImportError:
        problems[name] = "package-missing"
    except FileNotFoundError:
        problems[name] = "model-missing"
    except Exception as exc:  # noqa: BLE001 — لا نكشف تفاصيل الخطأ الداخلية
        # تنزيل نموذج Pronunciada من Hugging Face يحتاج وصولاً مرة واحدة من الخادم
        problems[name] = "model-unavailable" if type(exc).__name__ == "ModelDownloadError" else "load-failed"
    return None


def load_engines(settings: Settings) -> Engines:
    problems: dict[str, str] = {}
    tts = asr = assess = None
    if not settings.piper_model:
        problems["tts"] = "not-configured"
    elif not os.path.isfile(settings.piper_model):
        problems["tts"] = "model-missing"
    else:
        tts = _try("tts", problems, lambda: PiperTts(settings.piper_model, settings.piper_config))
    if not settings.vosk_model_dir:
        problems["asr"] = "not-configured"
    elif not os.path.isdir(settings.vosk_model_dir):
        problems["asr"] = "model-missing"
    else:
        asr = _try("asr", problems, lambda: VoskAsr(settings.vosk_model_dir))
    if settings.pronunciada_enabled:
        assess = _try("pronunciation", problems, lambda: PronunciadaAssess(settings.pronunciada_lang))
    else:
        problems["pronunciation"] = "not-configured"
    return Engines(tts=tts, asr=asr, assess=assess, problems=problems)
