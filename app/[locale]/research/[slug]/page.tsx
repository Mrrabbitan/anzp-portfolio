import { notFound } from "next/navigation";
import Link from "next/link";
import { unstable_setRequestLocale } from "next-intl/server";
import { ArrowLeft, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { research } from "@/lib/data/research";

// Placeholder: full body content for the first published note (locale-aware).
const BODY: Record<string, Record<string, string>> = {
  "llm-agents-quant-research": {
    zh: `# 大模型 Agent 在量化研究中的产品化实践

## TL;DR

把研究员日常工作中的"读论文 → 提因子 → 回测 → 归因"全链路封装为一个由 LangChain 驱动的 Agent。本文从产品视角拆解：业务问题、产品形态、技术架构、效果度量与未来迭代。

## 1. 业务问题

量化研究员的工作 60% 是重复性的：
- 阅读论文与研报，提取可能的因子表达
- 用历史数据实现因子并计算 IC
- 跑回测，输出 Sharpe / 最大回撤
- 把结果写成报告

我们能否把这条链路自动化，把研究员从"实现"中解放出来，专注于"提出更好的假设"？

## 2. 产品形态

把研究员视为"业务方"，Agent 视为产品：
- **输入**：自然语言（论文 PDF、研报段落、研究员 idea）
- **过程**：Agent 自动调用工具链（论文解析 → 因子代码生成 → 回测 → 归因报告）
- **输出**：完整研究报告 + 可复用的因子代码 + 风险提示

## 3. 技术架构

\`\`\`
研究员 ──> [Reader Agent] ──> 因子描述
                                  │
                                  ▼
                         [Coder Agent] ──> 因子代码
                                  │
                                  ▼
                         [Backtest Tool] ──> IC / Sharpe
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
- **质量指标**：因子 IC、IR、Sharpe
- **覆盖指标**：自动化覆盖的研究流程占比
- **可解释指标**：因子归因报告的可读性评分
- **可信指标**：与人工实现结果的偏差率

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

如果你也在做类似的工作，欢迎邮件交流：anzpnavy@163.com
`,
    en: `# Productizing LLM Agents in Quant Research

## TL;DR

Wrapping a researcher's loop — read paper → extract factor → backtest → attribute — into a LangChain-powered agent. This post deconstructs the product: problem, form, architecture, metrics, and roadmap.

## 1. Problem

Roughly 60% of a quant researcher's day is mechanical:
- Read papers and broker reports, extract candidate factor expressions
- Implement factors over history and compute IC
- Run backtests, produce Sharpe / max drawdown
- Write up findings

Can we automate this pipeline so researchers are freed from implementation and focus on better hypotheses?

## 2. Product Form

Treat the researcher as the user, the agent as the product:
- **Input**: natural language (PDFs, broker excerpts, researcher ideas)
- **Process**: agent orchestrates tools (paper reader → code synth → backtester → attribution)
- **Output**: full report + reusable factor code + risk callouts

## 3. Architecture

\`\`\`
Researcher ──> [Reader Agent] ──> factor description
                                       │
                                       ▼
                              [Coder Agent] ──> factor code
                                       │
                                       ▼
                              [Backtest Tool] ──> IC / Sharpe
                                       │
                                       ▼
                              [Attribution Agent] ──> report + risks
\`\`\`

Tech stack:
- **LangChain / LangGraph** for orchestration
- **Function Calling** for tools (Tushare, JoinQuant, backtrader)
- **Qwen / GPT** for description extraction & code synthesis
- **Streamlit / Next.js** for the researcher entry-point

## 4. Metrics

We define 5 metric families:
- **Efficiency** — factor lead time
- **Quality** — IC, IR, Sharpe
- **Coverage** — pipeline coverage rate
- **Explainability** — readability score of attribution
- **Trustworthiness** — divergence vs. manual baseline

## 5. Risks & Boundaries

LLMs in quant research:
- Should generate hypotheses, not decisions
- Code must pass unit tests + walk-forward validation
- Risk attribution requires human sign-off
- Beware of lookahead and survivorship biases

## 6. Roadmap

- Multi-agent (theory / empirical / risk teams)
- Automated paper digests
- Tighter portfolio-management integration

---

If you're working on something similar, email me at anzpnavy@163.com.
`
  }
};

export function generateStaticParams() {
  return research.flatMap((r) =>
    ["zh", "en"].map((locale) => ({ locale, slug: r.slug }))
  );
}

export async function generateMetadata({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  const r = research.find((x) => x.slug === slug);
  if (!r) return {};
  return {
    title: (r.title as any)[locale],
    description: (r.description as any)[locale]
  };
}

export default function ResearchEntry({
  params: { slug, locale }
}: {
  params: { slug: string; locale: string };
}) {
  unstable_setRequestLocale(locale);
  const r = research.find((x) => x.slug === slug);
  if (!r) notFound();
  const body = BODY[slug]?.[locale] ?? `# ${(r.title as any)[locale]}\n\n${(r.description as any)[locale]}\n\n_(Full content forthcoming.)_`;

  // Lightweight markdown rendering — sufficient for v1 without an MDX pipeline.
  const html = body
    .replace(/```([\s\S]*?)```/g, (_, code) => `<pre>${escapeHtml(code)}</pre>`)
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/(?:<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    .replace(/^---$/gm, "<hr/>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^([^<\n].+)$/gm, (m, p1) => (m.startsWith("<") ? m : `<p>${p1}</p>`));

  return (
    <Section>
      <Link
        href={`/${locale}/research`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to research
      </Link>

      <header className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-fg-subtle">
          <Badge tone={r.status === "published" ? "success" : "violet"}>{r.status}</Badge>
          <span className="num">{r.date}</span>
          <span className="num inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {r.readingMinutes} min
          </span>
        </div>
        <h1 className="text-display tracking-tight text-grad">
          {(r.title as any)[locale]}
        </h1>
      </header>

      <Card>
        <CardContent className="p-6">
          <article
            className="prose-quant max-w-none [&_h1]:hidden [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_p]:my-3 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-fg/90 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_li]:text-sm [&_li]:text-fg-muted [&_pre]:my-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-bg/60 [&_pre]:p-4 [&_pre]:text-[11px] [&_pre]:text-fg-muted [&_code]:rounded [&_code]:bg-bg/60 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[12px] [&_strong]:text-fg [&_hr]:my-8 [&_hr]:border-border"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </CardContent>
      </Card>
    </Section>
  );
}

function escapeHtml(s: string) {
  return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
}
