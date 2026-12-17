import Link from "next/link";
import {Github, Globe, Heart, Mail} from "lucide-react";

import {Logo} from "@/components/brand/logo";
import {Separator} from "@/components/ui/separator";
import {siteConfig} from "@/lib/site-config";

/**
 * فوتر الموقع — ثلاثة أقسام واضحة:
 *   1) المستويات (A1–B2) مع وصف قصير لكل مستوى، وكل منها يفتح قسمه في مسار التعلم.
 *   2) المنصة: الصفحات الأساسية (الروابط نفسها من `siteConfig.footerLinks`).
 *   3) تواصل: الموقع والمستودع والبريد.
 * وتحت الأقسام: تنويه عدم الاعتماد، وحقوق النشر.
 * بقية الأدوات تُعرض داخل مسار التعلم (lib/learning-path-tools).
 */

const LEVEL_DESCRIPTIONS: Record<string, string> = {
  A1: "الأساسيات: التحية والتعريف والأرقام",
  A2: "الحياة اليومية: السفر والمواعيد والخدمات",
  B1: "الاستقلالية: الآراء والحكايات والكتابة",
  B2: "الكفاءة المتقدمة: النصوص والنقاش والتحرير",
};

const CONTACT_LINKS = [
  { icon: Globe, label: "الموقع الرسمي", href: siteConfig.url },
  { icon: Github, label: "المستودع على GitHub", href: "https://github.com/naderba69/deutschpfad" },
  { icon: Mail, label: "البريد الإلكتروني", href: "mailto:info@deutschpfad.app" },
] as const;

const headingClass = "mb-3 text-xs font-extrabold tracking-wide text-foreground";
const linkClass =
  "tap-target inline-flex items-center py-1 text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        {/* الهوية */}
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-block w-fit rounded-lg py-1">
            <Logo idSuffix="-footer" />
          </Link>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            منصة عربية لتعلّم الألمانية عبر تدريبات في نطاقات A1–B2، دون ادعاء اعتماد أو مطابقة رسمية.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* ١ المستويات */}
          <nav aria-labelledby="footer-levels-heading">
            <h2 id="footer-levels-heading" className={headingClass}>
              المستويات
            </h2>
            <ul className="space-y-2">
              {siteConfig.levelsNav.map((lvl) => (
                <li key={lvl.code}>
                  <Link href={lvl.href} className="group flex items-start gap-2 rounded-md py-1">
                    <span className="font-de inline-flex min-w-10 justify-center rounded-full border bg-background px-2 py-0.5 text-xs font-bold text-primary transition-colors group-hover:border-primary/40">
                      {lvl.code}
                    </span>
                    <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                      {LEVEL_DESCRIPTIONS[lvl.code] ?? ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ٢ المنصة */}
          <nav aria-labelledby="footer-platform-heading">
            <h2 id="footer-platform-heading" className={headingClass}>
              المنصة
            </h2>
            <ul className="flex flex-col">
              {siteConfig.footerLinks["منصة"].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ٣ تواصل */}
          <nav aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading" className={headingClass}>
              تواصل
            </h2>
            <ul className="flex flex-col gap-1">
              {CONTACT_LINKS.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={linkClass}
                  >
                    <Icon className="me-2 h-4 w-4" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {siteConfig.name}{" "}
            <span className="font-de" dir="ltr">
              (DeutschPfad)
            </span>{" "}
            — جميع الحقوق محفوظة
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            صُنع بحب للمتعلمين العرب
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
