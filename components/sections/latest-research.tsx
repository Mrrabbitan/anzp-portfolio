"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { research } from "@/lib/data/research";
import { Clock, ArrowUpRight } from "lucide-react";

export function LatestResearch() {
  const t = useTranslations("research");
  const locale = useLocale();
  const items = research.filter((r) => r.status !== "planned").slice(0, 3);

  return (
    <Section>
      <SectionHeader eyebrow="04 · Notes" title={t("heading")} />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((r) => (
          <Link key={r.slug} href={`/${locale}/research/${r.slug}`} className="group">
            <Card className="h-full transition-transform group-hover:-translate-y-0.5">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center gap-2">
                  <Badge tone={r.status === "published" ? "success" : "violet"}>
                    {r.status}
                  </Badge>
                  <span className="num text-[10px] text-fg-subtle">{r.date}</span>
                </div>
                <h3 className="line-clamp-2 text-base font-semibold leading-snug transition-colors group-hover:text-grad">
                  {(r.title as any)[locale]}
                </h3>
                <p className="line-clamp-2 text-xs text-fg-muted leading-relaxed">
                  {(r.description as any)[locale]}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-3 text-[10px] text-fg-subtle">
                  <span className="num inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {r.readingMinutes} {t("minRead")}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-right">
        <Link
          href={`/${locale}/research`}
          className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
        >
          {t("viewAll")}
        </Link>
      </div>
    </Section>
  );
}
