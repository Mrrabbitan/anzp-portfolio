import { notFound } from "next/navigation";
import Link from "next/link";
import { unstable_setRequestLocale } from "next-intl/server";
import { ArrowLeft, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { research } from "@/lib/data/research";
import { researchBody } from "@/lib/data/research-content";

export function generateStaticParams() {
  return research.flatMap((r) =>
    ["zh", "en"].map((locale) => ({ locale, slug: r.slug }))
  );
}

export async function generateMetadata({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  const r = research.find((x) => x.slug === slug);
  if (!r) return {};
  return {
    title: (r.title as any)[locale],
    description: (r.description as any)[locale]
  };
}

export default function ResearchEntry({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  unstable_setRequestLocale(locale);
  const r = research.find((x) => x.slug === slug);
  if (!r) notFound();
  const body =
    researchBody[slug]?.[locale as "zh" | "en"] ??
    `# ${(r.title as any)[locale]}\n\n${(r.description as any)[locale]}\n\n_(Full content forthcoming.)_`;

  // Lightweight markdown rendering — sufficient for v1 without an MDX pipeline.
  const html = body
    .replace(/```([\s\S]*?)```/g, (_, code) => `<pre>${escapeHtml(code)}</pre>`)
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/(?:<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    .replace(/^---$/gm, "<hr/>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^([^<\n].+)$/gm, (m, p1) => (m.startsWith("<") ? m : `<p>${p1}</p>`));

  return (
    <Section>
      <Link
        href={`/${locale}/research`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to research
      </Link>

      <header className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-fg-subtle">
          <Badge tone={r.status === "published" ? "success" : "violet"}>{r.status}</Badge>
          <span className="num">{r.date}</span>
          <span className="num inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {r.readingMinutes} min
          </span>
        </div>
        <h1 className="text-display tracking-tight text-grad">
          {(r.title as any)[locale]}
        </h1>
      </header>

      <Card>
        <CardContent className="p-6">
          <article
            className="prose-quant max-w-none [&_h1]:hidden [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_p]:my-3 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-fg/90 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_li]:text-sm [&_li]:text-fg-muted [&_pre]:my-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-bg/60 [&_pre]:p-4 [&_pre]:text-[11px] [&_pre]:text-fg-muted [&_code]:rounded [&_code]:bg-bg/60 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[12px] [&_strong]:text-fg [&_hr]:my-8 [&_hr]:border-border"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </CardContent>
      </Card>
    </Section>
  );
}

function escapeHtml(s: string) {
  return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
}
