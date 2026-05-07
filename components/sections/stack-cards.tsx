"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Brain, BarChart3, LayoutGrid } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";

const tiles = [
  { key: "ai", icon: Brain, accent: "from-brand-blue/30" },
  { key: "quant", icon: BarChart3, accent: "from-brand-indigo/30" },
  { key: "product", icon: LayoutGrid, accent: "from-brand-violet/30" }
] as const;

export function StackCards() {
  const t = useTranslations("stacks");
  return (
    <Section className="pt-0">
      <SectionHeader eyebrow="01 · Capabilities" title={t("heading")} />
      <div className="grid gap-5 md:grid-cols-3">
        {tiles.map((tile, i) => {
          const Icon = tile.icon;
          const ns = t.raw(tile.key) as { title: string; tags: string[] };
          return (
            <motion.div
              key={tile.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="group h-full overflow-hidden">
                <div
                  className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${tile.accent} via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-bg-subtle/80 text-grad ring-1 ring-border-strong">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="num text-[10px] font-medium tracking-[0.2em] text-fg-muted">
                        STACK / {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="text-base font-semibold leading-snug">{ns.title}</h3>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ns.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-bg/60 px-2 py-1 text-[11px] text-fg-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
