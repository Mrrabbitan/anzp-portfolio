"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkline } from "@/components/sparkline";
import { dashboardMetrics } from "@/lib/data/metrics";

function CountUp({ to, duration = 1.6 }: { to: string; duration?: number }) {
  // Numeric prefix counts up; rest renders as static text.
  const match = to.match(/^([<>]?\s*)([\d.,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const numericRaw = match?.[2] ?? "";
  const suffix = match?.[3] ?? to;
  const target = parseFloat(numericRaw.replace(/,/g, "")) || 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * target);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  const display = match ? formatLike(val, numericRaw) : to;
  return (
    <span ref={ref} className="num">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatLike(value: number, like: string) {
  const decimals = like.includes(".") ? like.split(".")[1].length : 0;
  if (like.includes(",")) {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }
  return value.toFixed(decimals);
}

export function PerformanceDashboard() {
  const t = useTranslations("dashboard");
  const locale = useLocale();

  return (
    <Section>
      <SectionHeader eyebrow="02 · Metrics" title={t("heading")} description={t("sub")} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardMetrics.map((m, i) => (
          <motion.div
            key={m.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
          >
            <Card className="group">
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-fg-muted">
                    {(m.label as any)[locale]}
                  </p>
                  <span className="num inline-flex items-center gap-1 text-[10px] text-success">
                    <TrendingUp className="h-3 w-3" />
                    {(m.delta as any)[locale]}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    <CountUp to={m.value} />
                  </span>
                  <span className="text-sm text-fg-muted">{m.unit}</span>
                </div>
                <Sparkline values={m.series} positive={m.positive} />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
