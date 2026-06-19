/* ============================================
   医生端逻辑 — 爱肝一生
   功能：工作台 / 患者管理 / 随访管理 / 我的
   含 AI 随访方案生成、模板管理、语音录入等
   ============================================ */

// ==================== DISEASE TEMPLATES (Prebuilt) ====================
const PREBUILT_TEMPLATES = [
  {
    id: 't_chb', name: '慢性乙肝标准随访', diseaseType: 'chb', icon: '🦠',
    desc: 'CHB标准化随访方案，含抗病毒治疗监测。',
    schedules: [
      { interval: 3, unit: 'months', label: '季度复查', items: '肝功能、HBV-DNA、AFP、线上复诊' },
      { interval: 6, unit: 'months', label: '半年检查', items: '肝功能、HBV-DNA、AFP、FibroScan、B超、HBeAg/抗-HBe' },
      { interval: 12, unit: 'months', label: '年度检查', items: '肝功能、HBV-DNA、AFP、FibroScan、B超、肾功能、血磷' }
    ],
    keyMetrics: 'HBV-DNA检测不到 · ALT<35 · HBeAg血清学转换 · LSM<7kPa',
    riskFactors: 'HBV-DNA高水平 · HBeAg阳性 · 年龄>40 · 肝癌家族史',
    education: '不可自行停药 · 每3-6月复查 · 戒酒 · 家庭成员筛查乙肝',
    commonMeds: '恩替卡韦0.5mg每日1次 · 替诺福韦300mg每日1次 · 复方鳖甲软肝片4片每日3次',
    isBuiltin: true
  },
  {
    id: 't_mafld', name: '脂肪肝综合管理', diseaseType: 'mafld', icon: '🫁',
    desc: 'MAFLD综合管理方案，以生活方式干预为核心。',
    schedules: [
      { interval: 3, unit: 'months', label: '季度跟踪', items: '体重、腰围、ALT、线上随访' },
      { interval: 6, unit: 'months', label: '半年复查', items: '肝功能、血糖、血脂、FibroScan、线上复诊' }
    ],
    keyMetrics: '体重下降7-10% · ALT正常 · CAP<248 · 腰围减少',
    riskFactors: 'BMI>25 · 2型糖尿病 · 高血压 · LSM>8kPa',
    education: '减重7-10%显著改善 · 每周150分钟运动 · 地中海饮食 · 戒含糖饮料',
    commonMeds: '维生素E 400IU每日1次', isBuiltin: true
  },
  {
    id: 't_cirrhosis', name: '肝硬化综合管理', diseaseType: 'cirrhosis', icon: '⚠️',
    desc: '肝硬化综合管理方案，涵盖并发症预防和肝癌监测。',
    schedules: [
      { interval: 3, unit: 'months', label: '季度复查', items: '肝功能、AFP、B超、凝血功能、血常规、线上复诊' },
      { interval: 6, unit: 'months', label: '半年检查', items: '肝功能、AFP、B超、FibroScan、肾功能、电解质' },
      { interval: 12, unit: 'months', label: '年度检查', items: '肝功能、AFP、B超/CT、FibroScan、胃镜、心功能' }
    ],
    keyMetrics: 'AFP<7 · PLT>100 · ALB>35 · 无腹水/出血',
    riskFactors: 'AFP持续升高 · Child-Pugh B/C · 门脉高压 · 静脉曲张史',
    education: '每6-12月胃镜筛查 · 低盐<2g/日 · 避免NSAIDs · 警惕黑便呕血',
    commonMeds: '恩替卡韦0.5mg每日1次（HBV相关） · 螺内酯100mg每日1次 · 复方鳖甲软肝片4片每日3次',
    isBuiltin: true
  },
  {
    id: 't_hccp', name: '肝癌术后复发监测', diseaseType: 'hccPost', icon: '🎗️',
    desc: '肝癌根治性治疗后严密随访方案，重点监测复发。',
    schedules: [
      { interval: 1, unit: 'months', label: '月度复查（前2年）', items: 'AFP、异常凝血酶原(DCP)、B超/超声造影、肝功能、线上复诊' },
      { interval: 3, unit: 'months', label: '季度检查（2年后）', items: 'AFP、DCP、B超、CT/MRI、肝功能、血常规' }
    ],
    keyMetrics: 'AFP<7持续 · DCP正常 · 无新发病灶 · Child-Pugh A',
    riskFactors: '肿瘤>3cm · 多发 · 微血管侵犯 · 切缘阳性',
    education: '前2年每1-3月复查AFP+影像 · 遵医嘱靶向药 · 疼痛/黄疸/消瘦立即就医',
    commonMeds: '恩替卡韦0.5mg每日1次 · 仑伐替尼8mg每日1次', isBuiltin: true
  },
  {
    id: 't_chc', name: '丙肝DAA治疗随访', diseaseType: 'chc', icon: '🔬',
    desc: 'DAA药物治疗丙型肝炎的标准化随访方案，含SVR确认。',
    schedules: [
      { interval: 4, unit: 'weeks', label: '治疗期监测', items: '肝功能、HCV-RNA（第4周/12周/治疗结束）、血常规、线上复诊' },
      { interval: 3, unit: 'months', label: 'SVR12确认', items: '肝功能、HCV-RNA（SVR12）' },
      { interval: 6, unit: 'months', label: 'SVR24确认', items: '肝功能、HCV-RNA（SVR24）、FibroScan' }
    ],
    keyMetrics: 'SVR12未检出 · SVR24持续阴性 · ALT正常',
    riskFactors: '肝硬化基础（终身HCC筛查） · 合并HBV/HIV',
    education: 'DAA治疗12周治愈率>95% · 不可漏服 · 肝硬化者仍需HCC筛查',
    commonMeds: '索磷布韦/维帕他韦400/100mg每日1次', isBuiltin: true
  },
  {
    id: 't_ald', name: '酒精性肝病管理', diseaseType: 'ald', icon: '🍺',
    desc: '酒精性肝病的标准化管理方案，核心是完全戒酒。',
    schedules: [
      { interval: 3, unit: 'months', label: '季度复查', items: '肝功能、GGT、血常规、B超、线上复诊' },
      { interval: 6, unit: 'months', label: '半年检查', items: '肝功能、GGT、FibroScan、B超、营养评估' }
    ],
    keyMetrics: '完全戒酒 · GGT下降 · ALT/AST正常 · Maddrey改善',
    riskFactors: '持续饮酒 · 合并病毒性肝炎 · 营养不良',
    education: '完全戒酒是基础 · 补充B1+叶酸 · 高蛋白饮食 · 参加戒酒互助',
    commonMeds: '维生素B1 100mg每日1次 · 叶酸5mg每日1次', isBuiltin: true
  },
  {
    id: 't_aih', name: '自身免疫性肝病管理', diseaseType: 'aih', icon: '🛡️',
    desc: '自身免疫性肝病的免疫抑制治疗随访方案。',
    schedules: [
      { interval: 1, unit: 'months', label: '密切监测期', items: '肝功能、IgG、ANA、线上复诊' },
      { interval: 6, unit: 'months', label: '稳定期复查', items: '肝功能、IgG、FibroScan、B超、骨密度' }
    ],
    keyMetrics: 'ALT<35 · IgG正常 · 无纤维化进展 · 激素顺利减量',
    riskFactors: '停药复发 · 年轻发病 · 肝硬化 · 合并自身免疫病',
    education: '免疫抑制剂不可自行停药 · 监测血糖血压 · 避免不必要疫苗 · 补钙+VD',
    commonMeds: '泼尼松5-10mg每日1次 · 硫唑嘌呤50-100mg每日1次', isBuiltin: true
  }
];

const DISEASE_TYPES = {
  chb: { name: '慢性乙型肝炎', icon: '🦠' }, mafld: { name: '代谢相关脂肪性肝病', icon: '🫁' },
  cirrhosis: { name: '肝硬化', icon: '⚠️' }, hccPost: { name: '肝癌术后', icon: '🎗️' },
  chc: { name: '慢性丙型肝炎', icon: '🔬' }, ald: { name: '酒精性肝病', icon: '🍺' },
  aih: { name: '自身免疫性肝病', icon: '🛡️' }
};
const RISK_LABELS = { low: '低风险', medium: '中风险', high: '高风险', critical: '极高风险' };
const DISEASE_KEYS = Object.keys(DISEASE_TYPES);

// ==================== STORAGE KEYS ====================
const SK_PATIENTS = 'ff_patients';
const SK_SYM = 'ff_symptoms';
const SK_NOTES = 'ff_doctor_notes';
const SK_TODOS = 'ff_doc_todos';
const SK_NOTIFS = 'ff_doc_notifs';
const SK_TMPL = 'ff_templates';
const SK_PTMPL = 'ff_patient_templates';

// ==================== DOCTORS ====================
const doctors = [
  { id: 'd001', name: '王明辉', title: '主任医师', dept: '肝病科', patients: 68, avatar: '王' },
  { id: 'd002', name: '陈静', title: '副主任医师', dept: '肝病科', patients: 45, avatar: '陈' },
  { id: 'd003', name: '刘伟', title: '主任医师', dept: '肝胆外科', patients: 43, avatar: '刘' }
];
const currentDoctor = doctors[0];

// ==================== DATA LAYER ====================
function loadPatients() {
  const raw = localStorage.getItem(SK_PATIENTS);
  return raw ? JSON.parse(raw) : null;
}
function savePatients(data) { localStorage.setItem(SK_PATIENTS, JSON.stringify(data)); }

