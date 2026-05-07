// Code-driven PDF resume rendered via @react-pdf/renderer.
// All copy is sourced from lib/data/{site,work,metrics,strategies,resume}.ts so the user can
// update wording by editing those files only. Visual constants are isolated below.

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Svg,
  Defs,
  LinearGradient,
  Stop,
  Rect,
} from "@react-pdf/renderer";

import { siteConfig } from "@/lib/data/site";
import { work } from "@/lib/data/work";
import { dashboardMetrics } from "@/lib/data/metrics";
import { strategies } from "@/lib/data/strategies";
import { resumeMeta, type Bi } from "@/lib/data/resume";

// ─────────────────────────────────────────────────────────────────────────────
// Visual tokens
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  ink: "#0f172a",
  inkMuted: "#475569",
  inkSubtle: "#94a3b8",
  border: "#e2e8f0",
  borderSoft: "#f1f5f9",
  surface: "#f8fafc",
  brand: "#3b82f6",
  brandAlt: "#8b5cf6",
  white: "#ffffff",
} as const;

const F = {
  hero: 22,
  h1: 14,
  h2: 11,
  body: 9,
  small: 8,
  micro: 7,
} as const;

const SPACE = {
  page: 36,
  sectionGap: 14,
  blockGap: 8,
  itemGap: 5,
} as const;

const FAMILY = "NotoSansSC";

