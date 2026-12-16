"""إعدادات النشر: تفعيل Pronunciada من البيئة، والاستماع على المنفذ الذي تمرّره المنصة."""

from __future__ import annotations

from pathlib import Path

import app.engines as engines
from app.engines import load_engines
from app.settings import Settings


def test_pronunciada_enabled_by_default_and_can_be_disabled() -> None:
    assert Settings.from_env({}).pronunciada_enabled is True
    for off in ("0", "false", "NO", " off "):
        assert Settings.from_env({"PRONUNCIADA_ENABLED": off}).pronunciada_enabled is False
    assert Settings.from_env({"PRONUNCIADA_ENABLED": "1"}).pronunciada_enabled is True


def test_disabled_pronunciada_is_never_constructed(monkeypatch) -> None:
    def boom(*_args, **_kwargs):  # pragma: no cover - يجب ألا يُستدعى
        raise AssertionError("Pronunciada must not load when disabled")

    monkeypatch.setattr(engines, "PronunciadaAssess", boom)
    loaded = load_engines(Settings.from_env({"PRONUNCIADA_ENABLED": "0"}))
    assert loaded.assess is None
    assert loaded.problems["pronunciation"] == "not-configured"


def test_dockerfile_listens_on_platform_port() -> None:
    dockerfile = (Path(__file__).resolve().parent.parent / "Dockerfile").read_text(encoding="utf-8")
    cmd_line = next(line for line in dockerfile.splitlines() if line.startswith("CMD "))
    assert "${PORT:-8081}" in cmd_line
