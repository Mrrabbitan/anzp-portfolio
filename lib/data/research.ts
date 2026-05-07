export type ResearchPost = {
  slug: string;
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  date: string;
  readingMinutes: number;
  tags: string[];
  status: "published" | "draft" | "planned";
  featured?: boolean;
};

export const research: ResearchPost[] = [
  {
    slug: "llm-agents-quant-research",
    title: {
      zh: "大模型 Agent 在量化研究中的产品化实践",
      en: "Productizing LLM Agents in Quant Research"
    },
    description: {
      zh: "从研究员日常工作出发，讲 Agent 如何把「读论文 → 提因子 → 回测 → 归因」全链路自动化。",
      en: "From a researcher's daily routine to an Agent automating the loop: read → extract → backtest → attribute."
    },
    date: "2026-07-15",
    readingMinutes: 18,
    tags: ["LLM Agent", "量化研究", "产品架构"],
    status: "published",
    featured: true
  },
  {
    slug: "effect-measurement-to-attribution",
    title: {
      zh: "从效果度量到归因的量化产品架构方法论",
      en: "From Effect Measurement to Attribution: A Quant Product Architecture Methodology"
    },
    description: {
      zh: "12 项核心量化指标体系 + 5 段闭环图，为决策类产品建立可复用的方法论框架。",
      en: "12-metric system + 5-stage loop — a reusable methodology for decision-class products."
    },
    date: "2026-08-20",
    readingMinutes: 22,
    tags: ["量化产品", "效果度量", "归因"],
    status: "draft"
  },
  {
    slug: "factor-engineering-product-view",
    title: {
      zh: "因子工程的产品视角：从研究员工具到量化产品",
      en: "Factor Engineering from a Product Lens: from Researcher Tooling to Quant Product"
    },
    description: {
      zh: "把因子库、因子计算、因子监控做成产品的设计模式与权衡。",
      en: "Design patterns and trade-offs for productizing factor libraries, computation, and monitoring."
    },
    date: "2026-09-25",
    readingMinutes: 16,
    tags: ["因子工程", "数据产品", "架构"],
    status: "draft"
  },
  {
    slug: "ab-experiment-system",
    title: {
      zh: "策略产品的 A/B 实验体系：从互联网增长到量化交易",
      en: "A/B Experimentation for Strategy Products: from Growth to Quant Trading"
    },
    description: {
      zh: "通用化效果度量框架，跨场景的实验设计、流量分配、CUPED 与 MDE。",
      en: "A generalized evaluation framework: experiment design, traffic split, CUPED and MDE."
    },
    date: "2026-11-12",
    readingMinutes: 20,
    tags: ["A/B 实验", "策略产品", "因果"],
    status: "draft"
  },
  {
    slug: "33-tech-to-product-architect",
    title: {
      zh: "33 岁技术转产品架构师的 12 个月",
      en: "From 33 to a Product Architect: a 12-Month Pivot"
    },
    description: {
      zh: "年度复盘：从技术 Lead 转向资深产品架构师的方法、节奏、踩坑与抉择。",
      en: "Annual retrospective on the pivot from tech lead to senior product architect."
    },
    date: "2027-04-01",
    readingMinutes: 24,
    tags: ["复盘", "职业规划", "个人 IP"],
    status: "planned"
  }
];

export const featuredResearch = research.filter((r) => r.featured);
