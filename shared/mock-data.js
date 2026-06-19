/* ============================================
   模拟数据 — 福瑞医科「爱肝一生」智能随访系统
   ============================================ */

window.MockData = window.MockData || {};

// === 病种枚举 ===
const DISEASE_TYPES = {
  chb: { name: '慢性乙型肝炎', icon: '🦠', color: '#007F8C' },
  mafld: { name: '代谢相关脂肪性肝病', icon: '🫁', color: '#F57C00' },
  cirrhosis: { name: '肝硬化', icon: '⚠️', color: '#C62828' },
  hccPost: { name: '肝癌术后', icon: '🎗️', color: '#880E4F' },
  chc: { name: '慢性丙型肝炎', icon: '🔬', color: '#1565C0' },
  ald: { name: '酒精性肝病', icon: '🍺', color: '#6A1B9A' },
  aih: { name: '自身免疫性肝病', icon: '🛡️', color: '#E91E63' },
};

const RISK_LEVELS = {
  low: { name: '低风险', color: 'var(--risk-low)', bg: 'var(--risk-low-bg)' },
  medium: { name: '中风险', color: 'var(--risk-medium)', bg: 'var(--risk-medium-bg)' },
  high: { name: '高风险', color: 'var(--risk-high)', bg: 'var(--risk-high-bg)' },
  critical: { name: '极高风险', color: 'var(--risk-critical)', bg: 'var(--risk-critical-bg)' },
};

