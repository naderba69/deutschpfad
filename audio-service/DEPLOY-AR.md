# نشر خدمة الصوت الخاصة — خطوات المالك

> الحالة: الملفات جاهزة، **لم يُختبر البناء داخل Docker ولا تحميل النماذج الحقيقية**. اختُبر في البيئة: تثبيت المحركات على Python 3.11 (نفس صورة Docker)، واختبارات pytest (16/16)، وتشغيل الخدمة من المجلد المُجمَّع نفسه (`/health` والحماية بالرمز).

## الخيار المختار: Hugging Face Space (Docker، HTTPS دائم)

> **تكلفة:** Docker Spaces تحتاج اشتراك **PRO** ($9 شهرياً) على الحساب الشخصي، حتى على الجهاز المجاني CPU Basic. الحساب المجاني لا يستطيع إنشاء Docker Space (الوثائق الرسمية، 2026). البديل المجاني الوحيد لا يصلح لهذه الخدمة. القرار بيد المالك.

### أ. تجميع مجلد الـ Space (على جهازك، فيه النماذج)
```bash
bash audio-service/scripts/build-hf-space.sh /مسار/مجلد-النماذج
```
يتحقق من وجود نموذج Piper (`.onnx` مع `.onnx.json`) ونموذج Vosk (فيه `am/final.mdl`)، ثم يُنتج `audio-service/dist/hf-space/` جاهزاً، ويطبع قيم المتغيرات المطلوبة.

### ب. إنشاء الـ Space
1. على huggingface.co: **New Space** ← SDK: **Docker** ← Blank ← Visibility: **Private**.
2. **Settings ← Secrets:** `AUDIO_SERVICE_TOKEN` = رمز طويل عشوائي (يُولَّد بـ `python -c "import secrets;print(secrets.token_urlsafe(32))"`).
3. **Settings ← Variables:** القيم التي طبعها السكربت، مع `PRONUNCIADA_LANG=de`.
4. ارفع محتويات `dist/hf-space/` إلى الـ Space: من حسابك بـ `git` (مع `git lfs`) أو بـ **Files ← Upload** في الواجهة. ملف `.gitattributes` يجعل `models/` عبر Git LFS.
5. انتظر البناء (Logs). عنوان الخدمة يكون: `https://<المالك>-<اسم-الـ-Space>.hf.space` (بحروف صغيرة).

### ج. التحقق
```bash
curl -s https://<عنوان-الـ-Space>/health
# المتوقع: {"ok":true,"engines":{"tts":true,"asr":true,"pronunciation":true}}
```
إن ظهر `false` فالسبب في سجلات الـ Space (`model-missing` أو `load-failed` وغيرهما).

### د. ربط الموقع (Vercel، بيد المالك)
- `AUDIO_SERVICE_URL=https://<عنوان-الـ-Space>` (HTTPS فقط)
- `AUDIO_SERVICE_TOKEN=<نفس رمز الـ Space>`
- `AUDIO_SERVICE_HF_TOKEN=<رمز قراءة من Hugging Face>` لأن الـ Space **خاص**. يرسله الخادم في `Authorization: Bearer`، ولا يصل إلى المتصفح.
- `TRUST_PROXY=1` (الموقع خلف وكيل موثوق).

### هـ. ما يجب معرفته
- **الشبكة الخارجة:** الـ Space يخرج عبر المنافذ 80 و443 و8080 فقط. Pronunciada تنزّل نموذجها عبر 443، فلا مشكلة.
- **المستخدم:** الحاوية تعمل بالمعرّف 1000 (الصورة تُنشئ المستخدم `audio` بهذا المعرّف).
- **النوم:** الـ Spaces على CPU Basic تنام بعد 48 ساعة بلا زيارات. أول طلب بعد النوم قد يتجاوز مهلة الموقع (20 ثانية)، فيعود المتعلم تلقائياً إلى صوت المتصفح دون عطل.
- **التخزين:** الـ Space المجاني لا يحفظ ملفات بين إعادة التشغيل؛ لذلك النماذج داخل الصورة.
- **الترخيص:** Piper بترخيص GPL-3.0-or-later، والقرار: استخدام خاص فقط. لذلك الـ Space **خاص**، ولا عنوان عام.

---

## الخيار البديل: خادم خاص بـ Docker (VPS)

### الخادم
- جهاز أو VPS بـ Docker، ومساحة لا تقل عن 2 GB للنماذج.
- منفذ 8081 داخلياً فقط، ويُعرض للإنترنت عبر وكيل HTTPS (مثل Caddy أو Nginx) **مع إخفاء المنفذ المباشر**.

### النماذج (تُنزَّل مرة واحدة يدوياً)
ضعها في مجلد `/srv/models` على الخادم:
- صوت Piper ألماني: ملف `.onnx` وملف `.onnx.json` بجانبه. تحقّق من ترخيص الصوت المختار قبل الاستخدام.
- نموذج Vosk ألماني: مجلد كامل.
- Pronunciada: تُنزَّل من Hugging Face عند أول تشغيل، أو تُنسخ مسبقاً إلى الخادم.

