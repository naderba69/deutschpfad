# نشر خدمة الصوت الخاصة — خطوات المالك

> الحالة: الملفات جاهزة، **لم يُختبر البناء ولا تحميل النماذج الحقيقية**. أول تشغيل على الخادم هو الاختبار الفعلي.

## 1. الخادم
- جهاز أو VPS بـ Docker، ومساحة لا تقل عن 2 GB للنماذج.
- منفذ 8081 داخلياً فقط، ويُعرض للإنترنت عبر وكيل HTTPS (مثل Caddy أو Nginx) **مع إخفاء المنفذ المباشر**.

## 2. النماذج (تُنزَّل مرة واحدة يدوياً)
ضعها في مجلد `/srv/models` على الخادم:
- صوت Piper ألماني: ملف `.onnx` وملف `.onnx.json` بجانبه. تحقّق من ترخيص الصوت المختار قبل الاستخدام.
- نموذج Vosk ألماني: مجلد كامل.
- Pronunciada: تُنزَّل من Hugging Face عند أول تشغيل، أو تُنسخ مسبقاً إلى الخادم.

## 3. البناء والتشغيل
```bash
docker build -t deutschpfad-audio ./audio-service
docker run -d --name audio --restart unless-stopped \
  -p 127.0.0.1:8081:8081 \
  -v /srv/models:/models:ro \
  -e AUDIO_SERVICE_TOKEN='<رمز طويل عشوائي>' \
  -e PIPER_MODEL=/models/de_DE-voice.onnx \
  -e PIPER_CONFIG=/models/de_DE-voice.onnx.json \
  -e VOSK_MODEL_DIR=/models/vosk-de \
  -e PRONUNCIADA_LANG=de \
  deutschpfad-audio
```

## 4. التحقق
```bash
curl -s http://127.0.0.1:8081/health
# المتوقع: {"ok":true,"engines":{"tts":true,"asr":true,"pronunciation":true}}
# إن ظهر false فالسبب في engines.problems؛ القيم: model-missing أو package-missing أو load-failed أو model-unavailable
```

## 5. ربط الموقع (Vercel، بيد المالك)
- `AUDIO_SERVICE_URL=https://<نطاق-الخادم>` (عبر HTTPS فقط)
- `AUDIO_SERVICE_TOKEN=<نفس الرمز>`
- `TRUST_PROXY=1` إن كان الموقع خلف وكيل موثوق، وإلا يشترك الجميع في حد معدل واحد.

## 6. ما يجب تذكره
- قرار الترخيص: استخدام خاص على الخادم فقط، بلا توزيع. لا نشر عام قبل مراجعة قانونية.
- الواجهة لا تستخدم هذه المسارات بعد؛ الصوت الذكي يصل إليها عبر `/api/speech/tts` فقط عند تفعيل المتغيرات.