// === 患者档案 ===
const patients = [
  {
    id: 'p001',
    name: '张建国',
    age: 52,
    gender: 'male',
    phone: '138****6789',
    diseaseType: 'chb',
    riskLevel: 'medium',
    aMAPScore: 52,
    primaryDoctor: '王明辉',
    enrolledDate: '2025-03-15',
    medications: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '睡前空腹服用', startDate: '2025-03-15', adherence7d: 100, adherence30d: 98.2, remaining: 8 },
      { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', time: '08:00/13:00/19:00', note: '餐后服用', startDate: '2025-06-01', adherence7d: 95.2, adherence30d: 95.8, remaining: 3 },
    ],
    fibroScanHistory: [
      { date: '2025-03-20', lsm: 8.5, cap: 225 },
      { date: '2025-06-18', lsm: 7.8, cap: 218 },
      { date: '2025-09-22', lsm: 7.5, cap: 215 },
      { date: '2025-12-18', lsm: 7.2, cap: 210 },
      { date: '2026-03-20', lsm: 6.8, cap: 215 },
    ],
    labResults: [
      { date: '2026-03-20', alt: 32, ast: 28, afp: 3.2, hbvDna: '<20', tb: 22, alb: 38, plt: 120 },
      { date: '2025-12-18', alt: 35, ast: 30, afp: 3.5, hbvDna: '<20', tb: 20, alb: 39, plt: 125 },
      { date: '2025-09-22', alt: 38, ast: 33, afp: 3.0, hbvDna: '45', tb: 24, alb: 37, plt: 118 },
    ],
    followUpPlan: [
      { date: '2026-06-25', type: 'quarterly', status: 'upcoming', items: ['肝功能', 'HBV-DNA', 'AFP', 'FibroScan', '线上复诊'] },
      { date: '2026-09-25', type: 'quarterly', status: 'pending', items: ['肝功能', 'HBV-DNA', 'AFP'] },
      { date: '2026-12-25', type: 'semi-annual', status: 'pending', items: ['肝功能', 'HBV-DNA', 'AFP', 'FibroScan', 'B超', '肾功能'] },
    ],
    followUpHistory: [
      { date: '2026-03-20', type: 'quarterly', status: 'completed', completion: 100 },
      { date: '2025-12-18', type: 'semi-annual', status: 'completed', completion: 100 },
      { date: '2025-09-22', type: 'quarterly', status: 'completed', completion: 85, missingItems: ['AFP'] },
    ],
    healthScore: 85,
    healthScoreTrend: 3,
    alerts: [],
  },
  {
    id: 'p002',
    name: '李秀芳',
    age: 45,
    gender: 'female',
    phone: '139****2345',
    diseaseType: 'mafld',
    riskLevel: 'low',
    aMAPScore: 38,
    primaryDoctor: '陈静',
    enrolledDate: '2025-08-01',
    medications: [
      { name: '维生素E', dosage: '400IU', frequency: '每日1次', time: '08:00', note: '', startDate: '2025-08-01', adherence7d: 88, adherence30d: 82, remaining: 15 },
    ],
    fibroScanHistory: [
      { date: '2025-08-05', lsm: 6.2, cap: 285 },
      { date: '2025-11-10', lsm: 5.8, cap: 270 },
      { date: '2026-02-15', lsm: 5.5, cap: 258 },
    ],
    labResults: [
      { date: '2026-02-15', alt: 42, ast: 35, afp: 2.1, glu: 5.8, tc: 5.2, tg: 2.1 },
      { date: '2025-11-10', alt: 48, ast: 38, afp: 2.0, glu: 6.0, tc: 5.4, tg: 2.4 },
    ],
    followUpPlan: [
      { date: '2026-08-15', type: 'semi-annual', status: 'pending', items: ['肝功能', '血糖', '血脂', 'FibroScan'] },
    ],
    followUpHistory: [
      { date: '2026-02-15', type: 'semi-annual', status: 'completed', completion: 100 },
      { date: '2025-11-10', type: 'quarterly', status: 'completed', completion: 100 },
    ],
    healthScore: 78,
    healthScoreTrend: 5,
    alerts: [],
    weightGoal: { start: 78, current: 73.8, target: 72.5, weeklyTarget: 0.5 },
  },
  {
    id: 'p003',
    name: '王志强',
    age: 62,
    gender: 'male',
    phone: '136****8901',
    diseaseType: 'cirrhosis',
    riskLevel: 'high',
    aMAPScore: 68,
    primaryDoctor: '王明辉',
    enrolledDate: '2024-11-20',
    medications: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '睡前空腹服用', startDate: '2024-11-20', adherence7d: 100, adherence30d: 96.7, remaining: 5 },
      { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', time: '08:00/13:00/19:00', note: '', startDate: '2024-11-20', adherence7d: 90, adherence30d: 88.3, remaining: 2 },
      { name: '螺内酯', dosage: '100mg', frequency: '每日1次', time: '08:00', note: '利尿，注意血钾', startDate: '2025-01-10', adherence7d: 100, adherence30d: 100, remaining: 10 },
    ],
    fibroScanHistory: [
      { date: '2024-11-25', lsm: 18.5, cap: 195 },
      { date: '2025-02-20', lsm: 17.2, cap: 190 },
      { date: '2025-05-22', lsm: 16.0, cap: 192 },
      { date: '2025-08-20', lsm: 15.5, cap: 188 },
      { date: '2025-11-25', lsm: 14.8, cap: 185 },
      { date: '2026-03-10', lsm: 14.2, cap: 190 },
    ],
    labResults: [
      { date: '2026-03-10', alt: 45, ast: 52, afp: 8.5, hbvDna: '<20', tb: 35, alb: 32, plt: 68, inr: 1.3, cre: 88 },
      { date: '2025-11-25', alt: 48, ast: 55, afp: 7.2, hbvDna: '<20', tb: 32, alb: 33, plt: 72, inr: 1.25, cre: 85 },
    ],
    followUpPlan: [
      { date: '2026-06-10', type: 'quarterly', status: 'upcoming', items: ['肝功能', 'AFP', 'B超', '凝血功能', '线上复诊'] },
      { date: '2026-09-10', type: 'quarterly', status: 'pending', items: ['肝功能', 'AFP', 'B超', 'FibroScan', '胃镜（年度）'] },
    ],
    followUpHistory: [
      { date: '2026-03-10', type: 'quarterly', status: 'completed', completion: 100 },
      { date: '2025-11-25', type: 'quarterly', status: 'completed', completion: 90, missingItems: ['胃镜'] },
    ],
    healthScore: 62,
    healthScoreTrend: 2,
    alerts: [
      { type: 'warning', text: '腹围较上次增加2cm，建议关注', date: '2026-06-18' },
      { type: 'info', text: '距上次胃镜检查已超过1年，建议尽快安排', date: '2026-06-15' },
    ],
  },
  {
    id: 'p004',
    name: '陈晓明',
    age: 58,
    gender: 'male',
    phone: '137****4567',
    diseaseType: 'hccPost',
    riskLevel: 'critical',
    aMAPScore: 75,
    primaryDoctor: '刘伟',
    enrolledDate: '2025-01-10',
    medications: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '终身服用', startDate: '2025-01-10', adherence7d: 100, adherence30d: 100, remaining: 12 },
      { name: '仑伐替尼', dosage: '8mg', frequency: '每日1次', time: '08:00', note: '靶向药，注意血压', startDate: '2025-02-15', adherence7d: 100, adherence30d: 98, remaining: 7 },
    ],
    fibroScanHistory: [
      { date: '2025-01-15', lsm: 22.0, cap: 175 },
      { date: '2025-04-10', lsm: 20.5, cap: 172 },
      { date: '2025-07-15', lsm: 19.8, cap: 170 },
      { date: '2025-10-20', lsm: 19.2, cap: 168 },
      { date: '2026-01-15', lsm: 18.5, cap: 165 },
      { date: '2026-04-20', lsm: 18.0, cap: 170 },
    ],
    labResults: [
      { date: '2026-04-20', alt: 38, ast: 42, afp: 4.2, hbvDna: '<20', tb: 28, alb: 34, plt: 95 },
      { date: '2026-01-15', alt: 35, ast: 40, afp: 5.8, hbvDna: '<20', tb: 25, alb: 35, plt: 98 },
    ],
    followUpPlan: [
      { date: '2026-06-20', type: 'monthly', status: 'upcoming', items: ['AFP', '异常凝血酶原', 'B超/超声造影'] },
      { date: '2026-07-20', type: 'monthly', status: 'pending', items: ['AFP', '异常凝血酶原', 'B超'] },
      { date: '2026-08-20', type: 'quarterly', status: 'pending', items: ['AFP', '异常凝血酶原', 'B超', 'CT/MRI'] },
    ],
    followUpHistory: [
      { date: '2026-05-20', type: 'monthly', status: 'completed', completion: 100 },
      { date: '2026-04-20', type: 'quarterly', status: 'completed', completion: 100 },
      { date: '2026-03-20', type: 'monthly', status: 'completed', completion: 100 },
    ],
    healthScore: 55,
    healthScoreTrend: 1,
    alerts: [
      { type: 'danger', text: 'AFP较前次升高（4.2→5.8），需密切关注', date: '2026-04-20' },
    ],
  },
  {
    id: 'p005',
    name: '赵丽华',
    age: 38,
    gender: 'female',
    phone: '135****7890',
    diseaseType: 'chc',
    riskLevel: 'low',
    aMAPScore: 30,
    primaryDoctor: '陈静',
    enrolledDate: '2026-02-01',
    medications: [
      { name: '索磷布韦/维帕他韦', dosage: '400/100mg', frequency: '每日1次', time: '08:00', note: 'DAA治疗，共12周', startDate: '2026-02-01', adherence7d: 100, adherence30d: 100, remaining: 0, endDate: '2026-04-26' },
    ],
    fibroScanHistory: [
      { date: '2026-02-05', lsm: 5.5, cap: 205 },
    ],
    labResults: [
      { date: '2026-05-15', alt: 22, ast: 24, hcvRna: '未检出', afp: 1.8 },
      { date: '2026-02-01', alt: 68, ast: 72, hcvRna: '1.2×10⁶', afp: 3.5 },
    ],
    followUpPlan: [
      { date: '2026-08-15', type: 'svr12', status: 'pending', items: ['肝功能', 'HCV-RNA（SVR12确认）'] },
      { date: '2027-02-15', type: 'svr24', status: 'pending', items: ['肝功能', 'HCV-RNA（SVR24）'] },
    ],
    followUpHistory: [
      { date: '2026-05-15', type: 'svr4', status: 'completed', completion: 100 },
    ],
    healthScore: 92,
    healthScoreTrend: 8,
    alerts: [],
    treatmentMilestone: { type: 'daa-complete', label: 'DAA治疗完成', date: '2026-04-26', nextMilestone: 'SVR12确认（8月）' },
  },
];

