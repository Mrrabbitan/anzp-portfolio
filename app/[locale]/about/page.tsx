import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { FactorGridBg } from "@/components/factor-grid-bg";

const stages = [
  {
    title: { zh: "业务问题", en: "Business Problem" },
    desc: { zh: "把复杂业务转化为可量化的核心命题", en: "Translate complex business into a quantifiable hypothesis" }
  },
  {
    title: { zh: "因子化建模", en: "Factor Modeling" },
    desc: { zh: "将信号、特征、规则结构化为可复用的因子库", en: "Structure signals, features, rules into a reusable factor library" }
  },
  {
    title: { zh: "实验闭环", en: "Experiment Loop" },
    desc: { zh: "A/B / 灰度 / 回测 / CUPED 等实验闭环验证", en: "Validate through A/B, canary, backtesting, CUPED-driven experiments" }
  },
  {
    title: { zh: "归因迭代", en: "Attribution & Iteration" },
    desc: { zh: "SHAP / DID / DoubleML 归因驱动产品迭代", en: "Drive iteration with SHAP, DID, DoubleML-based attribution" }
  },
  {
    title: { zh: "产品化交付", en: "Productization" },
    desc: { zh: "封装为 SDK / 平台 / Agent 等可交付的产品形态", en: "Package as SDK, platform or agent for delivery" }
  }
];

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations("about");
  const bio = t.raw("bio") as string[];

  return (
    <>
      <Section className="overflow-hidden">
        <FactorGridBg />
        <SectionHeader eyebrow="01 · About" title={t("title")} description={t("lead")} />
        <div className="grid gap-6 lg:grid-cols-3">
          {bio.map((p, i) => (
            <Card key={i}>
              <CardContent className="p-6 text-sm leading-relaxed text-fg/90">
                <span className="num text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                  Chapter {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 whitespace-pre-line">{p}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="02 · Methodology" title={t("methodology")} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((s, i) => (
            <Card key={i}>
              <CardContent className="space-y-2 p-5">
                <span className="num text-[10px] tracking-[0.2em] text-grad font-medium">
                  STAGE / {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold">{(s.title as any)[locale]}</h3>
                <p className="text-xs text-fg-muted leading-relaxed">{(s.desc as any)[locale]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