function seedPatients() {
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
      followUpPlan: [
        { date: '2026-06-25', type: '季度复查', status: 'upcoming', items: [{ name: '肝功能', done: false }, { name: 'HBV-DNA', done: false }, { name: 'AFP', done: false }, { name: 'FibroScan', done: false }, { name: '线上复诊', done: false }] }
      ],
      followUpHistory: [{ date: '2026-03-20', type: '季度复查', status: 'completed', completion: 100 }],
      healthScore: 85, healthScoreTrend: 3, alerts: [], weightLog: [], updatedAt: null
    },
    {
      id: 'p002', name: '李秀芳', age: 45, gender: 'female', phone: '139****2345',
      diseaseType: 'mafld', riskLevel: 'low', aMAPScore: 38, primaryDoctor: '陈静', enrolledDate: '2025-08-01',
      medications: [{ name: '维生素E', dosage: '400IU', frequency: '每日1次', time: '08:00', note: '', adherence7d: 88, adherence30d: 82, remaining: 15, slots: {} }],
      fibroScanHistory: [{ date: '2025-08-05', lsm: 6.2, cap: 285 }, { date: '2025-11-10', lsm: 5.8, cap: 270 }, { date: '2026-02-15', lsm: 5.5, cap: 258 }],
      labResults: [{ date: '2026-02-15', alt: 42, ast: 35, afp: 2.1 }],
      followUpPlan: [{ date: '2026-08-15', type: '半年复查', status: 'pending', items: [{ name: '肝功能', done: false }, { name: '血糖', done: false }, { name: '血脂', done: false }, { name: 'FibroScan', done: false }] }],
      followUpHistory: [{ date: '2026-02-15', type: '半年复查', status: 'completed', completion: 100 }],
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
      fibroScanHistory: [{ date: '2024-11-25', lsm: 18.5, cap: 195 }, { date: '2025-05-22', lsm: 16.0, cap: 192 }, { date: '2025-11-25', lsm: 14.8, cap: 185 }, { date: '2026-03-10', lsm: 14.2, cap: 190 }],
      labResults: [{ date: '2026-03-10', alt: 45, ast: 52, afp: 8.5, hbvDna: '<20', tb: 35, alb: 32, plt: 68 }],
      followUpPlan: [{ date: '2026-06-10', type: '季度复查', status: 'upcoming', items: [{ name: '肝功能', done: false }, { name: 'AFP', done: false }, { name: 'B超', done: false }, { name: '凝血功能', done: false }, { name: '线上复诊', done: false }] }],
      followUpHistory: [{ date: '2026-03-10', type: '季度复查', status: 'completed', completion: 100 }],
      healthScore: 62, healthScoreTrend: 2, alerts: [{ type: 'warning', text: '腹围较上次增加2cm', date: '2026-06-18' }], weightLog: [], updatedAt: null
    },
    {
      id: 'p004', name: '陈晓明', age: 58, gender: 'male', phone: '137****4567',
      diseaseType: 'hccPost', riskLevel: 'critical', aMAPScore: 75, primaryDoctor: '刘伟', enrolledDate: '2025-01-10',
      medications: [
        { name: '恩替卡韦', dosage: '0.5mg', frequency: '每日1次', time: '22:00', note: '终身服用', adherence7d: 100, adherence30d: 100, remaining: 12, slots: {} },
        { name: '仑伐替尼', dosage: '8mg', frequency: '每日1次', time: '08:00', note: '靶向药，注意血压', adherence7d: 100, adherence30d: 98, remaining: 7, slots: {} }
      ],
      fibroScanHistory: [{ date: '2025-01-15', lsm: 22.0, cap: 175 }, { date: '2026-04-20', lsm: 18.0, cap: 170 }],
      labResults: [{ date: '2026-04-20', alt: 38, ast: 42, afp: 4.2, hbvDna: '<20' }],
      followUpPlan: [{ date: '2026-06-20', type: '月度复查', status: 'upcoming', items: [{ name: 'AFP', done: false }, { name: '异常凝血酶原', done: false }, { name: 'B超/超声造影', done: false }] }],
      followUpHistory: [{ date: '2026-05-20', type: '月度复查', status: 'completed', completion: 100 }],
      healthScore: 55, healthScoreTrend: 1, alerts: [{ type: 'danger', text: 'AFP较前次升高，需密切关注', date: '2026-04-20' }], weightLog: [], updatedAt: null
    },
    {
      id: 'p005', name: '赵丽华', age: 38, gender: 'female', phone: '135****7890',
      diseaseType: 'chc', riskLevel: 'low', aMAPScore: 30, primaryDoctor: '陈静', enrolledDate: '2026-02-01',
      medications: [{ name: '索磷布韦/维帕他韦', dosage: '400/100mg', frequency: '每日1次', time: '08:00', note: 'DAA治疗12周', adherence7d: 100, adherence30d: 100, remaining: 0, endDate: '2026-04-26', slots: {} }],
      fibroScanHistory: [{ date: '2026-02-05', lsm: 5.5, cap: 205 }],
      labResults: [{ date: '2026-05-15', alt: 22, ast: 24, afp: 1.8 }],
      followUpPlan: [],
      followUpHistory: [{ date: '2026-05-15', type: 'SVR4', status: 'completed', completion: 100 }],
      healthScore: 92, healthScoreTrend: 8, alerts: [], weightLog: [], updatedAt: null
    }
  ];
}

function getPatients() {
  let data = loadPatients();
  if (!data || data.length === 0) { data = seedPatients(); savePatients(data); }
  return data;
}

function getTemplates() {
  const raw = localStorage.getItem(SK_TMPL);
  return raw ? JSON.parse(raw) : [];
}
function saveTemplates(data) { localStorage.setItem(SK_TMPL, JSON.stringify(data)); }

function getPTmpl() {
  const raw = localStorage.getItem(SK_PTMPL);
  return raw ? JSON.parse(raw) : {};
}
function savePTmpl(data) { localStorage.setItem(SK_PTMPL, JSON.stringify(data)); }

function ensureTemplates() {
  let t = getTemplates();
  if (t.length === 0 || !t.some(x => x.isBuiltin)) {
    // Merge builtins with existing
    const existing = t.filter(x => !x.isBuiltin);
    t = [...PREBUILT_TEMPLATES, ...existing];
    saveTemplates(t);
  }
  return t;
}

function getSymptoms() { return JSON.parse(localStorage.getItem(SK_SYM) || '{}'); }
function getNotifs() { return JSON.parse(localStorage.getItem(SK_NOTIFS) || '[]'); }
function saveNotifs(d) { localStorage.setItem(SK_NOTIFS, JSON.stringify(d)); }
function getTodos() {
  const raw = localStorage.getItem(SK_TODOS);
  return raw ? JSON.parse(raw) : genTodos();
}
function saveTodos(d) { localStorage.setItem(SK_TODOS, JSON.stringify(d)); }

// ==================== GLOBAL STATE ====================
let patients = getPatients();
let currentTab = 'workbench';
let filterDisease = 'all', filterRisk = 'all', filterSearch = '';
let nidCounter = 0;

function refresh() { patients = getPatients(); }
function persist() { savePatients(patients); }
function findPatient(id) { return patients.find(p => p.id === id); }

