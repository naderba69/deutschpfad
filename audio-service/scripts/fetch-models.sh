#!/usr/bin/env bash
# يُنزّل النماذج المجانية الثلاثة من مصادرها الرسمية إلى مجلد models/ ويتحقق منها.
# الاستعمال: bash scripts/fetch-models.sh [مجلد_النماذج]
# يخرج برمز 1 عند أي فشل. لا يُنزّل Pronunciada (ضخمة، وتُعطَّل بـ PRONUNCIADA_ENABLED=0).
set -euo pipefail

DIR="${1:-models}"
mkdir -p "$DIR"
cd "$DIR"

md5_of() {
  if command -v md5sum >/dev/null 2>&1; then md5sum "$1" | cut -d' ' -f1; else md5 -q "$1"; fi
}

fetch_checked() {  # fetch_checked URL FILE EXPECTED_MD5
  local url="$1" file="$2" want="$3"
  if [ -f "$file" ] && [ "$(md5_of "$file")" = "$want" ]; then
    echo "موجود ومطابق: $file"
    return 0
  fi
  echo "تنزيل: $file"
  curl -fL --retry 3 -o "$file" "$url"
  if [ "$(md5_of "$file")" != "$want" ]; then
    echo "فشل التحقق من md5 لـ $file" >&2
    rm -f "$file"
    exit 1
  fi
}

# Piper (صوت Thorsten، CC0). md5 من فهرس rhasspy/piper-voices.
PIPER_BASE="https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/medium"
fetch_checked "$PIPER_BASE/de_DE-thorsten-medium.onnx" de_DE-thorsten-medium.onnx a129b00fb3078df43c96bab6c94535c0
fetch_checked "$PIPER_BASE/de_DE-thorsten-medium.onnx.json" de_DE-thorsten-medium.onnx.json 843a7bd7272724f750534dd5a26d1aad

# Vosk (small، Apache 2.0). لا يوجد md5 منشور هنا، فنتحقق من البنية بعد الفك.
if [ ! -f vosk-de/am/final.mdl ]; then
  echo "تنزيل Vosk small-de-0.15"
  curl -fL --retry 3 -o vosk-model-small-de-0.15.zip https://alphacephei.com/vosk/models/vosk-model-small-de-0.15.zip
  rm -rf vosk-model-small-de-0.15
  unzip -q vosk-model-small-de-0.15.zip
  mv vosk-model-small-de-0.15 vosk-de
  rm -f vosk-model-small-de-0.15.zip
fi
test -f vosk-de/am/final.mdl || { echo "نموذج Vosk غير مكتمل: vosk-de/am/final.mdl مفقود" >&2; exit 1; }

echo "تم. النماذج في $(pwd)"
