"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { work } from "@/lib/data/work";

export default function WorkPage() {
  const t = useTranslations("work");
  const locale = useLocale();
  const [openId, setOpenId] = useState<string | null>(work[0]?.id ?? null);

  return (
    <Section>
      <SectionHeader eyebrow="01 · Work" title={t("title")} description={t("lead")} />

      <div className="relative">
        {/* timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/40 via-brand-violet/30 to-transparent" />

        <div className="space-y-4">
          {work.map((w, i) => {
            const open = openId === w.id;
            return (
              <div key={w.id} className="relative pl-16">
                {/* dot */}
                <div className="absolute left-3.5 top-6 grid h-5 w-5 place-items-center">
                  <div className="absolute inset-0 rounded-full bg-grad-brand opacity-30 blur-md" />
                  <div className="relative h-3 w-3 rounded-full bg-grad-brand ring-2 ring-bg" />
                </div>

                <Card>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : w.id)}
                    className="w-full text-left"
                  >
                    <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-subtle">
                          <span className="num">{w.period}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {w.location}
                          </span>
                          {w.current && <Badge tone="success">Current</Badge>}
                        </div>
                        <h3 className="text-lg font-semibold leading-tight">
                          {(w.company as any)[locale]}
                        </h3>
                        <p className="mt-0.5 text-sm text-fg-muted">{(w.role as any)[locale]}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {w.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-border bg-bg/60 px-1.5 py-0.5 text-[10px] text-fg-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <motion.div animate={{ rotate: open ? 180 : 0 }} className="text-fg-muted">
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </CardContent>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32 }}
                      >
                        <div className="hairline" />
                        <CardContent className="space-y-4 p-5">
                          <ul className="space-y-2 text-sm leading-relaxed text-fg/90">
                            {w.highlights.map((h, j) => (
                              <li key={j} className="flex gap-3">
                                <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-grad-brand" />
                                <span>{(h as any)[locale]}</span>
                              </li>
                            ))}
                          </ul>
                          {w.metrics && (
                            <div className="grid grid-cols-2 gap-3 border-t border-border pt-4 sm:grid-cols-4">
                              {w.metrics.map((m) => (
                                <div key={m.label}>
                                  <div className="text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                                    {m.label}
                                  </div>
                                  <div className="num mt-1 text-lg font-semibold text-grad">
                                    {m.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