// ==================== UTILS ====================
function toast(msg, dur = 2000) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.getElementById('toastContainer').appendChild(t);
  setTimeout(() => t.remove(), dur);
}
function fmtDt(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ==================== NOTIFICATIONS ====================
function unreadCount() { return getNotifs().filter(n => !n.read).length; }
function updateBadge() {
  const b = document.getElementById('notifBadge');
  if (!b) return;
  const c = unreadCount();
  if (c > 0) { b.style.display = 'flex'; b.textContent = c > 99 ? '99+' : String(c); }
  else b.style.display = 'none';
}
function addNotif(title, text, icon, pid) {
  const ns = getNotifs();
  nidCounter++;
  ns.unshift({ id: 'n' + nidCounter, title, text, icon: icon || '📋', patientId: pid || '', time: new Date().toISOString(), read: false });
  if (ns.length > 50) ns.length = 50;
  saveNotifs(ns);
  updateBadge();
}

function toggleNotifs() {
  const p = document.getElementById('notifPanel');
  if (p.style.display === 'block') { p.style.display = 'none'; return; }
  renderNotifs();
  p.style.display = 'block';
}
function renderNotifs() {
  const ns = getNotifs();
  let h = `<div style="padding:12px 16px;border-bottom:1px solid var(--color-border-light);display:flex;justify-content:space-between;">
    <span style="font-weight:700;">🔔 消息中心</span>
    <button style="font-size:11px;color:var(--color-primary);background:none;cursor:pointer;border:none;" onclick="window._markAllRead()">全部已读</button>
  </div>`;
  if (ns.length === 0) {
    h += '<div style="padding:32px;text-align:center;color:var(--color-text-tertiary);">暂无消息</div>';
  } else {
    ns.forEach(n => {
      h += `<div class="notif-item${n.read ? '' : ' unread'}" onclick="window._markRead('${n.id}');${n.patientId ? `window._showPD('${n.patientId}');` : ''}window._renderNotifs();">
        <div class="notif-icon">${n.icon}</div>
        <div class="notif-body">
          <div class="notif-title">${n.read ? '' : '🔴 '}${n.title}</div>
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${fmtDt(n.time)}</div>
        </div>
      </div>`;
    });
  }
  document.getElementById('notifPanel').innerHTML = h;
}
function markRead(id) {
  const ns = getNotifs();
  const n = ns.find(x => x.id === id);
  if (n) { n.read = true; saveNotifs(ns); updateBadge(); }
}
function markAllRead() {
  const ns = getNotifs();
  ns.forEach(n => n.read = true);
  saveNotifs(ns);
  updateBadge();
  renderNotifs();
}

// ==================== TODOS ====================
function genTodos() {
  const today = new Date().toISOString().slice(0, 10);
  const todos = [];
  patients.forEach(p => {
    const up = p.followUpPlan.filter(f => f.status === 'upcoming').length;
    if (up > 0) todos.push({ id: 'fu_' + p.id + '_' + today, title: '完成 ' + p.name + ' 的随访（' + up + '项）', icon: '📅', done: false, patientId: p.id, cat: '随访' });
    p.medications.forEach(m => { if (m.remaining <= 5) todos.push({ id: 'med_' + p.id, title: p.name + ' - ' + m.name + ' 需续方', icon: '💊', done: false, patientId: p.id, cat: '用药' }); });
    if (p.riskLevel === 'critical' || (p.alerts && p.alerts.length > 0)) todos.push({ id: 'rev_' + p.id, title: '复核 ' + p.name + ' 预警', icon: '⚠️', done: false, patientId: p.id, cat: '预警' });
  });
  todos.push({ id: 'daily_' + today, title: '查看今日随访排班', icon: '📋', done: false, cat: '日常' });
  saveTodos(todos);
  return todos;
}
function toggleTodo(id) {
  const ts = getTodos();
  const x = ts.find(t => t.id === id);
  if (x) { x.done = !x.done; saveTodos(ts); }
  renderPage(currentTab);
}
function deleteTodo(id) {
  const ts = getTodos().filter(t => t.id !== id);
  saveTodos(ts);
  renderPage(currentTab);
  toast('已删除');
}
function addTodo() {
  const txt = prompt('新增待办：');
  if (!txt || !txt.trim()) return;
  const ts = getTodos();
  ts.unshift({ id: 'm_' + Date.now(), title: txt.trim(), icon: '📝', done: false, cat: '手动' });
  saveTodos(ts);
  renderPage(currentTab);
  toast('✅ 已添加');
}

// ==================== DOM REFS ====================
const pageContent = document.getElementById('pageContent');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modal2 = document.getElementById('modal2');
const modalContent2 = document.getElementById('modalContent2');

// ==================== RENDER ROUTER ====================
function renderPage(tab) {
  refresh();
  pageContent.innerHTML = '';
  const page = document.createElement('div');
  page.className = 'page active';
  switch (tab) {
    case 'workbench': renderWorkbench(page); break;
    case 'patients': renderPatients(page); break;
    case 'followup': renderFollowUpMgmt(page); break;
    case 'me': renderMyProfile(page); break;
  }
  pageContent.appendChild(page);
  updateBadge();
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-item').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  renderPage(tab);
}

// ==================== WORKBENCH ====================
function renderWorkbench(page) {
  const today = new Date().toLocaleDateString('zh-CN');
  const alertPs = patients.filter(p => (p.alerts && p.alerts.length > 0) || p.riskLevel === 'critical');
  const todayFUs = patients.reduce((s, p) => s + p.followUpPlan.filter(f => f.status === 'upcoming').length, 0);

  let html = '';
  // Greeting
  html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-md);">
    <div>
      <div style="font-weight:700;font-size:var(--font-size-xl);">👋 ${currentDoctor.title} ${currentDoctor.name}</div>
      <div style="font-size:var(--font-size-sm);color:var(--color-text-tertiary);">${today} · 福瑞医科 爱肝一生 智能随访平台</div>
    </div>
  </div>`;

  // Overview cards
  html += `<div class="ov-grid">
    <div class="ov-card${unreadCount() > 0 ? ' warn' : ''}"><div class="ov-label">🔔 未读消息</div><div class="ov-value">${unreadCount()}</div><div class="ov-sub">${unreadCount() > 0 ? '条新通知' : '暂无'}</div></div>
    <div class="ov-card"><div class="ov-label">📅 待随访</div><div class="ov-value">${todayFUs}</div><div class="ov-sub">位患者</div></div>
    <div class="ov-card${alertPs.length > 0 ? ' danger' : ''}"><div class="ov-label">⚠️ 预警</div><div class="ov-value">${alertPs.length}</div><div class="ov-sub">${alertPs.length > 0 ? '需关注' : '暂无'}</div></div>
    <div class="ov-card"><div class="ov-label">👥 管理患者</div><div class="ov-value">${patients.length}</div><div class="ov-sub">人</div></div>
  </div>`;

  // Alert patients
  if (alertPs.length > 0) {
    html += `<div class="section-header"><div class="section-title">⚠️ 预警患者</div><button class="section-link" onclick="switchTab('patients')">全部 ›</button></div>`;
    alertPs.slice(0, 3).forEach(p => { html += renderAlertCard(p); });
  }

  // Upcoming FUs
  const upcoming = [];
  patients.forEach(p => {
    p.followUpPlan.filter(f => f.status === 'upcoming').forEach(f => {
      const daysUntil = Math.ceil((new Date(f.date) - new Date()) / 86400000);
      if (daysUntil <= 14) upcoming.push({ p, fu: f, daysUntil });
    });
  });
  upcoming.sort((a, b) => a.daysUntil - b.daysUntil);

  if (upcoming.length > 0) {
    html += `<div class="section-header" style="margin-top:var(--space-lg);"><div class="section-title">📅 近期需随访</div><span class="tag tag-warning">${upcoming.length}人</span></div>`;
    upcoming.forEach(x => { html += renderUpcomingFUCard(x); });
  }

  // Recent updates
  const recentUp = patients.filter(p => p.updatedAt).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3);
  if (recentUp.length > 0) {
    html += `<div class="section-header" style="margin-top:var(--space-lg);"><div class="section-title">🕐 最近更新</div></div>`;
    recentUp.forEach(p => {
      const d = DISEASE_TYPES[p.diseaseType];
      html += `<div class="ap-card" style="border-left-color:var(--color-primary);" onclick="window._showPD('${p.id}')">
        <div class="avatar" style="background:var(--color-primary-bg);color:var(--color-primary);">${p.name[0]}</div>
        <div class="ap-info"><div class="ap-name">${p.name} · ${d.name}</div><div class="ap-detail">📝 ${fmtDt(p.updatedAt)}</div></div>
        <span style="color:var(--color-text-tertiary);">›</span>
      </div>`;
    });
  }

  // Recent consultations (from symptoms)
  const consults = buildConsults();
  if (consults.length > 0) {
    html += `<div class="section-header" style="margin-top:var(--space-lg);"><div class="section-title">💬 最近咨询</div></div>`;
    consults.slice(0, 3).forEach(c => {
      html += `<div class="list-item" onclick="${c.pid ? `window._showPD('${c.pid}')` : ''}">
        <div style="width:8px;height:8px;border-radius:50%;background:${c.unread ? 'var(--color-danger)' : 'var(--color-border)'};flex-shrink:0;"></div>
        <div class="avatar avatar-sm" style="background:var(--color-primary-bg);color:var(--color-primary);">${c.name[0]}</div>
        <div class="list-item-content">
          <div class="list-item-title">${c.name}</div>
          <div class="list-item-subtitle">${c.text}</div>
        </div>
        <div style="font-size:var(--font-size-xs);color:var(--color-text-tertiary);">${c.time}</div>
      </div>`;
    });
  }

  // Todos
  html += `<div class="section-header" style="margin-top:var(--space-lg);"><div class="section-title">✅ 待办</div><button class="section-link" onclick="window._addTodo()">+</button></div>`;
  const todos = getTodos();
  todos.forEach(t => {
    html += `<div class="todo-item${t.done ? ' done' : ''}" onclick="window._toggleTodo('${t.id}')">
      <div class="todo-check${t.done ? ' done' : ''}">${t.done ? '✓' : ''}</div>
      <div class="todo-content"><div class="todo-title">${t.title}</div><div class="todo-sub">${t.cat}</div></div>
      <div class="todo-actions">
        ${t.patientId ? `<button class="btn btn-outline btn-sm" onclick="event.stopPropagation();window._showPD('${t.patientId}')">查看</button>` : ''}
        <button class="btn btn-sm" style="color:var(--color-danger);background:none;padding:4px 8px;" onclick="event.stopPropagation();window._deleteTodo('${t.id}')">✕</button>
      </div>
    </div>`;
  });
  html += `<div style="text-align:center;margin-top:8px;"><button class="btn btn-outline btn-sm" onclick="window._resetTodos()">🔄 重新生成</button></div>`;

  page.innerHTML = html;
}

function renderAlertCard(p) {
  const d = DISEASE_TYPES[p.diseaseType];
  const lf = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  const ll = p.labResults[0];
  const rcBg = p.riskLevel === 'critical' ? 'var(--risk-critical-bg)' : 'var(--risk-high-bg)';
  const rcColor = p.riskLevel === 'critical' ? 'var(--risk-critical)' : 'var(--risk-high)';
  let h = `<div class="ap-card" onclick="window._showPD('${p.id}')">
    <div class="avatar" style="background:${rcBg};color:${rcColor};">${p.name[0]}</div>
    <div class="ap-info">
      <div class="ap-name">${p.name} · ${p.age}岁</div>
      <div class="ap-detail">${d.name} · ${RISK_LABELS[p.riskLevel]} · LSM ${lf.lsm} · AFP ${ll ? ll.afp : '--'}</div>`;
  if (p.alerts) {
    p.alerts.forEach(a => {
      h += `<div style="font-size:11px;color:${a.type === 'danger' ? 'var(--color-danger)' : 'var(--color-warning)'};margin-top:2px;">⚠ ${a.text}</div>`;
    });
  }
  p.medications.forEach(m => {
    if (m.adherence7d < 90) h += `<span class="tag tag-warning" style="margin-right:4px;">💊 ${m.name} ${m.adherence7d}%</span>`;
  });
  h += '</div><span style="color:var(--color-text-tertiary);">›</span></div>';
  return h;
}

function renderUpcomingFUCard(x) {
  const p = x.p, fu = x.fu, days = x.daysUntil;
  const items = (fu.items || []).map(i => i.name || i).slice(0, 2).join(', ');
  let borderColor = 'var(--color-primary)', bgColor = 'var(--color-primary-bg)', textColor = 'var(--color-primary)';
  let badgeHtml = '';
  if (days <= 0) {
    borderColor = 'var(--color-danger)'; bgColor = 'var(--color-danger-bg)'; textColor = 'var(--color-danger)';
    badgeHtml = ' <span class="tag tag-danger">🔴 已到期</span>';
  } else if (days <= 3) {
    borderColor = 'var(--color-danger)'; bgColor = 'var(--color-danger-bg)'; textColor = 'var(--color-danger)';
    badgeHtml = ` <span class="tag tag-danger">🔴 ${days}天</span>`;
  } else if (days <= 7) {
    borderColor = 'var(--color-warning)'; bgColor = 'var(--color-warning-bg)'; textColor = 'var(--color-warning)';
    badgeHtml = ` <span class="tag tag-warning">🟠 ${days}天</span>`;
  }
  return `<div class="ap-card" style="border-left-color:${borderColor};" onclick="window._showPD('${p.id}')">
    <div class="avatar" style="background:${bgColor};color:${textColor};">${p.name[0]}</div>
    <div class="ap-info">
      <div class="ap-name">${p.name}${badgeHtml}</div>
      <div class="ap-detail">${fu.date} · ${fu.type} · ${items}</div>
    </div>
    <button class="btn btn-primary btn-sm" style="flex-shrink:0;" onclick="event.stopPropagation();window._remindFU('${p.id}','${fu.date}')">🔔</button>
  </div>`;
}

function buildConsults() {
  const r = [];
  const syms = getSymptoms();
  Object.keys(syms).forEach(pid => {
    (syms[pid] || []).slice(-3).forEach(s => {
      const daysAgo = Math.floor((new Date() - new Date(s.date)) / 86400000);
      const p = findPatient(pid);
      r.push({ name: p ? p.name : pid, text: '📝 ' + s.text, time: daysAgo === 0 ? '今天' : daysAgo === 1 ? '昨天' : s.date, unread: daysAgo <= 1, pid });
    });
  });
  patients.forEach(p => {
    if (p.alerts) p.alerts.forEach(a => {
      const daysAgo = Math.floor((new Date() - new Date(a.date)) / 86400000);
      if (daysAgo <= 7) r.push({ name: p.name, text: '⚠️ ' + a.text, time: daysAgo === 0 ? '今天' : daysAgo === 1 ? '昨天' : a.date, unread: daysAgo <= 2, pid: p.id });
    });
  });
  r.sort((a, b) => (a.time === '今天' ? 0 : a.time === '昨天' ? 1 : 2) - (b.time === '今天' ? 0 : b.time === '昨天' ? 1 : 2));
  return r.slice(0, 5);
}

function remindFU(pid, date) {
  const p = findPatient(pid);
  if (!p) return;
  const reminds = JSON.parse(localStorage.getItem('ff_reminds') || '[]');
  const today = new Date().toISOString().slice(0, 10);
  reminds.push({ patientId: pid, patientName: p.name, fuDate: date, from: currentDoctor.name, sentDate: today, read: false });
  localStorage.setItem('ff_reminds', JSON.stringify(reminds));
  addNotif('已发送随访提醒', p.name + ' - ' + date, '🔔', pid);
  toast('🔔 已向 ' + p.name + ' 发送提醒');
}

function resetTodos() {
  localStorage.removeItem(SK_TODOS);
  renderPage(currentTab);
  toast('待办已重新生成');
}

// ==================== PATIENTS VIEW ====================
function renderPatients(page) {
  const ptmpl = getPTmpl();
  const templates = getTemplates();

  const filtered = patients.filter(p => {
    if (filterDisease !== 'all' && p.diseaseType !== filterDisease) return false;
    if (filterRisk !== 'all' && p.riskLevel !== filterRisk) return false;
    if (filterSearch) {
      const s = filterSearch.toLowerCase();
      if (!p.name.toLowerCase().includes(s) && !p.id.toLowerCase().includes(s)) return false;
    }
    return true;
  });

  let html = '';

  // Search
  html += `<div class="search-bar"><input id="pSearch" type="text" placeholder="搜索姓名..." value="${filterSearch}"></div>`;

  // Disease filter
  html += '<div class="filter-row" id="dF">';
  html += `<button class="filter-chip${filterDisease === 'all' ? ' active' : ''}" data-type="all">全部</button>`;
  DISEASE_KEYS.forEach(k => {
    html += `<button class="filter-chip${filterDisease === k ? ' active' : ''}" data-type="${k}">${DISEASE_TYPES[k].name}</button>`;
  });
  html += '</div>';

  // Risk filter
  html += '<div class="filter-row" id="rF">';
  html += `<button class="filter-chip${filterRisk === 'all' ? ' active' : ''}" data-risk="all">全部风险</button>`;
  ['low', 'medium', 'high', 'critical'].forEach(k => {
    html += `<button class="filter-chip${filterRisk === k ? ' active' : ''}" data-risk="${k}">${RISK_LABELS[k]}</button>`;
  });
  html += '</div>';

  // Count
  html += `<div style="font-size:12px;color:var(--color-text-tertiary);margin-bottom:8px;">共 ${filtered.length} 人</div>`;

  // Patient cards
  filtered.forEach(p => {
    const assigned = ptmpl[p.id] || [];
    html += renderPatientCard(p, assigned, templates);
  });

  if (filtered.length === 0) {
    html += '<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-text">未找到匹配患者</div></div>';
  }

  html += `<div style="margin-top:16px;"><button class="btn btn-outline btn-sm" onclick="window._resetAll()">🔄 重置数据</button></div>`;

  page.innerHTML = html;

  // Bind events
  setTimeout(() => {
    const searchEl = document.getElementById('pSearch');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        filterSearch = this.value;
        renderPage('patients');
      });
    }
    document.querySelectorAll('#dF .filter-chip').forEach(c => {
      c.onclick = function () { filterDisease = c.dataset.type; renderPage('patients'); };
    });
    document.querySelectorAll('#rF .filter-chip').forEach(c => {
      c.onclick = function () { filterRisk = c.dataset.risk; renderPage('patients'); };
    });
  }, 50);
}

function renderPatientCard(p, assigned, templates) {
  const d = DISEASE_TYPES[p.diseaseType];
  const rk = RISK_LABELS[p.riskLevel];
  const rc = p.riskLevel === 'medium' ? 'rm' : p.riskLevel === 'high' ? 'rh' : p.riskLevel === 'critical' ? 'rc' : 'rl';
  const lf = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  const prev = p.fibroScanHistory[p.fibroScanHistory.length - 2];
  const trend = prev ? (lf.lsm < prev.lsm ? 'down' : lf.lsm > prev.lsm ? 'up' : 'stable') : 'stable';
  const trendIcon = trend === 'down' ? '↓ 改善' : trend === 'up' ? '↑ 恶化' : '→ 稳定';
  const trendClass = trend === 'down' ? 'up' : trend === 'up' ? 'down' : '';

  let h = `<div class="p-card" onclick="window._showPD('${p.id}')">
    <div class="avatar" style="background:var(--risk-${rc}-bg);color:var(--risk-${rc});">${p.name[0]}</div>
    <div class="p-content">
      <div class="p-name">${p.name}${p.updatedAt && (new Date() - new Date(p.updatedAt)) < 86400000 ? ' <span class="tag tag-info">🕐</span>' : ''}</div>
      <div class="p-meta">
        <span>${p.age}岁·${p.gender === 'male' ? '男' : '女'}</span>
        <span class="tag tag-risk-${p.riskLevel}">${rk}</span>
        <span class="tag tag-primary">${d.name}</span>
        ${assigned.length > 0 ? ` <span class="tag tag-success">📋${assigned.length}</span>` : ''}
      </div>`;
  if (p.updatedAt) h += `<div style="font-size:10px;color:var(--color-text-tertiary);">📝 ${fmtDt(p.updatedAt)}</div>`;
  h += `<div class="p-stats">
    <div class="p-stat"><div class="p-stat-val">${lf.lsm}<span style="font-size:10px;">kPa</span></div><div class="p-stat-lbl">LSM</div></div>
    <div class="p-stat"><div class="p-stat-val">${p.labResults[0] ? p.labResults[0].alt : '--'}<span style="font-size:10px;">U/L</span></div><div class="p-stat-lbl">ALT</div></div>
    <div class="p-stat"><div class="p-stat-val mini-trend ${trendClass}">${trendIcon}</div><div class="p-stat-lbl">趋势</div></div>
  </div></div><span style="color:var(--color-text-tertiary);">›</span></div>`;
  return h;
}

// ==================== FOLLOW-UP MANAGEMENT ====================
function renderFollowUpMgmt(page) {
  // Upcoming tasks
  const up = [];
  patients.forEach(p => {
    p.followUpPlan.filter(f => f.status === 'upcoming').forEach(f => { up.push({ p, fu: f }); });
  });
  up.sort((a, b) => new Date(a.fu.date) - new Date(b.fu.date));

  // Lost patients (>90 days)
  const lost = patients.filter(p => {
    const last = p.followUpHistory[0];
    if (!last) return true;
    return (new Date() - new Date(last.date)) / 86400000 > 90;
  });

  const compRate = patients.length > 0
    ? Math.round(patients.reduce((s, p) => s + (p.followUpHistory.length > 0 ? 100 : 0), 0) / patients.length)
    : 0;

  let html = '';
  html += `<div class="stats-row">
    <div class="stat-card"><div class="stat-val" style="color:var(--color-primary);">${up.length}</div><div class="stat-lbl">待随访</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--color-secondary);">${compRate}%</div><div class="stat-lbl">完成率</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--color-warning);">${lost.length}</div><div class="stat-lbl">失访</div></div>
  </div>`;

  // Task queue
  html += '<div class="section-header"><div class="section-title">📅 随访队列</div></div>';
  if (up.length > 0) {
    const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    up.forEach(x => {
      const p = x.p, fu = x.fu;
      const dt = new Date(fu.date);
      html += `<div class="fu-task" onclick="window._showPD('${p.id}')">
        <div class="fu-date"><div class="fu-day">${dt.getDate()}</div><div class="fu-month">${monthNames[dt.getMonth()]}</div></div>
        <div class="fu-info">
          <div class="fu-name">${p.name}</div>
          <div class="fu-type">${DISEASE_TYPES[p.diseaseType].name} · ${RISK_LABELS[p.riskLevel]} · ${fu.type}</div>
        </div>
        <div class="fu-actions">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();window._markFU('${p.id}','${fu.date}')">完成</button>
        </div>
      </div>`;
    });
  } else {
    html += '<div class="empty-state"><div class="empty-text">暂无待办 ✅</div></div>';
  }

  // Lost patients
  if (lost.length > 0) {
    html += '<div class="section-header" style="margin-top:var(--space-lg);"><div class="section-title">🔍 失访（>90天）</div></div>';
    lost.forEach(p => {
      const last = p.followUpHistory[0];
      const daysSince = last ? Math.floor((new Date() - new Date(last.date)) / 86400000) : '?';
      html += `<div class="lost-card">
        <div class="lost-info">
          <div class="lost-name">${p.name} · ${DISEASE_TYPES[p.diseaseType].name}</div>
          <div class="lost-last">上次：${last ? last.date : '无'} · 已${daysSince}天</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();window._remindFU('${p.id}','')">🔔 召回</button>
      </div>`;
    });
  }

  page.innerHTML = html;
}

// ==================== PATIENT DETAIL ====================
function showPatientDetail(pid) {
  refresh();
  const p = findPatient(pid);
  if (!p) return;
  const d = DISEASE_TYPES[p.diseaseType];
  const rk = RISK_LABELS[p.riskLevel];
  const rc = p.riskLevel === 'medium' ? 'rm' : p.riskLevel === 'high' ? 'rh' : p.riskLevel === 'critical' ? 'rc' : 'rl';
  const lf = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  const ll = p.labResults[0];
  const maxLSM = Math.max(...p.fibroScanHistory.map(x => x.lsm));
  const syms = getSymptoms();
  const pSym = syms[p.id] || [];
  const notes = JSON.parse(localStorage.getItem(SK_NOTES) || '{}');
  const pNotes = notes[p.id] || [];
  const ptmpl = getPTmpl();
  const assigned = ptmpl[p.id] || [];
  const templates = getTemplates();

  let html = '<div class="sheet-handle"></div>';

  // Patient header
  html += `<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
    <div class="avatar avatar-lg" style="background:var(--risk-${rc}-bg);color:var(--risk-${rc});">${p.name[0]}</div>
    <div>
      <div style="font-size:18px;font-weight:700;">${p.name}</div>
      <div style="font-size:13px;color:var(--color-text-secondary);">${p.id} · ${p.age}岁 · ${p.gender === 'male' ? '男' : '女'}</div>
      <div style="margin-top:4px;display:flex;gap:4px;">
        <span class="tag tag-primary">${d.name}</span>
        <span class="tag tag-risk-${p.riskLevel}">${rk}</span>
        <span class="tag tag-info">aMAP ${p.aMAPScore}</span>
        ${assigned.length > 0 ? `<span class="tag tag-success">📋${assigned.length}模板</span>` : ''}
      </div>
      ${p.updatedAt ? `<div style="margin-top:4px;font-size:11px;color:var(--color-primary);">📝 更新：${fmtDt(p.updatedAt)}</div>` : ''}
    </div>
  </div>`;

  // FuRui branding
  html += `<div style="background:linear-gradient(135deg,#1A2332,#2D3748);color:#fff;border-radius:var(--radius-md);padding:var(--space-md);margin-bottom:var(--space-md);">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
      <span style="font-weight:700;">福瑞医科</span>
      <span style="font-size:10px;opacity:.6;">FibroScan® · 复方鳖甲软肝片 · 互联网医院</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div style="font-size:10px;opacity:.8;"><b>LSM</b> ${lf.lsm} kPa · <b>ALT</b> ${ll ? ll.alt : '--'} U/L · ${d.name} · ${rk}</div>
      <div style="font-size:10px;opacity:.8;"><b>eCHAT</b> 爱肝一生智能随访 · FibroScan无创检测 · 软肝片抗纤维化</div>
    </div>
  </div>`;

  // AI Plan Generator
  html += `<div class="detail-block">
    <div class="detail-block-title">🤖 AI 随访方案</div>
    <div style="display:flex;gap:8px;margin-bottom:8px;">
      <button class="btn btn-primary btn-sm" onclick="window._generateAIPlan('${p.id}')">🧠 智能生成随访方案</button>
      <button class="btn btn-outline btn-sm" onclick="window._assessPlan('${p.id}')">🔍 评估现有方案</button>
    </div>
    <div id="aiPlanResult"></div>
  </div>`;

  // === AI RISK PREDICTION PANEL ===
  if (typeof PredictEngine !== 'undefined' && PredictEngine.ComprehensiveProfile) {
    var prof = PredictEngine.ComprehensiveProfile(p);
    var amap = prof.aMAP, fib4 = prof.FIB4, traj = prof.lsmTrajectory;
    var decomp = prof.decompensation, medResp = prof.medicationResponse;
    var interv = prof.intervention;
    var urgencyClr = interv.urgency === "critical" ? "#C62828" : interv.urgency === "high" ? "#F57C00" : "#007F8C";
    html += "<div class=\"detail-block\">";
    html += "<div class=\"detail-block-title\">🧬 AI 预测引擎 · 临床决策支持</div>";
    // Risk scores row
    html += "<div style=\"display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px;\">";
    var ac = amap.value < 50 ? "#2E7D32" : amap.value < 60 ? "#F57C00" : "#C62828";
    html += "<div style=\"background:var(--color-bg);border-radius:8px;padding:12px;text-align:center;\"><div style=\"font-size:24px;font-weight:800;color:"+ac+"\">"+amap.value+"</div><div style=\"font-size:11px;color:var(--color-text-tertiary);\">aMAP 肝癌风险</div><div style=\"font-size:10px;color:var(--color-text-secondary);\">"+amap.level+"</div></div>";
    var fc = fib4.risk === "low" ? "#2E7D32" : fib4.risk === "medium" ? "#F57C00" : "#C62828";
    html += "<div style=\"background:var(--color-bg);border-radius:8px;padding:12px;text-align:center;\"><div style=\"font-size:24px;font-weight:800;color:"+fc+"\">"+fib4.value.toFixed(1)+"</div><div style=\"font-size:11px;color:var(--color-text-tertiary);\">FIB-4 纤维化</div><div style=\"font-size:10px;color:var(--color-text-secondary);\">"+fib4.level+"</div></div>";
    var dc = decomp.level === "high" ? "#C62828" : decomp.level === "medium" ? "#F57C00" : "#2E7D32";
    html += "<div style=\"background:var(--color-bg);border-radius:8px;padding:12px;text-align:center;\"><div style=\"font-size:24px;font-weight:800;color:"+dc+"\">"+decomp.riskPct+"%</div><div style=\"font-size:11px;color:var(--color-text-tertiary);\">失代偿风险</div><div style=\"font-size:10px;color:var(--color-text-secondary);\">LSM "+decomp.factors.lsm+" · PLT "+decomp.factors.plt+"</div></div>";
    html += "</div>";
    // Treatment trajectory
    if (traj) {
      html += "<div style=\"background:var(--color-info-bg);border-radius:8px;padding:12px;margin-bottom:8px;\">";
      html += "<div style=\"font-weight:600;margin-bottom:4px;\">📈 LSM 治疗轨迹</div>";
      html += "<div style=\"font-size:13px;color:var(--color-text-secondary);\">初始 "+traj.initialLSM+" → 当前 "+traj.currentLSM+" kPa · 速率 "+traj.rate.toFixed(2)+" kPa/月";
      if (traj.hasAntiviral) html += " · 抗病毒✅";
      if (traj.hasAntiFibrotic) html += " · 抗纤维化✅";
      html += "</div>";
      if (traj.projectedDate) {
        html += "<div style=\"font-size:12px;color:var(--color-primary);margin-top:4px;\">🎯 预计 <b>"+traj.projectedDate+"</b> 达到治疗目标 (LSM&lt;"+traj.target+" kPa)</div>";
      }
      if (traj.trend === "worsening") {
        html += "<div style=\"font-size:12px;color:var(--color-danger);margin-top:4px;\">⚠️ LSM 呈上升趋势，建议强化抗纤维化治疗</div>";
      }
      html += "</div>";
    }
    // Medication response
    if (medResp) {
      var mrc = medResp.score >= 80 ? "#2E7D32" : medResp.score >= 60 ? "#F57C00" : "#C62828";
      html += "<div style=\"background:var(--color-bg);border-radius:8px;padding:12px;margin-bottom:8px;\">";
      html += "<div style=\"font-weight:600;margin-bottom:4px;\">💊 用药响应评估</div>";
      html += "<div style=\"font-size:13px;color:var(--color-text-secondary);\">响应指数 <b style=\"color:"+mrc+"\">"+medResp.score+"/100</b> · 近7日依从 "+medResp.avgAdh+"%";
      if (!medResp.lsmImproved) html += " · ⚠️ LSM 未改善";
      if (!medResp.hasBoth) html += " · 建议联合抗纤维化";
      html += "</div></div>";
    }
    // Optimal intervention window
    html += "<div style=\"background:linear-gradient(135deg,"+(interv.urgency==="critical"?"#FFF5F5":interv.urgency==="high"?"#FFF8E1":"#F0FAF8")+",#fff);border:1px solid "+urgencyClr+";border-radius:8px;padding:12px;\">";
    html += "<div style=\"font-weight:700;color:"+urgencyClr+";margin-bottom:4px;\">🎯 最佳介入窗口："+(interv.urgency==="critical"?"🚨 紧急":interv.urgency==="high"?"⚠️ 优先":"✅ 常规")+"</div>";
    html += "<div style=\"font-size:13px;color:var(--color-text-secondary);\">"+interv.message+" · 当前阶段 <b>"+interv.stage+"</b></div>";
    html += "<div style=\"font-size:12px;color:var(--color-text-primary);margin-top:6px;white-space:pre-line;line-height:1.6;\">"+interv.recommendedAction+"</div>";
    html += "</div></div>";
  }

  // Templates
  html += `<div class="detail-block">
    <div class="detail-block-title">📋 随访模板</div>`;
  if (assigned.length > 0) {
    html += `<div style="margin-bottom:8px;">已分配 ${assigned.length} 个：</div>`;
    assigned.forEach(tid => {
      const tmpl = templates.find(t => t.id === tid);
      if (tmpl) {
        html += `<div style="display:flex;align-items:center;gap:8px;padding:4px 0;font-size:var(--font-size-sm);">
          <span>${tmpl.icon}</span><b>${tmpl.name}</b>
          <span style="color:var(--color-text-tertiary);font-size:10px;">(${DISEASE_TYPES[tmpl.diseaseType].name})</span>
          <button class="btn btn-sm" style="color:var(--color-danger);margin-left:auto;background:none;" onclick="window._removePTmpl('${p.id}','${tid}')">移除</button>
        </div>`;
      }
    });
    html += `<button class="btn btn-primary btn-sm" onclick="window._applyTemplates('${p.id}')">🔄 按模板生成随访</button>`;
  } else {
    html += '<div style="font-size:var(--font-size-sm);color:var(--color-text-tertiary);margin-bottom:8px;">未分配模板</div>';
  }
  html += `<button class="btn btn-outline btn-sm" onclick="window._showAssignT('${p.id}')">+ 分配模板</button></div>`;

  // Lab results
  html += `<div class="detail-block"><div class="detail-block-title">🩸 检查报告 (${p.labResults.length}条)</div>`;
  p.labResults.forEach(l => {
    html += `<div class="detail-row"><span class="detail-label">${l.date}</span><span class="detail-val">ALT ${l.alt} · AST ${l.ast}${l.afp !== undefined ? ' · AFP ' + l.afp : ''}${l.hbvDna !== undefined ? ' · DNA ' + l.hbvDna : l.hcvRna !== undefined ? ' · RNA ' + l.hcvRna : ''}</span></div>`;
  });
  html += '</div>';

  // FibroScan
  html += `<div class="detail-block"><div class="detail-block-title">📡 FibroScan (${p.fibroScanHistory.length}次)</div>`;
  html += '<div class="trend-mini">';
  p.fibroScanHistory.forEach((f, i) => {
    const hh = Math.max(4, (f.lsm / maxLSM) * 36);
    html += `<div class="trend-bar" style="height:${hh}px;background:${i === p.fibroScanHistory.length - 1 ? 'var(--color-primary)' : 'var(--color-primary-light)'};opacity:${i === p.fibroScanHistory.length - 1 ? 1 : 0.5};" title="${f.date}: ${f.lsm} kPa"></div>`;
  });
  html += '</div>';
  p.fibroScanHistory.slice().reverse().forEach(f => {
    html += `<div class="detail-row"><span class="detail-label">${f.date}</span><span class="detail-val">LSM ${f.lsm} kPa · CAP ${f.cap} dB/m</span></div>`;
  });
  html += '</div>';

  // Medications
  html += `<div class="detail-block"><div class="detail-block-title">💊 用药</div>`;
  p.medications.forEach(m => {
    html += `<div class="detail-row"><span class="detail-label">${m.name}</span><span class="detail-val">${m.dosage} · ${m.frequency} · 依从${m.adherence30d}%</span></div>`;
  });
  html += '</div>';

  // Follow-up records
  html += `<div class="detail-block"><div class="detail-block-title">📋 随访记录</div>`;
  const allFU = [...p.followUpHistory, ...p.followUpPlan].sort((a, b) => new Date(b.date) - new Date(a.date));
  allFU.forEach(f => {
    const statusLabel = f.status === 'completed' ? '已完成' : f.status === 'upcoming' ? '进行中' : '待办';
    const tc = f.status === 'completed' ? 'tag-success' : f.status === 'upcoming' ? 'tag-warning' : 'tag-info';
    html += `<div style="display:flex;gap:8px;align-items:center;padding:4px 0;font-size:var(--font-size-sm);border-bottom:1px solid var(--color-border-light);">
      <span style="font-weight:500;color:var(--color-text-secondary);white-space:nowrap;">${f.date}</span>
      <span class="tag ${tc}">${statusLabel}</span>
      <span>${f.items ? f.items.map(i => i.name || i).join('、') : ''}</span>
      ${f.status === 'upcoming' ? `<button class="btn btn-primary btn-sm" onclick="window._markFU('${p.id}','${f.date}')">✅</button>` : ''}
    </div>`;
  });
  html += '</div>';

  // Notes
  html += `<div class="detail-block"><div class="detail-block-title">🗒️ 医生备注</div>`;
  pNotes.slice().reverse().forEach(n => {
    html += `<div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);padding:4px 0;border-bottom:1px solid var(--color-border-light);"><span style="color:var(--color-text-tertiary);">${n.date}</span> — ${n.text}</div>`;
  });
  html += `<div style="display:flex;gap:4px;"><textarea class="note-input" id="noteInput" placeholder="记录随访发现...（支持语音）"></textarea></div>`;
  html += `<div style="display:flex;gap:4px;">
    <button class="voice-btn" id="voiceBtnNote" onclick="window._startVoice('noteInput','voiceBtnNote')" title="语音录入">🎤</button>
    <button class="btn btn-primary btn-sm" style="flex:1;" onclick="window._saveNote('${p.id}')">💾 保存备注</button>
  </div></div>`;

  // Action buttons
  html += `<div style="display:flex;gap:8px;margin-top:16px;">
    <button class="btn btn-primary btn-block" onclick="window._closeModal()">💬 消息</button>
    <button class="btn btn-outline btn-block" onclick="window._remindFU('${p.id}','')">🔔 提醒</button>
  </div>`;

  modalContent.innerHTML = html;
  modal.style.display = 'flex';
}

