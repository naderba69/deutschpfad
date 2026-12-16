# خدمة الصوت الخاصة (مسودة)

خدمة FastAPI صغيرة تعمل على خادم خاص، وتوفّر ثلاث وظائف للموقع عبر `/api/speech/*`:

| المسار | المحرك | الوظيفة |
|---|---|---|
| `POST /v1/tts` | Piper (`piper-tts`) | نص ألماني ← WAV |
| `POST /v1/asr` | Vosk | WAV 16 kHz mono 16-bit ← نص |
| `POST /v1/assess` | Pronunciada | WAV + نص متوقع ← درجات النطق |
| `GET /health` | — | حالة المحركات فقط (بلا أسرار) |

## الإعداد

```bash
pip install -e ".[engines,dev]"
export AUDIO_SERVICE_TOKEN="<رمز طويل عشوائي>"       # بدونه ترفض المسارات المحمية (503)
export PIPER_MODEL=/srv/models/de_DE-thorsten-medium.onnx
export PIPER_CONFIG=/srv/models/de_DE-thorsten-medium.onnx.json
export VOSK_MODEL_DIR=/srv/models/vosk-model-de
export PRONUNCIADA_LANG=de
uvicorn app.main:create_app --factory --host 0.0.0.0 --port 8081
```

على الموقع (Vercel أو غيره): `AUDIO_SERVICE_URL=https://<الخادم>` و`AUDIO_SERVICE_TOKEN` بالقيمة نفسها.
بلا هذين المتغيرين تعيد المسارات `not-configured` ويعود المتصفح إلى صوته.

## ملاحظات تشغيل

- النماذج لا تُخزَّن في Git (انظر `.gitignore`). تُنزَّل مرة واحدة على الخادم.
- Pronunciada تنزّل نموذجها من Hugging Face عند أول تحميل؛ إن تعذّر ذلك يظهر `model-unavailable` في `/health`.
- الاختبارات (`pytest`) تستخدم محركات وهمية؛ **لم يُختبر تحميل النماذج الحقيقية بعد.**

## الترخيص وذكر المصدر

التراخيص المُتحقَّق منها من ملفات METADATA للحزم المثبّتة (piper-tts 1.9.1، vosk 0.3.45، pronunciada 1.4.0):

- **Piper (piper-tts 1.9.1): GPL-3.0-or-later.** قرار المالك: استخدام خاص على الخادم فقط، بلا توزيع للبرنامج، ولا يُوضع في المتصفح أو ملفات التطبيق. لا نشر عام قبل مراجعة قانونية. نماذج الأصوات لها تراخيص مستقلة وتُراجَع عند اختيار كل صوت.
- **Vosk: Apache-2.0.** نماذج اللغة تُحمَّل منفصلة وتُراجَع تراخيصها.
- **Pronunciada 1.4.0: Apache-2.0 وCC-BY-SA-4.0 وCC-BY-4.0 وBSD-2-Clause وMIT.** قبِل المالك الاستخدام مع ذكر المصدر. بيانات CC-BY-SA تفرض مشاركة المشتقات بالترخيص نفسه.

صفحة التراخيص العامة: `/about/licenses` (ملف `src/app/about/licenses/page.tsx`).
