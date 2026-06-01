# Suunto Sleep Intelligence PRD

## 1. 产品概述

- 产品名称：`Suunto Sleep Intelligence`
- 中文定义：`Suunto 睡眠智能引擎`
- 产品形态：桌面网页承载移动产品体验镜像，同时兼顾内部提案展示
- 首期核心用户：运动恢复人群

## 2. 核心问题

当前睡眠模块的主要问题不是“没有数据”，而是：

- 用户知道昨晚发生了什么，但不知道为什么发生
- 用户能看到睡眠分数，但不知道今天该怎么训练和恢复
- 睡眠数据停留在单夜结果，缺少长期行为改变闭环
- 竞品多数在睡前和晨起两个关键场景介入不足

## 3. 产品目标

### 3.1 用户目标

- 理解昨晚睡眠表现
- 理解影响睡眠表现的关键因素
- 将睡眠结果转化为当天训练、恢复和工作节奏建议
- 通过长期故事和实验建立个人化改善路径

### 3.2 业务目标

- 提升睡眠模块周活跃率
- 提升晨间建议采纳率
- 提升睡前引导完成率
- 提升 21 天实验完成率
- 增强用户对 Suunto 恢复能力的认知与留存

## 4. 北极星指标

- 睡眠页周活跃率
- AI 洞察卡片点击率
- 晨间建议采纳率
- 睡前引导完成率
- 21 天睡眠实验完成率
- 7/30 天回访率

## 5. 价值主张

- 更主动：从睡前开始介入，而不是第二天才复盘
- 更可解释：把睡眠分数拆成可理解的因子和证据
- 更可行动：输出训练、恢复与工作节奏建议
- 更长期：通过故事和实验帮助用户改变行为

## 6. 目标用户画像

### 核心用户

- 有运动习惯，关注训练与恢复平衡
- 会看 HR、HRV、恢复度等指标，但不一定理解成因
- 希望用睡眠帮助训练决策，而不是只看“睡得好不好”

### 次级用户

- 有明显疲劳感、睡眠改善诉求的泛健康用户
- 未来版本可通过扩展外部数据进入

## 7. 信息架构

1. Hero Summary
2. Sleep Timeline
3. Score Breakdown
4. Morning Action Panel
5. Wind Down Coach
6. Morning Check-in
7. Routine Correlation
8. Sleep Story
9. Sleep Experiments

## 8. 功能设计

### P0

#### 8.1 Wind Down Coach

- 根据睡眠、HRV、活动负荷给出今晚最佳入睡窗口
- 提供 40 分钟睡前引导计划
- 输出呼吸、放松、刺激控制建议

成功标准：

- 用户愿意在睡前打开
- 完成引导后能形成更稳定入睡节奏

#### 8.2 Sleep Timeline

- 用可读性更强的睡眠分期可视化替代单纯数据表
- 展示 Awake / REM / Light / Deep
- 支持与个人最佳夜晚对比
- 支持点击阶段查看解释

#### 8.3 Score Breakdown

- 睡眠分数拆解为 3 个核心因子
- 每个因子都给出自然语言解释
- 每个解释都能下钻到证据指标

### P1

#### 8.4 Morning Action Panel

- 输出训练建议、恢复建议、工作节奏建议
- 优先面向运动恢复用户

#### 8.5 Morning Check-in

- 3 秒主观自评
- 采集精力、清醒度、肌肉恢复感
- 用于修正个体恢复基线

#### 8.6 Routine Correlation

- 支持记录咖啡、饮酒、晚间训练、屏幕时长、晚饭时间
- 展示这些行为与深睡、HRV、睡眠分的关系

### P2

#### 8.7 Sleep Story

- 自动生成周报/月报
- 用叙事方式解释一段时间内的变化
- 形成可分享卡片

#### 8.8 Sleep Experiments

- 支持 21 天实验和 A/B 对照型实验
- 跟踪目标行为变化
- 输出个体化实验结论

## 9. 核心对象模型

### `SleepSession`

- date
- bedtime
- wakeTime
- totalSleep
- sleepScore
- sleepQuality
- stages[]
- interruptions

### `RecoveryMetrics`

- avgSleepHR
- minSleepHR
- avgSleepHRV
- SpO2
- wakeUpResources

### `TrainingReadiness`

- readinessLevel
- recommendedLoad
- rationale[]

### `RoutineLog`

- caffeine
- alcohol
- exerciseTime
- screenTime
- dinnerTime
- manualNotes

### `MorningCheckIn`

- energyScore
- mood
- soreness
- perceivedRecovery

### `InsightCard`

- type
- headline
- explanation
- confidence
- evidence[]
- suggestedAction[]

### `ExperimentPlan`

- hypothesis
- duration
- targetBehavior
- metricsObserved[]
- conclusion

## 10. API 边界

### Read APIs

- 睡眠日视图聚合接口
- 7/14/30 天趋势接口
- 用户个体基线接口
- 洞察卡片接口
- 实验列表与详情接口

### Write APIs

- 睡前行为记录
- 晨间主观打点
- 实验创建 / 加入 / 完成
- 引导计划完成状态上报

### AI Orchestration APIs

- 单夜睡眠解释生成
- 晨间行动建议生成
- 周报 / 月报叙事生成
- 实验结论摘要生成

## 11. AI 输出约束

- 必须附带证据来源字段
- 必须区分事实指标与推断建议
- 必须附带置信度或规则来源
- 不输出诊断级医疗结论

## 12. 非功能要求

- 首屏加载时间小于 2.5s
- 指标卡支持 skeleton
- 图表模块支持懒加载
- AI 失败时回退到规则版解释
- 所有解释结果可审计、可回放

## 13. 验证标准

### 产品验证

1. 用户 5 秒内能理解昨夜状态与今日建议
2. 用户能理解“为什么深睡少”
3. 用户愿意完成一次晨间主观打点
4. 用户能看懂行为与睡眠结果的关系
5. 用户理解并愿意加入睡眠实验

### 技术验证

1. 单次聚合请求返回完整首屏模型
2. AI 异常时仍能输出规则解释
3. 7/14/30 天趋势切换流畅
4. 洞察结果能追溯证据
5. 晨间主观打点能反哺个体基线

## 14. 版本路线图

### P0

- Hero Summary
- Sleep Timeline
- Score Breakdown
- Morning Action Panel
- Wind Down Coach

### P1

- Morning Check-in
- Routine Correlation
- 个体基线修正

### P2

- Sleep Story
- Sleep Experiments
- Share-safe story cards
