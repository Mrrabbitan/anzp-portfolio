import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Github, Mail, Rss, Globe } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const links = [
    { href: `/${locale}/about`, label: tNav("about") },
    { href: `/${locale}/work`, label: tNav("work") },
    { href: `/${locale}/strategies`, label: tNav("strategies") },
    { href: `/${locale}/research`, label: tNav("research") },
    { href: `/${locale}/now`, label: tNav("now") },
    { href: `/${locale}/uses`, label: "Uses" },
    { href: `/${locale}/contact`, label: tNav("contact") },
    { href: `/${locale}/resume`, label: tNav("resume") }
  ];

  return (
    <footer className="border-t border-border mt-24 py-12">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-grad-brand text-[10px] font-bold text-white">
              AZP
            </span>
            An Zengping
          </Link>
          <p className="mt-3 text-sm text-fg-muted max-w-sm">
            Senior Product Architect · Quant Decision · LLM Agents · Factor Engineering.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm md:justify-self-center">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-fg-muted hover:text-fg">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="md:justify-self-end flex flex-col items-start md:items-end gap-3">
          <div className="flex gap-2">
            <a
              href={`https://github.com/${siteConfig.github}`}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full p-2 border border-border text-fg-muted hover:text-fg"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="rounded-full p-2 border border-border text-fg-muted hover:text-fg"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="/rss.xml"
              aria-label="RSS"
              className="rounded-full p-2 border border-border text-fg-muted hover:text-fg"
            >
              <Rss className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.url}
              aria-label="Site"
              className="rounded-full p-2 border border-border text-fg-muted hover:text-fg"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs text-fg-subtle">{t("copyright")}</p>
          <p className="text-xs text-fg-subtle">{t("builtWith")}</p>
        </div>
      </div>
    </footer>
  );
}
