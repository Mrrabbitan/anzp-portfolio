import { notFound } from "next/navigation";
import Link from "next/link";
import { unstable_setRequestLocale } from "next-intl/server";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkline } from "@/components/sparkline";
import { strategies } from "@/lib/data/strategies";

export function generateStaticParams() {
  return strategies.flatMap((s) =>
    ["zh", "en"].map((locale) => ({ locale, slug: s.slug }))
  );
}

export async function generateMetadata({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  const s = strategies.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: (s.title as any)[locale],
    description: (s.summary as any)[locale]
  };
}

export default function StrategyPage({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  unstable_setRequestLocale(locale);
  const s = strategies.find((x) => x.slug === slug);
  if (!s) notFound();

  // synthetic series for visual hero
  const series = Array.from({ length: 60 }, (_, i) => Math.sin(i / 4) * 0.6 + Math.random() * 0.4);

  return (
    <Section>
      <Link
        href={`/${locale}/strategies`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to strategies
      </Link>

      <header className="mb-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge tone={s.status === "shipped" ? "success" : "violet"}>{s.status}</Badge>
          <Badge tone="muted">{s.category}</Badge>
          <span className="num text-xs text-fg-subtle">{s.date}</span>
        </div>
        <h1 className="text-display tracking-tight text-grad">
          {(s.title as any)[locale]}
        </h1>
        <p className="mt-4 max-w-2xl text-fg-muted leading-relaxed">
          {(s.summary as any)[locale]}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {s.stack.map((x) => (
            <span
              key={x}
              className="rounded-md border border-border bg-bg-subtle/40 px-2 py-0.5 text-[11px] text-fg-muted"
            >
              {x}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2">
          {s.github && (
            <a
              href={s.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-subtle/60 px-3 py-1.5 text-xs text-fg hover:border-border-strong"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
          {s.demo && (
            <a
              href={s.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-subtle/60 px-3 py-1.5 text-xs text-fg hover:border-border-strong"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live demo
            </a>
          )}
        </div>
      </header>

      <Card className="mb-10">
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="num text-[10px] uppercase tracking-[0.2em] text-fg-muted">
              Synthetic IC time series · for illustration
            </span>
            <span className="num text-xs text-fg-subtle">{series.length} ticks</span>
          </div>
          <Sparkline values={series} positive />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                  {m.label}
                </div>
                <div className="num mt-1 text-2xl font-semibold text-grad">{m.value}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="prose-quant p-6">
          <h2 className="mb-3 text-lg font-semibold">Background & Hypothesis</h2>
          <p className="text-sm text-fg-muted leading-relaxed">
            {(s.summary as any)[locale]} 详细的方法、回测与归因报告将在 v1 上线后补充至此页面，并同步开源到对应 GitHub 仓库。
          </p>

          <h2 className="mt-8 mb-3 text-lg font-semibold">Architecture</h2>
          <pre className="rounded-xl border border-border bg-bg/60 p-4 text-xs text-fg-muted">
{`[ Data Source ]   ──>  [ Factor Engine ]  ──>  [ Decision Layer ]
        |                       |                        |
        ▼                       ▼                        ▼
   ${s.stack[0] ?? "raw"}            LightGBM / Qwen NLP      Backtrader / Live`}
          </pre>

          <h2 className="mt-8 mb-3 text-lg font-semibold">Roadmap</h2>
          <ul className="list-disc pl-5 text-sm text-fg-muted">
            <li>v0.1 · Baseline factors + IC report</li>
            <li>v0.2 · NLP factor (announcement / research / news) + ensemble</li>
            <li>v0.3 · Walk-forward validation + Sharpe / max-drawdown</li>
            <li>v1.0 · Open-sourced repo + post + interactive page</li>
          </ul>
        </CardContent>
      </Card>
    </Section>
  );
}
