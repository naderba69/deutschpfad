import Link from "next/link";
import {Github, Globe, Heart, Mail} from "lucide-react";

import {Logo} from "@/components/brand/logo";
import {Separator} from "@/components/ui/separator";
import {siteConfig} from "@/lib/site-config";

/**
 * فوتر الموقع — هوية قصيرة + روابط أساسية قليلة + المستويات + حقوق.
 * بقية الأدوات تُعرض داخل مسار التعلم (lib/learning-path-tools).
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* الهوية والتواصل */}
          <div className="max-w-md space-y-4">
            <Link href="/" className="inline-block rounded-lg py-1">
              <Logo idSuffix="-footer" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              منصة عربية لتعلّم الألمانية عبر تدريبات في نطاقات A1–B2، دون ادعاء اعتماد أو مطابقة رسمية.
            </p>
            <div className="flex items-center gap-2">
              {[
                { icon: Globe, label: "الموقع الرسمي", href: siteConfig.url },
                { icon: Github, label: "المستودع على GitHub", href: "https://github.com/naderba69/deutschpfad" },
                { icon: Mail, label: "البريد الإلكتروني", href: "mailto:info@deutschpfad.app" },
              ].map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* روابط أساسية + المستويات */}
          <nav aria-label="روابط الموقع" className="flex flex-col gap-5 text-sm sm:flex-row sm:gap-10">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {siteConfig.footerLinks["منصة"].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tap-target inline-flex items-center py-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2" aria-label="المستويات">
              {siteConfig.levelsNav.map((lvl) => (
                <li key={lvl.code}>
                  <Link
                    href={lvl.href}
                    className="tap-target inline-flex items-center rounded-full border bg-background px-3 py-1 font-de text-xs font-bold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {lvl.code}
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
