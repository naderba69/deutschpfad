import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "التراخيص وذكر المصادر — DeutschPfad",
  description: "تراخيص المكتبات والبيانات الصوتية المستخدمة في خدمة الصوت الخاصة بالمنصة.",
};

interface LicenseEntry {
  name: string;
  role: string;
  license: string;
  note: string;
}

/** مصدر الحقيقة: حقول الترخيص في ملفات METADATA للحزم المثبّتة (مراجعة يدوية عند كل ترقية) */
const VOICE_SERVICE_LICENSES: LicenseEntry[] = [
  {
    name: "Piper (piper-tts 1.9.1)",
    role: "تحويل النص إلى كلام (الألمانية)",
    license: "GPL-3.0-or-later",
    note: "تشغيل الخدمة على خادم خاص لا يوزّع البرنامج؛ أي توزيع للبرنامج أو للخدمة يخضع لشروط GPL-3.0 ويحتاج مراجعة قبل النشر.",
  },
  {
    name: "Vosk",
    role: "التعرّف على الكلام",
    license: "Apache-2.0",
    note: "تُحمَّل نماذج اللغة الألمانية منفصلة على الخادم.",
  },
  {
    name: "Pronunciada 1.4.0",
    role: "تقييم النطق",
    license: "Apache-2.0 وCC-BY-SA-4.0 وCC-BY-4.0 وBSD-2-Clause وMIT",
    note: "بيانات CC-BY-SA-4.0 تفرض ذكر المصدر ومشاركة المشتقات بالترخيص نفسه، وCC-BY-4.0 تفرض ذكر المصدر. التقييم تجريبي ولم تُعاير دقته بعد.",
  },
];

export default function LicensesPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-balance text-3xl font-extrabold">التراخيص وذكر المصادر</h1>
      <p className="mt-3 text-muted-foreground">
        تُعرض هنا تراخيص المكتبات والبيانات التي تعتمد عليها خدمة الصوت. هذه الخدمة لا تعمل بعد
        على الموقع العام؛ وتُضاف إليه بعد تفعيل الخادم الخاص.
      </p>

      <div className="mt-8 space-y-4">
        {VOICE_SERVICE_LICENSES.map((entry) => (
          <section key={entry.name} className="rounded-2xl border bg-card p-5">
            <h2 className="text-base font-extrabold" dir="ltr">
              {entry.name}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{entry.role}</p>
            <p className="mt-2 text-sm">
              <span className="font-bold">الترخيص: </span>
              <span dir="ltr">{entry.license}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.note}</p>
          </section>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        للعودة إلى <Link href="/about" className="font-bold text-primary underline">صفحة عن المنصة</Link>.
      </p>
    </div>
  );
}
