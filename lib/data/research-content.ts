// 研究笔记正文体（10 篇 zh + en），从 page.tsx 抽出独立维护。
// 排版约定：每篇含 TL;DR / 业务问题 / 产品形态 / 技术架构（ASCII 图）/ 效果度量 / 风险与边界 / 未来迭代 / 参考链接。

export const researchBody: Record<string, Record<"zh" | "en", string>> = {
  // ───────────────────────────────────────────────────────────
  "nl2sql-decision-attribution": {
    zh: `# NL2SQL + SHAP：让金融问数从查询变成决策

## TL;DR

把财务 KPI 异常排查、监管报表生成、风控指标定位等业务问数场景，从「自然语言 → SQL」升级为「自然语言 → SQL → SHAP 归因 → 决策建议」的端到端决策算子。本文从产品架构师视角拆解：业务痛点、产品形态、技术架构、效果度量、风险与边界。

## 1. 业务问题

金融客户日常面对的"问数"场景：
- 财务 KPI 异常：本月毛利率为什么环比下降 3 个百分点？
- 监管报表生成：按银保监要求拉一份近 12 个月的资本充足率
- 风控指标定位：为什么 8 月客户违约率突增？

传统 BI 平台只能给"答案"，给不了"为什么"。研究员 / 业务方拿到数字之后还要再花 2-3 天人工拆解归因。能不能在一次问答里同时输出"答案 + 决策建议"？

## 2. 产品形态

把 NL2SQL 升级为 **决策算子**，对外暴露三层接口：

- **L1 · 查询层**：自然语言 → SQL → 数据结果
- **L2 · 归因层**：对结果做 SHAP 分解，定位贡献度 Top-K 维度
- **L3 · 决策层**：基于归因 + 业务规则，输出 1-3 条可执行决策建议

对业务方而言，这是一个"可解释的 ChatGPT"；对监管 / 审计而言，这是一条带 SHAP 凭证的合规链路。

## 3. 技术架构

\`\`\`
[业务问数]
    │
    ▼
[Qwen NL2SQL Adapter] ── 4.5万 instruction set ──> [SQL]
    │
    ▼
[Spark / Doris 查询] ──> [结果集]
    │
    ▼
[SHAP Decision Engine] ── 因子库 + 业务维度 ──> [Top-K 归因]
    │
    ▼
[决策建议生成器] ── 规则引擎 + LLM ──> [可执行 N 条建议]
\`\`\`

技术选型：
- **Qwen LoRA / QLoRA**：基于 4.5 万+ 条决策样本指令集做 SQL 翻译微调，schema 准确率 92%+
- **SHAP**：对结果集做特征贡献度分解，输出 JSON 格式归因证据
- **规则引擎**：把"贡献度排名 + 阈值告警 + 业务规则"组合为决策建议
- **LangChain Agent**：编排上述三层调用

## 4. 效果度量

我们定义 4 类核心指标：

- **准确率**：SQL schema 翻译准确率 92%+，归因 Top-3 命中率 87%
- **效率**：业务方拿到归因结果时间从 2-3 天 → 30 秒
- **覆盖率**：90%+ 决策算子上线，覆盖财务 / 风控 / 监管 3 大类金融场景
- **可解释性**：每一条决策建议都附带 SHAP 凭证，符合金融合规审计要求

## 5. 风险与边界

- **不要让 LLM 直接做"决策"**：LLM 只输出"建议"，最终决策仍由业务方人工签字
- **数据脱敏先行**：4.5 万指令集中所有客户名 / 账号 / 金额都已脱敏，准确率 98%+
- **SHAP 不等于因果**：SHAP 是相关性分解，不是因果归因，跨期因果还需要 DID / DoubleML 配合
- **审计可追溯**：所有 SQL + 归因 + 建议都落库做版本管理，6 个月内可回放

## 6. 未来迭代

- 引入因果归因（DID + Synthetic Control）做"反事实分析"
- 把 SHAP 凭证标准化为 Open Format（参考 W3C Verifiable Credentials）
- 多 Agent 协作：分别承担"查询 / 归因 / 决策"三角色，引入辩论机制

---

## 参考

- Lundberg, S. M., & Lee, S. I. (2017). _A Unified Approach to Interpreting Model Predictions._ NIPS.
- Vaswani, A. et al. _Attention Is All You Need._
- Qwen 官方 LoRA 微调指南：https://github.com/QwenLM/Qwen

如果你也在做类似的工作，欢迎邮件交流：anzpnavy@163.com
`,
    en: `# NL2SQL + SHAP: Turning Financial Queries into Decisions

## TL;DR

Upgrading financial business queries (KPI anomaly triage, regulatory reporting, risk indicator lookup) from NL→SQL into NL→SQL→SHAP attribution→decision suggestion — a productized end-to-end decision operator.

## 1. Problem

What finance customers actually ask:
- KPI anomaly: why did our gross margin drop 3pp month-over-month?
- Regulatory report: pull a 12-month capital adequacy ratio per CBIRC spec
- Risk lookup: why did default rate spike in August?

Traditional BI gives the number but not the why. Analysts then spend 2-3 days manually decomposing the result. Can we deliver "answer + decision suggestion" in a single Q&A?

## 2. Product Form

NL2SQL becomes a **decision operator** exposing three layers:

- **L1 query**: NL → SQL → result set
- **L2 attribution**: SHAP decomposition, top-K contributing dimensions
- **L3 decision**: 1-3 actionable suggestions from attribution + business rules

For users it's an explainable ChatGPT; for auditors it's a compliance chain backed by SHAP evidence.

## 3. Architecture

\`\`\`
[business question]
    │
    ▼
[Qwen NL2SQL Adapter] ── 45k instruction set ──> [SQL]
    │
    ▼
[Spark / Doris exec] ──> [result set]
    │
    ▼
[SHAP Engine] ── factor lib + biz dims ──> [top-K attribution]
    │
    ▼
[Decision Generator] ── rules + LLM ──> [N actionable suggestions]
\`\`\`

Stack:
- **Qwen LoRA / QLoRA** with 45k+ decision-sample instruction set, 92%+ schema accuracy
- **SHAP** for feature contribution → JSON attribution evidence
- **Rules engine** combines contribution rank, thresholds, business rules
- **LangChain Agent** orchestrates the three-layer call chain

## 4. Metrics

Four families:
- **Accuracy**: 92%+ schema translation, 87% top-3 attribution hit rate
- **Efficiency**: time-to-attribution drops from 2-3 days to 30 seconds
- **Coverage**: 90%+ operator launch, finance / risk / regulatory
- **Explainability**: every suggestion ships with SHAP evidence — finance-audit-grade

## 5. Risks & Boundaries

- LLM produces suggestions, not decisions; humans still sign off
- All 45k instructions are pre-redacted (98%+ accuracy)
- SHAP is correlation decomposition, not causal — cross-period causality still needs DID / DoubleML
- Every SQL + attribution + suggestion is versioned and replayable for 6 months

## 6. Roadmap

- Add causal attribution (DID + Synthetic Control) for counterfactuals
- Standardize SHAP evidence as an open format (W3C VC inspired)
- Multi-agent orchestration with adversarial review

---

## References
- Lundberg & Lee (2017). _A Unified Approach to Interpreting Model Predictions._ NIPS.
- Qwen LoRA fine-tuning: https://github.com/QwenLM/Qwen

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "llm-agents-quant-research": {
    zh: `# 大模型 Agent 在量化研究中的产品化实践

## TL;DR

把研究员日常工作中的"读论文 → 提因子 → 回测 → 归因"全链路封装为一个由 LangChain 驱动的 Agent。把研究员视为"业务方"、Agent 视为"产品"，在产品视角下拆解：业务问题、产品形态、技术架构、效果度量与未来迭代。

## 1. 业务问题

量化研究员的工作 60% 是重复性的：
- 阅读论文与研报，提取可能的因子表达
- 用历史数据实现因子并计算 IC / IR
- 跑回测，输出 Sharpe / 最大回撤
- 把结果写成报告

我们能否把这条链路自动化，把研究员从"实现"中解放出来，专注于"提出更好的假设"？

## 2. 产品形态

把研究员视为"业务方"，Agent 视为产品：

- **输入**：自然语言（论文 PDF、研报段落、研究员 idea）
- **过程**：Agent 自动调用工具链（论文解析 → 因子代码生成 → 回测 → 归因报告）
- **输出**：完整研究报告 + 可复用的因子代码 + 风险提示

类比传统量化平台（Quantopian / 聚宽）："平台 + 编辑器"是 IDE 形态，Agent 是 LSP + Copilot 形态。研究员从"写代码"升级为"提需求"。

## 3. 技术架构

\`\`\`
研究员 ──> [Reader Agent] ──> 因子描述
                                  │
                                  ▼
                         [Coder Agent] ──> 因子代码
                                  │
                                  ▼
                         [Backtest Tool] ──> IC / IR / Sharpe
                                  │
                                  ▼
                         [Attribution Agent] ──> 归因报告 + 风险提示
\`\`\`

技术选型：
- **LangChain / LangGraph**：Agent 协作框架
- **Function Calling**：工具调用（Tushare、JoinQuant、backtrader）
- **Qwen / GPT**：因子描述抽取与代码生成
- **Streamlit / Next.js**：研究员前端入口

## 4. 效果度量

借鉴产品架构方法论，我们定义 5 类指标：
- **效率指标**：单因子开发周期（从想法到上线）
- **质量指标**：因子 IC / IR / Sharpe
- **覆盖指标**：自动化覆盖的研究流程占比
- **可解释指标**：因子归因报告的可读性评分
- **可信指标**：与人工实现结果的偏差率

目标：研究员的因子产出节奏从"周级"压缩到"日级"，单日可跑通 5-10 个因子假设。

## 5. 风险与边界

LLM 在量化研究中的边界：
- 不应直接生成"决策"，只生成"假设"
- 所有代码需要走单测 + 历史回测验证
- 风险归因必须由人工最终签字
- 需特别小心 lookahead bias 与 survivorship bias

## 6. 未来迭代

- 多 Agent 协作（理论组 / 实证组 / 风控组）
- 自动化论文解读月报
- 与组合管理工具的深度集成

---

## 参考

- 经典阅读：Grinold & Kahn, _Active Portfolio Management_
- AI4Finance-Foundation/FinGPT：https://github.com/AI4Finance-Foundation/FinGPT
- microsoft/qlib：https://github.com/microsoft/qlib

如果你也在做类似的工作，欢迎邮件交流：anzpnavy@163.com
`,
    en: `# Productizing LLM Agents in Quant Research

## TL;DR

Wrapping a researcher's loop — read paper → extract factor → backtest → attribute — into a LangChain-powered agent. This post deconstructs the product: problem, form, architecture, metrics, and roadmap.

## 1. Problem

Roughly 60% of a quant researcher's day is mechanical:
- Read papers and broker reports, extract candidate factor expressions
- Implement factors over history and compute IC / IR
- Run backtests, produce Sharpe / max drawdown
- Write up findings

Can we automate this pipeline so researchers are freed from implementation and focus on better hypotheses?

## 2. Product Form

Treat the researcher as the user, the agent as the product:
- **Input**: natural language (PDFs, broker excerpts, researcher ideas)
- **Process**: agent orchestrates tools (paper reader → code synth → backtester → attribution)
- **Output**: full report + reusable factor code + risk callouts

Analogous to traditional quant platforms (Quantopian / JoinQuant) being IDEs, this is the LSP + Copilot for quants. Researchers shift from coding to requesting.

## 3. Architecture

\`\`\`
Researcher ──> [Reader Agent] ──> factor description
                                       │
                                       ▼
                              [Coder Agent] ──> factor code
                                       │
                                       ▼
                              [Backtest Tool] ──> IC / IR / Sharpe
                                       │
                                       ▼
                              [Attribution Agent] ──> report + risks
\`\`\`

Stack: LangChain / LangGraph for orchestration · Function Calling for tools · Qwen / GPT for code synth · Streamlit / Next.js for the researcher entry-point.

## 4. Metrics

Five families: Efficiency, Quality, Coverage, Explainability, Trustworthiness.

Target: factor cadence from weekly to daily — 5-10 hypotheses validated per day.

## 5. Risks

LLMs generate hypotheses, not decisions. Code must pass unit tests + walk-forward validation. Watch for lookahead and survivorship biases.

## 6. Roadmap

Multi-agent orchestration (theory / empirical / risk teams), automated paper digests, tighter portfolio-management integration.

---

## References
- Grinold & Kahn, _Active Portfolio Management_
- AI4Finance-Foundation/FinGPT
- microsoft/qlib

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "multi-modal-factor-mining": {
    zh: `# 多模态因子挖掘：文本 / 量价 / 另类数据的统一框架

## TL;DR

把公告 / 研报 / 新闻文本（NLP 情绪因子）、量价因子（动量 / 反转 / 波动率）、另类数据（卫星图像 / 招聘活跃度 / 舆情）合成为同一套因子坐标系，IC/IR 监控驱动持续迭代。

## 1. 业务问题

传统多因子模型只用价量数据，IC 已经从 2010 年的 0.06 衰退到 2025 年的 0.03。增量 alpha 在哪？答案在三个方向：

- **文本因子**：上市公司公告 / 研报 / 新闻舆情，用 LLM 提取情绪极性、不确定性、事件类别
- **另类数据**：卫星拍仓库车流、招聘网站活跃度、APP 日活用户数
- **跨模态融合**：把上述非结构化信号与传统量价合成

挑战：因子异构、量纲不统一、采样频率差异、IC 不稳定。

## 2. 产品形态

设计一套**统一因子坐标系**：

- **因子契约**：每个因子声明 \`name / category / freq / horizon / formula / quality_metrics\`
- **IC 漂移监控**：实时跟踪每个因子的 12 周滚动 IC，跌破阈值自动告警
- **多模态合成**：通过 LightGBM 或多任务网络把异构因子映射到统一收益空间
- **可解释归因**：用 SHAP 看每个因子在每只股票上的贡献度

## 3. 技术架构

\`\`\`
[公告文本]      ──┐
[研报 PDF]      ──┼──> [Qwen NLP Pipeline] ──> [情绪因子 / 事件因子]
[新闻舆情]      ──┘                                  │
                                                     ▼
[量价数据]      ──────────────────────────> [传统量价因子]
                                                     │
                                                     ▼
[卫星 / 招聘 / 舆情] ──> [另类数据 ETL] ──> [另类因子]
                                                     │
                                                     ▼
                                              [LightGBM 合成]
                                                     │
                                                     ▼
                                              [组合权重 + SHAP 归因]
\`\`\`

技术栈：
- **NLP**：Qwen LoRA 提取情绪 / 事件 / 主题；FinBERT 做行业分类
- **量价因子**：Tushare + Qlib 计算 100+ 经典因子（Alpha158 / Alpha360）
- **另类数据**：scrapy / 公开 API；Polars 大批量预处理
- **合成**：LightGBM 多任务（横截面排序 + 时序回归）
- **回测**：backtrader + Qlib 双引擎对照

## 4. 效果度量

- **因子层**：单因子 IC > 0.04，IR > 0.5，截面 t-stat > 2
- **组合层**：多因子合成后 Sharpe > 1.8，最大回撤 < 15%
- **可解释层**：SHAP 归因下，前 5 大贡献因子覆盖 60%+ 收益来源

## 5. 风险与边界

- **数据污染**：另类数据频繁有 lookahead bias，要严格 timestamp 对齐
- **过拟合**：多模态因子组合容易在样本内表现亮眼，必须做 walk-forward
- **黑天鹅**：极端行情下因子全部失效，需准备 risk-off 切换机制
- **监管合规**：使用另类数据要确认数据源合规，避免内幕信息嫌疑

## 6. 未来迭代

- 引入图神经网络（GNN）刻画上市公司间关系
- 实时因子（分钟级）支持高频策略
- 自动因子发现：用 LLM 阅读研报自动 propose 新因子，关闭"研究员瓶颈"

---

## 参考

- Stefan Jansen, _Machine Learning for Algorithmic Trading_
- microsoft/qlib：https://github.com/microsoft/qlib
- AI4Finance-Foundation/FinGPT：https://github.com/AI4Finance-Foundation/FinGPT

Email: anzpnavy@163.com
`,
    en: `# Multi-Modal Factor Mining: Unifying Text, Price-Volume, Alternative Data

## TL;DR

Synthesizing NLP sentiment factors (filings, reports, news), price-volume factors (momentum, reversal, volatility) and alternative data (satellite, hiring, sentiment) into one factor coordinate system, monitored via IC/IR.

## 1. Problem

Traditional multi-factor models using only price-volume have seen IC erode from 0.06 (2010) to 0.03 (2025). Incremental alpha lives in:
- Text factors (LLM-extracted sentiment / uncertainty / event class)
- Alternative data (satellite, hiring activity, app DAU)
- Cross-modal fusion of all the above with classical signals

Challenges: heterogeneous factors, different units, varied sampling frequencies, unstable IC.

## 2. Product Form

A **unified factor coordinate system**:
- **Factor contracts**: each factor declares name / category / freq / horizon / formula / quality metrics
- **IC drift monitor**: rolling 12-week IC, alert on threshold breach
- **Multi-modal synthesis**: LightGBM / multi-task net mapping heterogeneous factors to a unified return space
- **Explainable attribution**: SHAP per stock per factor

## 3. Architecture

\`\`\`
[filings]   ──┐
[reports]   ──┼──> [Qwen NLP] ──> [sentiment / event factors]
[news]      ──┘                            │
                                           ▼
[price-vol] ───────────────────────> [classical factors]
                                           │
                                           ▼
[satellite / hiring / sentiment] ──> [alt data ETL] ──> [alt factors]
                                           │
                                           ▼
                                    [LightGBM synthesis]
                                           │
                                           ▼
                                    [portfolio weights + SHAP]
\`\`\`

Stack: Qwen LoRA · FinBERT · Tushare + Qlib (Alpha158 / 360) · scrapy + Polars · LightGBM multi-task · backtrader + Qlib backtest cross-check.

## 4. Metrics

Factor: IC > 0.04, IR > 0.5, cross-section t > 2.
Portfolio: Sharpe > 1.8, max drawdown < 15%.
Explainability: top-5 factors cover 60%+ of returns under SHAP.

## 5. Risks

Lookahead bias in alternative data, overfitting in fused factors (must walk-forward), black-swan factor blow-ups (risk-off switch), data-source compliance for alt data.

## 6. Roadmap

Graph Neural Networks for cross-stock relations, minute-level real-time factors, auto factor discovery via LLM reading research papers.

---

## References
- Stefan Jansen, _Machine Learning for Algorithmic Trading_
- microsoft/qlib · AI4Finance-Foundation/FinGPT

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "effect-measurement-to-attribution": {
    zh: `# 从效果度量到归因的量化产品架构方法论

## TL;DR

在国家级 AI 模型评估系统建设中沉淀的方法论：12 项核心量化指标体系 + 5 段闭环图，为决策类产品建立可复用的方法论框架，覆盖准确率 / 鲁棒性 / 可解释性 / 因子稳定性。

## 1. 业务问题

决策类产品（信贷风控、智能投顾、量化策略、AI 评估）共同面对的问题：
- 怎么知道我做的是不是对的？
- 怎么把"对"量化成可复盘的指标？
- 怎么从指标反向定位"哪里做错了"？

这三个问题对应：**度量 → 验证 → 归因**。

## 2. 12 项核心量化指标体系

按四个维度分组：

**准确性维度**
- 总体准确率 (overall accuracy)
- 样本敏感度 (sensitivity)
- 样本特异度 (specificity)

**鲁棒性维度**
- 对抗扰动鲁棒性 (adversarial robustness)
- 分布外泛化能力 (OOD generalization)
- 时序稳定性 (temporal stability)

**可解释性维度**
- SHAP 局部解释一致性 (local explanation consistency)
- LIME 全局解释一致性 (global explanation consistency)
- 反事实合理性 (counterfactual plausibility)

**因子稳定性维度**
- IC 漂移率 (IC drift)
- 因子相关性 (factor correlation)
- 因子有效期 (factor decay horizon)

## 3. 5 段闭环

\`\`\`
[业务目标] ──> [指标体系] ──> [因子库 / 数据资产]
     ↑                              │
     │                              ▼
[策略上线] <── [归因迭代] <── [实验闭环 / A/B / 灰度]
\`\`\`

每一段之间都有明确的"交付物"：
- 业务目标 → 指标体系：业务问题翻译成可度量目标
- 指标体系 → 因子库：把每个指标分解为可计算的因子
- 因子库 → 实验闭环：A/B / CUPED / MDE 验证有效性
- 实验闭环 → 归因迭代：SHAP / DID / DoubleML 拆解效果来源
- 归因迭代 → 策略上线：把验证过的因子打包为决策算子

## 4. 实战案例：国家级 AI 评估平台

- **30+ 大模型 / 算法**实时监控
- **TensorBoard 可视化看板**：12 项指标多维度对比
- **TF + AutoML 数据清洗**：日均 10GB+，效率 +40%
- **F1 / BLEU / BERTScore 异常检测**：准确率 92%、错误率 < 0.3%
- **秒级预警**：规则引擎 + AI 算法实现

## 5. 风险与边界

- 指标过多会稀释决策聚焦，建议每个产品挑 3-5 个核心指标
- 归因 ≠ 因果：SHAP 是相关性分解，跨期因果还要 DID + DoubleML
- 评估体系必须先于产品上线建立，否则会被业务速度反噬

## 6. 落地建议

- 第 1 周：定义 3-5 个核心指标 + 业务目标对齐
- 第 2-4 周：建因子库 + 数据接入 + 第一版基线
- 第 5-8 周：A/B 实验跑起来 + CUPED 提速
- 第 9-12 周：归因机制 + 自动化迭代

---

## 参考

- Adam Wiggins, _The Twelve-Factor App_（思路借鉴）
- 行业交付规范（CMMI / IPD 思路借鉴）

Email: anzpnavy@163.com
`,
    en: `# From Effect Measurement to Attribution: A Quant Product Architecture Methodology

## TL;DR

Distilled from a national-level AI evaluation system: a 12-metric system + 5-stage loop, reusable for decision products covering accuracy, robustness, explainability and factor stability.

## 1. Problem

Decision products (credit risk, robo-advisory, quant strategies, AI evaluation) all face: how do I know it's right? How do I quantify "right"? How do I backtrack to "what went wrong"?

These map to **measure → validate → attribute**.

## 2. The 12-Metric System

**Accuracy**: overall accuracy · sensitivity · specificity
**Robustness**: adversarial robustness · OOD generalization · temporal stability
**Explainability**: SHAP local consistency · LIME global consistency · counterfactual plausibility
**Factor Stability**: IC drift · factor correlation · factor decay horizon

## 3. The Five-Stage Loop

\`\`\`
[business goal] ──> [metrics] ──> [factor library]
       ↑                                │
       │                                ▼
[deployment] <── [attribution] <── [experiment loop / A-B / canary]
\`\`\`

Each stage has explicit deliverables: goal→metric translation, metric→factor decomposition, factor→experiment validation, experiment→attribution, attribution→deployment.

## 4. Case Study: National-Level AI Platform

- 30+ models monitored in real time
- TensorBoard 12-metric dashboards
- TF + AutoML cleaning at 10GB+/day, +40% efficiency
- F1 / BLEU / BERTScore anomaly detection: 92% accuracy, <0.3% error rate
- Sub-second alerts via rule engine + AI

## 5. Risks

Metric proliferation dilutes focus (3-5 cores per product). SHAP ≠ causal — pair with DID + DoubleML for cross-period. Build evaluation _before_ shipping product, not after.

## 6. Adoption Path

Week 1: define 3-5 core metrics. Weeks 2-4: factor lib + baseline. Weeks 5-8: A/B + CUPED. Weeks 9-12: attribution loop.

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "factor-engineering-product-view": {
    zh: `# 因子工程的产品视角：从研究员工具到量化产品

## TL;DR

把因子库、因子计算、因子监控做成产品的设计模式与权衡：因子契约、IC 漂移监控、版本化、热冷因子分层。

## 1. 业务问题

研究员的"因子库"和工程师的"因子库"，差距大到不像一回事：
- 研究员：Excel + Notebook + 散落的脚本，每个因子算法版本都是"我那台机器"
- 工程师：要求版本化、可观测、可回滚，离 Excel 思路十万八千里

把因子库做成产品，本质是把研究员的"灵感"和工程师的"工程化"对齐。

## 2. 产品形态：因子契约

每个因子作为一等公民，声明它的契约：

\`\`\`yaml
name: alpha_158_momentum_5d
category: price_volume
freq: daily
horizon: 5d
formula: (close[t] - close[t-5]) / close[t-5]
schema:
  inputs: [close]
  outputs: [float]
quality:
  ic_threshold: 0.03
  ir_threshold: 0.5
  decay_horizon: 60d
metadata:
  author: anzp
  created_at: 2025-08-01
  reference: Qlib Alpha158
\`\`\`

契约一旦签订，研究员、工程师、投研经理三方都按同一份"承诺"工作。

## 3. 技术架构

\`\`\`
[研究员 Notebook]
        │
        ▼
   [因子契约 YAML]
        │
        ▼
[CI Pipeline] ──> [单测 + IC 回测验证]
        │
        ▼
[因子注册中心]
        │
        ├──> [实时计算引擎] (热因子, Redis)
        ├──> [批量计算引擎] (冷因子, HBase)
        └──> [监控告警] (Prometheus)
\`\`\`

热冷分层：
- **热因子**（高频访问、低频更新）：日内行情、实时舆情，落 Redis 集群
- **冷因子**（低频访问、深度计算）：财报因子、另类数据，落 HBase

## 4. 效果度量

- **因子覆盖率**：12 项核心特征口径，覆盖 90%+ 业务场景
- **实时计算延迟**：< 200ms（Redis 热因子）
- **异常发现时效**：从小时级提升至分钟级（Prometheus）
- **版本化**：每个因子有 git-style 版本号，可一键回滚

## 5. 风险与边界

- **过度工程**：早期因子库不需要太重的契约，会拖慢研究员
- **lookahead bias**：因子计算时容易引入未来数据，需要严格 timestamp 校验
- **冷因子腐化**：长期没回测的冷因子可能 IC 早就漂没了，需周期性体检
- **因子相关性爆炸**：因子越多越容易共线，需要相关性矩阵 + 主成分降维

## 6. 落地建议

- 先做"因子契约 + 单测 + IC 回测"三件套，覆盖 80% 价值
- 把研究员的 Notebook 慢慢迁到 CI Pipeline，不要硬切
- 监控告警先做关键 5-10 个因子，再扩面

---

## 参考

- microsoft/qlib：https://github.com/microsoft/qlib
- Marcos López de Prado, _Advances in Financial Machine Learning_

Email: anzpnavy@163.com
`,
    en: `# Factor Engineering from a Product Lens: from Researcher Tooling to Quant Product

## TL;DR

Design patterns and trade-offs for productizing factor libraries, computation, and monitoring: factor contracts, IC drift, versioning, hot/cold tiering.

## 1. Problem

Researchers' factor libraries and engineers' factor libraries don't even look like the same thing:
- Researchers: Excel + notebook + scattered scripts; "the algo on my laptop"
- Engineers: versioning, observability, rollback — opposite world from Excel

Productizing the factor library means aligning researcher inspiration with engineering rigor.

## 2. Product Form: Factor Contract

\`\`\`yaml
name: alpha_158_momentum_5d
category: price_volume
freq: daily
horizon: 5d
formula: (close[t] - close[t-5]) / close[t-5]
quality:
  ic_threshold: 0.03
  ir_threshold: 0.5
  decay_horizon: 60d
\`\`\`

Once signed, researchers / engineers / PMs work to the same promise.

## 3. Architecture

Notebook → YAML contract → CI (unit tests + IC backtest) → registry → hot (Redis) / cold (HBase) compute → Prometheus monitor.

## 4. Metrics

12 core feature coverage 90%+ scenarios. <200ms hot-factor latency. Anomaly detection hour→minute. Git-style factor versioning.

## 5. Risks

Over-engineering early stage slows researchers. Lookahead bias in factor calc requires strict timestamp checks. Stale cold factors decay silently. Multicollinearity explodes with factor count.

## 6. Adoption Path

Contract + unit tests + IC backtest covers 80% of value. Migrate notebooks gradually. Monitor 5-10 critical factors first.

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "lora-qlora-finance-llm": {
    zh: `# Qwen LoRA/QLoRA 在金融决策大模型微调中的工程实践

## TL;DR

从 4.5 万+ 条决策样本指令集出发，讲清楚金融场景下 LoRA / QLoRA 的数据治理、训练超参、评估指标、合规归因，与通用模型的差异在哪。

## 1. 业务问题

通用 Qwen 在金融决策场景下有三大问题：
- **术语漂移**：不知道"久期 / 凸性 / 久期错配"是什么
- **合规盲点**：不会主动做 KYC / 反洗钱关键词识别
- **数据脱敏**：客户名 / 账号 / 金额随意暴露

要把 Qwen 适配到金融决策，又不能全参数微调（成本太高），LoRA / QLoRA 是最佳选择。

## 2. 数据治理 ── 4.5 万指令的故事

数据组成：
- 60% 合成数据（基于业务规则模板生成）
- 25% 真实历史问数日志（脱敏后）
- 10% 行业研报 + 监管文件（用 LLM 抽取问答对）
- 5% 困难样本 + 边缘案例（人工标注）

脱敏管线：
\`\`\`
[原始日志]
   │
   ▼
[NER 识别] ── 客户名/账号/金额/身份证 ──> [脱敏 Token]
   │
   ▼
[人工抽检] ── 准确率 98%+
   │
   ▼
[最终指令集]
\`\`\`

## 3. 训练超参

- **基座**：Qwen2-7B（生产）/ Qwen2-72B（高级版）
- **LoRA**：r=16, alpha=32, target_modules=[q_proj, k_proj, v_proj, o_proj]
- **QLoRA**（资源受限时）：4-bit NF4 量化 + double quant
- **学习率**：2e-4（LoRA）/ 1e-4（QLoRA）
- **batch size**：32（梯度累积 4 步，等效 128）
- **训练步数**：约 3-5 epoch，3000-5000 步
- **硬件**：8 卡 A100-80GB（LoRA 7B）/ 单卡 A100（QLoRA 7B）

## 4. 评估指标

不能只看 perplexity，金融场景必须看：
- **业务准确率**：SQL schema 翻译准确率 92%+
- **合规命中率**：敏感信息识别召回 95%+
- **决策可解释性**：SHAP 归因 Top-3 命中 87%
- **稳定性**：5000 次 prompt 测试无 hallucination
- **延迟**：P99 < 800ms（7B 量化版）

## 5. 风险与边界

- **过拟合金融术语**：在通用任务上反而会变差，需要保留通用对话能力
- **数据泄露**：LoRA 权重虽小但仍含敏感信息，要做差分隐私评估
- **模型版本管理**：每个迭代的 LoRA adapter 都要落 DVC，可回滚到任意版本
- **审计回放**：所有训练数据 + 超参 + 评估结果都要落库可追溯

## 6. 实战经验

- 第一次跑通就花 2 周（数据清洗占 70% 时间）
- 后续每次微调一周内完成
- 把"指令集"做成可版本化的产品资产
- 部署用 vLLM + LoRA 热加载，单机可挂多个 adapter

---

## 参考

- Qwen 官方仓库：https://github.com/QwenLM/Qwen
- LoRA 原始论文：Hu et al., _LoRA: Low-Rank Adaptation of Large Language Models_
- QLoRA：Dettmers et al., _QLoRA: Efficient Finetuning of Quantized LLMs_

Email: anzpnavy@163.com
`,
    en: `# Engineering Qwen LoRA/QLoRA for Financial Decision LLMs

## TL;DR

From 45k+ decision-sample instruction sets: data curation, hyperparams, evaluation metrics, and compliance attribution that distinguish finance-domain LoRA/QLoRA from generic fine-tuning.

## 1. Problem

Generic Qwen has three issues in finance decisioning:
- Terminology drift: doesn't know duration / convexity / duration-mismatch
- Compliance blind spots: no active KYC / AML keyword detection
- Data leakage: client names / accounts / amounts surface freely

Adapt Qwen to finance without full fine-tuning (too costly) → LoRA / QLoRA.

## 2. Data Governance — the 45k Instruction Story

60% synthetic (rule-based templates) · 25% real query logs (redacted) · 10% reports + regulatory text (LLM Q&A extraction) · 5% hard / edge cases (human-labeled).

Redaction pipeline: raw logs → NER (names/accounts/amounts/IDs) → redaction tokens → human spot-check (98%+ accuracy) → final instruction set.

## 3. Training Hyperparams

- **Base**: Qwen2-7B (prod) / Qwen2-72B (premium)
- **LoRA**: r=16, alpha=32, target=[q,k,v,o]_proj
- **QLoRA**: 4-bit NF4 + double quant for tight resources
- **LR**: 2e-4 (LoRA) / 1e-4 (QLoRA)
- **Effective batch**: 128 (32 × 4 grad accum)
- **Steps**: 3-5 epoch ≈ 3-5k steps
- **Hardware**: 8x A100-80GB (LoRA 7B) / single A100 (QLoRA 7B)

## 4. Metrics

Don't just look at perplexity:
- **Business**: 92%+ SQL schema accuracy
- **Compliance**: 95%+ sensitive-info recall
- **Explainability**: 87% SHAP top-3 attribution hit
- **Stability**: 0 hallucinations over 5k prompts
- **Latency**: P99 < 800ms (7B quantized)

## 5. Risks

Overfitting to finance terms degrades generic ability — preserve a holdout. LoRA weights still leak — run DP eval. Version every adapter via DVC. All training data + hyperparams + eval results are persisted for audit replay.

## 6. Lessons

First end-to-end run took 2 weeks (70% on data cleaning). Subsequent fine-tunes complete in a week. Treat the instruction set as a versioned product asset. Deploy via vLLM + hot-swap LoRA adapters.

---

## References

- QwenLM/Qwen
- Hu et al., _LoRA: Low-Rank Adaptation_
- Dettmers et al., _QLoRA_

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "ab-experiment-system": {
    zh: `# 策略产品的 A/B 实验体系：从互联网增长到量化交易

## TL;DR

把 A/B 实验体系从互联网增长场景平滑迁移到量化策略实验场景：通用化效果度量框架、实验设计、流量分配、CUPED 与 MDE。

## 1. 业务问题

互联网做 A/B 实验已是基操，量化做策略实验却经常踩坑：
- 样本量不够（A 股 5000 只标的，远小于互联网十亿级用户）
- 时序自相关（今天的策略表现和昨天高度相关）
- 协变量复杂（市场风格 / 行业 beta / 宏观周期都会污染信号）
- 多重比较（同时跑 50 个策略，假阳性爆炸）

借鉴互联网经验，能把策略实验提速 3-5 倍。

## 2. CUPED 协变量调整

互联网用 CUPED 把"实验前指标"作为协变量回归掉，方差降低 30-50%。在量化场景：
- **实验前指标**：策略组合的过去 6 个月收益率
- **方差降低**：每日 P&L 方差降 35%+
- **结果**：原来需要 6 个月才能验证的策略，3 个月就能 ship

## 3. MDE 最小可检测效应

提前算清楚"我至少能看到多大效应"：

\`\`\`
MDE = z_α/2 × σ × √(1/n_A + 1/n_B) / sqrt(power)
\`\`\`

在量化场景：
- σ = 策略日 P&L 标准差
- n = 实验天数
- α = 0.05, power = 0.8

如果 MDE 算出来比预期 alpha 还大，那这个实验根本不该跑。

## 4. 实验设计

\`\`\`
[策略 hypothesis]
        │
        ▼
[MDE 预算] ── 算清能不能跑得出来
        │
        ▼
[流量分配] ── 50/50 / 90/10 / 多臂老虎机
        │
        ▼
[运行实验] ── 3-6 个月
        │
        ▼
[CUPED 调整] ── 降方差
        │
        ▼
[多重检验] ── Bonferroni / BH 校正
        │
        ▼
[决策] ── 上线 / 继续观察 / 否决
\`\`\`

## 5. 实战经验

- 网易有道时期：标准化 A/B 流程后，需求交付周期从 6 周压到 4 周
- 量化场景：CUPED + MDE 提前预算让"无效实验"不再消耗 6 个月
- 多臂老虎机适合策略选择，但前提是有明确的 reward signal

## 6. 风险与边界

- **时序自相关**：A/B 实验假设独立同分布，量化场景需做 block bootstrap
- **市场环境变化**：实验期间市场风格切换会让 A、B 都失效
- **过度多重检验**：50 个策略同时跑，5% 假阳性 = 至少 2 个伪 alpha
- **实验疲劳**：业务方失去耐心，倾向于"提前 stop loss"

---

## 参考

- Kohavi et al., _Trustworthy Online Controlled Experiments_
- Deng et al. (Microsoft), _Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data_
- Marcos López de Prado, _The 7 Reasons Most Machine Learning Funds Fail_

Email: anzpnavy@163.com
`,
    en: `# A/B Experimentation for Strategy Products: from Growth to Quant Trading

## TL;DR

Porting A/B experimentation from internet growth to quant strategy testing: generalized evaluation framework, experiment design, traffic split, CUPED + MDE.

## 1. Problem

A/B is table stakes online; quant strategy testing keeps stumbling:
- Sample shortage (5k A-share tickers ≪ billions of users)
- Temporal autocorrelation (today's PnL strongly correlates with yesterday's)
- Complex covariates (market style, industry beta, macro cycles all contaminate signals)
- Multiple comparisons (50 strategies running → false-positive explosion)

Borrowing from internet experimentation can 3-5x strategy testing speed.

## 2. CUPED Covariate Adjustment

CUPED regresses out a pre-experiment metric, cutting variance 30-50%. In quant:
- Pre-experiment metric: trailing 6-month portfolio return
- Variance reduction: daily PnL variance −35%+
- Result: 6-month validation cycles compress to 3 months

## 3. Minimum Detectable Effect (MDE)

\`\`\`
MDE = z_α/2 × σ × √(1/n_A + 1/n_B) / √power
\`\`\`

For quant: σ = daily PnL std · n = experiment days · α = 0.05, power = 0.8.

If MDE > expected alpha, the experiment shouldn't run.

## 4. Experimental Design

Hypothesis → MDE budget → traffic split (50/50, 90/10, multi-armed) → run 3-6 months → CUPED adjust → multiple-test correction (Bonferroni / BH) → decision.

## 5. Lessons

NetEase Youdao: standardized A/B compressed delivery 6w→4w. In quant, CUPED + MDE budget kills bad experiments early. Multi-armed bandit fits strategy selection, given clear reward signals.

## 6. Risks

Temporal autocorrelation breaks IID assumption (use block bootstrap). Regime changes invalidate both arms. Multiple testing without correction = guaranteed fake alphas. Stakeholder fatigue tempts premature stop-loss.

## References

- Kohavi et al., _Trustworthy Online Controlled Experiments_
- Deng et al., CUPED paper, Microsoft
- López de Prado, _7 Reasons Most ML Funds Fail_

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "cuped-mde-quant-experiment": {
    zh: `# 把 CUPED + MDE 从互联网搬到量化策略实验

## TL;DR

讲清楚量化回测中样本不足、噪声过大的根本问题，借鉴互联网 CUPED 协变量调整与 MDE 最小可检测效应，把策略实验提速 3-5 倍。

## 1. 业务问题

经典量化回测的痛点：
- **样本不足**：A 股全市场 5000 只标的，做月度调仓，一年只有 12 个观测点
- **噪声过大**：日 P&L 标准差远大于均值，信噪比 < 0.1 是常态
- **回测疲劳**：业务方等不起 6 个月才看到一个结果

互联网 CUPED + MDE 的做法值得借鉴。

## 2. CUPED 在量化场景的具体推导

CUPED 的核心是：把"实验前的协变量 Y_pre"回归出来，得到调整后的指标：

\`\`\`
Y_adjusted = Y - θ × Y_pre

其中 θ = Cov(Y, Y_pre) / Var(Y_pre)
\`\`\`

在量化场景：
- Y = 策略实验期 P&L
- Y_pre = 策略历史 6-12 个月 P&L
- 通常 ρ(Y, Y_pre) ≈ 0.5-0.7（同一策略时序自相关高）
- 方差降低比例 = ρ² ≈ 25-50%

\`\`\`
[实验组 P&L]                    [对照组 P&L]
      │                              │
      ▼                              ▼
[减去 θ × Y_pre]              [减去 θ × Y_pre]
      │                              │
      └─────────► [t-test] ◄─────────┘
                      │
                      ▼
              [更敏感的 p-value]
\`\`\`

## 3. MDE 提前预算

很多量化实验"跑了又跑也看不到效果"，根本原因是 MDE > 期望 alpha。

预算公式：

\`\`\`
n = 2 × (z_α/2 + z_β)² × σ² / δ²

其中 δ = 你期望看到的策略 alpha
     σ = 日 P&L 标准差
     α = 0.05, β = 0.2 (power = 0.8)
\`\`\`

实战 case：
- 期望 alpha：年化 3%（相当于日 0.012%）
- 日 P&L σ：1.5%
- 算出来需要 n ≈ 60000 天 ≈ 240 年（不可能）
- 结论：这个 alpha 太小，要么放大期望，要么拒绝实验

## 4. 实战经验

- **CUPED 提速**：网易有道增长场景实验提速 30%；迁移到量化策略，6 个月→3 个月
- **MDE 预算**：50 个策略想跑实验，先算 MDE 砍掉 30 个 → 只跑 20 个真正可行的
- **配合 walk-forward**：CUPED + 滚动窗口验证，比单次回测稳健 5 倍

## 5. 风险与边界

- **CUPED 假设线性**：如果 Y 和 Y_pre 关系非线性，需要用 ML 版 CUPED（CUPAC）
- **跨期协变量泄露**：用 Y_pre 做调整时，Y_pre 必须严格落在实验前
- **多策略相关性**：多个策略同时实验时，CUPED 调整不能跨策略借力

## 6. 落地建议

- 先做 1 个策略的 CUPED + MDE 完整闭环，跑通 PoC
- 再扩展到 10 个策略 + 多重检验校正
- 最后建监控大盘，所有实验 metric / p-value / MDE 实时可见

---

## 参考

- Deng et al. (Microsoft), CUPED paper
- Kohavi et al., _Trustworthy Online Controlled Experiments_

Email: anzpnavy@163.com
`,
    en: `# Porting CUPED + MDE from Internet Growth to Quant Strategy Backtests

## TL;DR

Address sample-size and noise problems in quant backtesting by borrowing CUPED covariate adjustment and MDE from internet experimentation — 3-5x faster strategy testing.

## 1. Problem

Classical quant backtest pain:
- Sample shortage: 5k tickers, monthly rebalance = 12 obs / year
- Noise overwhelm: daily PnL std ≫ mean, signal-to-noise < 0.1 is typical
- Stakeholder fatigue: 6-month wait per result

CUPED + MDE from internet experimentation help.

## 2. CUPED in Quant

\`\`\`
Y_adjusted = Y − θ · Y_pre
where θ = Cov(Y, Y_pre) / Var(Y_pre)
\`\`\`

In quant: Y = experiment-period PnL; Y_pre = 6-12 month historical PnL. Typically ρ(Y, Y_pre) ≈ 0.5-0.7, yielding 25-50% variance reduction.

## 3. MDE Budgeting Up Front

\`\`\`
n = 2(z_α/2 + z_β)² σ² / δ²
\`\`\`

Case: target alpha 3% annualized (0.012% daily), daily σ 1.5% → required n ≈ 60k days ≈ 240 years. Conclusion: too small an alpha; either widen the target or kill the experiment.

## 4. Lessons

CUPED gives 30% speedup at NetEase Youdao growth. Quant adoption: 6 months → 3 months. MDE budget cuts 30/50 strategies that were never going to show. Pair with walk-forward for 5× robustness vs. single backtest.

## 5. Risks

CUPED assumes linearity (use CUPAC for non-linear). Y_pre must strictly precede experiment. Multi-strategy correlations: CUPED can't borrow strength cross-strategy.

## 6. Adoption

PoC one strategy. Expand to 10 + multiple-test correction. Build monitoring dashboard with metric / p-value / MDE realtime.

## References

- Deng et al., CUPED, Microsoft
- Kohavi et al., _Trustworthy Online Controlled Experiments_

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "33-tech-to-product-architect": {
    zh: `# 30 岁技术转产品架构师的 12 个月

## TL;DR

把"职业转型"这件事本身当作一个产品来做：定义指标、跑实验、归因迭代。这是我从技术 Lead 到资深产品架构师 · 量化决策方向的 12 个月年度复盘。

## 1. 为什么要转

30 岁前两段经历给我两个清晰的信号：
- **网易有道（2021-2023）**：技术 Lead 升到瓶颈，下一个 title 是 VP / 总监，但能力溢出在"产品 + 业务"而不是"纯技术"
- **北京大数据先进技术研究院（2023-2025）**：跨机构 25+ 人产学研团队负责人，意识到"产品架构师"这个角色才是我的舒适区——既能写代码、又能定指标、又能跨团队协作

不转可以做技术总监，但 35 岁会撞中年危机；转产品架构师，方法论可以一直沉淀，越老越值钱。

## 2. 12 个月计划

按"五段闭环"自我管理：

\`\`\`
[业务目标] ── 30 岁完成产品架构师转身
     │
     ▼
[指标体系] ── 量化方法论博客 / 量化项目作品集 / 目标公司投递
     │
     ▼
[因子库] ── 大模型 / 因子挖掘 / 实验闭环 三栈
     │
     ▼
[实验闭环] ── 3 个月迭代一次定位 + 投递反馈
     │
     ▼
[归因] ── 哪些动作有效、哪些是浪费时间
\`\`\`

## 3. 实际跑下来的节奏

**M1-M3（启动期）**
- 写完《量化方法论入门》study guide
- 复盘自己 9 年经历用"五段闭环"重新讲一遍
- 上线 portfolio v1（这个网站）

**M4-M6（沉淀期）**
- 发了 5 篇研究笔记长文，IC 0.04+ 的因子作品集 demo 1 个
- 完成大模型 LoRA / QLoRA 在金融决策的工程化基线
- 30 家目标公司初步接触，10 次猎头沟通

**M7-M9（输出期）**
- portfolio v2 重写：量化金融定位强化 + 30 岁文案统一
- 新增 5 篇长文（包括这一篇）
- GitHub Live 区块上线，public + private 双展示
- 入职东方国信（2025-08）

**M10-M12（验证期）**
- 在新岗位上把"NL2SQL + SHAP"做成可复用的金融决策算子
- 把方法论反向写入 portfolio + 简历
- 准备进入下一轮 cycle（量化机构方向）

## 4. 踩过的坑

- **早期想做太多**：M1 想同时做 5 个项目，结果一个没做完。后来砍到 2 个 + 1 个 portfolio
- **过度追完美**：portfolio v1 改了 3 个月没上线，最后逼自己 v0.1 先发再迭代
- **指标定不准**：早期定"GitHub stars 100+"为目标，后来发现 stars 是滞后指标，应该看"周更新频率"
- **节奏失控**：6 月份连续两周熬夜写代码，效率反而最低，后来强制 23:00 stop work

## 5. 关键认知

- **职业转型 = 产品迭代**：定义最小可行版本（MVP）、跑实验、归因、调整
- **方法论是最持久的资产**：技术栈每 3 年变一次，方法论可以 30 年通用
- **公开输出强于私下苦读**：写一篇研究笔记的产出 ≈ 看 5 本书
- **三栈复合不是炫技**：每一栈都不是 Top 1%，但三栈交集可能是全公司唯一

## 6. 下一年（M13-M24）

- 进入量化 / 金融科技公司，做 senior product architect
- portfolio 进化成"知识产品"：研究笔记 → 课程 → 咨询
- 30 岁完成产品架构师转身后，下一个目标：33 岁前形成行业影响力

---

如果你也在转型路上，欢迎邮件交流：anzpnavy@163.com
`,
    en: `# From 30 to a Product Architect: a 12-Month Pivot

## TL;DR

Run the career pivot itself as a product: define metrics, run experiments, attribute, iterate. A 12-month retrospective of moving from tech lead to senior product architect · quant decisioning.

## 1. Why Pivot

Two signals before 30:
- NetEase Youdao (2021-2023): tech lead ceiling. Next title was VP / Director, but my edge sat in "product + business," not pure tech.
- BIBDR (2023-2025): owner of 25+ cross-org research team. Realized product architect was the comfort zone — code, metrics, cross-team — all in one role.

Not pivoting → tech director with a 35-year-old midlife crisis. Pivoting → methodology compounds, more valuable with age.

## 2. 12-Month Plan

Self-managed via the five-stage loop:

\`\`\`
[goal] ── become a product architect by 30
   │
   ▼
[metrics] ── methodology blog / quant project portfolio / target-company funnel
   │
   ▼
[factors] ── three stacks: LLM / factor mining / experiment loop
   │
   ▼
[experiments] ── re-position every 3 months
   │
   ▼
[attribution] ── what worked / what wasted time
\`\`\`

## 3. Actual Cadence

M1-M3 (boot): quant methodology study guide; rewrite 9-year career via the five-stage loop; ship portfolio v1.
M4-M6 (deposit): 5 long-form research notes; one IC 0.04+ factor demo; LoRA/QLoRA finance decision baseline; 30 target firms, 10 recruiter convos.
M7-M9 (output): portfolio v2 with quant-finance focus and "30" copy; 5 more long-form notes (this one); GitHub Live (public + private); joined BII (2025-08).
M10-M12 (validate): NL2SQL + SHAP financial decision operator; method back-fed into portfolio + resume; prepare next cycle (quant funds).

## 4. Pitfalls

Tried 5 projects M1, finished 0 — cut to 2 + portfolio. Polished v1 for 3 months — forced v0.1 ship. Optimized GitHub stars (lagging) instead of weekly velocity. Crunch nights tanked productivity — hard 23:00 stop.

## 5. Key Insights

Career pivot = product iteration. Methodology > tech stack (30 years vs 3). Public output > private reading (one note ≈ 5 books). Three-stack composite isn't showing off — none top 1% but the intersection might be the only one in the company.

## 6. Next Year (M13-M24)

Join a quant / fintech firm as senior product architect. Evolve portfolio into a knowledge product (notes → course → consulting). After 30, target 33 for industry influence.

Email: anzpnavy@163.com
`
  },

  // ───────────────────────────────────────────────────────────
  "shap-attribution-trading": {
    zh: `# SHAP 用于策略交易的可解释归因

## TL;DR

策略黑盒为什么涨 / 为什么跌？SHAP 把每一笔交易、每一个因子的贡献都量化出来，作为合规审计与策略迭代的双重底座。

## 1. 业务问题

机器学习驱动的策略最大问题：黑盒。
- 业绩好的时候问"为什么涨"，答不出来
- 业绩差的时候问"为什么跌"，更答不出来
- 监管来审"模型有没有歧视客户"，没法证明
- 策略迭代想知道"哪些因子在拖后腿"，找不到证据

SHAP（SHapley Additive exPlanations）把每个特征对单次预测的贡献度量化为可加分数，是黑盒可解释性的金标准。

## 2. SHAP 在策略交易的三大用法

### 2.1 单次交易归因
对每一笔买卖，输出 Top-K 因子的贡献度：

\`\`\`
2026-04-15 10:30  买入 600519 (贵州茅台)
          预测收益 +1.2%
SHAP 贡献度：
  +0.6%  动量因子（5d_momentum 上 95 分位）
  +0.4%  资金流因子（北上资金净流入）
  +0.3%  情绪因子（NLP 解读最新公告偏正面）
  -0.1%  估值因子（PE 偏高）
\`\`\`

### 2.2 期间归因
对一个组合在 30 天内的总 P&L，分解到因子级：

\`\`\`
组合月度 P&L  +3.2%
  ├── 动量因子贡献      +1.8%
  ├── 价值因子贡献      +0.7%
  ├── 情绪因子贡献      +0.5%
  ├── 流动性因子贡献    +0.3%
  └── 残差            -0.1%
\`\`\`

### 2.3 风险归因
极端行情下哪些因子失效：

\`\`\`
2026-03-15 黑天鹅日 P&L -5.6%
  ├── 动量因子失效     -3.2%（历史动量反转）
  ├── 价值因子失效     -1.8%（避险情绪压价值股）
  └── 流动性因子贡献   +0.5%（高流动性标的相对抗跌）
\`\`\`

## 3. 技术实现

\`\`\`
[策略模型] ── LightGBM / XGBoost / NN
        │
        ▼
[每次预测都跑 SHAP]
        │
        ▼
[特征贡献度向量]  ── shap_values shape (n_samples, n_features)
        │
        ▼
[聚合到交易级 / 组合级 / 因子级]
        │
        ▼
[可视化看板] ── force plot / waterfall / summary plot
\`\`\`

技术栈：
- **shap** (Python 包)：TreeExplainer 用于 LightGBM / XGBoost；DeepExplainer 用于神经网络
- **存储**：每个 SHAP 向量落库（Parquet），支持 6 个月内回放
- **可视化**：streamlit 看板，研究员 / 风控 / 监管三类视图

## 4. 合规价值

SHAP 不只是技术工具，更是合规护城河：
- **客户公平性审计**：跑 SHAP 看模型是否对特定群体（性别 / 年龄 / 地域）有系统性偏见
- **监管解释义务**：欧盟 GDPR Article 22 要求"自动决策可解释"，SHAP 是首选证据
- **审计追溯**：每个交易决策都有 SHAP 凭证，6 个月内可回放

## 5. 风险与边界

- **SHAP ≠ 因果**：SHAP 是相关性分解，不是因果归因；跨期因果还要 DID + DoubleML
- **特征工程依赖**：如果输入因子本身有泄露，SHAP 解释会误导
- **计算成本**：高频策略每秒数百次预测，SHAP 计算可能跟不上，需要采样或近似算法
- **Shapley 公平性 ≠ 业务直觉**：数学上公平的归因，业务方未必看得懂，需要二次翻译

## 6. 落地建议

- 第 1 周：选 1 个 LightGBM 策略 + TreeExplainer 跑通 PoC
- 第 2-4 周：把 SHAP 接入回测看板 + 数据库
- 第 5-8 周：扩展到所有策略 + 合规审计套件
- 第 9-12 周：把 SHAP 凭证标准化为团队产物，对接监管 / 审计

---

## 参考

- Lundberg, S. M., & Lee, S. I. (2017). _A Unified Approach to Interpreting Model Predictions._ NIPS.
- shap 官方文档：https://shap.readthedocs.io
- Christopher Molnar, _Interpretable Machine Learning_

Email: anzpnavy@163.com
`,
    en: `# SHAP for Trading Strategy Attribution

## TL;DR

Why did the strategy gain or lose? SHAP quantifies the contribution of every trade and every factor — a foundation for both compliance audit and strategy iteration.

## 1. Problem

ML-driven strategies face one mega problem: black-box.
- Good performance — why did we win?
- Bad performance — why did we lose?
- Regulator audit — does the model discriminate? Hard to prove.
- Strategy iteration — which factors are dragging? No evidence.

SHAP (Shapley Additive exPlanations) decomposes a single prediction into additive feature contributions — the gold standard for black-box interpretability.

## 2. Three Uses

### 2.1 Single-trade attribution
For each buy/sell, output top-K factor contributions to the predicted return.

### 2.2 Period attribution
Decompose 30-day portfolio PnL down to factor-level: momentum, value, sentiment, liquidity, residual.

### 2.3 Risk attribution
On black-swan days: which factors failed (e.g. momentum reversal: -3.2% / value flight: -1.8% / liquidity hedge: +0.5%).

## 3. Implementation

\`\`\`
[strategy model] ── LightGBM / XGBoost / NN
        │
        ▼
[SHAP per prediction]
        │
        ▼
[contribution vectors]  shape (n_samples, n_features)
        │
        ▼
[aggregate at trade / portfolio / factor levels]
        │
        ▼
[dashboard] ── force / waterfall / summary plots
\`\`\`

Stack: shap (Python) · TreeExplainer (boosting) · DeepExplainer (NN) · Parquet storage for 6-month replay · Streamlit dashboards for researchers / risk / regulators.

## 4. Compliance Value

SHAP is also a moat:
- Fairness audit (gender / age / region bias)
- GDPR Article 22 explainability obligation
- Audit-replayable: every trade ships with SHAP evidence

## 5. Risks

SHAP ≠ causal — pair with DID / DoubleML for cross-period causality. Feature leakage misleads SHAP. High-frequency cost may exceed compute budget — sample / approximate. Mathematically fair attribution may need secondary translation for business intuition.

## 6. Adoption

Week 1: PoC with one LightGBM strategy + TreeExplainer. Weeks 2-4: integrate into backtest dashboard + storage. Weeks 5-8: extend to all strategies + compliance audit toolkit. Weeks 9-12: standardize SHAP evidence for regulators / auditors.

## References

- Lundberg & Lee (2017), _A Unified Approach to Interpreting Model Predictions._ NIPS.
- shap docs: https://shap.readthedocs.io
- Molnar, _Interpretable Machine Learning_

Email: anzpnavy@163.com
`
  }
};
