/* ============================================
   患者端逻辑 — 爱肝一生
   功能：健康首页 / 随访中心 / 健康画像 / 我的
   ============================================ */

// ==================== DISEASE TEMPLATES ====================
const DISEASE_TEMPLATES = {
  chb: {
    fullName: '慢性乙型肝炎', icon: '🦠',
    description: '由HBV持续感染引起的肝脏慢性炎症性疾病，可进展为肝硬化、肝癌。治疗核心：抗病毒+抗纤维化。',
    followUp: {
      routine: { interval: '3个月', label: '季度复查', items: ['肝功能', 'HBV-DNA', 'AFP', '线上复诊'] },
      extended: { interval: '6个月', label: '半年检查', items: ['肝功能', 'HBV-DNA', 'AFP', 'FibroScan', 'B超', 'HBeAg/抗-HBe'] },
      annual: { interval: '12个月', label: '年度检查', items: ['肝功能', 'HBV-DNA', 'AFP', 'FibroScan', 'B超', '肾功能', '血磷'] }
    },
    keyMetrics: ['HBV-DNA检测不到', 'ALT < 35 U/L', 'HBeAg血清学转换', 'FibroScan LSM < 7 kPa'],
    riskFactors: ['HBV-DNA高水平', 'HBeAg阳性', '年龄>40岁', '肝癌家族史', '肝硬化基础'],
    education: ['恩替卡韦/替诺福韦需长期服药，不可自行停药', '每3-6个月复查HBV-DNA和肝功能', '戒酒、避免肝损药物', '家庭成员筛查乙肝'],
    commonMeds: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', note: '睡前空腹服用' },
      { name: '替诺福韦', dosage: '300mg', frequency: '每日1次', note: '随餐服用，监测肾功能' },
      { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', note: '餐后服用，抗纤维化' }
    ]
  },
  mafld: {
    fullName: '代谢相关脂肪性肝病', icon: '🫁',
    description: '与肥胖、胰岛素抵抗相关的肝脏脂肪变性，可进展为NASH、肝纤维化。核心治疗：生活方式干预。',
    followUp: {
      routine: { interval: '6个月', label: '半年复查', items: ['肝功能', '血糖', '血脂', 'FibroScan', '线上复诊'] },
      annual: { interval: '12个月', label: '年度检查', items: ['肝功能', '血糖', '血脂', 'FibroScan', 'B超', 'HbA1c', '尿酸'] }
    },
    keyMetrics: ['体重下降 7-10%', 'ALT 恢复正常', 'FibroScan CAP < 248 dB/m', '腰围减少'],
    riskFactors: ['BMI > 25', '2型糖尿病', '高血压', '高血脂', 'FibroScan LSM > 8 kPa'],
    education: ['减重7-10%可显著改善肝脏病理', '每周150分钟中等强度运动', '地中海饮食模式', '戒含糖饮料和加工食品'],
    commonMeds: [{ name: '维生素E', dosage: '400IU', frequency: '每日1次', note: '非糖尿病NASH患者可用' }]
  },
  cirrhosis: {
    fullName: '肝硬化', icon: '⚠️',
    description: '各种慢性肝病发展的终末阶段，需综合管理预防失代偿和肝癌。',
    followUp: {
      routine: { interval: '3个月', label: '季度复查', items: ['肝功能', 'AFP', 'B超', '凝血功能', '血常规', '线上复诊'] },
      extended: { interval: '6个月', label: '半年检查', items: ['肝功能', 'AFP', 'B超', 'FibroScan', '肾功能', '电解质'] },
      annual: { interval: '12个月', label: '年度检查', items: ['肝功能', 'AFP', 'B超/CT', 'FibroScan', '胃镜', '心功能'] }
    },
    keyMetrics: ['AFP < 7 ng/mL', 'PLT > 100', 'ALB > 35 g/L', '无腹水/黄疸/出血'],
    riskFactors: ['AFP持续升高', 'Child-Pugh B/C级', '门脉高压', '既往静脉曲张出血'],
    education: ['每6-12个月胃镜筛查静脉曲张', '低盐饮食（<2g/日）控制腹水', '避免NSAIDs等损肾药物', '警惕黑便、呕血等出血征兆'],
    commonMeds: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', note: '（如为HBV相关肝硬化）' },
      { name: '螺内酯', dosage: '100mg', frequency: '每日1次', note: '利尿，监测血钾' },
      { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', note: '抗纤维化' }
    ]
  },
  hccPost: {
    fullName: '肝癌术后', icon: '🎗️',
    description: '肝癌根治性治疗后需严密随访监测复发。前2年为复发高峰，需密切监测。',
    followUp: {
      routine: { interval: '1个月', label: '月度复查（前2年）', items: ['AFP', '异常凝血酶原(DCP)', 'B超/超声造影', '肝功能', '线上复诊'] },
      extended: { interval: '3个月', label: '季度检查（2年后）', items: ['AFP', 'DCP', 'B超', 'CT/MRI', '肝功能', '血常规'] }
    },
    keyMetrics: ['AFP < 7 ng/mL持续', 'DCP 正常', '影像学无新发病灶', '肝功能Child-Pugh A级'],
    riskFactors: ['肿瘤>3cm', '多发性肿瘤', '微血管侵犯', '切缘阳性', 'AFP术前>400 ng/mL'],
    education: ['前2年每1-3个月复查AFP+影像学', '遵医嘱服用靶向药物', '出现疼痛/黄疸/消瘦立即就医', '保证营养，适度活动'],
    commonMeds: [
      { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', note: '（HBV相关肝癌）终身服用' },
      { name: '仑伐替尼', dosage: '8mg', frequency: '每日1次', note: '靶向药，监测血压和蛋白尿' }
    ]
  },
  chc: {
    fullName: '慢性丙型肝炎', icon: '🔬',
    description: 'HCV感染所致，DAA药物治疗12周可实现临床治愈（SVR>95%），但需确认SVR12/24。',
    followUp: {
      routine: { interval: '治疗期间每4周', label: '治疗期监测', items: ['肝功能', 'HCV-RNA（第4周/12周/治疗结束）', '血常规', '线上复诊'] },
      postSVR: { interval: 'SVR后3个月/6个月/12个月', label: 'SVR后随访', items: ['肝功能', 'HCV-RNA（SVR12/SVR24确认）', 'FibroScan'] }
    },
    keyMetrics: ['SVR12：停药12周HCV-RNA未检出', 'SVR24：停药24周持续未检出', 'ALT恢复正常'],
    riskFactors: ['肝硬化基础（需终身HCC筛查）', '合并HBV/HIV', '既往治疗失败史'],
    education: ['DAA治疗12周，治愈率>95%', '治疗期间不可漏服', '即使治愈，肝硬化患者仍需HCC筛查', '避免再次感染风险行为'],
    commonMeds: [{ name: '索磷布韦/维帕他韦', dosage: '400/100mg', frequency: '每日1次', note: 'DAA治疗12周，随餐服用' }]
  },
  ald: {
    fullName: '酒精性肝病', icon: '🍺',
    description: '长期过量饮酒导致的肝脏损伤，可从脂肪肝进展至酒精性肝炎、肝硬化。完全戒酒是治疗的基石。',
    followUp: {
      routine: { interval: '3个月', label: '季度复查', items: ['肝功能', 'GGT', '血常规', 'B超', '线上复诊'] },
      extended: { interval: '6个月', label: '半年检查', items: ['肝功能', 'GGT', 'FibroScan', 'B超', '营养评估'] }
    },
    keyMetrics: ['完全戒酒', 'GGT下降', 'ALT/AST恢复正常', 'Maddrey评分改善'],
    riskFactors: ['持续饮酒', '合并病毒性肝炎', '营养不良', '酒精性肝炎病史'],
    education: ['完全戒酒是治疗基础', '补充维生素B1和叶酸', '高蛋白饮食纠正营养不良', '参加戒酒互助组织'],
    commonMeds: [
      { name: '维生素B1', dosage: '100mg', frequency: '每日1次', note: '预防Wernicke脑病' },
      { name: '叶酸', dosage: '5mg', frequency: '每日1次', note: '' }
    ]
  },
  aih: {
    fullName: '自身免疫性肝病', icon: '🛡️',
    description: '免疫系统攻击肝细胞导致的慢性炎症，需长期免疫抑制治疗。规律服药和监测至关重要。',
    followUp: {
      routine: { interval: '1-3个月', label: '密切监测期', items: ['肝功能', 'IgG', 'ANA', '线上复诊'] },
      stable: { interval: '6个月', label: '稳定期复查', items: ['肝功能', 'IgG', 'FibroScan', 'B超', '骨密度（服激素者）'] }
    },
    keyMetrics: ['ALT < 35 U/L', 'IgG恢复正常', '无肝纤维化进展', '激素顺利减量'],
    riskFactors: ['停药后复发', '年轻发病', '肝硬化', '合并其他自身免疫病'],
    education: ['免疫抑制剂不可自行停药', '定期监测血糖血压（激素副作用）', '避免不必要的疫苗和感染', '钙剂+维生素D预防骨质疏松'],
    commonMeds: [
      { name: '泼尼松', dosage: '5-10mg', frequency: '每日1次', note: '逐步减量，不可骤停' },
      { name: '硫唑嘌呤', dosage: '50-100mg', frequency: '每日1次', note: '监测血常规和肝功能' }
    ]
  }
};

const DISEASE_TYPES = {
  chb: { name: '慢性乙型肝炎', icon: '🦠' }, mafld: { name: '代谢相关脂肪性肝病', icon: '🫁' },
  cirrhosis: { name: '肝硬化', icon: '⚠️' }, hccPost: { name: '肝癌术后', icon: '🎗️' },
  chc: { name: '慢性丙型肝炎', icon: '🔬' }, ald: { name: '酒精性肝病', icon: '🍺' },
  aih: { name: '自身免疫性肝病', icon: '🛡️' }
};

const RISK_LABELS = { low: '低风险', medium: '中风险', high: '高风险', critical: '极高风险' };
const RISK_CLASSES = { low: 'low', medium: 'medium', high: 'high', critical: 'critical' };
const DISEASE_KEYS = Object.keys(DISEASE_TYPES);

// ==================== STORAGE KEYS ====================
const SK = 'ff_patients';
const SK_USER = 'ff_current_user';
const SK_AI = 'ff_ai_chat_fab';
const SK_SYM = 'ff_symptoms';

// ==================== DATA LAYER ====================
function loadPatients() {
  const raw = localStorage.getItem(SK);
  return raw ? JSON.parse(raw) : null;
}
function savePatients(data) { localStorage.setItem(SK, JSON.stringify(data)); }
function getSymptoms() { return JSON.parse(localStorage.getItem(SK_SYM) || '{}'); }

function seedData() {
  const today = new Date().toISOString().slice(0, 10);
  return [
    {
      id: 'p001', name: '张建国', age: 52, gender: 'male', phone: '138****6789',
      diseaseType: 'chb', riskLevel: 'medium', aMAPScore: 52, primaryDoctor: '王明辉',
      enrolledDate: '2025-03-15',
      medications: [
        { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '睡前空腹服用', adherence7d: 100, adherence30d: 98.2, remaining: 8, slots: {} },
        { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', time: '08:00/13:00/19:00', note: '餐后服用', adherence7d: 95.2, adherence30d: 95.8, remaining: 3, slots: {} }
      ],
      fibroScanHistory: [
        { date: '2025-03-20', lsm: 8.5, cap: 225 }, { date: '2025-06-18', lsm: 7.8, cap: 218 },
        { date: '2025-09-22', lsm: 7.5, cap: 215 }, { date: '2025-12-18', lsm: 7.2, cap: 210 },
        { date: '2026-03-20', lsm: 6.8, cap: 215 }
      ],
      labResults: [{ date: '2026-03-20', alt: 32, ast: 28, afp: 3.2, hbvDna: '<20', tb: 22, alb: 38, plt: 120 }],
      followUpPlan: [], followUpHistory: [
        { date: '2026-03-20', type: '季度复查', status: 'completed', completion: 100 }
      ],
      healthScore: 85, healthScoreTrend: 3, alerts: [], weightLog: [], updatedAt: null
    },
    {
      id: 'p002', name: '李秀芳', age: 45, gender: 'female', phone: '139****2345',
      diseaseType: 'mafld', riskLevel: 'low', aMAPScore: 38, primaryDoctor: '陈静', enrolledDate: '2025-08-01',
      medications: [
        { name: '维生素E', dosage: '400IU', frequency: '每日1次', time: '08:00', note: '', adherence7d: 88, adherence30d: 82, remaining: 15, slots: {} }
      ],
      fibroScanHistory: [
        { date: '2025-08-05', lsm: 6.2, cap: 285 }, { date: '2025-11-10', lsm: 5.8, cap: 270 },
        { date: '2026-02-15', lsm: 5.5, cap: 258 }
      ],
      labResults: [{ date: '2026-02-15', alt: 42, ast: 35, afp: 2.1 }],
      followUpPlan: [], followUpHistory: [
        { date: '2026-02-15', type: '半年复查', status: 'completed', completion: 100 }
      ],
      healthScore: 78, healthScoreTrend: 5, alerts: [], weightLog: [], updatedAt: null
    },
    {
      id: 'p003', name: '王志强', age: 62, gender: 'male', phone: '136****8901',
      diseaseType: 'cirrhosis', riskLevel: 'high', aMAPScore: 68, primaryDoctor: '王明辉', enrolledDate: '2024-11-20',
      medications: [
        { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '睡前空腹服用', adherence7d: 100, adherence30d: 96.7, remaining: 5, slots: {} },
        { name: '复方鳖甲软肝片', dosage: '4片', frequency: '每日3次', time: '08:00/13:00/19:00', note: '', adherence7d: 90, adherence30d: 88.3, remaining: 2, slots: {} },
        { name: '螺内酯', dosage: '100mg', frequency: '每日1次', time: '08:00', note: '利尿，注意血钾', adherence7d: 100, adherence30d: 100, remaining: 10, slots: {} }
      ],
      fibroScanHistory: [
        { date: '2024-11-25', lsm: 18.5, cap: 195 }, { date: '2025-05-22', lsm: 16.0, cap: 192 },
        { date: '2026-03-10', lsm: 14.2, cap: 190 }
      ],
      labResults: [{ date: '2026-03-10', alt: 45, ast: 52, afp: 8.5, hbvDna: '<20', tb: 35, alb: 32, plt: 68 }],
      followUpPlan: [], followUpHistory: [
        { date: '2026-03-10', type: '季度复查', status: 'completed', completion: 100 }
      ],
      healthScore: 62, healthScoreTrend: 2, alerts: [
        { type: 'warning', text: '腹围较上次增加2cm，建议关注', date: '2026-06-18' }
      ], weightLog: [], updatedAt: null
    },
    {
      id: 'p004', name: '陈晓明', age: 58, gender: 'male', phone: '137****4567',
      diseaseType: 'hccPost', riskLevel: 'critical', aMAPScore: 75, primaryDoctor: '刘伟', enrolledDate: '2025-01-10',
      medications: [
        { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '终身服用', adherence7d: 100, adherence30d: 100, remaining: 12, slots: {} },
        { name: '仑伐替尼', dosage: '8mg', frequency: '每日1次', time: '08:00', note: '靶向药，注意血压', adherence7d: 100, adherence30d: 98, remaining: 7, slots: {} }
      ],
      fibroScanHistory: [
        { date: '2025-01-15', lsm: 22.0, cap: 175 }, { date: '2026-04-20', lsm: 18.0, cap: 170 }
      ],
      labResults: [{ date: '2026-04-20', alt: 38, ast: 42, afp: 4.2, hbvDna: '<20' }],
      followUpPlan: [], followUpHistory: [
        { date: '2026-05-20', type: '月度复查', status: 'completed', completion: 100 }
      ],
      healthScore: 55, healthScoreTrend: 1, alerts: [
        { type: 'danger', text: 'AFP较前次升高（4.2→5.8），需密切关注', date: '2026-04-20' }
      ], weightLog: [], updatedAt: null
    },
    {
      id: 'p005', name: '赵丽华', age: 38, gender: 'female', phone: '135****7890',
      diseaseType: 'chc', riskLevel: 'low', aMAPScore: 30, primaryDoctor: '陈静', enrolledDate: '2026-02-01',
      medications: [
        { name: '索磷布韦/维帕他韦', dosage: '400/100mg', frequency: '每日1次', time: '08:00', note: 'DAA治疗，共12周', adherence7d: 100, adherence30d: 100, remaining: 0, endDate: '2026-04-26', slots: {} }
      ],
      fibroScanHistory: [{ date: '2026-02-05', lsm: 5.5, cap: 205 }],
      labResults: [{ date: '2026-05-15', alt: 22, ast: 24, afp: 1.8 }],
      followUpPlan: [], followUpHistory: [
        { date: '2026-05-15', type: 'SVR4', status: 'completed', completion: 100 }
      ],
      healthScore: 92, healthScoreTrend: 8, alerts: [], weightLog: [], updatedAt: null
    }
  ];
}

function genFUPlans(p) {
  const tmpl = DISEASE_TEMPLATES[p.diseaseType];
  if (!tmpl) return;
  const today = new Date(), plans = [];
  const schedules = Object.values(tmpl.followUp);
  schedules.forEach(s => {
    const match = s.interval.match(/(\d+)/);
    if (!match) return;
    const num = parseInt(match[1]);
    const isMonths = s.interval.includes('个月');
    const d = new Date(today);
    if (isMonths) d.setMonth(d.getMonth() + num);
    else d.setDate(d.getDate() + num * 7);
    plans.push({
      date: d.toISOString().slice(0, 10),
      type: s.label,
      status: 'upcoming',
      items: s.items.map(name => ({ name, done: false }))
    });
  });
  p.followUpPlan = plans.slice(0, 2);
}

function getAllPatients() {
  let data = loadPatients();
  if (!data) { data = seedData(); savePatients(data); }
  data.forEach(p => { if (!p.followUpPlan || p.followUpPlan.length === 0) genFUPlans(p); });
  return data;
}

// ==================== GLOBAL STATE ====================
let patients = getAllPatients();
let currentUserId = localStorage.getItem(SK_USER) || 'p001';
let currentPatient = patients.find(p => p.id === currentUserId) || patients[0];
let currentTab = 'home';
let aiConversation = JSON.parse(localStorage.getItem(SK_AI) || '[]');
let fabOpen = false;

function refreshData() {
  patients = getAllPatients();
  currentPatient = patients.find(p => p.id === currentUserId) || patients[0];
}
function markUpdated(p) { p.updatedAt = new Date().toISOString(); savePatients(patients); }
function persist() { savePatients(patients); }

// ==================== DOM REFS ====================
const pageContent = document.getElementById('pageContent');
const toastContainer = document.getElementById('toastContainer');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const fabPanel = document.getElementById('fabPanel');

// ==================== UTILS ====================
function toast(msg, dur = 2000) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  toastContainer.appendChild(t);
  setTimeout(() => t.remove(), dur);
}

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${d.getMonth() + 1}/${d.getDate()} ${h}:${m}`;
}

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ==================== RENDER ROUTER ====================
function render(tab) {
  refreshData();
  pageContent.innerHTML = '';
  const page = document.createElement('div');
  page.className = 'page active';
  switch (tab) {
    case 'home': renderHome(page); break;
    case 'followup': renderFollowUp(page); break;
    case 'profile': renderProfile(page); break;
    case 'portrait': renderPortrait(page); break;
  }
  pageContent.appendChild(page);
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-item').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  render(tab);
}

// ==================== AI KNOWLEDGE BASE ====================
const aiKnowledge = [
  {
    keywords: ['漏服', '忘记吃药', '忘了吃药', '没吃药'],
    reply: '偶尔漏服一次问题不大，今天按时服用即可，**不要加倍补服**。\n\n⚠️ 但如果频繁漏服（每周≥2次），可能导致病毒学突破和耐药风险，建议开启**用药强提醒模式**。'
  },
  {
    keywords: ['fibroscan', '肝硬度', 'kpa', 'LSM', '弹性', '硬度值'],
    reply: '肝硬度值（LSM）是FibroScan检测的关键指标：\n\n• **< 7.0 kPa**：F0-F1，无或轻度纤维化 ✅\n• **7.0-9.6 kPa**：F2，中度纤维化\n• **9.7-13.0 kPa**：F3，进展期纤维化\n• **> 13.0 kPa**：F4，肝硬化\n\n坚持用药可逆转纤维化！'
  },
  {
    keywords: ['alt', '转氨酶', '肝功能', '谷丙'],
    reply: 'ALT（谷丙转氨酶）是反映肝细胞损伤的敏感指标：\n\n• **正常值**：男性 < 35 U/L，女性 < 25 U/L\n• **轻度升高**（1-2×ULN）：可能与饮食、运动、药物相关\n• **明显升高**（> 5×ULN）：提示活动性肝损伤\n\n💡 偶尔波动不必过度紧张，关注趋势比单次数值更重要。'
  },
  {
    keywords: ['饮食', '吃什么', '不能吃', '忌口', '喝酒', '酒'],
    reply: '肝病患者饮食原则：\n\n🚫 **绝对禁止**：酒精\n⚠️ **限制摄入**：高脂食物、加工食品、高糖饮料\n✅ **推荐饮食**：\n• 优质蛋白：鱼、鸡胸肉、豆制品\n• 新鲜蔬菜水果（每日500g+）\n• 全谷物代替精制碳水\n• 地中海饮食模式\n\n减重7-10%可显著改善脂肪肝。'
  },
  {
    keywords: ['afp', '甲胎蛋白', '肿瘤标志物', '肝癌'],
    reply: 'AFP（甲胎蛋白）是肝癌筛查的核心指标：\n\n• **正常值**：< 7 ng/mL\n• **持续升高趋势**：需高度警惕，建议增强影像学检查\n• **一过性升高**：也可能与肝炎活动相关\n\n⚠️ AFP正常也不能完全排除肝癌，需结合影像学综合判断。'
  },
  {
    keywords: ['运动', '锻炼', '跑步', '健身'],
    reply: '肝病患者运动建议：\n\n🏃 **有氧运动**：每周150分钟中等强度（快走、游泳、骑车）\n🏋️ **抗阻训练**：每周2次（深蹲、弹力带等）\n\n💡 肝脏修复主要在夜间，保证7-8小时睡眠同样重要！'
  },
  {
    keywords: ['软肝片', '复方鳖甲', '鳖甲'],
    reply: '复方鳖甲软肝片是福瑞医科的核心中成药：\n\n📊 **临床数据**（国家重大专项）：\n• 联合恩替卡韦治疗5年，纤维化**逆转率76.7%**\n• 随访7年：**肝癌风险降低51.1%**\n• 肝病相关**死亡率降低89.9%**\n\n💊 用法：4片/次，每日3次，餐后服用。'
  }
];

const aiDefaultReply = '感谢您的提问。我是AI肝病管理师「小福」。\n\n建议：\n1. 定期监测相关指标\n2. 遵医嘱规范用药\n3. 如有不适及时联系主管医生';

const emergencyKeywords = ['呕血', '吐血', '黑便', '剧烈腹痛', '腹水突然增多', '意识模糊', '肝昏迷', '黄疸急剧加深'];

function matchAIReply(input) {
  const lower = input.toLowerCase();
  let best = null, bestScore = 0;
  aiKnowledge.forEach(entry => {
    let score = 0;
    entry.keywords.forEach(kw => {
      if (lower.includes(kw.toLowerCase())) score += kw.length;
    });
    if (score > bestScore) { bestScore = score; best = entry; }
  });
  return (best && bestScore > 0) ? best.reply : aiDefaultReply;
}

// ==================== FLOATING AI ====================
let fabX = 0, fabY = 0;

function initFAB() {
  const fab = document.getElementById('fabBtn');
  const initX = window.innerWidth - 68, initY = window.innerHeight - 180;
  if (fabX === 0 || fabY === 0) { fabX = initX; fabY = initY; }
  fab.style.left = fabX + 'px';
  fab.style.top = fabY + 'px';
  fab.style.bottom = 'auto';
  fab.style.right = 'auto';

  let isDragging = false, startX = 0, startY = 0, origX = 0, origY = 0, moved = false;

  fab.addEventListener('pointerdown', e => {
    isDragging = true; moved = false;
    startX = e.clientX; startY = e.clientY;
    origX = fab.offsetLeft; origY = fab.offsetTop;
    fab.setPointerCapture(e.pointerId);
  });
  fab.addEventListener('pointermove', e => {
    if (!isDragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    if (moved) {
      fabX = Math.max(0, Math.min(window.innerWidth - 60, origX + dx));
      fabY = Math.max(80, Math.min(window.innerHeight - 120, origY + dy));
      fab.style.left = fabX + 'px'; fab.style.top = fabY + 'px';
    }
  });
  fab.addEventListener('pointerup', e => {
    isDragging = false;
    fab.releasePointerCapture(e.pointerId);
    if (moved) { e.preventDefault(); e.stopPropagation(); }
  });
  window.addEventListener('resize', () => {
    fabX = Math.min(fabX, window.innerWidth - 60);
    fabY = Math.min(fabY, window.innerHeight - 120);
    fab.style.left = fabX + 'px'; fab.style.top = fabY + 'px';
  });
}

function toggleFAB() {
  fabOpen = !fabOpen;
  const fab = document.getElementById('fabBtn');
  if (fabOpen) {
    renderFABMessages();
    const fl = fab.offsetLeft, ft = fab.offsetTop;
    fabPanel.style.left = Math.max(4, fl - 170) + 'px';
    fabPanel.style.right = 'auto';
    fabPanel.style.bottom = (window.innerHeight - ft + 20) + 'px';
    fabPanel.style.top = 'auto';
    fabPanel.style.display = 'flex';
    setTimeout(() => {
      const msgs = document.getElementById('fabMsgs');
      if (msgs) msgs.scrollTop = msgs.scrollHeight;
    }, 100);
  } else {
    fabPanel.style.display = 'none';
  }
}

function renderFABMessages() {
  const container = document.getElementById('fabMsgs');
  let html = '';
  if (aiConversation.length === 0) {
    html = `<div style="font-size:var(--font-size-sm);color:var(--color-text-tertiary);text-align:center;padding:var(--space-lg);">
      👋 我是AI肝病管理师<b>小福</b><br><br>
      可以问我：肝病知识、指标解读、用药管理、饮食建议<br><br>
      <span style="font-size:11px;color:var(--color-danger);">紧急症状（呕血/黑便等）请立即就医！</span>
    </div>`;
  } else {
    aiConversation.forEach(m => {
      const isUser = m.role === 'user';
      html += `<div style="margin-bottom:10px;display:flex;${isUser ? 'flex-direction:row-reverse;' : ''}">
        <div style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;${isUser ? 'background:var(--color-primary-bg);' : 'background:var(--color-info-bg);'}">
          ${isUser ? '👤' : '🤖'}
        </div>
        <div style="max-width:75%;padding:8px 12px;border-radius:12px;font-size:var(--font-size-sm);line-height:1.5;white-space:pre-line;${isUser ? 'background:var(--color-primary);color:#fff;margin-right:8px;' : 'background:var(--color-bg-card);box-shadow:var(--shadow-sm);margin-left:8px;'}">
          ${m.content}
        </div>
      </div>`;
    });
  }
  container.innerHTML = html;
  if (aiConversation.length > 0) container.scrollTop = container.scrollHeight;
}

function sendFAB(input) {
  const txt = input.value.trim();
  if (!txt) return;

  const isEmergency = emergencyKeywords.some(kw => txt.includes(kw));
  aiConversation.push({ role: 'user', content: txt });
  input.value = '';

  if (isEmergency) {
    aiConversation.push({
      role: 'bot',
      content: '🚨 **您的描述中包含紧急症状！**\n\n请**立即拨打120或前往最近医院急诊科**，不要延误！\n\n如方便，请同时联系主管医生 **' + currentPatient.primaryDoctor + '**。'
    });
  } else {
    aiConversation.push({ role: 'bot', content: matchAIReply(txt) });
  }
  localStorage.setItem(SK_AI, JSON.stringify(aiConversation));
  renderFABMessages();
}

// ==================== HOME PAGE ====================
function renderHome(page) {
  const p = currentPatient;
  const d = DISEASE_TYPES[p.diseaseType];
  const tmpl = DISEASE_TEMPLATES[p.diseaseType];
  const latestFibro = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  const latestLab = p.labResults[0];
  const trendIcon = p.healthScoreTrend > 0 ? '📈 +' + p.healthScoreTrend
    : p.healthScoreTrend < 0 ? '📉 ' + p.healthScoreTrend : '➡️ 持平';

  let fibroClass = 'F2';
  if (latestFibro.lsm < 7) fibroClass = 'F0-F1';
  else if (latestFibro.lsm < 9.7) fibroClass = 'F2';
  else if (latestFibro.lsm < 13) fibroClass = 'F3';
  else fibroClass = 'F4';

  const upcoming = p.followUpPlan.filter(f => f.status === 'upcoming');
  const lowMeds = p.medications.filter(m => m.remaining <= 5);

  let html = '';

  // Health Score Hero
  html += `<div class="health-hero">
    <div class="health-hero-top">
      <div>
        <div class="health-hero-label">肝脏健康评分</div>
        <div class="health-hero-score">${p.healthScore}</div>
      </div>
      <div class="health-hero-trend">${trendIcon}</div>
    </div>
    <div class="health-hero-sub">
      🎯 ${tmpl ? tmpl.keyMetrics[0] : '坚持治疗，定期随访'}
      · <span style="text-decoration:underline;cursor:pointer;" onclick="switchTab('portrait')">查看健康画像 →</span>
    </div>
  </div>`;

  // Metrics
  const dnaVal = latestLab.hbvDna || latestLab.hcvRna || (latestLab.afp || 'N/A');
  const dnaLabel = latestLab.hbvDna !== undefined ? 'HBV-DNA' : latestLab.hcvRna !== undefined ? 'HCV-RNA' : 'AFP';
  const dnaUnit = latestLab.hbvDna !== undefined ? 'IU/mL' : latestLab.hcvRna !== undefined ? '' : 'ng/mL';
  html += `<div class="metrics-row">
    <div class="metric-card">
      <div class="metric-label">FibroScan LSM</div>
      <div class="metric-value">${latestFibro.lsm}<span class="metric-unit"> kPa</span></div>
      <div class="metric-trend good">↓ ${fibroClass}</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">ALT</div>
      <div class="metric-value">${latestLab.alt}<span class="metric-unit"> U/L</span></div>
      <div class="metric-trend ${latestLab.alt <= 35 ? 'good' : 'warn'}">${latestLab.alt <= 35 ? '✓ 正常' : '⚠ 偏高'}</div>
    </div>
    <div class="metric-card">
      <div class="metric-label">${dnaLabel}</div>
      <div class="metric-value" style="font-size:16px;">${dnaVal}<span class="metric-unit"> ${dnaUnit}</span></div>
      <div class="metric-trend good">✓</div>
    </div>
  </div>`;

  // Alerts
  html += '<div class="alert-list">';

  upcoming.forEach(f => {
    const daysUntil = Math.ceil((new Date(f.date) - new Date()) / 86400000);
    const isUrgent = daysUntil <= 7;
    html += `<div class="alert-item${isUrgent ? ' urgent' : ''}">
      <div class="alert-icon">${daysUntil <= 3 ? '🔴' : daysUntil <= 7 ? '🟠' : '📅'}</div>
      <div class="alert-content">
        <div class="alert-title">
          📋 随访计划${isUrgent ? ` <span class="alert-badge">${daysUntil <= 3 ? '紧急' : '即将到期'}</span>` : ''}
        </div>
        ${isUrgent ? `<div class="alert-countdown">${daysUntil <= 0 ? '⚠️ 已到期！' : daysUntil <= 3 ? '⏰ 仅剩 ' + daysUntil + ' 天！' : '📅 还有 ' + daysUntil + ' 天'}</div>` : ''}
        <div class="alert-desc">${f.date} · ${f.type}</div>
        <div class="alert-action"><button class="btn btn-primary btn-sm" onclick="window._goToFU()">📋 查看</button></div>
      </div>
    </div>`;
  });

  lowMeds.forEach(m => {
    html += `<div class="alert-item warn">
      <div class="alert-icon">💊</div>
      <div class="alert-content">
        <div class="alert-title">药品余量不足 <span class="alert-badge" style="background:var(--color-warning);">仅剩${m.remaining}天</span></div>
        <div class="alert-desc"><b>${m.name}</b> 请及时续方</div>
      </div>
    </div>`;
  });

  // Doctor reminders
  const reminds = JSON.parse(localStorage.getItem('ff_reminds') || '[]');
  const myReminds = reminds.filter(r => r.patientId === p.id && !r.read).slice(0, 3);
  myReminds.forEach(r => {
    html += `<div class="alert-item urgent">
      <div class="alert-icon">🩺</div>
      <div class="alert-content">
        <div class="alert-title">医生随访提醒 <span class="alert-badge">来自医生</span></div>
        <div class="alert-desc"><b>${r.from}</b> 提醒您完成 <b>${r.fuDate}</b> 的随访<br>${r.sentDate}</div>
        <div class="alert-action">
          <button class="btn btn-primary btn-sm" onclick="window._goToFU()">📋 查看</button>
          <button class="btn btn-outline btn-sm" style="margin-left:4px;" onclick="window._markRemindRead('${r.sentDate}')">✓ 已读</button>
        </div>
      </div>
    </div>`;
  });

  p.alerts.forEach(a => {
    html += `<div class="alert-item urgent">
      <div class="alert-icon">${a.type === 'danger' ? '🔴' : '🟠'}</div>
      <div class="alert-content">
        <div class="alert-title">${a.type === 'danger' ? '🚨 紧急提醒' : '⚠️ 健康提示'}</div>
        <div class="alert-desc">${a.text}</div>
      </div>
    </div>`;
  });

  html += '</div>';

  // FuRui branding
  html += `<div class="furui-card">
    <div style="display:flex;align-items:center;gap:8px;">
      <span class="furui-badge">福瑞医科</span>
      <span style="font-size:var(--font-size-xs);color:var(--color-text-secondary);">爱肝一生 · 让每一个家庭远离肝癌</span>
    </div>
    <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);">
        <b>FibroScan®</b>：无创肝硬度检测<br>LSM ${latestFibro.lsm} kPa · CAP ${latestFibro.cap} dB/m
      </div>
      <div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);">
        <b>复方鳖甲软肝片</b>：<br>抗纤维化 · 逆转率76.7%
      </div>
    </div>
  </div>`;

  // === AI RISK PREDICTION CARD ===
  if (typeof PredictEngine !== 'undefined' && PredictEngine.ComprehensiveProfile) {
      var profile = PredictEngine.ComprehensiveProfile(p);
      var amap = profile.aMAP, fib4 = profile.FIB4, traj = profile.lsmTrajectory;
      var medResp = profile.medicationResponse;
      var riskGauge = amap.value < 50 ? '#66BB6A' : amap.value < 60 ? '#FFA726' : '#EF5350';
      html += '<div class=\"prediction-card\">';
      html += '<div class=\"pred-header\"><span>🧬 AI 风险预测与治疗指导</span><span style=\"font-size:10px;color:#007F8C;\">aMAP + FIB-4 + LSM 轨迹模型</span></div>';
      html += '<div class=\"pred-grid\">';
      html += '<div class=\"pred-item\"><div class=\"pred-gauge\" style=\"background:conic-gradient('+riskGauge+' '+amap.value+'%,#E0E6ED 0)\"><div class=\"pred-gauge-inner\"><span class=\"pg-val\" style=\"color:'+riskGauge+';\">'+amap.value+'</span><span class=\"pg-lbl\">aMAP</span></div></div><div class=\"pred-label\">5年肝癌风险</div><div class=\"pred-sub\">'+amap.level+'</div></div>';
      var fibClr = fib4.risk === 'low' ? '#66BB6A' : fib4.risk === 'medium' ? '#FFA726' : '#EF5350';
      html += '<div class=\"pred-item\"><div class=\"pred-gauge\" style=\"background:conic-gradient('+fibClr+' '+Math.min(100,fib4.value*25)+'%,#E0E6ED 0)\"><div class=\"pred-gauge-inner\"><span class=\"pg-val\" style=\"color:'+fibClr+';\">'+fib4.value.toFixed(1)+'</span><span class=\"pg-lbl\">FIB-4</span></div></div><div class=\"pred-label\">纤维化程度</div><div class=\"pred-sub\">'+fib4.level+'</div></div>';
      if (traj) {
        var trendEmoji = traj.trend === 'improving' ? '📉' : traj.trend === 'worsening' ? '📈' : '➡️';
        html += '<div class=\"pred-item\"><div class=\"pred-gauge\" style=\"background:conic-gradient(#4DD0E1 70%,#E0E6ED 0)\"><div class=\"pred-gauge-inner\"><span class=\"pg-val\" style=\"color:#4DD0E1;\">'+traj.currentLSM+'</span><span class=\"pg-lbl\">kPa</span></div></div><div class=\"pred-label\">当前 LSM '+trendEmoji+'</div><div class=\"pred-sub\">'+(traj.trend === 'improving' ? '预计 '+traj.projectedDate+' 达标' : '需加强治疗')+'</div></div>';
      } else {
        html += '<div class=\"pred-item\"><div class=\"pred-gauge\" style=\"background:#E0E6ED\"><div class=\"pred-gauge-inner\"><span class=\"pg-val\">--</span><span class=\"pg-lbl\">LSM</span></div></div><div class=\"pred-label\">需要更多数据</div><div class=\"pred-sub\">至少2次FibroScan</div></div>';
      }
      if (medResp) {
        var mrClr = medResp.score >= 80 ? '#66BB6A' : medResp.score >= 60 ? '#FFA726' : '#EF5350';
        html += '<div class=\"pred-item\"><div class=\"pred-gauge\" style=\"background:conic-gradient('+mrClr+' '+medResp.score+'%,#E0E6ED 0)\"><div class=\"pred-gauge-inner\"><span class=\"pg-val\" style=\"color:'+mrClr+';\">'+medResp.score+'</span><span class=\"pg-lbl\">分</span></div></div><div class=\"pred-label\">用药响应指数</div><div class=\"pred-sub\">'+(medResp.level==='excellent'?'优异':medResp.level==='good'?'良好':'需改善')+(!medResp.lsmImproved?' · 建议加用抗纤维化药物':'')+'</div></div>';
      }
      html += '</div></div>';
  }

  // AI Tip
  html += `<div class="ai-tip">
    <div class="ai-tip-icon">🤖</div>
    <div class="ai-tip-content">
      <div class="ai-tip-title">AI 肝病管理师 · 每日提醒</div>
      <div class="ai-tip-text">${tmpl ? tmpl.education[0] : '请坚持规范治疗和定期随访。'}</div>
    </div>
  </div>`;

  // Quick Actions
  html += `<div class="quick-actions">
    <button class="quick-action" onclick="switchTab('portrait')">
      <div class="quick-action-icon" style="background:#E0F7FA;">🧬</div>
      <div class="quick-action-label">健康画像</div>
    </button>
    <button class="quick-action" onclick="switchTab('followup')">
      <div class="quick-action-icon" style="background:#E8F5E9;">📋</div>
      <div class="quick-action-label">随访计划</div>
    </button>
    <button class="quick-action" onclick="toggleFAB()">
      <div class="quick-action-icon" style="background:#E3F2FD;">🤖</div>
      <div class="quick-action-label">AI 管理师</div>
    </button>
    <button class="quick-action" onclick="switchTab('profile')">
      <div class="quick-action-icon" style="background:#F3E5F5;">💊</div>
      <div class="quick-action-label">用药打卡</div>
    </button>
    <button class="quick-action" onclick="switchTab('profile')">
      <div class="quick-action-icon" style="background:#FFF3E0;">📝</div>
      <div class="quick-action-label">健康档案</div>
    </button>
    <button class="quick-action" onclick="window._act('insurance')">
      <div class="quick-action-icon" style="background:#E0F2F1;">🛡️</div>
      <div class="quick-action-label">惠肝宝</div>
    </button>
  </div>`;

  page.innerHTML = html;
}

// ==================== FOLLOW-UP PAGE ====================
function renderFollowUp(page) {
  const p = currentPatient;
  const tmpl = DISEASE_TEMPLATES[p.diseaseType];
  const rk = RISK_LABELS[p.riskLevel];
  const rc = RISK_CLASSES[p.riskLevel];
  const up = p.followUpPlan.filter(f => f.status === 'upcoming');
  const hist = [...p.followUpHistory].sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = '';

  // Disease template info
  if (tmpl) {
    html += `<div class="template-card">
      <div class="tc-title">${tmpl.icon} ${tmpl.fullName} · 疾病管理方案</div>
      <div style="font-size:var(--font-size-sm);color:var(--color-text-secondary);margin-bottom:8px;">${tmpl.description}</div>
      <div class="tc-label">🎯 关键指标</div>
      <div class="tc-row">${tmpl.keyMetrics.map(m => `<span class="tag tag-primary">${m}</span>`).join('')}</div>
      <div class="tc-label">⚠️ 风险因素</div>
      <div class="tc-row">${tmpl.riskFactors.map(rf => `<span class="tag tag-warning">${rf}</span>`).join('')}</div>
      <div class="tc-label">📖 健康教育</div>
      ${tmpl.education.map(e => `<div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);padding:2px 0;">• ${e}</div>`).join('')}
      <div style="margin-top:8px;"><button class="btn btn-primary btn-sm" onclick="window._regenerateFU()">🔄 按模板重新生成随访计划</button></div>
    </div>`;
  }

  html += `<div class="disease-row">
    <span class="tag tag-primary">${tmpl ? tmpl.icon : ''} ${tmpl ? tmpl.fullName : ''}</span>
    <span class="tag tag-risk-${rc}">${rk}</span>
    <span class="tag tag-info">aMAP ${p.aMAPScore}分</span>
  </div>`;

  // Doctor card
  html += `<div class="card">
    <div style="display:flex;align-items:center;gap:12px;">
      <div class="avatar" style="background:var(--color-primary-bg);color:var(--color-primary);">${p.primaryDoctor[0]}</div>
      <div>
        <div style="font-weight:500;">${p.primaryDoctor} · 主管医生</div>
        <div class="card-subtitle">您的专属肝病管理医师</div>
      </div>
    </div>
  </div>`;

  // Follow-up plans
  html += '<div class="section-title">📅 随访计划</div>';
  if (up.length > 0) {
    up.forEach(f => { html += renderTimelineItem(f, 'upcoming'); });
  } else {
    html += `<div class="empty-state">
      <div class="empty-icon">📋</div>
      <div class="empty-text">暂无待办随访<br>
        <button class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="window._regenerateFU()">生成随访计划</button>
      </div>
    </div>`;
  }

  // History
  html += '<div class="section-title">📜 随访历史</div>';
  if (hist.length > 0) {
    hist.forEach(f => { html += renderTimelineItem(f, f.status); });
  } else {
    html += '<div class="empty-state"><div class="empty-text">暂无随访记录</div></div>';
  }

  // AI advice
  html += `<div class="ai-tip" style="margin-top:16px;">
    <div class="ai-tip-icon">💡</div>
    <div class="ai-tip-content">
      <div class="ai-tip-title">AI 管理建议</div>
      <div class="ai-tip-text">${getFUAdvice(p)}</div>
    </div>
  </div>`;

  page.innerHTML = html;
}

function renderTimelineItem(item, status) {
  const isCompleted = status === 'completed';
  const isUpcoming = status === 'upcoming';
  const tagClass = isCompleted ? 'tag-success' : isUpcoming ? 'tag-warning' : 'tag-info';

  let html = `<div class="timeline-item">
    <div class="timeline-dot ${isCompleted ? 'completed' : isUpcoming ? 'upcoming' : ''}"></div>
    <div class="timeline-date">
      ${item.date}
      <span class="tag ${tagClass} timeline-type">${item.type}</span>
    </div>
    <div class="timeline-card">
      <ul class="timeline-checklist">`;

  (item.items || []).forEach((it, i) => {
    const done = it.done || isCompleted;
    html += `<li>
      <span class="timeline-check ${done ? 'done' : 'undone'}" data-fu-item="${i}"
        ${isUpcoming ? `onclick="window._toggleFUItem('${item.date}',${i})"` : ''}>
        ${done ? '✅' : '⭕'}
      </span>${it.name || it}
    </li>`;
  });

  html += '</ul>';
  if (item.completion !== undefined) {
    html += `<div style="margin-top:8px;font-size:12px;color:var(--color-text-tertiary);">完成率：${item.completion}%</div>`;
  }
  html += '</div></div>';
  return html;
}

function getFUAdvice(p) {
  if (p.riskLevel === 'critical') return '极高风险：严格按月随访，必查AFP+DCP+影像学。出现任何不适立即就医。';
  if (p.riskLevel === 'high') return '高风险：每3个月全面复查，关注AFP和LSM趋势。';
  return '保持随访节奏，定期复查即可。关注ALT和FibroScan趋势变化。';
}

function toggleFUItem(date, idx) {
  const plan = currentPatient.followUpPlan.find(f => f.date === date);
  if (!plan) return;
  plan.items[idx].done = !plan.items[idx].done;
  const done = plan.items.filter(i => i.done).length;
  plan.completion = Math.round(done / plan.items.length * 100);
  persist();
  markUpdated(currentPatient);
  render('followup');
  toast('✅ 已更新随访进度');
}

function regenerateFUPlan() {
  genFUPlans(currentPatient);
  markUpdated(currentPatient);
  render('followup');
  toast('✅ 已按' + DISEASE_TEMPLATES[currentPatient.diseaseType].fullName + '模板重新生成随访计划');
}

// ==================== HEALTH PORTRAIT PAGE ====================
function renderPortrait(page) {
  const p = currentPatient;
  const tmpl = DISEASE_TEMPLATES[p.diseaseType];
  const latestFibro = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  const latestLab = p.labResults[0];
  const firstFibro = p.fibroScanHistory[0];
  const maxLSM = Math.max(...p.fibroScanHistory.map(x => x.lsm));
  const lsmChange = latestFibro.lsm - firstFibro.lsm;
  const daysSince = Math.floor((new Date() - new Date(p.enrolledDate)) / 86400000);

  let fibroClass = 'F2';
  if (latestFibro.lsm < 7) fibroClass = 'F0-F1';
  else if (latestFibro.lsm < 9.7) fibroClass = 'F2';
  else if (latestFibro.lsm < 13) fibroClass = 'F3';
  else fibroClass = 'F4';

  const riskBg = p.riskLevel === 'critical' ? '#880E4F' : p.riskLevel === 'high' ? '#C62828'
    : p.riskLevel === 'medium' ? '#F57C00' : '#2E7D32';

  const medAvg = Math.round(p.medications.reduce((s, m) => s + m.adherence7d, 0) / Math.max(1, p.medications.length));
  const fuCompRate = p.followUpHistory.length > 0
    ? Math.round(p.followUpHistory.filter(f => f.completion === 100).length / p.followUpHistory.length * 100) : 0;

  let html = '';

  // Portrait hero
  html += `<div class="portrait-hero" style="background:linear-gradient(135deg,${riskBg},${riskBg}dd);">
    <div class="portrait-hero-header">
      <div>
        <div class="portrait-hero-name">🧬 ${p.name} 健康画像</div>
        <div class="portrait-hero-meta">${tmpl.icon} ${tmpl.fullName} · ${RISK_LABELS[p.riskLevel]} · aMAP ${p.aMAPScore}分</div>
      </div>
    </div>
    <div style="position:relative;z-index:1;margin-bottom:8px;">
      <span class="tag" style="background:rgba(255,255,255,.2);color:#fff;">📅 入组 ${daysSince}天</span>
      <span class="tag" style="background:rgba(255,255,255,.2);color:#fff;margin-left:4px;">🩺 ${p.primaryDoctor}</span>
    </div>
    <div class="portrait-metrics">
      <div class="portrait-metric">
        <div class="portrait-metric-label">肝硬度 LSM</div>
        <div class="portrait-metric-value">${latestFibro.lsm} <span style="font-size:12px;">kPa</span></div>
        <div class="portrait-metric-sub">纤维化 ${fibroClass}</div>
      </div>
      <div class="portrait-metric">
        <div class="portrait-metric-label">ALT</div>
        <div class="portrait-metric-value">${latestLab.alt} <span style="font-size:12px;">U/L</span></div>
        <div class="portrait-metric-sub">${latestLab.alt <= 35 ? '✓ 正常' : '⚠ 偏高'}</div>
      </div>
      <div class="portrait-metric">
        <div class="portrait-metric-label">用药依从</div>
        <div class="portrait-metric-value">${medAvg}<span style="font-size:12px;">%</span></div>
      </div>
      <div class="portrait-metric">
        <div class="portrait-metric-label">随访达标</div>
        <div class="portrait-metric-value">${fuCompRate}<span style="font-size:12px;">%</span></div>
      </div>
    </div>
  </div>`;

  // LSM trend
  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">📈 肝硬度变化趋势</div>
    <div class="trend-mini">
      ${p.fibroScanHistory.map((f, i) => {
        const hh = Math.max(4, (f.lsm / maxLSM) * 36);
        const isLast = i === p.fibroScanHistory.length - 1;
        return `<div class="trend-bar" style="height:${hh}px;background:${isLast ? 'var(--color-primary)' : 'var(--color-primary-light)'};opacity:${isLast ? 1 : 0.5};" title="${f.date}: ${f.lsm} kPa"></div>`;
      }).join('')}
    </div>
    <div style="text-align:center;margin-top:8px;padding:8px;background:var(--color-bg);border-radius:var(--radius-sm);font-size:var(--font-size-sm);">
      📏 ${firstFibro.lsm} kPa → <b>${latestFibro.lsm} kPa</b>
      · <b style="color:${lsmChange < 0 ? 'var(--color-secondary)' : 'var(--color-danger)'};">${lsmChange < 0 ? '↓ ' : '↑ '}${Math.abs(lsmChange).toFixed(1)} kPa</b>
    </div>
  </div>`;

  // Disease management targets
  if (tmpl) {
    html += `<div class="card">
      <div class="card-title" style="margin-bottom:8px;">🎯 ${tmpl.fullName} 管理目标</div>
      ${tmpl.keyMetrics.map((m, i) =>
        `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;font-size:var(--font-size-sm);">
          <span style="color:var(--color-secondary);">${i < 2 ? '✅' : '⬜'}</span>${m}
        </div>`
      ).join('')}
    </div>`;
  }

  // Summary
  html += `<div class="card">
    <div class="card-title" style="margin-bottom:8px;">📋 管理总结</div>
    <div style="font-size:var(--font-size-sm);color:var(--color-text-secondary);line-height:1.8;">
      ${p.name}，${p.age}岁，诊断为<b>${tmpl.fullName}</b>（${RISK_LABELS[p.riskLevel]}）。
      自${p.enrolledDate}入组，已管理<b>${daysSince}天</b>，完成<b>${p.followUpHistory.length}</b>次随访。
      ${lsmChange < 0 ? 'LSM改善显著。' : ''}
      ${p.riskLevel === 'critical' || p.riskLevel === 'high' ? '⚠️ 需加强随访。' : '✅ 管理状况良好。'}
    </div>
  </div>`;

  page.innerHTML = html;
}

