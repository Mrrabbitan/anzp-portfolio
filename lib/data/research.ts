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
    slug: "nl2sql-decision-attribution",
    title: {
      zh: "NL2SQL + SHAP：让金融问数从查询变成决策",
      en: "NL2SQL + SHAP: Turning Financial Queries into Decisions"
    },
    description: {
      zh: "把财务 KPI 异常排查、监管报表生成、风控指标定位等业务问数场景，从「自然语言 → SQL」升级为「自然语言 → SQL → SHAP 归因 → 决策建议」的端到端决策算子。",
      en: "Upgrading business question-answering (financial KPI triage, regulatory reporting, risk indicator lookup) from NL→SQL to NL→SQL→SHAP attribution→decision suggestion."
    },
    date: "2025-08-30",
    readingMinutes: 18,
    tags: ["NL2SQL", "SHAP", "金融决策", "Qwen LoRA"],
    status: "published",
    featured: true
  },
  {
    slug: "llm-agents-quant-research",
    title: {
      zh: "大模型 Agent 在量化研究中的产品化实践",
      en: "Productizing LLM Agents in Quant Research"
    },
    description: {
      zh: "从研究员日常工作出发，讲 Agent 如何把「读论文 → 提因子 → 回测 → 归因」全链路自动化，并把研究员视为业务方、Agent 视为产品来设计。",
      en: "From a researcher's daily routine to an Agent automating the loop: read paper → extract factor → backtest → attribute, treating researchers as users and the agent as a product."
    },
    date: "2025-09-12",
    readingMinutes: 20,
    tags: ["LLM Agent", "量化研究", "产品架构", "LangChain"],
    status: "published",
    featured: true
  },
  {
    slug: "multi-modal-factor-mining",
    title: {
      zh: "多模态因子挖掘：文本 / 量价 / 另类数据的统一框架",
      en: "Multi-Modal Factor Mining: Unifying Text, Price-Volume, and Alternative Data"
    },
    description: {
      zh: "把公告 / 研报 / 新闻文本（NLP 情绪因子）与量价因子（动量 / 反转 / 波动率）和另类数据（卫星 / 招聘 / 舆情）合成为同一套因子坐标系，IC/IR 监控驱动持续迭代。",
      en: "Synthesize NLP sentiment factors (filings, reports, news) with price-volume factors (momentum, reversal, volatility) and alternative data (satellite, hiring, sentiment) into one factor coordinate system, monitored via IC/IR."
    },
    date: "2025-10-18",
    readingMinutes: 22,
    tags: ["因子挖掘", "多模态", "NLP", "LightGBM"],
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
      zh: "12 项核心量化指标体系 + 5 段闭环图，为决策类产品建立可复用的方法论框架，覆盖准确率 / 鲁棒性 / 可解释性 / 因子稳定性。",
      en: "A 12-metric system + 5-stage loop — a reusable methodology for decision-class products, covering accuracy, robustness, explainability and factor stability."
    },
    date: "2025-11-08",
    readingMinutes: 22,
    tags: ["效果度量", "归因", "量化产品"],
    status: "published"
  },
  {
    slug: "factor-engineering-product-view",
    title: {
      zh: "因子工程的产品视角：从研究员工具到量化产品",
      en: "Factor Engineering from a Product Lens: from Researcher Tooling to Quant Product"
    },
    description: {
      zh: "把因子库、因子计算、因子监控做成产品的设计模式与权衡：因子契约、IC 漂移监控、版本化、热冷因子分层。",
      en: "Design patterns and trade-offs for productizing factor libraries, computation, and monitoring: factor contracts, IC drift, versioning, hot/cold tiering."
    },
    date: "2025-12-22",
    readingMinutes: 16,
    tags: ["因子工程", "数据产品", "架构"],
    status: "published"
  },
  {
    slug: "lora-qlora-finance-llm",
    title: {
      zh: "Qwen LoRA/QLoRA 在金融决策大模型微调中的工程实践",
      en: "Engineering Qwen LoRA/QLoRA for Financial Decision LLMs"
    },
    description: {
      zh: "从 4.5 万 + 条决策样本指令集出发，讲清楚金融场景下 LoRA / QLoRA 的数据治理、训练超参、评估指标、合规归因，与通用模型的差异在哪。",
      en: "From a 45k+ decision-sample instruction set: data curation, hyperparams, evaluation metrics, and compliance attribution that distinguish finance-domain LoRA/QLoRA from generic fine-tuning."
    },
    date: "2026-01-22",
    readingMinutes: 24,
    tags: ["LoRA", "QLoRA", "金融大模型", "Qwen"],
    status: "published",
    featured: true
  },
  {
    slug: "ab-experiment-system",
    title: {
      zh: "策略产品的 A/B 实验体系：从互联网增长到量化交易",
      en: "A/B Experimentation for Strategy Products: from Growth to Quant Trading"
    },
    description: {
      zh: "通用化效果度量框架，跨场景的实验设计、流量分配、CUPED 与 MDE，从增长场景平滑迁移到量化策略实验。",
      en: "A generalized evaluation framework: experiment design, traffic split, CUPED, MDE — bridging growth experimentation and quant strategy testing."
    },
    date: "2026-02-15",
    readingMinutes: 20,
    tags: ["A/B 实验", "CUPED", "MDE", "策略产品"],
    status: "published"
  },
  {
    slug: "cuped-mde-quant-experiment",
    title: {
      zh: "把 CUPED + MDE 从互联网搬到量化策略实验",
      en: "Porting CUPED + MDE from Internet Growth to Quant Strategy Backtests"
    },
    description: {
      zh: "讲清楚量化回测中样本不足、噪声过大的根本问题，借鉴互联网 CUPED 协变量调整与 MDE 最小可检测效应，把策略实验提速 3-5 倍。",
      en: "Address sample-size and noise problems in quant backtesting by borrowing CUPED covariate adjustment and MDE from internet experimentation — 3-5x faster strategy testing."
    },
    date: "2026-03-15",
    readingMinutes: 19,
    tags: ["CUPED", "MDE", "量化回测", "实验设计"],
    status: "published"
  },
  {
    slug: "33-tech-to-product-architect",
    title: {
      zh: "30 岁技术转产品架构师的 12 个月",
      en: "From 30 to a Product Architect: a 12-Month Pivot"
    },
    description: {
      zh: "年度复盘：从技术 Lead 转向资深产品架构师的方法、节奏、踩坑与抉择，把转型本身做成一个可量化、可归因的项目。",
      en: "Annual retrospective on the pivot from tech lead to senior product architect — running the career pivot itself as a quantifiable, attributable project."
    },
    date: "2026-04-28",
    readingMinutes: 24,
    tags: ["复盘", "职业规划", "个人 IP"],
    status: "published"
  },
  {
    slug: "shap-attribution-trading",
    title: {
      zh: "SHAP 用于策略交易的可解释归因",
      en: "SHAP for Trading Strategy Attribution"
    },
    description: {
      zh: "策略黑盒为什么涨 / 为什么跌？SHAP 把每一笔交易、每一个因子的贡献都量化出来，作为合规审计与策略迭代的双重底座。",
      en: "Why did the strategy gain or lose? SHAP quantifies the contribution of every trade and every factor — a foundation for both compliance audit and strategy iteration."
    },
    date: "2026-05-02",
    readingMinutes: 17,
    tags: ["SHAP", "策略归因", "合规", "可解释性"],
    status: "published",
    featured: true
  }
];

export const featuredResearch = research.filter((r) => r.featured);
