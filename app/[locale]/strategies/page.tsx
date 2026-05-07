"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";
import { strategies } from "@/lib/data/strategies";

const filters = [
  { id: "all", label: { zh: "全部", en: "All" } },
  { id: "personal", label: { zh: "个人作品", en: "Personal" } },
  { id: "work", label: { zh: "工作里程碑", en: "Work" } }
] as const;

export default function StrategiesPage() {
  const t = useTranslations("strategies");
  const locale = useLocale();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = strategies.filter((s) => filter === "all" || s.category === filter);

  return (
    <Section>
      <SectionHeader eyebrow="01 · Strategies" title={t("title")} description={t("lead")} />

      <div className="mb-8 flex flex-wrap items-center gap-1.5">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
              filter === f.id
                ? "bg-grad-brand text-white shadow-glow"
                : "border border-border text-fg-muted hover:text-fg"
            }`}
          >
            {(f.label as any)[locale]}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.06 }}
          >
            <TiltCard intensity={5}>
              <Card className="h-full">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge
                        tone={
                          s.status === "shipped"
                            ? "success"
                            : s.status === "in-progress"
                            ? "blue"
                            : "violet"
                        }
                      >
                        {s.status}
                      </Badge>
                      <Badge tone="muted">{s.category}</Badge>
                      {s.visibility === "private" && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300"
                          title="Private repo · NDA-protected"
                        >
                          <Lock className="h-2.5 w-2.5" /> Private · NDA
                        </span>
                      )}
                    </div>
                    <span className="num text-xs text-fg-subtle">{s.date}</span>
                  </div>

                  <Link href={`/${locale}/strategies/${s.slug}`} className="block">
                    <h3 className="text-lg font-semibold leading-snug">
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

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {s.stack.slice(0, 5).map((x) => (
                        <span
                          key={x}
                          className="rounded-md border border-border bg-bg/60 px-1.5 py-0.5 text-[10px] text-fg-muted"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      {s.github && s.visibility !== "private" && (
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
                      {s.visibility === "private" && (
                        <span
                          aria-label="Private NDA"
                          className="rounded-full border border-amber-500/30 bg-amber-500/10 p-1.5 text-amber-300"
                        >
                          <Lock className="h-3.5 w-3.5" />
                        </span>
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
    </Section>
  );
}