// ==================== AI PLAN GENERATION ====================
function generateAIPlan(pid) {
  const p = findPatient(pid);
  if (!p) return;
  const d = DISEASE_TYPES[p.diseaseType];
  const ll = p.labResults[0];
  const lf = p.fibroScanHistory[p.fibroScanHistory.length - 1];
  let tmpl = getTemplates().find(t => t.diseaseType === p.diseaseType);
  if (!tmpl) tmpl = PREBUILT_TEMPLATES.find(t => t.diseaseType === p.diseaseType);

  let schedules = [];
  if (tmpl && tmpl.schedules) {
    schedules = tmpl.schedules.map(s => ({ interval: s.interval, unit: s.unit, label: s.label, items: s.items.split('、').map(i => i.trim()) }));
  } else {
    schedules = [{ interval: 3, unit: 'months', label: '季度复查', items: ['肝功能', '线上复诊'] }, { interval: 6, unit: 'months', label: '半年检查', items: ['肝功能', 'FibroScan', '线上复诊'] }];
  }

  // Risk adjustment
  if (p.riskLevel === 'critical') {
    schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.max(1, Math.floor(s.interval / 2)); });
  } else if (p.riskLevel === 'high') {
    schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.max(2, Math.floor(s.interval * 0.7)); });
  } else if (p.riskLevel === 'low') {
    schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.min(12, Math.floor(s.interval * 1.3)); });
  }

  // Lab-driven items
  if (ll && ll.alt > 50) { schedules[0].interval = Math.max(1, schedules[0].interval - 1); schedules[0].items.push('ALT密切监测'); }

  // Medication-driven items
  p.medications.forEach(m => {
    if (m.name.includes('替诺福韦') && !schedules[0].items.includes('肾功能')) schedules[0].items.push('肾功能（TDF）');
    if (m.name.includes('仑伐替尼') && !schedules[0].items.includes('血压')) schedules[0].items.push('血压监测（靶向药）');
    if (m.name.includes('螺内酯') && !schedules[0].items.includes('血钾')) schedules[0].items.push('血钾（利尿剂）');
  });

  const lsmImproving = lf.lsm < p.fibroScanHistory[0].lsm;

  let h = `<div class="auto-fill-preview">
    <div class="af-title">🧠 AI 建议随访方案（基于${d.name}·${RISK_LABELS[p.riskLevel]}·LSM ${lf.lsm} kPa${ll ? '·ALT ' + ll.alt : ''}）</div>
    <div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);margin-bottom:8px;">
      ${lsmImproving ? '📉 LSM改善中，维持治疗节奏' : 'LSM稳定/升高，建议规律随访'}
      · ${p.riskLevel === 'critical' ? '⚠️ 极高风险，强化随访频率' : ''}
    </div>`;
  schedules.forEach(s => {
    h += `<div style="font-size:var(--font-size-sm);padding:4px 0;">
      <b>每${s.interval}${s.unit === 'months' ? '个月' : s.unit === 'weeks' ? '周' : '天'}</b>
      — ${s.label}：${s.items.join('、')}
    </div>`;
  });
  h += `<div style="margin-top:8px;display:flex;gap:4px;">
    <button class="btn btn-primary btn-sm" onclick="window._applyAIPlan('${pid}')">✅ 确认采用此方案</button>
  </div></div>`;

  document.getElementById('aiPlanResult').innerHTML = h;
}

