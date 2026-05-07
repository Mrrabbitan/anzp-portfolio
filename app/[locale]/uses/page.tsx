import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { uses } from "@/lib/data/uses";

export default function UsesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("uses");
  return (
    <Section>
      <SectionHeader eyebrow="01 · Uses" title={t("title")} description={t("lead")} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {uses.map((g, i) => (
          <Card key={i}>
            <CardContent className="space-y-2 p-5">
              <h3 className="text-sm font-semibold text-grad">
                {(g.heading as any)[locale]}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-fg-muted">
                {g.items.map((it, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-fg-subtle">›</span> {it}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