const styles = StyleSheet.create({
  page: {
    paddingTop: SPACE.page + 14, // room for fixed header
    paddingBottom: SPACE.page + 14, // room for fixed footer
    paddingHorizontal: SPACE.page,
    fontFamily: FAMILY,
    fontSize: F.body,
    color: C.ink,
    lineHeight: 1.5,
  },

  // Fixed running header
  pageHeader: {
    position: "absolute",
    top: 18,
    left: SPACE.page,
    right: SPACE.page,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: F.micro,
    color: C.inkSubtle,
    paddingBottom: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: C.borderSoft,
    borderBottomStyle: "solid",
  },

  // Fixed running footer
  pageFooter: {
    position: "absolute",
    bottom: 18,
    left: SPACE.page,
    right: SPACE.page,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: F.micro,
    color: C.inkSubtle,
    paddingTop: 6,
    borderTopWidth: 0.5,
    borderTopColor: C.borderSoft,
    borderTopStyle: "solid",
  },

  // Hero
  heroName: {
    fontSize: F.hero,
    fontWeight: "bold",
    color: C.ink,
    letterSpacing: 0.2,
  },
  heroSub: {
    marginTop: 2,
    fontSize: F.h2,
    color: C.inkMuted,
    fontWeight: "normal",
  },
  heroChips: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  heroChip: {
    fontSize: F.small,
    color: C.inkMuted,
    backgroundColor: C.surface,
    borderRadius: 2,
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginRight: 4,
    marginBottom: 4,
    borderWidth: 0.5,
    borderColor: C.border,
    borderStyle: "solid",
  },
  heroContact: {
    marginTop: 8,
    fontSize: F.small,
    color: C.inkMuted,
  },
  heroDivider: {
    marginTop: 10,
    marginBottom: SPACE.sectionGap,
  },

  // Section header
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  sectionIndex: {
    fontSize: F.small,
    color: C.brand,
    marginRight: 6,
    fontWeight: "bold",
    letterSpacing: 0.4,
  },
  sectionTitle: {
    fontSize: F.h1,
    fontWeight: "bold",
    color: C.ink,
  },
  sectionRule: {
    height: 1,
    backgroundColor: C.border,
    marginBottom: SPACE.blockGap,
  },

  lead: {
    color: C.ink,
    fontSize: F.body,
    lineHeight: 1.55,
    marginBottom: SPACE.blockGap,
  },

  // Three-stack cards
  stackRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: SPACE.sectionGap,
  },
  stackCard: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: C.border,
    borderStyle: "solid",
    borderRadius: 3,
    padding: 8,
    backgroundColor: C.white,
  },
  stackCardTitle: {
    fontSize: F.small,
    fontWeight: "bold",
    color: C.ink,
    marginBottom: 4,
  },
  stackCardItem: {
    fontSize: F.micro,
    color: C.inkMuted,
    marginBottom: 1.5,
  },

  // Methodology 5-stage row
  methodRow: {
    flexDirection: "row",
    gap: 4,
    marginBottom: SPACE.sectionGap,
  },
  methodCell: {
    flex: 1,
    borderTopWidth: 1.5,
    borderTopColor: C.brand,
    borderTopStyle: "solid",
    paddingTop: 5,
    paddingHorizontal: 4,
  },
  methodIndex: {
    fontSize: F.micro,
    color: C.brand,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  methodName: {
    marginTop: 1,
    fontSize: F.small,
    fontWeight: "bold",
    color: C.ink,
  },
  methodDesc: {
    marginTop: 3,
    fontSize: F.micro,
    color: C.inkMuted,
    lineHeight: 1.45,
  },

  // Metrics 2x3 grid
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -3,
    marginBottom: SPACE.sectionGap,
  },
  metricsCellWrap: {
    width: "33.3333%",
    paddingHorizontal: 3,
    marginBottom: 6,
  },
  metricsCell: {
    borderWidth: 0.5,
    borderColor: C.border,
    borderStyle: "solid",
    borderRadius: 3,
    padding: 8,
    backgroundColor: C.white,
  },
  metricsLabel: {
    fontSize: F.micro,
    color: C.inkSubtle,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  metricsValueRow: {
    marginTop: 3,
    flexDirection: "row",
    alignItems: "baseline",
  },
  metricsValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: C.brand,
  },
  metricsUnit: {
    marginLeft: 4,
    fontSize: F.small,
    color: C.inkMuted,
  },
  metricsDelta: {
    marginTop: 2,
    fontSize: F.micro,
    color: C.inkMuted,
  },

  // Self-assessment list
  bulletRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  bulletDot: {
    width: 8,
    color: C.brand,
    fontSize: F.body,
    lineHeight: 1.45,
  },
  bulletText: {
    flex: 1,
    fontSize: F.body,
    color: C.ink,
    lineHeight: 1.5,
  },

  // Work
  workItem: {
    marginBottom: SPACE.blockGap,
  },
  workRow: {
    flexDirection: "row",
    gap: 8,
  },
  workTimeCol: {
    width: 88,
  },
  workPeriod: {
    fontSize: F.small,
    color: C.ink,
    fontWeight: "bold",
  },
  workLocation: {
    marginTop: 1,
    fontSize: F.micro,
    color: C.inkMuted,
  },
  workCurrentBadge: {
    marginTop: 3,
    alignSelf: "flex-start",
    fontSize: F.micro,
    color: C.white,
    backgroundColor: C.brand,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 2,
  },
  workMainCol: {
    flex: 1,
  },
  workCompany: {
    fontSize: F.h2,
    fontWeight: "bold",
    color: C.ink,
  },
  workRole: {
    marginTop: 1,
    fontSize: F.small,
    color: C.inkMuted,
  },
  workTagsRow: {
    marginTop: 3,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  workTag: {
    fontSize: F.micro,
    color: C.inkSubtle,
    marginRight: 6,
  },
  workHighlights: {
    marginTop: 4,
  },
  workMetricsRow: {
    marginTop: 5,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  workMetricChip: {
    flexDirection: "row",
    alignItems: "baseline",
    marginRight: 10,
    marginBottom: 2,
  },
  workMetricLabel: {
    fontSize: F.micro,
    color: C.inkSubtle,
    marginRight: 3,
  },
  workMetricValue: {
    fontSize: F.small,
    color: C.brand,
    fontWeight: "bold",
  },

  // Personal projects
  projectItem: {
    marginBottom: 8,
    borderWidth: 0.5,
    borderColor: C.border,
    borderStyle: "solid",
    borderRadius: 3,
    padding: 8,
    backgroundColor: C.white,
  },
  projectTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  projectTitle: {
    flex: 1,
    fontSize: F.h2,
    fontWeight: "bold",
    color: C.ink,
  },
  projectDate: {
    fontSize: F.micro,
    color: C.inkSubtle,
    marginLeft: 8,
  },
  projectSummary: {
    marginTop: 3,
    fontSize: F.small,
    color: C.inkMuted,
    lineHeight: 1.5,
  },
  projectStackRow: {
    marginTop: 4,
    fontSize: F.micro,
    color: C.inkSubtle,
  },
  projectMetricsRow: {
    marginTop: 4,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  // Education + Certifications row
  twoColRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: SPACE.sectionGap,
  },
  twoColCell: {
    flex: 1,
  },
  eduItem: {
    marginBottom: 4,
  },
  eduSchool: {
    fontSize: F.small,
    fontWeight: "bold",
    color: C.ink,
  },
  eduDegree: {
    fontSize: F.small,
    color: C.inkMuted,
  },
  eduPeriod: {
    fontSize: F.micro,
    color: C.inkSubtle,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

type Locale = "zh" | "en";
const pick = <T,>(b: { zh: T; en: T }, l: Locale): T => b[l];

function GradientLine({ height = 1, width = 515 }: { height?: number; width?: number }) {
  return (
    <Svg height={height + 0.5} width={width}>
      <Defs>
        <LinearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={C.brand} stopOpacity={1} />
          <Stop offset="1" stopColor={C.brandAlt} stopOpacity={1} />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={width} height={height} fill="url(#brandGrad)" />
    </Svg>
  );
}

function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIndex}>{index}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.sectionRule} />
    </View>
  );
}