// ==================== PROFILE PAGE ====================
function renderProfile(page) {
  const p = currentPatient;
  const tmpl = DISEASE_TEMPLATES[p.diseaseType];
  const rk = RISK_LABELS[p.riskLevel];
  const rc = RISK_CLASSES[p.riskLevel];
  const syms = (JSON.parse(localStorage.getItem(SK_SYM) || '{}'))[p.id] || [];

  let html = '';

  // Profile card
  html += `<div class="profile-card">
    <div class="profile-row">
      <div class="profile-avatar">${p.name[0]}</div>
      <div class="profile-info">
        <div class="profile-name">${p.name}</div>
        <div class="profile-id">ID: ${p.id} · ${p.age}岁 · ${p.gender === 'male' ? '男' : '女'}</div>
        <div class="profile-doctor">👨‍⚕️ ${p.primaryDoctor}</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;">
      <span class="tag tag-primary">${tmpl.icon} ${tmpl.fullName}</span>
      <span class="tag tag-risk-${rc}">${rk}</span>
    </div>
    ${p.updatedAt ? `<div style="margin-top:8px;font-size:10px;opacity:.6;">📝 更新于 ${fmtDate(p.updatedAt)}</div>` : ''}
  </div>`;

  // Edit info
  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">✏️ 基本信息</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="edit-field"><label>姓名</label><input id="eName" value="${esc(p.name)}"></div>
      <div class="edit-field"><label>年龄</label><input id="eAge" type="number" value="${p.age}"></div>
      <div class="edit-field"><label>性别</label><select id="eGender"><option value="male" ${p.gender === 'male' ? 'selected' : ''}>男</option><option value="female" ${p.gender === 'female' ? 'selected' : ''}>女</option></select></div>
      <div class="edit-field"><label>手机</label><input id="ePhone" value="${esc(p.phone)}"></div>
      <div class="edit-field"><label>病种</label><select id="eDisease">${DISEASE_KEYS.map(k => `<option value="${k}" ${p.diseaseType === k ? 'selected' : ''}>${DISEASE_TYPES[k].name}</option>`).join('')}</select></div>
      <div class="edit-field"><label>风险等级</label><select id="eRisk"><option value="low" ${p.riskLevel === 'low' ? 'selected' : ''}>低风险</option><option value="medium" ${p.riskLevel === 'medium' ? 'selected' : ''}>中风险</option><option value="high" ${p.riskLevel === 'high' ? 'selected' : ''}>高风险</option><option value="critical" ${p.riskLevel === 'critical' ? 'selected' : ''}>极高风险</option></select></div>
      <div class="edit-field"><label>aMAP</label><input id="eAMAP" type="number" value="${p.aMAPScore}"></div>
      <div class="edit-field"><label>主管医生</label><input id="eDoctor" value="${esc(p.primaryDoctor)}"></div>
    </div>
    <button class="btn btn-primary btn-block" style="margin-top:12px;" onclick="window._saveInfo()">💾 保存基本信息</button>
  </div>`;

  // Weight
  html += '<div class="section-title">⚖️ 体重记录</div>';
  html += `<div class="symptom-add"><input id="wIn" type="number" step="0.1" placeholder="今日体重 (kg)"><button class="btn btn-primary btn-sm" onclick="window._addWeight()">记录</button></div>`;
  const wl = p.weightLog || [];
  wl.slice().reverse().slice(0, 7).forEach(w => {
    html += `<div class="symptom-item"><span class="symptom-date">${w.date}</span><span>${w.weight} kg</span></div>`;
  });

  // Medications
  html += '<div class="section-title">💊 用药管理（点击打卡）</div>';
  p.medications.forEach((m, i) => { html += renderMedCard(m, i); });

  // Lab results
  html += `<div class="section-title">🩸 检查报告</div>
    <div class="add-form">
      <div style="font-weight:600;margin-bottom:8px;">+ 添加报告</div>
      <div class="row"><div><label>日期</label><input type="date" id="labDate"></div><div><label>ALT</label><input type="number" id="labAlt" placeholder="32"></div></div>
      <div class="row"><div><label>AST</label><input type="number" id="labAst"></div><div><label>AFP</label><input type="number" id="labAfp" step="0.1"></div></div>
      <div class="row"><div><label>DNA/RNA</label><input id="labDna" placeholder="<20"></div><div><label>PLT</label><input type="number" id="labPlt"></div></div>
      <button class="btn btn-primary btn-sm btn-block" onclick="window._addLab()">保存报告</button>
    </div>`;

  p.labResults.forEach((l, i) => {
    html += `<div class="report-item">
      <div class="report-date">${l.date}</div>
      <div class="report-body">ALT ${l.alt} · AST ${l.ast}${l.afp !== undefined ? ' · AFP ' + l.afp : ''}${l.hbvDna !== undefined ? ' · DNA ' + l.hbvDna : l.hcvRna !== undefined ? ' · RNA ' + l.hcvRna : ''}</div>
      <div class="entry-actions"><button class="del" onclick="window._delLab(${i})">删除</button></div>
    </div>`;
  });

  // FibroScan
  html += `<div class="section-title">📡 FibroScan</div>
    <div class="add-form">
      <div class="row"><div><label>日期</label><input type="date" id="fibDate"></div><div><label>LSM (kPa)</label><input type="number" id="fibLsm" step="0.1" placeholder="6.8"></div></div>
      <div class="row"><div><label>CAP (dB/m)</label><input type="number" id="fibCap" placeholder="215"></div><div></div></div>
      <button class="btn btn-primary btn-sm btn-block" onclick="window._addFib()">保存</button>
    </div>`;

  p.fibroScanHistory.slice().reverse().forEach((f, i) => {
    html += `<div class="report-item">
      <div class="report-date">${f.date}</div>
      <div class="report-body">LSM ${f.lsm} kPa · CAP ${f.cap} dB/m</div>
      <div class="entry-actions"><button class="del" onclick="window._delFib(${i})">删除</button></div>
    </div>`;
  });

  // Symptoms
  html += `<div class="section-title">📝 症状日志</div>
    <div class="symptom-add">
      <input id="sIn" placeholder="记录症状...">
      <button class="voice-btn" id="voiceBtnSym" onclick="window._startVoice('sIn','voiceBtnSym')" title="语音输入">🎤</button>
      <button class="btn btn-primary btn-sm" onclick="window._addSymptom()">记录</button>
    </div>`;

  syms.slice().reverse().slice(0, 10).forEach(s => {
    html += `<div class="symptom-item"><span class="symptom-date">${s.date}</span><span>${s.text}</span></div>`;
  });

  // Menu
  html += `<div class="menu-list">
    <div class="menu-item" onclick="switchTab('portrait')"><div class="menu-icon">🧬</div><div class="menu-content"><div class="menu-title">健康画像</div></div><span class="menu-arrow">›</span></div>
    <div class="menu-item" onclick="window._showSwitchPatient()"><div class="menu-icon">🔄</div><div class="menu-content"><div class="menu-title">切换患者</div></div><span class="menu-arrow">›</span></div>
    <div class="menu-item" onclick="window._resetAll()"><div class="menu-icon">🔃</div><div class="menu-content"><div class="menu-title">重置数据</div></div><span class="menu-arrow">›</span></div>
  </div>`;

  page.innerHTML = html;
}

function renderMedCard(med, idx) {
  const freq = med.frequency;
  const times = freq.includes('3次') ? ['早', '中', '晚'] : freq.includes('2次') ? ['早', '晚'] : ['每日'];
  const today = new Date().toISOString().slice(0, 10);
  if (!med.slots) med.slots = {};
  const todaySlots = med.slots[today] || {};
  const adhClass = med.adherence7d >= 95 ? 'success' : med.adherence7d >= 80 ? 'warning' : 'danger';

  let html = `<div class="med-card">
    <div class="med-header">
      <div>
        <div class="med-name">${med.name}</div>
        <div class="med-detail">${med.dosage} · ${med.frequency}${med.note ? ' · ' + med.note : ''}</div>
      </div>
      ${med.remaining <= 5 ? `<span class="tag tag-warning">剩${med.remaining}天</span>` : ''}
    </div>
    <div class="med-slots">`;

  times.forEach((t, i) => {
    const key = i === 0 ? 'm' : i === 1 ? 'a' : 'e';
    const state = todaySlots[key] || 'pending';
    const cls = state === 'taken' ? 'taken' : state === 'missed' ? 'missed' : '';
    const timeLabel = med.time ? med.time.split('/')[i] || '--:--' : '--:--';
    const checkLabel = state === 'taken' ? '✓' : state === 'missed' ? '✗' : timeLabel;
    html += `<div class="med-slot ${cls}" onclick="window._checkIn(${idx},${i},'${today}')">
      <div>${checkLabel}</div><div style="font-size:10px;">${t}</div>
    </div>`;
  });

  html += `</div>
    <div class="med-bar">
      <div class="med-bar-label">近7日依从：${med.adherence7d}%</div>
      <div class="progress"><div class="progress-fill ${adhClass}" style="width:${med.adherence7d}%"></div></div>
    </div>
  </div>`;
  return html;
}

// ==================== CHECK-IN ====================
function checkIn(mi, si, date) {
  const m = currentPatient.medications[mi];
  if (!m.slots) m.slots = {};
  if (!m.slots[date]) m.slots[date] = {};
  const key = si === 0 ? 'm' : si === 1 ? 'a' : 'e';
  const cur = m.slots[date][key];
  m.slots[date][key] = (cur === 'taken') ? 'missed' : (cur === 'missed') ? 'pending' : 'taken';
  updateAdherence(m, date);
  markUpdated(currentPatient);
  render('profile');
  toast(m.slots[date][key] === 'taken' ? '💊 已打卡' : '已更新');
}

function updateAdherence(med, date) {
  const days = [];
  const d = new Date(date);
  for (let i = 6; i >= 0; i--) {
    const dd = new Date(d);
    dd.setDate(dd.getDate() - i);
    days.push(dd.toISOString().slice(0, 10));
  }
  let total = 0, taken = 0;
  days.forEach(day => {
    const s = med.slots[day] || {};
    const keys = med.frequency.includes('3次') ? ['m', 'a', 'e']
      : med.frequency.includes('2次') ? ['m', 'a'] : ['m'];
    keys.forEach(k => { total++; if (s[k] === 'taken') taken++; });
  });
  med.adherence7d = total > 0 ? Math.round(taken / total * 100) : 0;
}

// ==================== SAVE INFO ====================
function saveInfo() {
  const p = currentPatient;
  p.name = document.getElementById('eName').value.trim() || p.name;
  const age = parseInt(document.getElementById('eAge').value);
  if (age > 0) p.age = age;
  p.gender = document.getElementById('eGender').value;
  p.phone = document.getElementById('ePhone').value.trim() || p.phone;
  const newDisease = document.getElementById('eDisease').value;
  if (newDisease !== p.diseaseType) { p.diseaseType = newDisease; genFUPlans(p); }
  p.riskLevel = document.getElementById('eRisk').value;
  const amap = parseInt(document.getElementById('eAMAP').value);
  if (amap >= 0) p.aMAPScore = amap;
  p.primaryDoctor = document.getElementById('eDoctor').value.trim() || p.primaryDoctor;
  markUpdated(p);
  render('profile');
  toast('✅ 已保存');
}

// ==================== ADD/DEL DATA ====================
function addWeight() {
  const inp = document.getElementById('wIn');
  const w = parseFloat(inp.value);
  if (isNaN(w) || w < 30 || w > 200) return toast('请输入有效体重');
  const today = new Date().toISOString().slice(0, 10);
  if (!currentPatient.weightLog) currentPatient.weightLog = [];
  const ex = currentPatient.weightLog.find(x => x.date === today);
  if (ex) ex.weight = w;
  else currentPatient.weightLog.push({ date: today, weight: w });
  markUpdated(currentPatient);
  render('profile');
  toast('✅ ' + w + ' kg');
  inp.value = '';
}

function addSymptom() {
  const inp = document.getElementById('sIn');
  if (!inp || !inp.value.trim()) return toast('请输入症状');
  const today = new Date().toISOString().slice(0, 10);
  const syms = JSON.parse(localStorage.getItem(SK_SYM) || '{}');
  if (!syms[currentPatient.id]) syms[currentPatient.id] = [];
  syms[currentPatient.id].push({ date: today, text: inp.value.trim() });
  localStorage.setItem(SK_SYM, JSON.stringify(syms));
  markUpdated(currentPatient);
  render('profile');
  toast('✅ 已记录');
  inp.value = '';
}

function addLab() {
  const d = document.getElementById('labDate').value || new Date().toISOString().slice(0, 10);
  const lab = {
    date: d,
    alt: parseInt(document.getElementById('labAlt').value) || 0,
    ast: parseInt(document.getElementById('labAst').value) || 0
  };
  const afpVal = document.getElementById('labAfp').value;
  if (afpVal !== '') lab.afp = parseFloat(afpVal);
  const dnaVal = document.getElementById('labDna').value.trim();
  if (dnaVal) lab.hbvDna = dnaVal;
  const pltVal = document.getElementById('labPlt').value;
  if (pltVal !== '') lab.plt = parseInt(pltVal);
  currentPatient.labResults.unshift(lab);
  currentPatient.labResults.sort((a, b) => new Date(b.date) - new Date(a.date));
  markUpdated(currentPatient);
  render('profile');
  toast('✅ 已添加');
}

function delLab(i) {
  currentPatient.labResults.splice(i, 1);
  markUpdated(currentPatient);
  render('profile');
  toast('已删除');
}

function addFib() {
  const d = document.getElementById('fibDate').value || new Date().toISOString().slice(0, 10);
  const lsm = parseFloat(document.getElementById('fibLsm').value);
  const cap = parseInt(document.getElementById('fibCap').value);
  if (!lsm || lsm < 1 || lsm > 75) return toast('请输入有效LSM值');
  currentPatient.fibroScanHistory.push({ date: d, lsm, cap: cap || 0 });
  currentPatient.fibroScanHistory.sort((a, b) => new Date(a.date) - new Date(b.date));
  const diff = currentPatient.fibroScanHistory[0].lsm - currentPatient.fibroScanHistory[currentPatient.fibroScanHistory.length - 1].lsm;
  currentPatient.healthScore = Math.min(100, Math.max(30, 80 + Math.round(diff * 5)));
  currentPatient.healthScoreTrend = diff > 0 ? Math.abs(Math.round(diff * 2)) : diff < 0 ? -Math.abs(Math.round(diff * 2)) : 0;
  markUpdated(currentPatient);
  render('profile');
  toast('✅ 已添加');
}

function delFib(i) {
  currentPatient.fibroScanHistory.splice(i, 1);
  markUpdated(currentPatient);
  render('profile');
  toast('已删除');
}

// ==================== VOICE INPUT ====================
let voiceRecognition = null, voiceTarget = '';

function startVoice(inputId, btnId) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return toast('您的浏览器不支持语音输入，请使用Chrome');
  if (voiceRecognition) { voiceRecognition.stop(); voiceRecognition = null; }
  voiceRecognition = new SpeechRecognition();
  voiceRecognition.lang = 'zh-CN';
  voiceRecognition.interimResults = false;
  voiceRecognition.maxAlternatives = 1;
  voiceTarget = inputId;
  const btn = document.getElementById(btnId);
  if (btn) { btn.classList.add('recording'); btn.textContent = '🔴'; }
  voiceRecognition.onresult = e => {
    const txt = e.results[0][0].transcript;
    const inp = document.getElementById(inputId);
    if (inp) inp.value = inp.value + (inp.value ? ' ' : '') + txt;
  };
  voiceRecognition.onerror = voiceRecognition.onend = () => {
    if (btn) { btn.classList.remove('recording'); btn.textContent = '🎤'; }
    voiceRecognition = null;
  };
  voiceRecognition.start();
  toast('🎤 正在聆听...');
}

// ==================== SWITCH & RESET ====================
function showSwitchPatient() {
  let html = '<div class="sheet-handle"></div><div class="section-title">选择患者</div>';
  patients.forEach(p => {
    const d = DISEASE_TYPES[p.diseaseType];
    const bgColor = p.riskLevel === 'critical' ? 'var(--risk-critical-bg)' : 'var(--risk-high-bg)';
    html += `<div class="list-item" onclick="window._switchPatient('${p.id}')">
      <div class="avatar" style="background:${bgColor};">${p.name[0]}</div>
      <div class="list-item-content">
        <div class="list-item-title">${p.name} · ${p.age}岁</div>
        <div class="list-item-subtitle">${d.name} · ${RISK_LABELS[p.riskLevel]}</div>
      </div>
      <span>${currentUserId === p.id ? '✓' : '›'}</span>
    </div>`;
  });
  modalContent.innerHTML = html;
  modal.style.display = 'flex';
}

function switchPatient(id) {
  currentUserId = id;
  localStorage.setItem(SK_USER, id);
  refreshData();
  modal.style.display = 'none';
  render(currentTab);
  toast('已切换');
}

function resetAll() {
  if (confirm('确认重置所有数据？此操作不可撤销。')) {
    localStorage.removeItem(SK);
    localStorage.removeItem(SK_SYM);
    localStorage.removeItem(SK_AI);
    localStorage.removeItem(SK_USER);
    patients = getAllPatients();
    refreshData();
    render(currentTab);
    toast('✅ 已重置');
  }
}

function markRemindRead(sentDate) {
  const r = JSON.parse(localStorage.getItem('ff_reminds') || '[]');
  r.forEach(x => { if (x.patientId === currentPatient.id && x.sentDate === sentDate) x.read = true; });
  localStorage.setItem('ff_reminds', JSON.stringify(r));
  render('home');
  toast('✓ 已读');
}

function quickAction(a) {
  const msgs = {
    insurance: '惠肝宝保险将在正式版中开放',
    appointment: '预约检查将在正式版中开放'
  };
  toast(msgs[a] || a + ' 开发中');
}

// ==================== GLOBAL EXPORTS ====================
window._goToFU = () => switchTab('followup');
window._goToProfile = () => switchTab('profile');
window._toggleFUItem = (date, idx) => toggleFUItem(date, idx);
window._regenerateFU = () => regenerateFUPlan();
window._saveInfo = () => saveInfo();
window._addWeight = () => addWeight();
window._addSymptom = () => addSymptom();
window._addLab = () => addLab();
window._delLab = (i) => delLab(i);
window._addFib = () => addFib();
window._delFib = (i) => delFib(i);
window._checkIn = (mi, si, date) => checkIn(mi, si, date);
window._startVoice = (inputId, btnId) => startVoice(inputId, btnId);
window._showSwitchPatient = () => showSwitchPatient();
window._switchPatient = (id) => switchPatient(id);
window._resetAll = () => resetAll();
window._markRemindRead = (sd) => markRemindRead(sd);
window._act = (a) => quickAction(a);

// ==================== INIT ====================
(function init() {
  // Tab bar
  document.querySelectorAll('.tab-item').forEach(b => {
    b.addEventListener('click', () => {
      const tab = b.dataset.tab;
      if (tab === currentTab) return;
      currentTab = tab;
      document.querySelectorAll('.tab-item').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      render(tab);
    });
  });

  // Notification button
  document.getElementById('btnNotif').addEventListener('click', () => toast('暂无新消息'));

  // Modal close
  modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });

  // FAB
  initFAB();
  document.getElementById('fabBtn').addEventListener('click', () => toggleFAB());
  document.querySelector('.fab-close').addEventListener('click', () => toggleFAB());

  const fabInput = document.getElementById('fabInput');
  const fabSend = document.getElementById('fabSend');
  fabSend.addEventListener('click', () => sendFAB(fabInput));
  fabInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendFAB(fabInput); });

  // Close FAB on outside click
  document.addEventListener('click', e => {
    if (fabOpen && !fabPanel.contains(e.target) && e.target !== document.getElementById('fabBtn')) {
      fabPanel.style.display = 'none';
      fabOpen = false;
    }
  });

  // Render initial page
  render('home');
})();
