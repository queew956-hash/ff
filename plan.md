# 福瑞医科「爱肝一生」智能随访系统 — 实现方案

## Context

基于福瑞股份官网信息（FibroScan、复方鳖甲软肝片、互联网医院、惠肝宝保险、爱肝一生APP）和行业肝病随访最佳实践，构建一套可直接在浏览器中使用的智能随访系统原型，包含患者端和医生端两个应用。

**目标用户**：产品演示、原型验证、功能展示

**为什么做**：将设计方案落地为可交互的原型，直观展示肝病智能随访的产品形态

## Tech Stack

- **纯 HTML/CSS/JS** — 零依赖，浏览器直接打开即可使用
- **CSS Variables** — 统一主题（福瑞品牌色）
- **LocalStorage** — 模拟数据持久化
- **响应式设计** — 移动端 + 桌面端适配
- **模块化 JS** — ES Modules（type="module"）

## 文件结构

```
/Users/sunshine/Desktop/ai/ff/
├── index.html                    # 入口页 — 患者端/医生端导航
├── shared/
│   ├── design-tokens.css         # CSS 变量（品牌色、间距、圆角等）
│   ├── common.css                # 公共样式
│   └── mock-data.js              # 模拟数据（患者档案、随访记录、检查报告等）
├── patient-app/
│   ├── index.html                # 患者端主页面（4 Tab：首页/随访/AI助手/我的）
│   ├── patient-app.css           # 患者端样式
│   └── patient-app.js            # 患者端逻辑
└── doctor-app/
    ├── index.html                # 医生端主页面（5 Tab：工作台/患者管理/随访/数据/我的）
    ├── doctor-app.css            # 医生端样式
    └── doctor-app.js             # 医生端逻辑
```

## 患者端 — 功能模块

### Tab 1：健康首页
- 肝脏健康评分卡片（动态分数 + 趋势箭头）
- 关键指标一览（FibroScan LSM、ALT、HBV-DNA）
- 待办提醒列表（复查到期、用药提醒、预约提醒）
- AI 健康提示卡片
- 快捷入口栅格（在线问诊、随访计划、预约检查、用药打卡、检查报告、惠肝宝）

### Tab 2：随访中心
- 病种标签 + 风险分层标识
- 随访时间轴（近期节点 + 历史记录）
- 每个节点可展开查看详情（检查项目清单、完成状态）
- AI 随访建议卡片

### Tab 3：AI 肝病管理师
- 对话界面（预设快速问题 + 自由输入）
- 模拟 AI 回复（基于关键词匹配）
- 紧急关键词触发预警
- 常见问题快捷入口

### Tab 4：我的
- 个人健康档案
- 用药管理（当前用药列表 + 依从率 + 余量预警）
- 检查报告列表 + 趋势图
- 家属绑定入口
- 保险服务入口（惠肝宝）

## 医生端 — 功能模块

### Tab 1：工作台
- 今日概览（待处理咨询、待审核报告、今日随访任务、预警患者数）
- 预警患者列表（需重点关注的患者卡片）
- 最近咨询列表
- 待办事项清单

### Tab 2：患者管理
- 患者列表（搜索 + 病种筛选 + 风险分层筛选）
- 患者卡片（姓名、年龄、病种、风险等级、最近随访状态、FibroScan 趋势）
- 点击进入患者详情页（完整档案 + 随访历史 + 检查趋势图 + 用药记录）

### Tab 3：随访管理
- 随访任务队列（按日期排列）
- 随访完成率统计
- 失访患者列表 + 一键召回
- 批量随访任务创建

### Tab 4：数据看板
- 患者群体统计（病种分布饼图、风险分层柱状图）
- 随访质量指标（完成率、依从率趋势）
- 关键指标汇总

### Tab 5：我的
- 医生个人设置
- AI 辅助设置
- 团队管理（如有）

## 数据模型

### 患者档案
```js
{
  id, name, age, gender, avatar,
  diseaseType: 'chb' | 'mafld' | 'cirrhosis' | 'hcc-post' | 'chc' | 'ald' | 'aih',
  riskLevel: 'low' | 'medium' | 'high' | 'critical',
  fibroScanHistory: [{date, lsm, cap}],
  labResults: [{date, alt, ast, afp, hbvDna, ...}],
  medications: [{name, dosage, frequency, startDate, adherence}],
  followUpPlan: [{date, type, items, status}],
  aMAPScore: number,
  primaryDoctor: string,
}
```

## 实现策略

1. **先搭骨架**：创建所有 HTML 文件 + CSS 变量 + 公共样式
2. **填充患者端**：4 个 Tab 的 HTML 结构 + 交互逻辑
3. **填充医生端**：5 个 Tab 的 HTML 结构 + 交互逻辑
4. **Mock 数据注入**：使用 realistic 的模拟数据让应用看起来像真实产品
5. **移动端适配**：确保在手机屏幕上可用

## 验证方式

1. 浏览器直接打开 `index.html`，验证导航页正常
2. 进入患者端，切换 4 个 Tab，验证所有模块渲染正常
3. 与 AI 助手对话，验证关键词匹配回复
4. 进入医生端，查看患者列表、数据看板
5. 在 Chrome DevTools 中切换移动端视口，验证响应式布局