// === 医生端患者概览统计 ===
const doctorStats = {
  totalPatients: 156,
  activePatients: 142,
  pendingConsultations: 8,
  pendingReports: 5,
  todayFollowUps: 12,
  alertPatients: 7,
  lostFollowUp: 9,
  diseaseDistribution: {
    chb: 72,
    mafld: 38,
    cirrhosis: 22,
    hccPost: 12,
    chc: 8,
    ald: 3,
    aih: 1,
  },
  riskDistribution: {
    low: 48,
    medium: 52,
    high: 38,
    critical: 18,
  },
  followUpCompletion: {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    rates: [88, 85, 90, 87, 92, 91],
  },
};

// === 医生信息 ===
const doctors = [
  { id: 'd001', name: '王明辉', title: '主任医师', dept: '肝病科', patients: 68, avatar: '王' },
  { id: 'd002', name: '陈静', title: '副主任医师', dept: '肝病科', patients: 45, avatar: '陈' },
  { id: 'd003', name: '刘伟', title: '主任医师', dept: '肝胆外科', patients: 43, avatar: '刘' },
];

// === AI 对话知识库 ===
const aiKnowledge = [
  {
    keywords: ['漏服', '忘记吃药', '忘了吃药', '没吃药'],
    reply: '偶尔漏服一次问题不大，今天按时服用即可，**不要加倍补服**。\n\n⚠️ 但如果频繁漏服（每周≥2次），可能导致病毒学突破和耐药风险，建议开启**用药强提醒模式**。\n\n[开启强提醒] [联系主管医生]',
  },
  {
    keywords: ['fibroscan', '肝硬度', 'kpa', 'LSM', '弹性', '硬度值'],
    reply: '肝硬度值（LSM）是 FibroScan 检测的关键指标：\n\n• **< 7.0 kPa**：F0-F1，无或轻度纤维化 ✅\n• **7.0-9.6 kPa**：F2，中度纤维化\n• **9.7-13.0 kPa**：F3，进展期纤维化\n• **> 13.0 kPa**：F4，肝硬化\n\n您的纤维化程度可通过治疗逆转，坚持用药是关键！\n\n📊 [查看我的FibroScan趋势图]',
  },
  {
    keywords: ['alt', '转氨酶', '肝功能', '谷丙'],
    reply: 'ALT（谷丙转氨酶）是反映肝细胞损伤的敏感指标：\n\n• **正常值**：男性 < 35 U/L，女性 < 25 U/L\n• **轻度升高**（1-2×ULN）：可能与饮食、运动、药物相关\n• **明显升高**（> 5×ULN）：提示活动性肝损伤，建议尽快就医\n\n💡 偶尔波动不必过度紧张，关注趋势比单次数值更重要。\n\n[查看我的ALT变化趋势]',
  },
  {
    keywords: ['饮食', '吃什么', '不能吃', '忌口', '喝酒', '酒'],
    reply: '肝病患者饮食原则：\n\n🚫 **绝对禁止**：酒精（任何含酒精饮品）\n⚠️ **限制摄入**：高脂食物、加工食品、高糖饮料\n✅ **推荐饮食**：\n• 优质蛋白：鱼、鸡胸肉、豆制品\n• 新鲜蔬菜水果（每日500g+）\n• 全谷物代替精制碳水\n• 地中海饮食模式\n\n对于脂肪肝患者，**减重7-10%** 可显著改善肝脏病理。\n\n🍳 [获取个性化食谱]',
  },
  {
    keywords: ['afp', '甲胎蛋白', '肿瘤标志物', '肝癌'],
    reply: 'AFP（甲胎蛋白）是肝癌筛查的核心指标：\n\n• **正常值**：< 7 ng/mL（不同实验室略有差异）\n• **持续升高趋势**：需高度警惕，建议增强影像学检查（B超/CT/MRI）\n• **一过性升高**：也可能与肝炎活动相关\n\n⚠️ AFP正常也不能完全排除肝癌，需结合影像学综合判断。\n\n根据福瑞 aMAP 评分体系，您的肝癌风险等级为 [查看风险评分]。',
  },
  {
    keywords: ['运动', '锻炼', '跑步', '健身'],
    reply: '肝病患者运动建议：\n\n🏃 **有氧运动**：每周150分钟中等强度（快走、游泳、骑车）\n🏋️ **抗阻训练**：每周2次（深蹲、弹力带等）\n\n**脂肪肝患者**：运动+饮食是核心治疗手段\n**肝硬化患者**：避免剧烈运动和腹部撞击，散步、太极为宜\n**肝癌术后**：遵医嘱循序渐进恢复\n\n💡 肝脏修复主要在夜间，保证7-8小时睡眠同样重要！',
  },
  {
    keywords: ['软肝片', '复方鳖甲', '鳖甲'],
    reply: '复方鳖甲软肝片是福瑞医科的核心中成药，用于肝纤维化/肝硬化治疗。\n\n📊 **临床数据**（国家"十二五""十三五"重大专项）：\n• 联合恩替卡韦治疗5年，肝纤维化**逆转率高达76.7%**\n• 随访7年：**肝癌发生风险降低51.1%**\n• 肝病相关**死亡率降低89.9%**\n\n💊 用法：4片/次，每日3次，餐后服用。\n\n坚持长期服药是逆转纤维化的关键！',
  },
];

// === 默认回复 ===
const aiDefaultReply ='感谢您的提问。我是您的 AI 肝病管理师「小福」，由福瑞医科肝病知识图谱驱动。\n\n关于您的问题，我建议：\n1. 定期监测相关指标\n2. 遵医嘱规范用药\n3. 如有不适及时联系主管医生\n\n您也可以选择：\n[🩺 在线问诊] [📊 查看检查报告] [💊 用药打卡]';

// === 紧急关键词 ===
const emergencyKeywords = ['呕血', '吐血', '黑便', '剧烈腹痛', '腹水突然增多', '意识模糊', '肝昏迷', '黄疸急剧加深'];

// === 获取患者 ===
function getPatient(id) {
  return patients.find(p => p.id === id) || patients[0];
}

// === 获取医生 ===
function getDoctor(idOrName) {
  return doctors.find(d => d.id === idOrName || d.name === idOrName) || doctors[0];
}

// === 挂载到全局 ===
Object.assign(window.MockData, {
  DISEASE_TYPES,
  RISK_LEVELS,
  patients,
  doctorStats,
  doctors,
  aiKnowledge,
  aiDefaultReply,
  emergencyKeywords,
  getPatient,
  getDoctor,
});