function applyAIPlan(pid) {
  const p = findPatient(pid);
  if (!p) return;
  let tmpl = getTemplates().find(t => t.diseaseType === p.diseaseType);
  if (!tmpl) tmpl = PREBUILT_TEMPLATES.find(t => t.diseaseType === p.diseaseType);
  let schedules = [];
  if (tmpl && tmpl.schedules) schedules = JSON.parse(JSON.stringify(tmpl.schedules));

  if (p.riskLevel === 'critical') schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.max(1, Math.floor(s.interval / 2)); });
  else if (p.riskLevel === 'high') schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.max(2, Math.floor(s.interval * 0.7)); });
  else if (p.riskLevel === 'low') schedules.forEach(s => { if (s.unit === 'months') s.interval = Math.min(12, Math.floor(s.interval * 1.3)); });

  p.followUpPlan = [];
  const today = new Date();
  schedules.forEach(sch => {
    const d = new Date(today);
    const items = (typeof sch.items === 'string' ? sch.items.split('、') : sch.items).map(n => ({ name: (typeof n === 'string' ? n.trim() : n.name), done: false }));
    const intv = sch.interval, unit = sch.unit || 'months';
    if (unit === 'months') d.setMonth(d.getMonth() + intv);
    else if (unit === 'weeks') d.setDate(d.getDate() + intv * 7);
    else d.setDate(d.getDate() + intv * 30);
    p.followUpPlan.push({ date: d.toISOString().slice(0, 10), type: sch.label, status: 'upcoming', items });
  });
  p.followUpPlan.sort((a, b) => new Date(a.date) - new Date(b.date));
  p.updatedAt = new Date().toISOString();
  persist();
  assessPlan(pid);
  toast('✅ AI方案已应用，共' + p.followUpPlan.length + '个随访节点');
}

