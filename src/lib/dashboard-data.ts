export type TimelineMode = "today" | "best";
export type CorrelationRange = "7" | "14" | "30";
export type CheckinState = "sharp" | "steady" | "flat";
export type DashboardTab = "Overview" | "Timeline" | "Coach" | "Insights" | "Experiments";

export type SummaryMetric = {
  label: string;
  value: string;
  note: string;
  accent?: boolean;
};

export type HeroMetric = { label: string; value: string };
export type StageStat = { label: string; value: string; dot: string };
export type TrendBar = { day: string; bar: string; highlight?: boolean };
export type BreakdownItem = { title: string; body: string; fill: string };
export type CorrelationItem = { label: string; width: string; text: string };
export type Experiment = { tag: string; title: string; body: string };
export type Decision = { label: string; title: string; body: string };
export type ActionCard = { label: string; title: string; body: string };
export type WindDownStep = { time: string; title: string; body: string };

export const navItems: readonly DashboardTab[] = ["Overview", "Timeline", "Coach", "Insights", "Experiments"] as const;

export const primaryFocusCard = {
  title: "Today focus",
  headline: "Train well, recover earlier tonight",
  body: "系统把今天的优先级聚焦在训练完成与夜间补偿恢复，让这张桌面工作台先帮助你做对当日决策。"
} as const;

export const quickToggleCard = {
  title: "Quick toggles",
  items: ["Sleep", "Recovery", "Training", "Behavior"]
} as const;

export const summaryMetrics: readonly SummaryMetric[] = [
  { label: "睡眠分", value: "88", note: "高于近 14 日均值", accent: true },
  { label: "总睡眠", value: "7h 49m", note: "距离目标 -11m" },
  { label: "平均 HRV", value: "18 ms", note: "较近 7 日 +12%" },
  { label: "恢复准备度", value: "55%", note: "适合完成关键训练" }
];

export const heroMetrics: readonly HeroMetric[] = [
  { label: "平均睡眠心率", value: "68 bpm" },
  { label: "最低睡眠心率", value: "58 bpm" },
  { label: "睡眠 SpO2", value: "97%" },
  { label: "入睡时间", value: "00:07" }
];

export const heroTags = [
  "今日建议：阈值跑可做",
  "恢复动作：午后呼吸 10 分钟",
  "重点观察：今晚把深睡补回来"
] as const;

export const timelineModes: Record<TimelineMode, readonly string[]> = {
  today: [
    "grow-[9] bg-sleep-light",
    "grow-[4] bg-sleep-deep",
    "grow-[8] bg-sleep-light",
    "grow-[7] bg-sleep-rem",
    "grow-[10] bg-sleep-light",
    "grow-[3] bg-sleep-awake",
    "grow-[8] bg-sleep-light",
    "grow-[3] bg-sleep-deep",
    "grow-[7] bg-sleep-light",
    "grow-[6] bg-sleep-rem",
    "grow-[5] bg-sleep-light",
    "grow-[2] bg-sleep-awake",
    "grow-[4] bg-sleep-light",
    "grow-[5] bg-sleep-rem",
    "grow-[6] bg-sleep-light"
  ],
  best: [
    "grow-[7] bg-sleep-light",
    "grow-[6] bg-sleep-deep",
    "grow-[8] bg-sleep-light",
    "grow-[7] bg-sleep-rem",
    "grow-[7] bg-sleep-light",
    "grow-[4] bg-sleep-deep",
    "grow-[7] bg-sleep-light",
    "grow-[5] bg-sleep-rem",
    "grow-[7] bg-sleep-light",
    "grow-[4] bg-sleep-deep",
    "grow-[6] bg-sleep-light",
    "grow-[5] bg-sleep-rem",
    "grow-[5] bg-sleep-light"
  ]
};

export const stageStats: readonly StageStat[] = [
  { label: "Awake", value: "35 min", dot: "bg-sleep-awake" },
  { label: "REM", value: "2 h 13 min", dot: "bg-sleep-rem" },
  { label: "Light", value: "4 h 55 min", dot: "bg-sleep-light" },
  { label: "Deep", value: "41 min", dot: "bg-sleep-deep" }
];

export const trendBars: readonly TrendBar[] = [
  { day: "Mon", bar: "h-[52%]" },
  { day: "Tue", bar: "h-[60%]" },
  { day: "Wed", bar: "h-[74%]" },
  { day: "Thu", bar: "h-[80%]" },
  { day: "Fri", bar: "h-[64%]" },
  { day: "Sat", bar: "h-[69%]" },
  { day: "Sun", bar: "h-[88%]", highlight: true }
];

