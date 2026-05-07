"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { featuredStrategies } from "@/lib/data/strategies";
import { TiltCard } from "@/components/tilt-card";

export function FeaturedStrategies() {
  const t = useTranslations("featured");
  const locale = useLocale();

  return (
    <Section>
      <SectionHeader eyebrow="03 · Strategies" title={t("heading")} />
      <div className="grid gap-5 md:grid-cols-2">
        {featuredStrategies.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
          >
            <TiltCard>
              <Card className="group h-full">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center justify-between">
                    <Badge tone={s.status === "shipped" ? "success" : s.status === "in-progress" ? "blue" : "violet"}>
                      {s.status}
                    </Badge>
                    <span className="num text-xs text-fg-subtle">{s.date}</span>
                  </div>

                  <Link href={`/${locale}/strategies/${s.slug}`} className="block">
                    <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-grad">
                      {(s.title as any)[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-fg-muted leading-relaxed line-clamp-3">
                      {(s.summary as any)[locale]}
                    </p>
                  </Link>

                  <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                    {s.metrics.slice(0, 3).map((m) => (
                      <div key={m.label} className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                          {m.label}
                        </span>
                        <span className="num text-sm font-medium text-fg">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {s.stack.slice(0, 4).map((x) => (
                        <span
                          key={x}
                          className="rounded-md border border-border bg-bg/60 px-1.5 py-0.5 text-[10px] text-fg-muted"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      {s.github && (
                        <a
                          href={s.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub"
                          className="rounded-full border border-border p-1.5 text-fg-muted hover:text-fg"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <Link
                        href={`/${locale}/strategies/${s.slug}`}
                        aria-label="Open strategy"
                        className="rounded-full border border-border p-1.5 text-fg-muted hover:text-fg"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TiltCard>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 text-right">
        <Link
          href={`/${locale}/strategies`}
          className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
        >
          {t("viewAll")}
        </Link>
      </div>
    </Section>
  );
}