function assessPlan(pid) {
  const p = findPatient(pid);
  if (!p) return;
  let tmpl = getTemplates().find(t => t.diseaseType === p.diseaseType);
  if (!tmpl) tmpl = PREBUILT_TEMPLATES.find(t => t.diseaseType === p.diseaseType);
  const findings = [];
  let score = 100;

  const upcoming = p.followUpPlan.filter(f => f.status === 'upcoming');
  if (upcoming.length === 0) {
    findings.push({ type: 'bad', text: '⚠️ 未找到待执行的随访计划！请立即为患者制定随访方案。' });
    score -= 50;
  } else {
    const firstDate = new Date(upcoming[0].date);
    const today = new Date();
    const daysUntil = Math.ceil((firstDate - today) / 86400000);

    if (p.riskLevel === 'critical' && daysUntil > 30) {
      findings.push({ type: 'bad', text: `⚠️ 极高风险患者首次随访在${daysUntil}天后，建议≤30天` });
      score -= 20;
    } else if (p.riskLevel === 'high' && daysUntil > 90) {
      findings.push({ type: 'bad', text: `⚠️ 高风险患者首次随访在${daysUntil}天后，建议≤90天` });
      score -= 15;
    }

    const allItems = upcoming.map(f => (f.items || []).map(i => i.name || i)).flat();
    if (p.riskLevel === 'critical' || p.riskLevel === 'high') {
      if (allItems.indexOf('AFP') === -1) { findings.push({ type: 'bad', text: '❌ 缺少AFP检查' }); score -= 25; }
      if (p.diseaseType === 'hccPost' && allItems.indexOf('异常凝血酶原') === -1 && allItems.join().indexOf('DCP') === -1) {
        findings.push({ type: 'bad', text: '❌ 肝癌术后患者缺少异常凝血酶原(DCP)检测' });
        score -= 25;
      }
    }
    if (p.diseaseType === 'cirrhosis' && allItems.indexOf('B超') === -1) {
      findings.push({ type: 'bad', text: '❌ 肝硬化患者缺少B超/影像学检查' });
      score -= 20;
    }
  }

  const cls = score >= 80 ? 'good' : score >= 50 ? 'warn' : 'bad';
  let h = `<div class="assess-card ${cls}">
    <div class="assess-title">🔍 方案评估 · 得分 ${score}/100</div>`;
  findings.forEach(f => {
    h += `<div class="assess-item">${f.type === 'bad' ? '❌' : f.type === 'warn' ? '⚠️' : '💡'} ${f.text}</div>`;
  });
  if (findings.length === 0) h += '<div class="assess-item">✅ 方案合理，无需调整</div>';
  h += '</div>';

  const resultEl = document.getElementById('aiPlanResult');
  if (resultEl) resultEl.innerHTML = (resultEl.innerHTML || '') + h;
}

