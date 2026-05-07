// Centralized "non-experience" resume content for the PDF export.
// Edit these strings to update the rendered PDF — text in lib/data/{site,work,metrics,strategies}.ts
// is reused as-is. Each field carries both Simplified Chinese and English values.

export type Bi = { zh: string; en: string };

export const resumeMeta = {
  // Hero block (top of page 1)
  hero: {
    title: { zh: "安增平", en: "An Zengping" } satisfies Bi,
    subtitle: {
      zh: "资深产品架构师 · 量化决策方向",
      en: "Senior Product Architect · Quant Decision",
    } satisfies Bi,
    chips: {
      zh: ["量化决策产品", "大模型 Agent", "因子工程", "实验闭环", "产品架构与交付"],
      en: [
        "Quant Decision Product",
        "LLM Agents",
        "Factor Engineering",
        "Experiment Loop",
        "Product Architecture",
      ],
    },
    // NOTE: emoji glyphs (📞✉️🌐) are not in the embedded NotoSansSC subset and will render as
    // tofu boxes in the PDF. We use short text labels instead (Tel/Email/Web/GitHub) so the
    // contact row stays crisp and consistent with the rest of the typography.
    contact: {
      zh: "电话 {phone}  ·  邮箱 {email}  ·  主页 {domain}  ·  GitHub @{github}",
      en: "Tel {phone}  ·  Email {email}  ·  Web {domain}  ·  GitHub @{github}",
    } satisfies Bi,
  },

  // Section 03 — career positioning lead paragraph + 3-stack cards.
  positioning: {
    sectionTitle: { zh: "职业定位", en: "Career Positioning" } satisfies Bi,
    lead: {
      zh: "9 年技术 + 管理 · 4 年大模型 + 因子挖掘 · 3 年模型与产品架构师。把复杂业务抽象为「指标 → 因子 → 实验 → 归因 → 产品化」五段闭环，跨自动驾驶、教育、政务、工业、金融多场景沉淀同一套方法论。30 岁明确定位为资深产品架构师 · 量化决策方向，做能够长期沉淀、越老越值钱的产品工作。",
      en: "9 yrs of tech & management · 4 yrs LLM & factor mining · 3 yrs model & product architect. Abstracting complex business into a five-stage loop — Indicator → Factor → Experiment → Attribution → Productization — and applying it across autonomous driving, education, government, industrial and finance. Repositioned at 30 as Senior Product Architect for Quant Decisions: work that compounds, work that gets more valuable with age.",
    } satisfies Bi,
    stacks: [
      {
        title: { zh: "大模型 / AI Agent 工程化", en: "LLM / AI Agent Engineering" },
        items: ["Qwen LoRA/QLoRA", "NL2SQL", "RAG", "Multi-Agent", "SHAP Attribution"],
      },
      {
        title: { zh: "量化决策方法论", en: "Quant Decision Methodology" },
        items: [
          "Factor IC/IR",
          "A/B + CUPED/MDE",
          "DID / DoubleML",
          "Effect Measurement",
        ],
      },
      {
        title: { zh: "产品架构与交付", en: "Product Architecture & Delivery" },
        items: ["PMP × 9y delivery", "25+ cross-org team", "Bid / Industry / Agile / Waterfall"],
      },
    ],
  },

  // Section 04 — quant product architecture methodology, 5 stages.
  methodology: {
    sectionTitle: { zh: "量化产品架构方法论", en: "Quant Product Architecture Methodology" } satisfies Bi,
    stages: [
      {
        index: "01",
        name: { zh: "业务问题指标化", en: "Business → Indicator" } satisfies Bi,
        desc: {
          zh: "用 12 项核心指标体系把业务问题翻译为可度量目标（IC / IR / 准确率 / 鲁棒性 / 可解释性…）",
          en: "Translate business problems into measurable objectives via a 12-indicator system (IC/IR/accuracy/robustness/explainability).",
        } satisfies Bi,
      },
      {
        index: "02",
        name: { zh: "因子化建模", en: "Factor Modeling" } satisfies Bi,
        desc: {
          zh: "构建可复用因子库：5 万+ 多场景样本，自动脱敏 98%+，半自动标注 +40% 效率，沉淀为产品资产",
          en: "Build a reusable factor library: 50k+ multi-scenario samples; 98% auto-redaction; +40% labeling throughput.",
        } satisfies Bi,
      },
      {
        index: "03",
        name: { zh: "实验闭环", en: "Experiment Loop" } satisfies Bi,
        desc: {
          zh: "标准化 A/B + CUPED + MDE 实验框架；交付周期 6 周 → 4 周；线上线下双指标对齐",
          en: "Standardized A/B + CUPED + MDE framework; cycle 6w → 4w; online/offline metric alignment.",
        } satisfies Bi,
      },
      {
        index: "04",
        name: { zh: "归因迭代", en: "Attribution & Iteration" } satisfies Bi,
        desc: {
          zh: "SHAP / DID / DoubleML 多手段做因果归因；F1 / BLEU / BERTScore 异常检测 92% 准确、<0.3% 错误率",
          en: "Causal attribution via SHAP/DID/DoubleML; anomaly detection 92% accuracy, <0.3% error rate.",
        } satisfies Bi,
      },
      {
        index: "05",
        name: { zh: "产品化交付", en: "Productization & Delivery" } satisfies Bi,
        desc: {
          zh: "封装为决策算子、Agent 与中台组件；PMP × 9 年交付、25+ 跨机构团队、招投标 / 敏捷 / 瀑布全形态",
          en: "Packaged as decision operators, agents and mid-platform components; PMP delivery × 9y; 25+ cross-org; full-mode delivery.",
        } satisfies Bi,
      },
    ],
  },

  // Section 05 — Quantified results header
  metrics: {
    sectionTitle: { zh: "核心成果数字化", en: "Quantified Results" } satisfies Bi,
  },

  // Section 06 — Self assessment bullets
  selfAssessment: {
    sectionTitle: { zh: "自我评价", en: "Self Assessment" } satisfies Bi,
    bullets: [
      {
        zh: "复合栈架构师：大模型 Agent 工程化 × 量化决策方法论 × 产品架构与交付，三栈复合 · 30 岁完成产品架构师转身",
        en: "Composite-stack architect: LLM-agent engineering × quant methodology × product architecture & delivery — repositioned at 30 as a senior product architect.",
      },
      {
        zh: "可迁移方法论：「指标-因子-实验-归因-产品化」五段闭环，已在自动驾驶 / 教育 / 政务 / 工业 / 金融 5 个场景跑通",
        en: "Transferable methodology: the five-stage Indicator-Factor-Experiment-Attribution-Productization loop, validated across 5 industries.",
      },
      {
        zh: "国家级 / 商业化双重交付：北京大数据先进技术研究院国家级 AI 评估平台、网易有道 1500 万年增量营收，能在科研严谨与商业速度之间切换",
        en: "Dual-track delivery: national-level (BIBDR LLM evaluation platform) and commercial (¥15M ARR uplift at NetEase Youdao); fluent between scientific rigor and business velocity.",
      },
      {
        zh: "团队管理：8 人产品研发团队（中台业务）+ 25+ 人跨机构团队（研究院 / 高校 / 央企产学研协同）",
        en: "Team leadership: 8-person product team (mid-platform) and 25+ cross-org team (research institute / universities / SOEs).",
      },
    ] satisfies Bi[],
  },

  // Section 07 — Work header (work items pulled from lib/data/work.ts)
  workSection: {
    sectionTitle: { zh: "工作经历", en: "Work Experience" } satisfies Bi,
  },

  // Section 08 — Personal projects header (pulled from strategies.ts where category === 'personal')
  personalProjects: {
    sectionTitle: { zh: "近期个人项目", en: "Recent Personal Projects" } satisfies Bi,
  },

  // Section 09 — Education and certifications.
  education: {
    sectionTitle: { zh: "教育经历", en: "Education" } satisfies Bi,
    items: [
      {
        school: { zh: "宁夏大学", en: "Ningxia University" } satisfies Bi,
        degree: { zh: "硕士 · 计算机技术", en: "M.Eng. · Computer Technology" } satisfies Bi,
        period: "2016.09 — 2018.07",
      },
      {
        school: { zh: "山东师范大学", en: "Shandong Normal University" } satisfies Bi,
        degree: { zh: "学士 · 计算机科学与技术", en: "B.Sc. · Computer Science & Technology" } satisfies Bi,
        period: "2012.09 — 2016.07",
      },
    ],
  },

  certifications: {
    sectionTitle: { zh: "证书 & 表彰", en: "Certifications & Awards" } satisfies Bi,
    items: [
      { zh: "系统集成项目管理工程师 · 软考中级", en: "Information Systems Project Manager (Soft-Test Intermediate)" },
      { zh: "PMP · 项目管理专业人士", en: "PMP · Project Management Professional" },
      { zh: "CET-6 · 大学英语六级（可商务英语交流）", en: "CET-6 · College English (business proficiency)" },
      {
        zh: "网易集团二级嘉奖 / 有道集团《技术业务齐步走》标杆",
        en: "NetEase Group 2nd-Class Honor / Youdao 'Tech-Business In-Step' Benchmark",
      },
      {
        zh: "国家级重点科研项目终审通过（行业交付规范）",
        en: "National-level R&D project final review passed (industry delivery standards)",
      },
      {
        zh: "中国电子科技集团《最佳技术实践》表彰",
        en: "CETC 'Best Technical Practice' Award",
      },
    ] satisfies Bi[],
  },

  // Section 10 — Footer
  footer: {
    portfolioLabel: { zh: "完整作品集", en: "Full portfolio" } satisfies Bi,
    generatedLabel: { zh: "生成时间", en: "Generated" } satisfies Bi,
  },

  // Page header (every page)
  pageHeader: {
    zh: "安增平 · 资深产品架构师",
    en: "An Zengping · Senior Product Architect",
  } satisfies Bi,

  // Page footer "Page X / Y"
  pageNumberLabel: { zh: "第 {n} / {t} 页", en: "Page {n} / {t}" } satisfies Bi,
} as const;

export type ResumeMeta = typeof resumeMeta;
