"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/animated-text";
import { Typewriter } from "@/components/typewriter";
import { FactorGridBg } from "@/components/factor-grid-bg";
import { heroSyntheticIC } from "@/lib/data/metrics";
import { siteConfig } from "@/lib/data/site";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const [icIdx, setIcIdx] = useState(0);
  const [now, setNow] = useState("");

  useEffect(() => {
    const id = setInterval(() => setIcIdx((i) => (i + 1) % heroSyntheticIC.length), 4200);
    setNow(new Date().toUTCString().replace("GMT", "UTC"));
    return () => clearInterval(id);
  }, []);

  const phrasesByLocale: Record<string, string[]> = {
    zh: [
      "把复杂业务变成可验证的因子。",
      "把模型黑盒变成可解释的决策。",
      "把交付项目变成可复用的产品。",
      "Decision through quantification."
    ],
    en: [
      "Turn complex business into verifiable factors.",
      "Turn black-box models into explainable decisions.",
      "Turn delivery projects into reusable products.",
      "Decision through quantification."
    ]
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-16 sm:pb-20 sm:pt-24">
      {/* Backdrops */}
      <FactorGridBg />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-20 h-96 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(99,102,241,0.18),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />

      <div className="container relative">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-bg-subtle/50 px-3 py-1 text-xs text-fg-muted backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand-violet/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-grad-brand" />
          </span>
          <span className="num">
            {t("metricLabel")}: <span className="text-fg">{heroSyntheticIC[icIdx].toFixed(3)}</span>
          </span>
          <span className="text-fg-subtle">·</span>
          <span className="num text-fg-subtle">
            {t("updatedLabel")} {now}
          </span>
        </motion.div>

        {/* Title */}
        <h1 className="text-display-lg font-display tracking-tight">
          <AnimatedText text={t("name")} className="text-fg" />
          <br />
          <span className="text-grad">
            <AnimatedText text={t("role")} delay={0.4} />
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-fg-muted max-w-2xl">{t("subRole")}</p>

        <p className="mt-6 max-w-2xl text-fg leading-relaxed">{t("lead")}</p>

        {/* Typewriter */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-bg-subtle/40 px-4 py-2 text-sm text-fg-muted">
          <span className="h-2 w-2 rounded-full bg-brand-blue" />
          <Typewriter phrases={phrasesByLocale[locale] ?? phrasesByLocale.en} className="text-fg" />
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={`/${locale}/strategies`}>
              {t("ctaPrimary")} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href={`/${locale}/resume`}>
              <FileText className="h-4 w-4" />
              {t("ctaSecondary")}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <a href={`https://github.com/${siteConfig.github}`} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
