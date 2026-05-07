export type WorkItem = {
  id: string;
  company: { zh: string; en: string };
  role: { zh: string; en: string };
  period: string;
  location: string;
  current?: boolean;
  tags: string[];
  highlights: { zh: string; en: string }[];
  metrics?: { label: string; value: string }[];
};

export const work: WorkItem[] = [
  {
    id: "bii-2025",
    company: { zh: "东方国信科技股份有限公司", en: "BII (Dongfang Guoxin)" },
    role: {
      zh: "大模型系统架构师 · 量化决策产品方向",
      en: "LLM System Architect · Quant Decision Product"
    },
    period: "2025.08 — Now",
    location: "Beijing",
    current: true,
    tags: [
      "Qwen LoRA",
      "NL2SQL",
      "SHAP 决策归因",
      "因子工程",
      "金融决策算子",
      "实验中台"
    ],
    highlights: [
      {
        zh: "量化决策因子库：构建 4.5 万+ 条决策样本指令集，将「业务问数 → SQL 翻译 → SHAP 决策归因」封装为可复用的金融决策算子，参照 IC / IR 因子工程语言形成可观测的因子契约",
        en: "Quant decision factor library: built 45k+ decision-sample instruction sets, packaged 'NL2SQL → SHAP attribution' into reusable financial decision operators with IC/IR-style factor contracts"
      },
      {
        zh: "NL2SQL 智能问数引擎：落地知识平台 / 政企 / 北分多业务线，覆盖财务 KPI 异常排查、监管报表生成、风控指标快速定位等金融场景，schema 翻译准确率 92%+",
        en: "NL2SQL business-query engine across knowledge / enterprise / branch lines, covering KPI triage, regulatory reporting, risk lookup; 92%+ schema accuracy"
      },
      {
        zh: "基于 Qwen 系列主导 LoRA / QLoRA 低秩微调，构建金融决策类大模型工程化基线（4.5 万指令样本、12 项业务算子、Git+DVC 数据版本管理、4-bit NF4 量化部署）",
        en: "Owned Qwen LoRA/QLoRA fine-tuning baseline for finance decisions (45k instructions, 12 operators, Git+DVC data versioning, 4-bit NF4 quantized deploy)"
      },
      {
        zh: "因子稳定性监控：5 万+ 多场景因子样本库（敏感词过滤 / 意图识别 / 决策证据），自动脱敏 98%+ 准确率，半自动标注 +40% 效率，缺失值 ≤5%、标注一致性 ≥95%，累计节省 200+ 标注工时",
        en: "Factor stability monitoring on 50k+ samples (filtering / intent / evidence); 98%+ auto-redaction; +40% labeling efficiency; ≤5% missing, ≥95% inter-annotator agreement; saved 200+ hours"
      },
      {
        zh: "8 卡 GPU 实验中台 + Docker 标准化，把「模型训练 → 回测验证 → 上线归因」做成量化研究流水线（参考 backtrader 思路），决策算子上线率 90%+",
        en: "8-GPU experiment platform + Docker standardization, turning 'train → backtest → attribute' into a quant research pipeline (backtrader-inspired); 90%+ operator launch rate"
      },
      {
        zh: "决策可解释性引擎：引入 SHAP 归因为黑盒模型提供合规与信任基础，对接金融客户审计需求，作为策略产品的合规与可信底座",
        en: "Decision explainability engine: SHAP attribution gives black-box models compliance footing, plugging into financial-audit requirements as the trust foundation"
      }
    ],
    metrics: [
      { label: "Operator launch rate", value: "90%+" },
      { label: "Instruction samples", value: "45k+" },
      { label: "Factor library", value: "50k+" },
      { label: "Hours saved", value: "200+" }
    ]
  },
  {
    id: "bibdr-2023",
    company: {
      zh: "北京大数据先进技术研究院",
      en: "Beijing Institute of Advanced Data Technologies (BIBDR)"
    },
    role: { zh: "资深系统架构师 · 量化决策方向", en: "Senior Architect · Quant Decision" },
    period: "2023.01 — 2025.07",
    location: "Beijing",
    tags: ["国家级科研专项", "大模型效果评估", "TB 级数据资产", "25+ 人产学研团队"],
    highlights: [
      {
        zh: "主导国家级大模型效果评估平台建设：跨机构 25+ 人产学研团队（研究院 / 高校 / 央企共建），从需求到验收全流程交付",
        en: "Led a national-level LLM effect-evaluation platform; 25+ cross-org members from research institutes / universities / SOEs; end-to-end delivery from requirements to acceptance"
      },
      {
        zh: "设计 12 项核心量化指标体系（IC / IR / 准确率 / 鲁棒性 / 可解释性），TensorBoard 可视化看板支持 30+ 大模型迭代效果实时监控",
        en: "Designed a 12-metric quant system (IC/IR/accuracy/robustness/explainability) with TensorBoard live dashboards across 30+ models"
      },
      {
        zh: "构建 TB 级量化研究数据资产；TF + AutoML 实现日均 10GB+ 清洗，效率 +40%、人工干预 -60%",
        en: "Built TB-scale research data assets; 10GB+/day cleaning with TF+AutoML, +40% throughput, -60% manual"
      },
      {
        zh: "因子稳定性 / 异常信号检测：F1 / BLEU / BERTScore 自动识别，检测准确率 92%、错误率 < 0.3%；秒级预警",
        en: "Factor stability & anomaly detection (F1/BLEU/BERTScore): 92% detection accuracy, <0.3% error rate, sub-second alerts"
      },
      {
        zh: "工业故障预测大模型 89% 下游准确率；按行业交付规范通过国家级重点科研项目终审",
        en: "Industrial failure-prediction LLM: 89% downstream accuracy; passed national-level R&D project final review under industry delivery standards"
      }
    ],
    metrics: [
      { label: "Quant indicators", value: "12" },
      { label: "Detection accuracy", value: "92%" },
      { label: "Team size", value: "25+" }
    ]
  },
  {
    id: "youdao-2021",
    company: { zh: "网易有道", en: "NetEase Youdao" },
    role: { zh: "技术负责人 · 中台业务负责人", en: "Tech Lead · Mid-Platform Owner" },
    period: "2021.02 — 2023.01",
    location: "Beijing",
    tags: ["中台", "8 人团队", "1500 万营收", "A/B 实验", "动态决策引擎"],
    highlights: [
      {
        zh: "主导精品课中台搭建（用户增长 / 销售转化 / 私域 / 转介绍全场景），支撑年营收 3 亿+；管理 8 人产品研发团队",
        en: "Built core mid-platform across acquisition/conversion/private-domain; supported ¥300M+ ARR; led 8-person team"
      },
      {
        zh: "设计虚拟号码外呼策略引擎（12 项指标动态评分），支撑日均 10 万+ 触达，外呼接通率 +25%、年增量营收 1500 万",
        en: "Built dynamic outbound strategy engine (12-indicator scoring); 100k+ daily reach; +25% pickup; ¥15M annual lift"
      },
      {
        zh: "标准化 A/B 实验体系，需求交付 6 周 → 4 周；获网易集团二级嘉奖、有道集团《技术业务齐步走》标杆",
        en: "Standardized A/B framework, cut delivery cycle 6w→4w; awarded internal honors"
      },
      {
        zh: "学员续费率 +22%；外呼策略引擎升级为通用工具对接抖音/淘宝 10+ 平台",
        en: "+22% renewal rate; outbound engine generalized as a tool integrating Douyin/Taobao 10+ platforms"
      }
    ],
    metrics: [
      { label: "Annual revenue lift", value: "¥15M" },
      { label: "Pickup rate", value: "+25%" },
      { label: "Renewal rate", value: "+22%" }
    ]
  },
  {
    id: "momenta-2019",
    company: { zh: "Momenta（独资科技独角兽）", en: "Momenta" },
    role: {
      zh: "MvizParking 业务负责人 · CLA 产品研发",
      en: "MvizParking Owner · CLA Product Engineering"
    },
    period: "2019.11 — 2021.02",
    location: "Beijing",
    tags: ["数据闭环", "实时调度", "100ms 决策", "三维可视化"],
    highlights: [
      {
        zh: "主导自动驾驶数据闭环自动化系统：三端协同流水线、MonoRepo + Lerna 管理 10+ 子项目；处理准确率 85% → 96%",
        en: "Led data-loop automation: 3-end pipeline + MonoRepo/Lerna for 10+ packages; pipeline accuracy 85%→96%"
      },
      {
        zh: "毫秒级决策计算引擎：坐标系 + 感知 + 定位 + 高精地图融合，车端 100ms 内完成千级路径方案代价函数计算",
        en: "Sub-100ms decision engine: cost function over 1000+ trajectory candidates on-vehicle"
      },
      {
        zh: "MVIZ 三维可视化中台（Xviz + Streetscape + Deck.gl），支持 15 类数据可视化、3 平台部署",
        en: "MVIZ 3D visualization platform across 15 data types; cross-platform (Win/Linux/macOS)"
      },
      {
        zh: "支撑 MpilotParking、Robotaxi、MSD 城市道路 3 个项目组并行研发",
        en: "Powered 3 parallel programs (MpilotParking / Robotaxi / MSD)"
      }
    ],
    metrics: [
      { label: "On-device latency", value: "<100ms" },
      { label: "Pipeline accuracy", value: "96%" },
      { label: "Parallel programs", value: "3" }
    ]
  },
  {
    id: "cetc-2017",
    company: { zh: "中国电子科技集团", en: "China Electronics Tech Group (CETC)" },
    role: { zh: "全栈开发工程师", en: "Full-Stack Engineer" },
    period: "2017.08 — 2019.11",
    location: "Beijing",
    tags: ["期货数据平台", "微服务", "WebGL", "WMS/GeoServer"],
    highlights: [
      {
        zh: "期货大数据服务平台微服务化改造：单体拆分为 8 个微服务，Docker + K8s + CI/CD；故障恢复 2h → 15min",
        en: "Futures data platform → 8 microservices; Docker+K8s+CI/CD; recovery 2h→15min (first finance-data exposure)"
      },
      {
        zh: "全球物流网络可视化平台：ECharts + OpenLayers + WMS/GeoServer，10 万+ 标的实时渲染；地图操作延迟 < 300ms",
        en: "Global logistics-network visualization with 100k+ live entities; map ops <300ms"
      },
      {
        zh: "国家信息交换模型平台 CIEM：飞冰 + 元数据可视化 200+ 字段映射；获集团《最佳技术实践》表彰",
        en: "CIEM platform: 200+ metadata mappings; 'Best Practice' award"
      },
      {
        zh: "核心行为特征增量计算 + Redis 热因子 / HBase 冷因子分层缓存；12 项核心特征口径与一致性校验；Prometheus 全链路监控，异常发现时效小时→分钟",
        en: "Behavioral feature engineering: incremental computation, Redis/HBase tiered cache, 12 unified pipelines, Prometheus monitoring (anomaly detection: hours → minutes)"
      }
    ],
    metrics: [
      { label: "Concurrency", value: "5000+" },
      { label: "API response", value: "<200ms" },
      { label: "Live entities", value: "100k+" }
    ]
  }
];
