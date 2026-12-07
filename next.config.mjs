import withPWAInit from "@ducanh2912/next-pwa";

/**
 * إعدادات PWA عبر @ducanh2912/next-pwa
 * - dest: مكان توليد ملفات الـ Service Worker (public/sw.js)
 * - register: تسجيل تلقائي للـ Service Worker (لا يحتاج كود يدوي)
 * - skipWaiting: تفعيل النسخة الجديدة فوراً عند التحديث
 * - disable: تعطيل الـ SW في بيئة التطوير فقط حتى لا يعطّل الـ HMR
 * - runtimeCaching: تحسينات الكاش — الصور/الأيقونات CacheFirst،
 *   وملفات JS/CSS من المبنى CacheFirst (لها بصمات فريدة)،
 *   وباقي التنقلات NetworkFirst (الافتراضي) لضمان الحداثة.
 */
const isDev = process.env.NODE_ENV !== "production";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  // الصوت (~38 MB، 966 ملف) لا يُخزَّن مسبقاً: يُحمَّل عند أول استماع ويُحفظ
  // (انظر قاعدة audio-files في runtimeCaching). الإبقاء على الافتراضي + الصوت.
  publicExcludes: ["!noprecache/**/*", "!audio/**/*"],
  disable: process.env.NODE_ENV === "development",
  workboxOptions: {
    disableDevLogs: true,
    // حدّ الـ precache: مقطع المحتوى الدروسي ~2.65 MB ويجب أن يعمل دون إنترنت (PWA)،
    // فنرفع الحد إلى 4 MB بدل استبعاده من التخزين المسبق
    maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
    runtimeCaching: [
      {
        // صفحات التنقل: الشبكة أولاً مع نسخة احتياطية من الصفحة التي زارها المستخدم مسبقاً دون اتصال
        urlPattern: ({ request }) => request.mode === "navigate",
        handler: "NetworkFirst",
        options: {
          cacheName: "navigation-pages",
          networkTimeoutSeconds: 3,
          expiration: {
            maxEntries: 100,
            maxAgeSeconds: 7 * 24 * 60 * 60,
          },
          cacheableResponse: { statuses: [200] },
        },
      },
      {
        // الأصول الثابتة: أيقونات التطبيق وشعارات وصور عامة — تُخزَّن محلياً شهراً
        urlPattern: ({ url }) =>
          /\.(?:png|jpg|jpeg|svg|webp|gif|ico)$/i.test(url.pathname) &&
          !url.pathname.startsWith("/_next/"),
        handler: "CacheFirst",
        options: {
          cacheName: "static-assets",
          expiration: {
            maxEntries: 64,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 يوماً
          },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // ملفات الصوت: تُخزَّن عند أول استماع ثم تعمل دون اتصال (CacheFirst).
        // سقف 1200 ملف ≈ حجم المجموعة كاملة مع هامش، وتنتهي صلاحيتها بعد 60 يوماً.
        urlPattern: ({ url }) => /^\/audio\/.+\.mp3$/i.test(url.pathname),
        handler: "CacheFirst",
        options: {
          cacheName: "audio-files",
          expiration: {
            maxEntries: 1200,
            maxAgeSeconds: 60 * 24 * 60 * 60,
          },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // ملفات JS/CSS المبنية (لها بصمات محتوى فريدة) — تخزين دائم آمن
        urlPattern: ({ url }) => /\/_next\/static\/.+\.(?:js|css)$/i.test(url.pathname),
        handler: "CacheFirst",
        options: {
          cacheName: "next-static",
          expiration: {
            maxEntries: 128,
            maxAgeSeconds: 30 * 24 * 60 * 60,
          },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // صورة Docker فقط: إخراج مستقل (server.js + الاعتماديات الضرورية) — بناء Vercel لا يتغير
  ...(process.env.DOCKER_BUILD === "1" ? { output: "standalone" } : {}),
  // ضغط الاستجابات (gzip/brotli) عبر خادم Next المدمج عند الاستضافة الذاتية
  compress: true,
  // إخفاء ترويسة X-Powered-By (أمان + نظافة)
  poweredByHeader: false,
  // ESLint مفعّل بالكامل أثناء البناء — أي خطأ يوقف النشر
  // تحسين الحزم: عزل بيانات الدروس الكاملة في حزمة خاصة تُحمَّل فقط
  // عند الحاجة الفعلية (اختبار الوحدة)، بدل سحبها مع كل صفحات الاختبارات
  webpack(config) {
    const splitChunks = config.optimization?.splitChunks;
    if (splitChunks && typeof splitChunks === "object") {
      splitChunks.cacheGroups = {
        ...(splitChunks.cacheGroups ?? {}),
        lessonData: {
          test: /[\\/]src[\\/]data[\\/]lessons[\\/]/,
          idHint: "lesson-data",
          chunks: "all",
          priority: 40,
          reuseExistingChunk: true,
        },
      };
    }
    return config;
  },
  async headers() {
    // ═══ P1-03: رؤوس أمان عامة لكل الصفحات (تُطبَّق قبل قواعد المسارات) ═══
    const securityHeaders = [
      // يمنع المتصفح من تخمين نوع المحتوى
      { key: "X-Content-Type-Options", value: "nosniff" },
      // يحدد مصدر المرجع المُرسل مع الروابط
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      // يقيد وصول الكاميرا/الميكروفون/الجيولوكيشن لأطر خارجية
      { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=()" },
      // منع التضمين في iframes خارجية (clickjacking)
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          // 'unsafe-inline' في script-src مطلوب لثلاثة سكربتات مضمّنة في HTML الصفحات الثابتة:
          // سكربت الثيم (next-themes) وسكربتا تهيئة Next.js (self.__next_f). JSON-LD من نوع
          // application/ld+json لا يُنفَّذ كسكربت، فلا يحتاج إلى 'unsafe-inline'. أُزيل GTM غير المستخدم.
          // التطوير فقط: بيئة React/Next الحية تحتاج 'unsafe-eval'، وإلا تبقى الصفحات
          // على هياكل التحميل ولا تُهيَّأ. الإنتاج لا يتغير.
          `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
          // 'unsafe-inline' في style-src مطلوب لأساليب Next.js المُحقونة وقت التشغيل.
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data:",
          // أُزيل google-analytics (لا يوجد كود تتبع في المشروع).
          `connect-src 'self' https://generativelanguage.googleapis.com https://api.groq.com https://openrouter.ai${isDev ? " ws: wss:" : ""}`,
          "frame-ancestors 'self'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; "),
      },
    ];

    return [
      {
        // رؤوس الأمان على كل المسارات
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // الأيقونات والشعار: تغيير نادر → كاش طويل غير قابل للتغيير
        source: "/icons/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/logo.svg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // صفحة عدم الاتصال: نسمح بالتخزين حتى تُعرض عند الطيران
        source: "/offline",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default withPWA(nextConfig);
