"""محركات وهمية: تختبر الخدمة نفسها (التوجيه والحدود والمصادقة) دون نماذج حقيقية."""

from __future__ import annotations

import io
import wave

import pytest
from fastapi.testclient import TestClient

from app.engines import Engines, InputError
from app.main import create_app
from app.settings import Settings

TOKEN = "test-token-123"


class FakeTts:
    def __init__(self) -> None:
        self.calls: list[str] = []

    def synthesize_wav(self, text: str) -> bytes:
        self.calls.append(text)
        return b"RIFF-fake-wav"


class FakeAsr:
    def __init__(self, text: str = "hallo welt") -> None:
        self.text = text

    def transcribe_wav(self, wav: bytes) -> str:
        if wav == b"bad":
            raise InputError("أرسل WAV بقناة واحدة و16 bit و16 kHz")
        return self.text


class FakeAssess:
    def assess(self, audio: bytes, text: str) -> dict:
        if text == "boom":
            raise RuntimeError("internal path /models/secret")
        return {"lang": "de", "text": text, "score": 0.8, "words": [], "warnings": []}


def make_wav(rate: int = 16_000, channels: int = 1, width: int = 2, frames: int = 1600) -> bytes:
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(channels)
        wf.setsampwidth(width)
        wf.setframerate(rate)
        wf.writeframes(b"\x00" * frames * channels * width)
    return buf.getvalue()


@pytest.fixture
def settings() -> Settings:
    return Settings(
        service_token=TOKEN,
        piper_model=None,
        piper_config=None,
        vosk_model_dir=None,
        pronunciada_lang="de",
        max_upload_bytes=64 * 1024,
        max_tts_chars=50,
    )


@pytest.fixture
def engines() -> Engines:
    return Engines(tts=FakeTts(), asr=FakeAsr(), assess=FakeAssess(), problems={})


@pytest.fixture
def client(settings: Settings, engines: Engines) -> TestClient:
    return TestClient(create_app(settings, engines))


@pytest.fixture
def auth() -> dict[str, str]:
    return {"X-Service-Token": TOKEN}
