#!/usr/bin/env python3
"""
قياس جهارة ملفات الصوت (EBU R128، LUFS) وكتابة manifest مع SHA-256 لكل ملف.
الاستخدام:  FFMPEG=/path/to/ffmpeg python3 scripts/measure-audio-loudness.py
يحتاج ffmpeg. الاختبار docs/audit/... عبر src/data/audio-loudness.test.ts لا يحتاج ffmpeg،
بل يتحقق من أن الملفات مطابقة (SHA-256) للقياس المسجّل.
"""
import glob, hashlib, json, os, re, subprocess

FF = os.environ.get("FFMPEG", "ffmpeg")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAX_TRUE_PEAK_DBFS = 0  # الحد: لا قص (0 dBTP). الملفات المُعدَّلة عُدّلت بسقف -1 dBTP.
OUT = os.path.join(ROOT, "docs/audit/audio-loudness-2026-10.json")

def lufs(path):
    r = subprocess.run([FF, "-hide_banner", "-nostats", "-i", path,
                        "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True)
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)
    if not i or not p:
        raise RuntimeError("ffmpeg measurement failed: " + path)
    return float(i[-1]), float(p[-1])

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()

entries = {}
for f in sorted(glob.glob(os.path.join(ROOT, "public/audio/**/*.mp3"), recursive=True)):
    rel = os.path.relpath(f, ROOT)
    integrated, peak = lufs(f)
    entries[rel] = {"lufs": integrated, "true_peak_dbfs": peak, "sha256": sha256(f)}

with open(OUT, "w", encoding="utf8") as fh:
    json.dump({"target_lufs": -19, "band_lufs": [-24, -17], "max_true_peak_dbfs": MAX_TRUE_PEAK_DBFS,
               "files": entries}, fh, ensure_ascii=False, indent=1)
print("wrote", len(entries), "entries to", os.path.relpath(OUT, ROOT))
