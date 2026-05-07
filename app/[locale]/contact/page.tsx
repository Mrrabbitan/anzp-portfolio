import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import {
  Mail,
  Phone,
  MessageCircle,
  Github,
  Rss
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/data/site";

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("contact");

  const items: {
    icon: typeof Mail;
    label: string;
    value: string;
    href?: string;
  }[] = [
    { icon: Mail, label: t("email"), value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: t("phone"), value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: t("wechat"), value: siteConfig.wechat },
    { icon: Github, label: t("github"), value: `github.com/${siteConfig.github}`, href: `https://github.com/${siteConfig.github}` },
    { icon: Rss, label: t("rss"), value: "/rss.xml", href: "/rss.xml" }
  ];

  return (
    <Section>
      <SectionHeader eyebrow="01 · Contact" title={t("title")} description={t("lead")} />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const Icon = it.icon;
          const Inner = (
            <Card className="h-full transition-transform group-hover:-translate-y-0.5">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-border-strong bg-bg/60 text-grad">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                    {it.label}
                  </div>
                  <div className="num text-sm text-fg group-hover:text-grad">
                    {it.value}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
          return it.href ? (
            <a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel={it.href.startsWith("http") ? "noreferrer" : undefined}
              className="group block"
            >
              {Inner}
            </a>
          ) : (
            <div key={it.label} className="group block">
              {Inner}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
