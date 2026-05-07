import Link from "next/link";
import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Download, ArrowLeft } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { work } from "@/lib/data/work";
import { dashboardMetrics } from "@/lib/data/metrics";
import { Button } from "@/components/ui/button";

export default function ResumePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("resumePage");

  return (
    <Section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild>
            <a
              href={`/api/resume/pdf?locale=${locale === "zh" ? "zh" : "en"}`}
              target="_blank"
              rel="noreferrer"
            >
              <Download className="h-4 w-4" />
              {t(locale === "zh" ? "downloadZh" : "downloadEn")}
            </a>
          </Button>
          <a
            href={`/api/resume/pdf?locale=${locale === "zh" ? "en" : "zh"}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-fg-muted underline-offset-4 hover:text-fg hover:underline"
          >
            {t("alsoDownload")}
          </a>
        </div>
      </div>

      <SectionHeader eyebrow="01 · Resume" title={t("title")} description={t("lead")} />

      {/* Quick metrics */}
      <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardMetrics.slice(0, 6).map((m) => (
          <div key={m.key} className="rounded-xl border border-border bg-bg-subtle/40 p-4">
            <div className="text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
              {(m.label as any)[locale]}
            </div>
            <div className="num mt-1 text-2xl font-semibold text-grad">
              {m.value} <span className="text-sm text-fg-muted">{m.unit}</span>
            </div>
            <div className="mt-1 text-[11px] text-fg-muted">{(m.delta as any)[locale]}</div>
          </div>
        ))}
      </div>

      {/* Experience compact */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-base font-semibold">Experience</h2>
          <div className="space-y-6">
            {work.map((w) => (
              <div key={w.id} className="grid gap-2 sm:grid-cols-[160px_1fr]">
                <div className="text-xs text-fg-muted">
                  <div className="num">{w.period}</div>
                  <div>{w.location}</div>
                  {w.current && <Badge tone="success" className="mt-1">Current</Badge>}
                </div>
                <div>
                  <div className="text-base font-semibold">
                    {(w.company as any)[locale]}
                  </div>
                  <div className="text-sm text-fg-muted">{(w.role as any)[locale]}</div>
                  <ul className="mt-2 space-y-1 text-sm text-fg/90">
                    {w.highlights.slice(0, 3).map((h, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-grad-brand" />
                        <span>{(h as any)[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Section>
  );
}