// ==================== TEMPLATES ====================
function showAssignTemplates(pid) {
  const templates = getTemplates();
  const ptmpl = getPTmpl();
  const assigned = ptmpl[pid] || [];
  const p = findPatient(pid);

  let h = '<div class="sheet-handle"></div>';
  h += '<div class="section-title">📋 分配随访模板</div>';
  h += `<div style="font-size:var(--font-size-sm);color:var(--color-text-secondary);margin-bottom:12px;">为 ${p ? p.name : pid} 选择随访模板</div>`;

  templates.forEach(t => {
    const isAssigned = assigned.includes(t.id);
    h += `<div class="tmpl-card${isAssigned ? ' success' : ''}" onclick="window._toggleTemplate('${pid}','${t.id}')">
      <div class="tmpl-header">
        <div class="tmpl-name">${t.icon} ${t.name}</div>
        <span class="tag ${isAssigned ? 'tag-success' : 'tag-primary'}">${isAssigned ? '已分配' : '可选'}</span>
      </div>
      <div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);">${t.desc}</div>
    </div>`;
  });

  h += '<button class="btn btn-primary btn-block" style="margin-top:12px;" onclick="document.getElementById(\'modal2\').style.display=\'none\'">完成</button>';

  modalContent2.innerHTML = h;
  modal2.style.display = 'flex';
}

function toggleTemplate(pid, tid) {
  const ptmpl = getPTmpl();
  if (!ptmpl[pid]) ptmpl[pid] = [];
  const idx = ptmpl[pid].indexOf(tid);
  if (idx >= 0) ptmpl[pid].splice(idx, 1);
  else ptmpl[pid].push(tid);
  savePTmpl(ptmpl);
  showAssignTemplates(pid);
}

function removePTmpl(pid, tid) {
  const ptmpl = getPTmpl();
  if (!ptmpl[pid]) return;
  ptmpl[pid] = ptmpl[pid].filter(x => x !== tid);
  savePTmpl(ptmpl);
  showPatientDetail(pid);
  toast('已移除模板');
}

