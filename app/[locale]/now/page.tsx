import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { now } from "@/lib/data/now";

export default function NowPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("now");
  return (
    <Section>
      <SectionHeader eyebrow="01 · Now" title={t("title")} description={t("lead")} />
      <p className="mb-6 text-sm text-fg-muted">
        <span className="num text-fg">As of {now.asOf}</span> · {(now.intro as any)[locale]}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {now.sections.map((s, i) => (
          <Card key={i}>
            <CardContent className="space-y-2 p-5">
              <span className="num text-[10px] uppercase tracking-[0.2em] text-grad">
                {String(i + 1).padStart(2, "0")} · {(s.heading as any)[locale]}
              </span>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-fg/90">
                {s.items.map((it, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-grad-brand" />
                    <span>{(it as any)[locale]}</span>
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
