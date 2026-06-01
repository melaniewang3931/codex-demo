# Suunto Sleep Intelligence 技术架构

## 1. 总体原则

- 网页端不是直接拼接底层健康原始数据，而是消费聚合后的页面模型
- AI 层采用“规则优先，模型增强”
- 所有推荐与解释都必须可追溯证据与规则来源
- 网页既能承担产品体验，也能承担提案展示

## 2. 五层架构

### Experience Layer

- 建议技术：`Next.js + TypeScript + Tailwind CSS`
- 承载响应式网页
- 以桌面展示移动产品镜像
- 支持懒加载图表、骨架屏与交互卡片

### Application Layer

- BFF / Aggregator
- 负责统一鉴权、聚合页面模型、控制缓存策略
- 对前端输出结构化 ViewModel，而不是原始领域对象

### Intelligence Layer

- Rule Engine
- Personal Baseline Engine
- Insight Generator
- Story Generator
- Action Recommendation Engine

职责：

- 先做规则判断
- 再用模型做自然语言重写与叙事包装
- 保证所有 AI 输出保留结构化字段

### Domain Service Layer

- Sleep Service
- Recovery Service
- Activity Load Service
- User Baseline Service
- Routine Tracking Service
- Experiment Service
- Notification / Coach Service

### Data Layer

- Sleep Data Store
- Recovery Metrics Store
- Activity / Training Store
- Routine & Check-in Store
- Experiment Store
- Insight Cache / Report Snapshot

## 3. Mermaid 架构图

```mermaid
flowchart LR
    A[Web Experience Layer] --> B[BFF / Page Aggregator]
    B --> C1[Sleep Service]
    B --> C2[Recovery Service]
    B --> C3[Activity Load Service]
    B --> C4[Routine Tracking Service]
    B --> C5[Experiment Service]
    B --> D[Intelligence Layer]

    D --> D1[Rule Engine]
    D --> D2[Personal Baseline Engine]
    D --> D3[Insight Generator]
    D --> D4[Story Generator]
    D --> D5[Action Recommendation Engine]

    C1 --> E1[Sleep Data Store]
    C2 --> E2[Recovery Metrics Store]
    C3 --> E3[Activity / Training Store]
    C4 --> E4[Routine & Check-in Store]
    C5 --> E5[Experiment Store]
    D --> E6[Insight Cache / Report Snapshot]
```

## 4. 核心数据流

```mermaid
flowchart TD
    A[Night data ingestion] --> B[Sleep and recovery aggregation]
    B --> C[Insight generation]
    C --> D[Morning recommendation response]
    D --> E[User morning check-in]
    E --> F[Personal baseline update]
    F --> G[Weekly story and experiment reports]
```

## 5. 前端实现建议

- 页面模块拆分：
  - Hero Summary
  - Timeline Module
  - Score Breakdown Module
  - Morning Action Module
  - Wind Down Coach Module
  - Morning Check-in Module
  - Routine Correlation Module
  - Sleep Story Module
  - Experiments Module

- 图表建议：
  - 睡眠分期：`Visx` 或 `Recharts`
  - 趋势切换：7 / 14 / 30 天
  - 行为相关性：条形 / 强度图

- UI 原则：
  - 使用 Suunto 白底、低噪音、列表优先设计
  - 只保留一个主色强调行为建议
  - 睡眠阶段颜色仅用于状态编码，不用于全局装饰

## 6. BFF 输出模型建议

### `SleepDayViewModel`

- summary
- timeline
- scoreBreakdown
- actionPanel
- coach
- checkInState
- routineCorrelation
- storyHighlights
- experimentCards

### `InsightCardViewModel`

- title
- explanation
- evidence[]
- confidence
- actionLabel
- actionType

## 7. AI 设计原则

- 结构化输出优先于自由文本
- 每条建议都必须绑定：
  - 触发规则
  - 使用指标
  - 证据文本
  - 置信度
- LLM 只做：
  - 文本润色
  - 叙事包装
  - 多段证据摘要

不交给 LLM 的部分：

- 原始指标判断
- 医疗性质结论
- 训练负荷安全边界

## 8. 失败降级策略

- AI 解释失败：回退到规则版说明
- 基线不可用：回退到最近 7 日平均
- Routine 数据不足：展示“继续记录以形成个体洞察”
- Experiment 数据不足：提供建议模板而非个体结论

## 9. 埋点建议

- 页面首屏曝光
- 洞察卡片点击
- 晨间建议采纳
- Wind Down Coach 开始 / 完成
- Morning Check-in 提交
- Routine 记录提交
- Experiment 加入 / 完成

## 10. 研发推进建议

第一阶段：

- 实现 P0 页面聚合模型
- 建立规则解释层
- 打通晨间建议和睡前 Coach

第二阶段：

- 接入主观打点与 Routine 记录
- 建立个体基线服务

第三阶段：

- 启用 Story 与 Experiment
- 接入可分享结果与长期报告
