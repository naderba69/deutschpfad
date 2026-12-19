#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
#  build-hf-space.sh — يجمّع مجلد Hugging Face Space (Docker) جاهزاً للدفع.
#
#  الاستعمال:  bash audio-service/scripts/build-hf-space.sh <مجلد-النماذج> [مجلد-الإخراج]
#
#  مجلد النماذج يجب أن يحوي:
#    · ملف Piper: <اسم>.onnx مع <اسم>.onnx.json بجانبه
#    · نموذج Vosk: مجلد فيه am/final.mdl
#  يُنسخ كل شيء إلى models/ داخل الصورة، ويطبع قيم المتغيرات الواجب ضبطها على الـ Space.
#  لا يُلتزم شيء من هذا المجلد في Git الرئيسي (dist/ ومجلد النماذج مستبعدان).
# ═══════════════════════════════════════════════════════════════════════════
set -euo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
MODELS="${1:-}"
OUT="${2:-$HERE/dist/hf-space}"

if [ -z "$MODELS" ]; then
  echo "الاستعمال: $0 <مجلد-النماذج> [مجلد-الإخراج]" >&2
  exit 2
fi
if [ ! -d "$MODELS" ]; then
  echo "مجلد النماذج غير موجود: $MODELS" >&2
  exit 1
fi

# ── Piper: ملف .onnx وملف .json بجانبه بالاسم نفسه ──
PIPER_ONNX="$(find "$MODELS" -maxdepth 1 -type f -name '*.onnx' | sort | sed -n '1p')"
if [ -z "$PIPER_ONNX" ]; then
  echo "لا يوجد ملف Piper (.onnx) في $MODELS" >&2
  exit 1
fi
PIPER_CFG="${PIPER_ONNX}.json"
if [ ! -f "$PIPER_CFG" ]; then
  echo "ملف الإعدادات مفقود بجانب النموذج: $(basename "$PIPER_CFG")" >&2
  exit 1
fi

# ── Vosk: مجلد نموذج كامل فيه am/final.mdl ──
VOSK_DIR=""
while IFS= read -r mdl; do
  candidate="$(dirname "$(dirname "$mdl")")"
  VOSK_DIR="$candidate"
  break
done < <(find "$MODELS" -mindepth 3 -maxdepth 3 -type f -path '*/am/final.mdl' | sort)
if [ -z "$VOSK_DIR" ]; then
  echo "لا يوجد نموذج Vosk (مجلد فيه am/final.mdl) داخل $MODELS" >&2
  exit 1
fi

rm -rf "$OUT"
mkdir -p "$OUT/models"
cp -R "$HERE/app" "$HERE/pyproject.toml" "$OUT/"
cp "$HERE/hf-space/README.md" "$HERE/hf-space/.gitattributes" "$OUT/"
cp -R "$MODELS"/. "$OUT/models/"
find "$OUT" -name '__pycache__' -type d -prune -exec rm -rf {} +

# Dockerfile الأساسي مع سطر نسخ النماذج قبل USER audio
awk '/^USER audio/{print "COPY --chown=audio:audio models/ /models/"} {print}' \
  "$HERE/Dockerfile" > "$OUT/Dockerfile"
grep -q '^COPY --chown=audio:audio models/ /models/$' "$OUT/Dockerfile" || {
  echo "فشل إدراج سطر نسخ النماذج في Dockerfile" >&2
  exit 1
}

echo "تم تجميع الـ Space في: $OUT"
echo "قيم المتغيرات لإعداد الـ Space (Settings → Variables):"
echo "  PIPER_MODEL=/models/$(basename "$PIPER_ONNX")"
echo "  PIPER_CONFIG=/models/$(basename "$PIPER_CFG")"
echo "  VOSK_MODEL_DIR=/models/$(basename "$VOSK_DIR")"
echo "  PRONUNCIADA_LANG=de"
echo "والسر (Settings → Secrets): AUDIO_SERVICE_TOKEN"