function applyTemplates(pid) {
  const p = findPatient(pid);
  if (!p) return;
  const ptmpl = getPTmpl();
  const assigned = ptmpl[pid] || [];
  const templates = getTemplates();

  p.followUpPlan = [];
  const today = new Date();
  assigned.forEach(tid => {
    const tmpl = templates.find(t => t.id === tid);
    if (!tmpl || !tmpl.schedules) return;
    tmpl.schedules.forEach(sch => {
      const d = new Date(today);
      const items = sch.items.split('、').map(n => ({ name: n.trim(), done: false }));
      const intv = sch.interval, unit = sch.unit || 'months';
      if (unit === 'months') d.setMonth(d.getMonth() + intv);
      else if (unit === 'weeks') d.setDate(d.getDate() + intv * 7);
      p.followUpPlan.push({ date: d.toISOString().slice(0, 10), type: sch.label, status: 'upcoming', items });
    });
  });
  p.followUpPlan.sort((a, b) => new Date(a.date) - new Date(b.date));
  p.updatedAt = new Date().toISOString();
  persist();
  showPatientDetail(pid);
  toast('✅ 已按模板生成随访计划');
}

// ==================== VOICE ====================
let voiceRec = null;
function startVoice(inputId, btnId) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('请使用Chrome浏览器以支持语音输入');
  if (voiceRec) { voiceRec.stop(); voiceRec = null; }
  voiceRec = new SR();
  voiceRec.lang = 'zh-CN';
  voiceRec.interimResults = false;
  const btn = document.getElementById(btnId);
  if (btn) { btn.classList.add('recording'); btn.textContent = '🔴'; }
  voiceRec.onresult = function (e) {
    const txt = e.results[0][0].transcript;
    const inp = document.getElementById(inputId);
    if (inp) inp.value = inp.value + (inp.value ? ' ' : '') + txt;
  };
  voiceRec.onerror = voiceRec.onend = function () {
    if (btn) { btn.classList.remove('recording'); btn.textContent = '🎤'; }
    voiceRec = null;
  };
  voiceRec.start();
  toast('🎤 正在聆听...');
}

function saveNote(pid) {
  const inp = document.getElementById('noteInput');
  if (!inp || !inp.value.trim()) return toast('请输入备注');
  const notes = JSON.parse(localStorage.getItem(SK_NOTES) || '{}');
  if (!notes[pid]) notes[pid] = [];
  notes[pid].push({ date: new Date().toISOString().slice(0, 10), text: inp.value.trim() });
  localStorage.setItem(SK_NOTES, JSON.stringify(notes));
  inp.value = '';
  showPatientDetail(pid);
  toast('✅ 已保存备注');
}

// ==================== MARK FU COMPLETE ====================
function markFUComplete(pid, date) {
  const p = findPatient(pid);
  if (!p) return;
  const plan = p.followUpPlan.find(f => f.date === date);
  if (plan) {
    plan.status = 'completed';
    plan.completion = 100;
    plan.items.forEach(i => i.done = true);
    p.followUpHistory.push({ date, type: plan.type, status: 'completed', completion: 100 });
    p.followUpPlan = p.followUpPlan.filter(f => f.date !== date);
  }
  p.updatedAt = new Date().toISOString();
  persist();
  renderPage(currentTab);
  toast('✅ 随访已标记完成');
}

// ==================== ME ====================
function renderMyProfile(page) {
  const doc = currentDoctor;
  const todayFUs = patients.reduce((s, p) => s + p.followUpPlan.filter(f => f.status === 'upcoming').length, 0);
  const alertCount = patients.filter(p => (p.alerts && p.alerts.length > 0) || p.riskLevel === 'critical').length;

  let html = '';
  html += `<div class="pf-card">
    <div class="pf-avatar">${doc.avatar}</div>
    <div class="pf-name">${doc.name}</div>
    <div style="font-size:var(--font-size-sm);color:var(--color-text-secondary);margin-top:4px;">${doc.title} · ${doc.dept}</div>
    <div class="pf-stats">
      <div><div class="pf-stat-v">${doc.patients}</div><div class="pf-stat-l">管理患者</div></div>
      <div><div class="pf-stat-v">${todayFUs}</div><div class="pf-stat-l">待随访</div></div>
      <div><div class="pf-stat-v" style="color:var(--color-warning);">${alertCount}</div><div class="pf-stat-l">预警</div></div>
    </div>
  </div>`;

  html += `<div class="setting-item" onclick="toast('AI辅助设置将在正式版开放')">
    <div class="setting-icon">🤖</div><div class="setting-content"><div class="setting-title">AI 辅助设置</div><div class="setting-sub">配置AI随访建议、预警规则</div></div><span class="setting-arrow">›</span>
  </div>`;
  html += `<div class="setting-item" onclick="toast('团队管理将在正式版开放')">
    <div class="setting-icon">👥</div><div class="setting-content"><div class="setting-title">团队管理</div><div class="setting-sub">管理医疗团队成员</div></div><span class="setting-arrow">›</span>
  </div>`;
  html += `<div class="setting-item" onclick="window._showTemplateMgr()">
    <div class="setting-icon">📝</div><div class="setting-content"><div class="setting-title">随访模板管理</div><div class="setting-sub">管理随访计划和检查模板</div></div><span class="setting-arrow">›</span>
  </div>`;
  html += `<div class="setting-item" onclick="toast('通知设置将在正式版开放')">
    <div class="setting-icon">🔔</div><div class="setting-content"><div class="setting-title">通知设置</div><div class="setting-sub">预警通知、消息提醒</div></div><span class="setting-arrow">›</span>
  </div>`;

  html += `<div style="margin-top:16px;text-align:center;">
    <button class="btn btn-outline btn-sm" onclick="window._resetAll()">🔄 重置全部数据</button>
  </div>`;

  page.innerHTML = html;
}

function showTemplateManager() {
  const templates = getTemplates();
  let h = '<div class="sheet-handle"></div>';
  h += '<div class="section-title">📝 随访模板管理</div>';
  h += '<div style="font-size:var(--font-size-sm);color:var(--color-text-secondary);margin-bottom:12px;">共 ' + templates.length + ' 个模板（含 ' + templates.filter(t => t.isBuiltin).length + ' 个内置模板）</div>';

  templates.forEach(t => {
    h += `<div class="tmpl-card${t.isBuiltin ? ' success' : ''}">
      <div class="tmpl-header">
        <div class="tmpl-name">${t.icon} ${t.name}</div>
        <span class="tag ${t.isBuiltin ? 'tag-success' : 'tag-info'}">${t.isBuiltin ? '内置' : '自定义'}</span>
      </div>
      <div style="font-size:var(--font-size-xs);color:var(--color-text-secondary);">${t.desc}</div>
      <div style="font-size:11px;color:var(--color-text-tertiary);margin-top:4px;">${DISEASE_TYPES[t.diseaseType]?.name || ''}</div>
    </div>`;
  });

  h += '<button class="btn btn-primary btn-block" style="margin-top:12px;" onclick="document.getElementById(\'modal2\').style.display=\'none\'">关闭</button>';

  modalContent2.innerHTML = h;
  modal2.style.display = 'flex';
}

// ==================== RESET ====================
function resetAll() {
  if (confirm('确认重置所有数据？此操作不可撤销。')) {
    ['ff_patients', 'ff_symptoms', 'ff_doctor_notes', 'ff_doc_todos', 'ff_doc_notifs', 'ff_templates', 'ff_patient_templates', 'ff_current_user', 'ff_ai_chat', 'ff_ai_chat_fab', 'ff_reminds'].forEach(k => localStorage.removeItem(k));
    refresh();
    ensureTemplates();
    renderPage(currentTab);
    toast('✅ 已重置');
  }
}

function closeModal() {
  modal.style.display = 'none';
}

// ==================== GLOBAL EXPORTS ====================
window._showPD = (pid) => showPatientDetail(pid);
window._closeModal = () => closeModal();
window._toggleTodo = (id) => toggleTodo(id);
window._deleteTodo = (id) => deleteTodo(id);
window._addTodo = () => addTodo();
window._resetTodos = () => resetTodos();
window._markAllRead = () => markAllRead();
window._markRead = (id) => markRead(id);
window._renderNotifs = () => renderNotifs();
window._remindFU = (pid, date) => remindFU(pid, date);
window._markFU = (pid, date) => markFUComplete(pid, date);
window._generateAIPlan = (pid) => generateAIPlan(pid);
window._applyAIPlan = (pid) => applyAIPlan(pid);
window._assessPlan = (pid) => assessPlan(pid);
window._showAssignT = (pid) => showAssignTemplates(pid);
window._toggleTemplate = (pid, tid) => toggleTemplate(pid, tid);
window._removePTmpl = (pid, tid) => removePTmpl(pid, tid);
window._applyTemplates = (pid) => applyTemplates(pid);
window._startVoice = (inputId, btnId) => startVoice(inputId, btnId);
window._saveNote = (pid) => saveNote(pid);
window._showTemplateMgr = () => showTemplateManager();
window._resetAll = () => resetAll();

// ==================== INIT ====================
(function () {
  ensureTemplates();

  document.querySelectorAll('.tab-item').forEach(b => {
    b.addEventListener('click', () => {
      const tab = b.dataset.tab;
      if (tab === currentTab) return;
      currentTab = tab;
      document.querySelectorAll('.tab-item').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      renderPage(tab);
    });
  });

  document.getElementById('btnNotif').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleNotifs();
  });

  document.addEventListener('click', (e) => {
    const p = document.getElementById('notifPanel');
    if (p && p.style.display === 'block' && !p.contains(e.target) && e.target !== document.getElementById('btnNotif')) {
      p.style.display = 'none';
    }
  });

  modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  modal2.addEventListener('click', (e) => { if (e.target === modal2) modal2.style.display = 'none'; });

  renderPage('workbench');
})();