function Bullet({ children }: { children: string }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bulletDot}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Document
// ─────────────────────────────────────────────────────────────────────────────

export function ResumeDocument({ locale }: { locale: Locale }) {
  const m = resumeMeta;
  const t = (b: Bi) => pick(b, locale);

  const generated = new Date().toISOString().slice(0, 10);
  const contactLine = t(m.hero.contact)
    .replace("{phone}", siteConfig.phone)
    .replace("{email}", siteConfig.email)
    .replace("{domain}", siteConfig.domain)
    .replace("{github}", siteConfig.github);

  const personalProjects = strategies.filter((s) => s.category === "personal");

  const docTitle =
    locale === "zh"
      ? `${siteConfig.name} 简历 · 资深产品架构师`
      : `${siteConfig.name} Resume · Senior Product Architect`;

  return (
    <Document
      title={docTitle}
      author={siteConfig.name}
      subject={t(m.hero.subtitle)}
      keywords="resume, product architect, quant decision, llm"
      creator="anzp.dev"
      producer="@react-pdf/renderer"
    >
      <Page size="A4" style={styles.page}>
        {/* Fixed running header */}
        <View style={styles.pageHeader} fixed>
          <Text>{t(m.pageHeader)}</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              t(m.pageNumberLabel)
                .replace("{n}", String(pageNumber))
                .replace("{t}", String(totalPages))
            }
          />
        </View>

        {/* Fixed running footer */}
        <View style={styles.pageFooter} fixed>
          <Text>
            {t(m.footer.portfolioLabel)}: {siteConfig.url}
          </Text>
          <Text>
            {t(m.footer.generatedLabel)}: {generated}
          </Text>
        </View>

        {/* ── Hero ───────────────────────────────────────────────── */}
        <View>
          <Text style={styles.heroName}>{t(m.hero.title)}</Text>
          <Text style={styles.heroSub}>{t(m.hero.subtitle)}</Text>

          <View style={styles.heroChips}>
            {(locale === "zh" ? m.hero.chips.zh : m.hero.chips.en).map((chip, i) => (
              <Text key={i} style={styles.heroChip}>
                {chip}
              </Text>
            ))}
          </View>

          <Text style={styles.heroContact}>{contactLine}</Text>

          <View style={styles.heroDivider}>
            <GradientLine height={1.5} width={515} />
          </View>
        </View>

        {/* ── 03 Career Positioning ──────────────────────────────── */}
        <View>
          <SectionHeader index="01" title={t(m.positioning.sectionTitle)} />
          <Text style={styles.lead}>{t(m.positioning.lead)}</Text>
          <View style={styles.stackRow}>
            {m.positioning.stacks.map((s, i) => (
              <View key={i} style={styles.stackCard}>
                <Text style={styles.stackCardTitle}>{t(s.title)}</Text>
                {s.items.map((it, j) => (
                  <Text key={j} style={styles.stackCardItem}>
                    · {it}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        </View>

        {/* ── 04 Methodology ─────────────────────────────────────── */}
        <View wrap={false}>
          <SectionHeader index="02" title={t(m.methodology.sectionTitle)} />
          <View style={styles.methodRow}>
            {m.methodology.stages.map((s, i) => (
              <View key={i} style={styles.methodCell}>
                <Text style={styles.methodIndex}>{s.index}</Text>
                <Text style={styles.methodName}>{t(s.name)}</Text>
                <Text style={styles.methodDesc}>{t(s.desc)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── 05 Metrics 2x3 ─────────────────────────────────────── */}
        <View wrap={false}>
          <SectionHeader index="03" title={t(m.metrics.sectionTitle)} />
          <View style={styles.metricsGrid}>
            {dashboardMetrics.slice(0, 6).map((mm) => (
              <View key={mm.key} style={styles.metricsCellWrap}>
                <View style={styles.metricsCell}>
                  <Text style={styles.metricsLabel}>{t(mm.label)}</Text>
                  <View style={styles.metricsValueRow}>
                    <Text style={styles.metricsValue}>{mm.value}</Text>
                    <Text style={styles.metricsUnit}>{mm.unit}</Text>
                  </View>
                  <Text style={styles.metricsDelta}>{t(mm.delta)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── 06 Self assessment ─────────────────────────────────── */}
        <View wrap={false}>
          <SectionHeader index="04" title={t(m.selfAssessment.sectionTitle)} />
          <View style={{ marginBottom: SPACE.sectionGap }}>
            {m.selfAssessment.bullets.map((b, i) => (
              <Bullet key={i}>{t(b)}</Bullet>
            ))}
          </View>
        </View>

        {/* ── 07 Work experience ─────────────────────────────────── */}
        <View>
          <SectionHeader index="05" title={t(m.workSection.sectionTitle)} />
          {work.map((w) => (
            <View key={w.id} style={styles.workItem} wrap={false}>
              <View style={styles.workRow}>
                <View style={styles.workTimeCol}>
                  <Text style={styles.workPeriod}>{w.period}</Text>
                  <Text style={styles.workLocation}>{w.location}</Text>
                  {w.current ? (
                    <Text style={styles.workCurrentBadge}>
                      {locale === "zh" ? "在职" : "Current"}
                    </Text>
                  ) : null}
                </View>
                <View style={styles.workMainCol}>
                  <Text style={styles.workCompany}>{t(w.company)}</Text>
                  <Text style={styles.workRole}>{t(w.role)}</Text>

                  {w.tags.length > 0 && (
                    <View style={styles.workTagsRow}>
                      {w.tags.map((tag, i) => (
                        <Text key={i} style={styles.workTag}>
                          #{tag}
                        </Text>
                      ))}
                    </View>
                  )}

                  <View style={styles.workHighlights}>
                    {w.highlights.slice(0, 5).map((h, i) => (
                      <Bullet key={i}>{t(h)}</Bullet>
                    ))}
                  </View>

                  {w.metrics && w.metrics.length > 0 && (
                    <View style={styles.workMetricsRow}>
                      {w.metrics.map((mt, i) => (
                        <View key={i} style={styles.workMetricChip}>
                          <Text style={styles.workMetricLabel}>{mt.label}</Text>
                          <Text style={styles.workMetricValue}>{mt.value}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* ── 08 Personal projects ───────────────────────────────── */}
        <View style={{ marginTop: 4 }}>
          <SectionHeader index="06" title={t(m.personalProjects.sectionTitle)} />
          {personalProjects.map((p) => (
            <View key={p.slug} style={styles.projectItem} wrap={false}>
              <View style={styles.projectTitleRow}>
                <Text style={styles.projectTitle}>{t(p.title)}</Text>
                <Text style={styles.projectDate}>{p.date}</Text>
              </View>
              <Text style={styles.projectSummary}>{t(p.summary)}</Text>
              <Text style={styles.projectStackRow}>
                {locale === "zh" ? "技术栈" : "Stack"}: {p.stack.join(" · ")}
              </Text>
              {p.metrics.length > 0 && (
                <View style={styles.projectMetricsRow}>
                  {p.metrics.map((mt, i) => (
                    <View key={i} style={styles.workMetricChip}>
                      <Text style={styles.workMetricLabel}>{mt.label}</Text>
                      <Text style={styles.workMetricValue}>{mt.value}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* ── 09 Education + Certifications ──────────────────────── */}
        <View style={{ marginTop: 4 }} wrap={false}>
          <View style={styles.twoColRow}>
            <View style={styles.twoColCell}>
              <SectionHeader index="07" title={t(m.education.sectionTitle)} />
              {m.education.items.map((e, i) => (
                <View key={i} style={styles.eduItem}>
                  <Text style={styles.eduSchool}>{t(e.school)}</Text>
                  <Text style={styles.eduDegree}>{t(e.degree)}</Text>
                  <Text style={styles.eduPeriod}>{e.period}</Text>
                </View>
              ))}
            </View>
            <View style={styles.twoColCell}>
              <SectionHeader index="08" title={t(m.certifications.sectionTitle)} />
              {m.certifications.items.map((c, i) => (
                <Bullet key={i}>{t(c)}</Bullet>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default ResumeDocument;