export const breakdownItems: readonly BreakdownItem[] = [
  {
    title: "时长充足",
    body: "离每日目标仅差 11 分钟，睡眠总量已经足以支撑今天的训练与恢复。",
    fill: "w-[92%] bg-gradient-to-r from-brand-500 to-blue-800"
  },
  {
    title: "连续性良好",
    body: "清醒段总计 35 分钟，低于过去两周平均中断水平，说明夜间完整度不错。",
    fill: "w-[81%] bg-gradient-to-r from-sky-400 to-blue-500"
  },
  {
    title: "恢复质量偏强",
    body: "HRV 有回升，但深睡仍偏少，所以更适合完成训练而不是额外加码。",
    fill: "w-[76%] bg-gradient-to-r from-lime-300 to-brand-500"
  }
];

export const evidenceItems = [
  "平均 HRV 比近 7 日高 12%",
  "最低睡眠心率 58 bpm",
  "睡眠 SpO2 为 97%",
  "入睡时间晚于个人最佳窗口 18 分钟"
] as const;

export const correlationSets: Record<CorrelationRange, readonly CorrelationItem[]> = {
  "7": [
    { label: "晚间咖啡", width: "w-[82%]", text: "与疲惫自评强相关" },
    { label: "训练过晚", width: "w-[71%]", text: "压低深睡比例" },
    { label: "屏幕暴露", width: "w-[63%]", text: "提高入睡延迟" },
    { label: "晚饭偏晚", width: "w-[48%]", text: "轻度影响 HRV" }
  ],
  "14": [
    { label: "晚间咖啡", width: "w-[78%]", text: "持续影响清醒段" },
    { label: "训练过晚", width: "w-[69%]", text: "深睡恢复偏慢" },
    { label: "屏幕暴露", width: "w-[60%]", text: "推迟入睡窗口" },
    { label: "饮酒", width: "w-[44%]", text: "降低平均 HRV" }
  ],
  "30": [
    { label: "训练过晚", width: "w-[76%]", text: "是最稳定影响因子" },
    { label: "晚间咖啡", width: "w-[72%]", text: "对疲惫感贡献最大" },
    { label: "饮酒", width: "w-[58%]", text: "与夜间唤醒正相关" },
    { label: "屏幕暴露", width: "w-[51%]", text: "影响逐渐减弱" }
  ]
};

export const storyBullets = [
  "深睡中位数环比提升 9%",
  "周三和周四的 HRV 连续高于个人基线",
  "晚间咖啡摄入与次日疲惫自评高度相关"
] as const;

export const experiments: readonly Experiment[] = [
  {
    tag: "21 天实验",
    title: "提前 30 分钟入睡",
    body: "验证更早入睡是否能显著提升深睡与晨间主观精力。"
  },
  {
    tag: "A/B 对照",
    title: "晚间酒精摄入对比",
    body: "比较完全不饮酒和少量饮酒对 HRV 与清醒段的影响。"
  },
  {
    tag: "训练恢复",
    title: "高强度训练结束时间",
    body: "验证 19:30 前完成训练是否比 21:00 后完成更利于恢复。"
  }
];

export const decisions: readonly Decision[] = [
  {
    label: "训练负荷",
    title: "可以推进关键训练",
    body: "恢复度与 HRV 支持你完成计划中的质量课，但不建议额外加量。"
  },
  {
    label: "恢复风险",
    title: "深睡偏低，晚间需要回补",
    body: "今天的重点不是降负荷，而是提前结束刺激并争取更早入睡。"
  },
  {
    label: "行为重点",
    title: "减少屏幕暴露与晚间咖啡",
    body: "系统判断这两项是最值得立刻调整的可控变量。"
  }
];

export const actionCards: readonly ActionCard[] = [
  {
    label: "训练建议",
    title: "可以做阈值训练",
    body: "控制总时长，避免叠加力量大容量训练。"
  },
  {
    label: "恢复建议",
    title: "午后 10 分钟呼吸恢复",
    body: "帮助把较低深睡带来的神经疲劳回补一部分。"
  },
  {
    label: "工作节奏",
    title: "上午适合深度工作",
    body: "建议把高认知负荷任务放在 09:30 - 11:30。"
  }
];

export const windDownSteps: readonly WindDownStep[] = [
  {
    time: "22:20",
    title: "停止高刺激输入",
    body: "关闭高亮屏幕与工作通知，进入睡前模式。"
  },
  {
    time: "22:30",
    title: "Box Breathing 4 分钟",
    body: "跟随节拍降低交感兴奋，准备进入睡眠。"
  },
  {
    time: "22:40",
    title: "补水 + 拉伸 6 分钟",
    body: "舒缓跑后残余紧张，降低夜间唤醒概率。"
  }
];

export const checkinCopy: Record<CheckinState, string> = {
  sharp: "你的主观精力与客观指标一致，系统会提高今日训练建议的置信度。",
  steady: "你的主观感受略低于恢复指标，系统会建议把关键训练放到更靠后的窗口。",
  flat: "你的主观疲惫高于客观数据，系统会把今天的建议调整为优先恢复并继续观察趋势。"
};
