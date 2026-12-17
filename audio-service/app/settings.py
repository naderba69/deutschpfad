"""إعدادات الخدمة من متغيرات البيئة. لا قيم افتراضية لأي سر."""

from __future__ import annotations

import os
from collections.abc import Mapping
from dataclasses import dataclass


def _int(env: Mapping[str, str], name: str, default: int) -> int:
    raw = env.get(name, "").strip()
    if not raw:
        return default
    try:
        value = int(raw)
    except ValueError as exc:
        raise ValueError(f"{name} يجب أن يكون عدداً صحيحاً") from exc
    if value <= 0:
        raise ValueError(f"{name} يجب أن يكون أكبر من صفر")
    return value


def _flag(env: Mapping[str, str], name: str, default: bool) -> bool:
    raw = env.get(name, "").strip().lower()
    if not raw:
        return default
    return raw not in {"0", "false", "no", "off"}


def _opt(env: Mapping[str, str], name: str) -> str | None:
    value = env.get(name, "").strip()
    return value or None


@dataclass(frozen=True)
class Settings:
    # رمز مشترك مع موقع Next.js. بدونه ترفض كل نقاط النهاية المحمية.
    service_token: str | None
    # Piper (تحويل النص إلى كلام): ملف النموذج .onnx وملف الإعدادات .json
    piper_model: str | None
    piper_config: str | None
    # Vosk (تحويل الكلام إلى نص): مجلد النموذج كما ينزل من vosk-models
    vosk_model_dir: str | None
    # Pronunciada (تقييم النطق): لغة التقييم
    pronunciada_lang: str
    # حدود الحجم: تُطبَّق قبل أي معالجة
    max_upload_bytes: int
    max_tts_chars: int
    # تفعيل Pronunciada. إيقافه يوفّر الذاكرة ووقت المعالج (الخطة المجانية)، ولا يحمّل نموذجه
    pronunciada_enabled: bool = True

    @classmethod
    def from_env(cls, env: Mapping[str, str] | None = None) -> "Settings":
        source = os.environ if env is None else env
        return cls(
            service_token=_opt(source, "AUDIO_SERVICE_TOKEN"),
            piper_model=_opt(source, "PIPER_MODEL"),
            piper_config=_opt(source, "PIPER_CONFIG"),
            vosk_model_dir=_opt(source, "VOSK_MODEL_DIR"),
            pronunciada_lang=_opt(source, "PRONUNCIADA_LANG") or "de",
            max_upload_bytes=_int(source, "MAX_UPLOAD_BYTES", 2 * 1024 * 1024),
            max_tts_chars=_int(source, "MAX_TTS_CHARS", 300),
            pronunciada_enabled=_flag(source, "PRONUNCIADA_ENABLED", default=True),
        )
