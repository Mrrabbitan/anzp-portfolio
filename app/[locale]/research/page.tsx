import Link from "next/link";
import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Clock, ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { research } from "@/lib/data/research";

export default function ResearchPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("researchPage");
  const tR = useTranslations("research");

  return (
    <Section>
      <SectionHeader eyebrow="01 · Notes" title={t("title")} description={t("lead")} />

      <div className="grid gap-3">
        {research.map((r) => (
          <Link key={r.slug} href={`/${locale}/research/${r.slug}`} className="group">
            <Card className="transition-transform group-hover:-translate-y-0.5">
              <CardContent className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex flex-1 flex-col">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <Badge
                      tone={r.status === "published" ? "success" : r.status === "draft" ? "violet" : "muted"}
                    >
                      {r.status}
                    </Badge>
                    {r.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-bg/60 px-1.5 py-0.5 text-[10px] text-fg-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-base font-semibold leading-snug transition-colors group-hover:text-grad">
                    {(r.title as any)[locale]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-fg-muted">
                    {(r.description as any)[locale]}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-fg-subtle">
                  <span className="num">{r.date}</span>
                  <span className="num inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {r.readingMinutes} {tR("minRead")}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
