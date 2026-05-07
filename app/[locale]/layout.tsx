import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Providers } from "@/components/providers";
import { locales } from "@/i18n";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "site" });
  return {
    title: { default: `${t("name")} · ${t("title")}`, template: `%s · ${t("name")}` },
    description: t("description"),
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: { zh: `${siteConfig.url}/zh`, en: `${siteConfig.url}/en` }
    },
    openGraph: {
      title: `${t("name")} · ${t("title")}`,
      description: t("description"),
      url: `${siteConfig.url}/${locale}`,
      locale: locale === "zh" ? "zh_CN" : "en_US"
    }
  };
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) notFound();
  unstable_setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning className="scroll-smooth">
      <body className="min-h-screen bg-bg text-fg font-sans">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
