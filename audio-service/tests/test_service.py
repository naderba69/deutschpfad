from __future__ import annotations

from types import SimpleNamespace

from app.engines import Engines, InputError, assessment_to_dict, check_vosk_wav, load_engines
from app.main import create_app
from app.settings import Settings
from fastapi.testclient import TestClient

from tests.conftest import TOKEN, FakeAsr, FakeTts, make_wav

# ── الصحة وعدم كشف الإعدادات ──────────────────────────────────────

def test_health_is_public_and_reports_only_engine_flags(client):
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body == {"ok": True, "engines": {"tts": True, "asr": True, "pronunciation": True}}
    assert TOKEN not in res.text


# ── المصادقة: فشل مغلق ─────────────────────────────────────────────

def test_protected_routes_reject_missing_or_wrong_token(client):
    assert client.post("/v1/tts", json={"text": "Hallo"}).status_code == 401
    assert client.post("/v1/tts", json={"text": "Hallo"}, headers={"X-Service-Token": "nope"}).status_code == 401


def test_no_token_configured_refuses_everything(engines):
    cfg = Settings(service_token=None, piper_model=None, piper_config=None, vosk_model_dir=None,
                   pronunciada_lang="de", max_upload_bytes=1024, max_tts_chars=50)
    c = TestClient(create_app(cfg, engines))
    res = c.post("/v1/tts", json={"text": "Hallo"}, headers={"X-Service-Token": "anything"})
    assert res.status_code == 503
    assert res.json() == {"error": "service-not-configured"}


# ── TTS ───────────────────────────────────────────────────────────

def test_tts_returns_wav(client, auth):
    res = client.post("/v1/tts", json={"text": "  Guten Tag  "}, headers=auth)
    assert res.status_code == 200
    assert res.headers["content-type"] == "audio/wav"
    assert res.headers["cache-control"] == "no-store"
    assert res.content == b"RIFF-fake-wav"


def test_tts_input_rules(client, auth):
    assert client.post("/v1/tts", json={"text": "   "}, headers=auth).status_code == 400
    assert client.post("/v1/tts", json={"text": 5}, headers=auth).status_code == 400
    assert client.post("/v1/tts", json={"text": "x" * 51}, headers=auth).json() == {"error": "text-too-long"}
    assert client.post("/v1/tts", json={"text": "a\x00b"}, headers=auth).status_code == 400


def test_tts_unavailable_names_reason_only(settings, auth):
    eng = Engines(tts=None, asr=None, assess=None, problems={"tts": "package-missing"})
    c = TestClient(create_app(settings, eng))
    res = c.post("/v1/tts", json={"text": "Hallo"}, headers=auth)
    assert res.status_code == 503
    assert res.json() == {"error": "engine-unavailable", "detail": "package-missing"}


# ── ASR ───────────────────────────────────────────────────────────

def test_asr_returns_text(client, auth):
    res = client.post("/v1/asr", files={"audio": ("a.wav", make_wav(), "audio/wav")}, headers=auth)
    assert res.status_code == 200
    assert res.json() == {"text": "hallo welt"}


def test_asr_rejects_oversized_and_empty_uploads(settings, engines, auth):
    small = Settings(**{**settings.__dict__, "max_upload_bytes": 100})
    c = TestClient(create_app(small, engines))
    big = c.post("/v1/asr", files={"audio": ("a.wav", b"x" * 101, "audio/wav")}, headers=auth)
    assert big.status_code == 413
    empty = c.post("/v1/asr", files={"audio": ("a.wav", b"", "audio/wav")}, headers=auth)
    assert empty.status_code == 400


def test_asr_invalid_audio_is_422_with_safe_message(client, auth):
    res = client.post("/v1/asr", files={"audio": ("a.wav", b"bad", "audio/wav")}, headers=auth)
    assert res.status_code == 422
    assert res.json()["error"] == "invalid-audio"


# ── تقييم النطق ───────────────────────────────────────────────────

def test_assess_returns_scores(client, auth):
    res = client.post("/v1/assess", data={"text": "Guten Tag"},
                      files={"audio": ("a.wav", make_wav(), "audio/wav")}, headers=auth)
    assert res.status_code == 200
    assert res.json()["text"] == "Guten Tag"
    assert res.json()["score"] == 0.8


def test_assess_engine_errors_do_not_leak_details(client, auth):
    res = client.post("/v1/assess", data={"text": "boom"},
                      files={"audio": ("a.wav", make_wav(), "audio/wav")}, headers=auth)
    assert res.status_code == 500
    assert res.json() == {"error": "engine-error"}
    assert "secret" not in res.text


def test_assess_requires_text(client, auth):
    res = client.post("/v1/assess", files={"audio": ("a.wav", make_wav(), "audio/wav")}, headers=auth)
    assert res.status_code == 422


# ── صيغة الصوت لـ Vosk ───────────────────────────────────────────

def test_vosk_accepts_only_16k_mono_16bit():
    assert check_vosk_wav(make_wav()).getframerate() == 16_000
    for bad in (make_wav(rate=44_100), make_wav(channels=2), make_wav(width=1)):
        try:
            check_vosk_wav(bad)
        except InputError:
            pass
        else:  # pragma: no cover
            raise AssertionError("صيغة غير مدعومة قُبلت")
    try:
        check_vosk_wav(b"not a wav")
    except InputError:
        pass
    else:  # pragma: no cover
        raise AssertionError("ملف غير WAV قُبل")


# ── تحويل نتيجة Pronunciada ──────────────────────────────────────

def test_assessment_mapping_uses_documented_fields_only():
    phone = SimpleNamespace(ipa="ʏ", prob=0.91234, start=0.1, end=0.2)
    word = SimpleNamespace(text="für", prob=0.5, start=0.0, end=0.4, omitted=False, phones=[phone])
    res = SimpleNamespace(lang="de", text="für", prob=0.5, fluency=None, completeness=1.0,
                          words=[word], warnings=["quiet"])
    out = assessment_to_dict(res)
    assert out["score"] == 0.5
    assert out["fluency"] is None
    assert out["words"][0]["phones"][0] == {"ipa": "ʏ", "score": 0.912, "start": 0.1, "end": 0.2}
    assert out["warnings"] == ["quiet"]


# ── التحميل بلا إعدادات ──────────────────────────────────────────

def test_load_engines_without_configuration_disables_everything():
    cfg = Settings(service_token=TOKEN, piper_model=None, piper_config=None, vosk_model_dir=None,
                   pronunciada_lang="de", max_upload_bytes=1024, max_tts_chars=50)
    eng = load_engines(cfg)
    assert eng.status()["tts"] is False and eng.status()["asr"] is False
    assert eng.problems["tts"] == "not-configured"
    assert eng.problems["asr"] == "not-configured"


def test_load_engines_with_missing_model_file_reports_reason():
    cfg = Settings(service_token=TOKEN, piper_model="/nonexistent/voice.onnx", piper_config=None,
                   vosk_model_dir="/nonexistent/vosk", pronunciada_lang="de",
                   max_upload_bytes=1024, max_tts_chars=50)
    eng = load_engines(cfg)
    assert eng.tts is None and eng.asr is None
    assert eng.problems["tts"] == "model-missing"
    assert eng.problems["asr"] == "model-missing"
