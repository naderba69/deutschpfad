"""نقاط النهاية. الأعمال الثقيلة (CPU) في دوال عادية ليعمل FastAPI على threadpool."""

from __future__ import annotations

import hmac
import re
from typing import Annotated, Any

from fastapi import Depends, FastAPI, File, Form, Header, UploadFile
from fastapi.responses import JSONResponse, Response

from .engines import Engines, InputError, load_engines
from .settings import Settings

# أحرف التحكم ممنوعة في نص التحويل إلى كلام
_CONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def _error(status: int, code: str, detail: str | None = None) -> JSONResponse:
    body: dict[str, Any] = {"error": code}
    if detail:
        body["detail"] = detail
    return JSONResponse(body, status_code=status)


class _ServiceError(Exception):
    """يحمل استجابة جاهزة من تبعية التحقق إلى معالج الاستثناء."""

    def __init__(self, response: JSONResponse) -> None:
        super().__init__("service error")
        self.response = response


def create_app(settings: Settings | None = None, engines: Engines | None = None) -> FastAPI:
    cfg = settings or Settings.from_env()
    eng = engines or load_engines(cfg)
    app = FastAPI(title="DeutschPfad audio service", version="1.0.0", docs_url=None, redoc_url=None)

    def require_token(x_service_token: Annotated[str | None, Header()] = None) -> None:
        # بلا رمز مُعدّ: ترفض كل نقطة محمية (فشل مغلق)، لا وصول مفتوح
        if not cfg.service_token:
            raise _ServiceError(_error(503, "service-not-configured"))
        if not x_service_token or not hmac.compare_digest(x_service_token, cfg.service_token):
            raise _ServiceError(_error(401, "unauthorized"))

    @app.exception_handler(_ServiceError)
    def _handle(_, exc: "_ServiceError") -> JSONResponse:
        return exc.response

    @app.get("/health")
    def health() -> dict[str, Any]:
        # لا تكشف أي إعداد أو مسار؛ فقط ما هو مفعّل
        return {"ok": True, "engines": eng.status()}

    @app.post("/v1/tts", dependencies=[Depends(require_token)])
    def tts(payload: dict[str, Any]) -> Response:
        if eng.tts is None:
            return _error(503, "engine-unavailable", (eng.problems or {}).get("tts"))
        text = payload.get("text")
        if not isinstance(text, str) or not text.strip():
            return _error(400, "invalid-text")
        text = text.strip()
        if len(text) > cfg.max_tts_chars:
            return _error(413, "text-too-long")
        if _CONTROL.search(text):
            return _error(400, "invalid-text")
        try:
            wav = eng.tts.synthesize_wav(text)
        except Exception:  # noqa: BLE001
            return _error(500, "engine-error")
        return Response(content=wav, media_type="audio/wav", headers={"Cache-Control": "no-store"})

    async def _read_upload(audio: UploadFile) -> bytes | JSONResponse:
        data = await audio.read(cfg.max_upload_bytes + 1)
        if len(data) > cfg.max_upload_bytes:
            return _error(413, "upload-too-large")
        if not data:
            return _error(400, "empty-audio")
        return data

    @app.post("/v1/asr", dependencies=[Depends(require_token)])
    async def asr(audio: Annotated[UploadFile, File()]) -> Response:
        if eng.asr is None:
            return _error(503, "engine-unavailable", (eng.problems or {}).get("asr"))
        data = await _read_upload(audio)
        if isinstance(data, JSONResponse):
            return data
        try:
            text = eng.asr.transcribe_wav(data)
        except InputError as exc:
            return _error(422, "invalid-audio", str(exc))
        except Exception:  # noqa: BLE001
            return _error(500, "engine-error")
        return JSONResponse({"text": text})

    @app.post("/v1/assess", dependencies=[Depends(require_token)])
    async def assess(
        audio: Annotated[UploadFile, File()],
        text: Annotated[str, Form()],
    ) -> Response:
        if eng.assess is None:
            return _error(503, "engine-unavailable", (eng.problems or {}).get("pronunciation"))
        expected = text.strip()
        if not expected or len(expected) > cfg.max_tts_chars:
            return _error(400, "invalid-text")
        data = await _read_upload(audio)
        if isinstance(data, JSONResponse):
            return data
        try:
            return JSONResponse(eng.assess.assess(data, expected))
        except InputError as exc:
            return _error(422, "invalid-audio", str(exc))
        except Exception:  # noqa: BLE001
            return _error(500, "engine-error")

    return app
