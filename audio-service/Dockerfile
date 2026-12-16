# خدمة الصوت الخاصة — مسودة غير مُختبرة بالبناء (لم يُبنَ هذا الملف في بيئة التطوير)
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /srv/audio-service

# الحزم الأساسية والمحركات الاختيارية (Piper وVosk وPronunciada)
COPY pyproject.toml README.md ./
COPY app ./app
RUN pip install --no-cache-dir ".[engines]"

# المستخدم غير الجذري. النماذج: volume على /models (تشغيل الخادم)، أو تُنسخ داخل الصورة عبر scripts/build-hf-space.sh
# uid 1000: تشغيل Hugging Face Spaces يتوقع هذا المعرّف (الوثائق الرسمية)
RUN useradd --uid 1000 --no-create-home --shell /usr/sbin/nologin audio \
    && mkdir -p /models /var/cache/pronunciada && chown audio:audio /models /var/cache/pronunciada
# لا منزل للمستخدم غير الجذري؛ Pronunciada تنزّل نموذجها إلى هذا المسار الموثوق عند أول تشغيل
ENV PRONUNCIADA_CACHE=/var/cache/pronunciada
USER audio

EXPOSE 8081
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD python -c "import urllib.request,sys; sys.exit(0 if urllib.request.urlopen('http://127.0.0.1:8081/health', timeout=4).status==200 else 1)"

# المنفذ: PORT إن ضبطته المنصة (Render/Uppcoder)، وإلا 8081 (Hugging Face يستعمل app_port)
CMD ["sh", "-c", "exec uvicorn app.main:create_app --factory --host 0.0.0.0 --port ${PORT:-8081}"]
