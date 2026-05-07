export type Strategy = {
  slug: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  category: "personal" | "work";
  status: "shipping" | "in-progress" | "research" | "shipped";
  date: string;
  stack: string[];
  metrics: { label: string; value: string; positive?: boolean }[];
  github?: string;
  demo?: string;
  featured?: boolean;
  /**
   * Repository visibility — used to render NDA-locked cards for private work.
   * Defaults to "public" when omitted.
   */
  visibility?: "public" | "private";
};

export const strategies: Strategy[] = [
  {
    slug: "multi-factor-nlp",
    title: {
      zh: "多因子选股 + 大模型 NLP 因子量化研究",
      en: "Multi-Factor Stock Selection with LLM-derived NLP Factors"
    },
    summary: {
      zh: "以聚宽 / Tushare 公开数据为底，将公告 / 新闻文本通过 Qwen + LangChain 提取为 NLP 情绪因子，与传统量价因子合成，使用 LightGBM 训练并以 backtrader 回测。",
      en: "Public data (JoinQuant / Tushare) blended with NLP sentiment factors extracted via Qwen + LangChain, combined with classic price-volume factors, ensembled by LightGBM and back-tested with backtrader."
    },
    category: "personal",
    status: "in-progress",
    date: "2026-06",
    stack: ["Python", "LangChain", "Qwen", "LightGBM", "backtrader", "Tushare", "JoinQuant"],
    metrics: [
      { label: "Target IC (top quintile)", value: "0.06+", positive: true },
      { label: "Target Sharpe (annual)", value: "1.5+", positive: true },
      { label: "Universe", value: "CSI 500" },
      { label: "Lookback", value: "5 yrs" }
    ],
    github: "https://github.com/Mrrabbitan/multi-factor-nlp",
    featured: true
  },
  {
    slug: "quant-research-agent",
    title: {
      zh: "量化研究助手 Agent",
      en: "Quant Research Assistant Agent"
    },
    summary: {
      zh: "基于 LangChain Agent + Function Calling，把「读论文 → 提取因子 → 自动回测 → 生成归因报告」整条研究链路自动化；支持自然语言生成因子代码与可视化结果。",
      en: "An end-to-end quant research agent (LangChain + Function Calling) automating: read paper → extract factor → auto-backtest → attribution report; supports NL-to-code & visual outputs."
    },
    category: "personal",
    status: "research",
    date: "2026-08",
    stack: ["Python", "LangChain", "OpenAI / Qwen", "Function Calling", "vnpy", "Streamlit"],
    metrics: [
      { label: "Targeted research speed-up", value: "10×", positive: true },
      { label: "Target factor IC delta", value: "+0.02", positive: true },
      { label: "MVP scope", value: "5 strategies" }
    ],
    github: "https://github.com/Mrrabbitan/quant-research-agent",
    featured: true
  },
  {
    slug: "decision-llm-platform",
    title: {
      zh: "国家级 AI 模型量化效果评估平台",
      en: "National-Level AI Effect-Evaluation Platform"
    },
    summary: {
      zh: "面向 30+ 大模型 / AI 算法，建立 12 项核心量化指标体系（IC / IR / 准确率 / 鲁棒性 / 可解释性），TensorBoard 实时看板，按行业交付规范通过国家级重点科研项目终审。",
      en: "12-metric evaluation system (IC/IR/accuracy/robustness/explainability) for 30+ LLMs and algorithms, with live TensorBoard dashboards; passed national-level R&D project final review."
    },
    category: "work",
    status: "shipped",
    date: "2024-12",
    stack: ["Spring Cloud", "PyTorch", "TensorBoard", "Docker", "Rancher"],
    metrics: [
      { label: "Models evaluated", value: "30+", positive: true },
      { label: "Indicators", value: "12" },
      { label: "Cross-org team", value: "25+" }
    ],
    featured: true,
    visibility: "private"
  },
  {
    slug: "llm-pretrain-data-platform",
    title: {
      zh: "大模型预训练数据平台 · 工程化落地",
      en: "LLM Pre-training Data Platform · Engineering Build-out"
    },
    summary: {
      zh: "采集 → 清洗 → 标注 → 存储 → 评估的端到端数据流水线；TensorFlow + AutoML 实现日均 10GB+ 清洗，Docker + Rancher 支撑 99.9% 可用性，工业故障预测大模型下游准确率 89%。",
      en: "End-to-end pipeline (ingest → clean → label → store → evaluate); 10GB+/day cleaning via TF + AutoML; 99.9% availability with Docker + Rancher; industrial failure-prediction LLM with 89% downstream accuracy."
    },
    category: "work",
    status: "shipped",
    date: "2024-09",
    stack: ["TensorFlow", "AutoML", "LanceDB", "Docker", "Rancher", "Scrum"],
    metrics: [
      { label: "Daily cleaning", value: "10GB+", positive: true },
      { label: "Cleaning efficiency", value: "+40%", positive: true },
      { label: "Downstream accuracy", value: "89%", positive: true },
      { label: "Availability", value: "99.9%", positive: true }
    ],
    visibility: "private"
  },
  {
    slug: "dataset-quality-platform",
    title: {
      zh: "大模型训练数据集质量评估平台",
      en: "LLM Training Dataset Quality Platform"
    },
    summary: {
      zh: "「数据溯源 → 异常检测 → 修复优化」闭环；F1 / BLEU / BERTScore 异常自动识别，检测准确率 92%、错误率 < 0.3%；秒级预警支撑日均 5GB+ 数据自动评估。",
      en: "'Provenance → Anomaly → Repair' closed loop; auto-detection on F1 / BLEU / BERTScore anomalies; 92% detection accuracy, <0.3% error rate; sub-second alerts on 5GB+/day."
    },
    category: "work",
    status: "shipped",
    date: "2025-03",
    stack: ["PyTorch", "Rule Engine", "TensorBoard", "Python"],
    metrics: [
      { label: "Detection accuracy", value: "92%", positive: true },
      { label: "Error rate", value: "<0.3%", positive: true },
      { label: "Daily evaluated", value: "5GB+", positive: true }
    ],
    visibility: "private"
  },
  {
    slug: "outbound-engine",
    title: {
      zh: "多通道动态决策引擎（虚拟号外呼）",
      en: "Dynamic Multi-Channel Decision Engine"
    },
    summary: {
      zh: "用 12 项指标动态评分（通话时长 / 接通率 / 投诉率…）调整外呼策略，号码池热切换降低运营商拉黑风险，年增量营收 1500 万元。",
      en: "Real-time strategy engine scoring 12 indicators to dynamically tune outbound calling; number-pool hot-swap mitigates carrier blacklisting; ¥15M annual revenue lift."
    },
    category: "work",
    status: "shipped",
    date: "2022-06",
    stack: ["Node.js", "WebRTC", "Redis", "MySQL"],
    metrics: [
      { label: "Annual revenue lift", value: "¥15M+", positive: true },
      { label: "Pickup rate", value: "+25%", positive: true },
      { label: "Daily reach", value: "100k+" }
    ],
    featured: true,
    visibility: "private"
  },
  {
    slug: "data-loop-platform",
    title: {
      zh: "自动驾驶策略数据闭环平台",
      en: "Autonomous-Driving Strategy Data-Loop Platform"
    },
    summary: {
      zh: "三端协同（车端 / 云端 / 标注端）的策略数据闭环，CLA 看板自动检测异常，处理准确率 85% → 96%；车端 100ms 内完成千级路径方案代价函数计算。",
      en: "Three-end (vehicle/cloud/labeling) data loop with CLA anomaly dashboards; pipeline accuracy 85%→96%; sub-100ms cost-function evaluation for 1000+ trajectories."
    },
    category: "work",
    status: "shipped",
    date: "2020-10",
    stack: ["React", "TypeScript", "ROS", "MongoDB", "WebGL"],
    metrics: [
      { label: "On-device latency", value: "<100ms", positive: true },
      { label: "Pipeline accuracy", value: "96%", positive: true },
      { label: "Parallel programs", value: "3" }
    ],
    visibility: "private"
  },
  {
    slug: "futures-data-platform",
    title: {
      zh: "期货大数据服务平台微服务化改造",
      en: "Futures Big-Data Platform Microservice Migration"
    },
    summary: {
      zh: "单体应用拆分为 8 个微服务（数据采集 / 分析 / 展示），Docker + K8s + CI/CD 流水线；故障恢复 2h → 15min，支撑 5000+ 并发，响应时间 < 200ms。",
      en: "Monolith → 8 microservices (ingestion / analysis / presentation); Docker + K8s + CI/CD; recovery 2h → 15min, 5000+ concurrent, sub-200ms responses."
    },
    category: "work",
    status: "shipped",
    date: "2019-06",
    stack: ["Java", "Docker", "Kubernetes", "Jenkins"],
    metrics: [
      { label: "Concurrency", value: "5000+" },
      { label: "API response", value: "<200ms", positive: true },
      { label: "Recovery time", value: "2h → 15min", positive: true }
    ],
    visibility: "private"
  },
  {
    slug: "logistics-network-viz",
    title: {
      zh: "全球物流网络可视化平台",
      en: "Global Logistics-Network Visualization Platform"
    },
    summary: {
      zh: "ECharts + OpenLayers + WMS/GeoServer，10 万+ 级标的实时渲染；为中远海运提供航线拥堵预警与油耗优化建议。",
      en: "ECharts + OpenLayers + WMS/GeoServer with 100k+ live entities; advised COSCO Shipping on congestion warnings and fuel optimization."
    },
    category: "work",
    status: "shipped",
    date: "2018-12",
    stack: ["ECharts", "OpenLayers", "WebGL", "SocketIO"],
    metrics: [
      { label: "Live entities", value: "100k+" },
      { label: "Map ops latency", value: "<300ms", positive: true }
    ],
    visibility: "private"
  }
];

export const featuredStrategies = strategies.filter((s) => s.featured);
