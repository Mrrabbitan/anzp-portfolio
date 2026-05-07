// Performance Dashboard data — visualization-ready metrics derived from real project numbers.

export type DashboardMetric = {
  key: string;
  label: { zh: string; en: string };
  value: string;
  unit: string;
  delta: { zh: string; en: string };
  positive?: boolean;
  series: number[]; // mini-sparkline values, normalized
};

export const dashboardMetrics: DashboardMetric[] = [
  {
    key: "factors",
    label: { zh: "决策样本 / 因子库", en: "Decision Samples / Factor Library" },
    value: "5",
    unit: "万+ 条",
    delta: { zh: "+45 000 since 2023", en: "+45 000 since 2023" },
    positive: true,
    series: [0.05, 0.08, 0.12, 0.18, 0.27, 0.4, 0.55, 0.73, 0.86, 0.94, 1.0]
  },
  {
    key: "indicators",
    label: { zh: "量化指标体系", en: "Quant Indicator System" },
    value: "12",
    unit: "项",
    delta: { zh: "IC · IR · 鲁棒性…", en: "IC · IR · Robustness…" },
    positive: true,
    series: [0.4, 0.42, 0.5, 0.55, 0.6, 0.65, 0.7, 0.78, 0.85, 0.92, 1.0]
  },
  {
    key: "latency",
    label: { zh: "实时因子计算延迟", en: "Realtime Factor Latency" },
    value: "<200",
    unit: "ms",
    delta: { zh: "Redis × HBase 分层", en: "Redis × HBase tiered" },
    positive: true,
    series: [1.0, 0.92, 0.85, 0.7, 0.55, 0.45, 0.36, 0.3, 0.25, 0.22, 0.2]
  },
  {
    key: "operatorRate",
    label: { zh: "决策算子上线率", en: "Decision Operator Launch Rate" },
    value: "90",
    unit: "%+",
    delta: { zh: "12+ 类业务算子", en: "12+ business operators" },
    positive: true,
    series: [0.3, 0.42, 0.55, 0.62, 0.7, 0.74, 0.78, 0.82, 0.86, 0.88, 0.9]
  },
  {
    key: "team",
    label: { zh: "团队 / 跨机构规模", en: "Team / Cross-Org Scale" },
    value: "8 / 25",
    unit: "人",
    delta: { zh: "中台 / 跨机构产学研", en: "Mid-platform / Cross-org" },
    positive: true,
    series: [0.2, 0.3, 0.5, 0.6, 0.7, 0.78, 0.84, 0.88, 0.92, 0.96, 1.0]
  },
  {
    key: "revenue",
    label: { zh: "年增量营收", en: "Annual Revenue Lift" },
    value: "¥15M",
    unit: "+",
    delta: { zh: "网易有道精品课中台", en: "NetEase Youdao mid-platform" },
    positive: true,
    series: [0.1, 0.18, 0.25, 0.4, 0.55, 0.7, 0.82, 0.9, 0.95, 0.98, 1.0]
  }
];

// Hero "Last factor IC" — synthetic but plausible (rotates client-side)
export const heroSyntheticIC = [0.034, 0.027, 0.041, 0.038, 0.052, 0.029];