### البناء والتشغيل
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

### التحقق
```bash
curl -s http://127.0.0.1:8081/health
# المتوقع: {"ok":true,"engines":{"tts":true,"asr":true,"pronunciation":true}}
# إن ظهر false فالسبب في engines.problems؛ القيم: model-missing أو package-missing أو load-failed أو model-unavailable
```

### ربط الموقع (Vercel)
- `AUDIO_SERVICE_URL=https://<نطاق-الخادم>` (عبر HTTPS فقط)
- `AUDIO_SERVICE_TOKEN=<نفس الرمز>`
- `AUDIO_SERVICE_HF_TOKEN` غير مطلوب هنا (لا Hugging Face).
- `TRUST_PROXY=1` إن كان الموقع خلف وكيل موثوق، وإلا يشترك الجميع في حد معدل واحد.

### ما يجب تذكره
- قرار الترخيص: استخدام خاص على الخادم فقط، بلا توزيع. لا نشر عام قبل مراجعة قانونية.
- إصدار piper-tts المثبَّت حالياً 1.9.2 (بين 1.9 و2.0)، وترخيصه GPL-3.0-or-later كما في 1.9.1.
- الواجهة لا تستخدم هذه المسارات بعد؛ الصوت الذكي يصل إليها عبر `/api/speech/tts` فقط عند تفعيل المتغيرات.

## النشر المجاني (بلا تكلفة)

المشروع بلا تكلفة، لذلك لا يُستعمل Hugging Face Docker (مدفوع) ولا Render Standard (مدفوع). الخطة المقترحة: منصة مجانية بذاكرة 2 GB، مع تعطيل Pronunciada.

**قيود يجب قبولها:**
- **تعطيل Pronunciada** يعني أن تقييم النطق غير متاح. تبقى تحويل النص إلى كلام (Piper) وتحويل الكلام إلى نص (Vosk).
- **حد المعالج:** إن كانت المنصة تحدد الاستهلاك بـ 500 ثانية معالج يومياً، فقِس استهلاك الطلب الواحد قبل الاعتماد عليها.
- المنصة حديثة، ولم يُتحقق من استقرارها بعد. لا تعتمد عليها للإنتاج قبل اختبار طويل.
- لا تستعمل نفقاً أو بروكسياً على المنصة، فشروطها تمنعه.

**الخطوات:**
1. نزّل النماذج داخل مجلد الخدمة: `bash scripts/fetch-models.sh models`.
2. متغيرات البيئة في المنصة:
   - `AUDIO_SERVICE_TOKEN` (سر، اختر قيمة طويلة عشوائية)
   - `PIPER_MODEL=models/de_DE-thorsten-medium.onnx`
   - `PIPER_CONFIG=models/de_DE-thorsten-medium.onnx.json`
   - `VOSK_MODEL_DIR=models/vosk-de`
   - `PRONUNCIADA_ENABLED=0`
3. أمر التشغيل: `uvicorn app.main:create_app --factory --host 0.0.0.0 --port $PORT`
4. تحقق من `https://<عنوانك>/health`، ثم ضع العنوان في Vercel كقيمة `AUDIO_SERVICE_URL`، والسر نفسه في `AUDIO_SERVICE_TOKEN`.

**لم يُختبر بعد:** تشغيل النماذج الحقيقية على المنصة، واستهلاك الذاكرة والمعالج.

## خيارات النشر المجانية وما تغطيه

| الخيار | الذاكرة | النوم | التكلفة | بطاقة | تقييم النطق |
|---|---|---|---|---|---|
| **Oracle Always Free (VM)** | 12 GB (2 OCPU) | لا ينام | 0 | مطلوبة للتحقق فقط | **يعمل** |
| Uppcoder Spark | 2 GB | لا ينام | 0 | لا | يعمل مع حد 500 ثانية معالج يومياً (يحتاج قياساً) |
| Render Free | 512 MB | ينام بعد 15 دقيقة | 0 | لا | قد لا يكفي |

- **Oracle:** الأفضل لأن كل المحركات تعمل بثبات. تنبيهان: الخادم قد يُسترد إن بقي خاملاً (معالج وشبكة وذاكرة أقل من 20% لمدة أسبوع)، وقد لا تتوفر أجهزة المجان في المنطقة وقت الإنشاء. البطاقة للتحقق فقط، وتُعاد الحجوزات المؤقتة خلال 3-5 أيام دون رسوم، بشرط ألا تُرقّي الحساب إلى مدفوع.
- **على Oracle** تحتاج HTTPS أمام الخدمة (Caddy مع نطاق مجاني)، لأن السر يُرسل في الرأس. الخدمة نفسها لا تقدم HTTPS.
- النشر على Oracle: انسخ `deploy/audio-service.service` إلى `/etc/systemd/system/`، وفعّلها بـ `systemctl enable --now audio-service`.
