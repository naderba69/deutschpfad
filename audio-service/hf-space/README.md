---
title: DeutschPfad Audio Service
emoji: 🎙️
colorFrom: blue
colorTo: gray
sdk: docker
app_port: 8081
pinned: false
---

# خدمة الصوت الخاصة لـ DeutschPfad

خدمة FastAPI للموقع فقط: تحويل نص إلى كلام (Piper)، وكلام إلى نص (Vosk)، وتقييم النطق (Pronunciada).

| المسار | الوظيفة | الحماية |
|---|---|---|
| `GET /health` | حالة المحركات بلا أسرار | عامة |
| `POST /v1/tts` | نص ← WAV | `X-Service-Token` |
| `POST /v1/asr` | WAV ← نص | `X-Service-Token` |
| `POST /v1/assess` | WAV + نص متوقع ← درجات النطق | `X-Service-Token` |

**إعداد الـ Space (بيد المالك):**
- Visibility: **Private** (استعمال خاص فقط؛ الوصول يتطلب رمز Hugging Face).
- Secrets: `AUDIO_SERVICE_TOKEN` (رمز طويل عشوائي، نفسه في Vercel).
- Variables: `PIPER_MODEL` و`PIPER_CONFIG` و`VOSK_MODEL_DIR` و`PRONUNCIADA_LANG=de`، بالقيم التي يطبعها سكربت البناء.

النماذج داخل الصورة (مجلد `models/`) لأن الـ Spaces المجانية لا تملك volumes.
ترخيص Piper: GPL-3.0-or-later، استخدام خاص فقط بقرار المالك.
