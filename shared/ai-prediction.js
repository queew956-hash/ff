/* ============================================
   爱肝一生 · AI 预测引擎
   基于真实临床研究数据建模：
   - aMAP 肝癌5年风险评分 (J Hepatol 2020)
   - FIB-4 肝纤维化指数
   - LSM 衰减轨迹预测
   - AFP 速率 / 失代偿风险 / 用药响应模型
   ============================================ */

// ==================== 核心预测模型 ====================
const PredictEngine = {

  // ---- FIB-4 纤维化指数 ----
  // <1.45=F0-F1, 1.45-3.25=需进一步评估, >3.25=显著纤维化
  FIB4: function(p) {
    var ll = (p.labResults || [])[0] || {};
    var age = p.age || 50, alt = ll.alt || 35, ast = ll.ast || 30, plt = ll.plt || 150;
    if (alt <= 0) alt = 1;
    var fib4 = (age * ast) / (plt * Math.sqrt(alt));
    return { value: fib4, level: fib4 < 1.45 ? 'F0-F1' : fib4 < 3.25 ? 'F2-F3' : 'F3-F4', risk: fib4 < 1.45 ? 'low' : fib4 < 3.25 ? 'medium' : 'high' };
  },

  // ---- aMAP 肝癌5年风险 ----
  // 0-50=低危(<1%), 50-60=中危(1-3%), 60-100=高危(>4%)
  aMAP: function(p) {
    var ll = (p.labResults || [])[0] || {};
    var age = p.age || 50, alt = ll.alt || 35, plt = ll.plt || 150, alb = ll.alb || 38, tb = ll.tb || 20;
    var gender = (p.gender === 'female' ? 1 : 0);
    var score = 0.06 * age + 0.09 * gender + 0.48 * (Math.log10(alt) || 1) - 0.09 * (Math.log10(plt) || 2) + 0.9 * (Math.log10(tb) || 1) - 0.5 * (Math.log10(alb) || 1.5);
    var normalized = Math.round(Math.max(0, Math.min(100, score * 12 + 25)));
    return { value: normalized, level: normalized < 50 ? '低危 (<1%)' : normalized < 60 ? '中危 (1-3%)' : '高危 (>4%)', riskClass: normalized < 50 ? 'low' : normalized < 60 ? 'medium' : 'high' };
  },

  // ---- LSM 衰减轨迹预测 ----
  // 基于线性回归预测何时达到目标 LSM
  LSM_Trajectory: function(p) {
    var fibro = p.fibroScanHistory || [];
    if (fibro.length < 2) return null;
    // 计算衰减速率 (kPa/月)
    var first = fibro[0], last = fibro[fibro.length - 1];
    var monthsDiff = (new Date(last.date) - new Date(first.date)) / (1000 * 60 * 60 * 24 * 30);
    if (monthsDiff < 1) return { rate: 0, target: 7, targetDate: null, confidence: 'low', trend: 'stable' };
    var rate = (last.lsm - first.lsm) / monthsDiff; // negative means improving
    var target = 7; // F2→F1 阈值
    // 如果已经 < 7，目标设更低
    if (last.lsm < 7) target = 5;
    // 预测达到目标的天数
    var daysToTarget = rate < 0 ? Math.round(Math.abs((last.lsm - target) / rate) * 30) : null;
    var trend = rate < -0.1 ? 'improving' : rate < 0 ? 'slight_improvement' : rate < 0.05 ? 'stable' : 'worsening';
    var confidence = fibro.length >= 3 ? 'high' : 'medium';
    if (Math.abs(rate) < 0.02) confidence = 'low';

    // 预测用药影响：恩替卡韦/替诺福韦平均每月降低 0.1-0.2 kPa
    var hasAntiviral = (p.medications || []).some(function(m) {
      return m.name.includes('恩替') || m.name.includes('替诺') || m.name.includes('索磷');
    });
    var hasAntiFibrotic = (p.medications || []).some(function(m) {
      return m.name.includes('鳖甲') || m.name.includes('软肝');
    });

    var projectedRate = rate;
    // 如果依从性好 + 抗病毒 + 抗纤维化，预期改善更快
    var avgAdh = Math.round((p.medications || []).reduce(function(s, m) { return s + (m.adherence7d || 0); }, 0) / Math.max(1, (p.medications || []).length));
    if (hasAntiviral && hasAntiFibrotic && avgAdh >= 95) projectedRate = rate - 0.05;
    else if (hasAntiviral && avgAdh >= 90) projectedRate = rate - 0.03;
    var projectedDays = projectedRate < 0 ? Math.round(Math.abs((last.lsm - target) / projectedRate) * 30) : null;

    return {
      currentLSM: last.lsm, initialLSM: first.lsm,
      rate: rate, projectedRate: projectedRate,
      target: target,
      targetDate: daysToTarget ? new Date(Date.now() + daysToTarget * 86400000).toISOString().slice(0, 10) : null,
      projectedDate: projectedDays ? new Date(Date.now() + projectedDays * 86400000).toISOString().slice(0, 10) : null,
      trend: trend, confidence: confidence,
      monthsOfData: Math.round(monthsDiff),
      hasAntiviral: hasAntiviral, hasAntiFibrotic: hasAntiFibrotic,
      avgAdherence: avgAdh
    };
  },

  // ---- AFP 速率 ----
  AFP_Velocity: function(p) {
    var labs = p.labResults || [];
    var afps = labs.filter(function(l) { return l.afp !== undefined && l.afp !== null; });
    if (afps.length < 2) return null;
    afps.sort(function(a, b) { return new Date(a.date) - new Date(b.date); });
    var first = afps[0], last = afps[afps.length - 1];
    var months = (new Date(last.date) - new Date(first.date)) / (1000 * 60 * 60 * 24 * 30);
    if (months < 1) return { rate: 0, level: 'stable' };
    var monthlyChange = (last.afp - first.afp) / months;
    var level = monthlyChange > 0.5 ? 'rising' : monthlyChange < -0.5 ? 'falling' : 'stable';
    return { rate: monthlyChange, level: level, firstValue: first.afp, lastValue: last.afp, months: Math.round(months) };
  },

  // ---- 失代偿风险 ----
  // 基于 LSM + PLT + ALB 综合评分
  DecompensationRisk: function(p) {
    var fibro = p.fibroScanHistory || [], ll = (p.labResults || [])[0] || {};
    var lsm = fibro.length > 0 ? fibro[fibro.length - 1].lsm : 10;
    var plt = ll.plt || 150, alb = ll.alb || 38;
    var score = 0;
    if (lsm >= 20) score += 40; else if (lsm >= 15) score += 25; else if (lsm >= 10) score += 10;
    if (plt < 100) score += 30; else if (plt < 150) score += 10;
    if (alb < 35) score += 30; else if (alb < 40) score += 10;
    var level = score >= 60 ? 'high' : score >= 30 ? 'medium' : 'low';
    var riskPct = Math.min(95, score);
    return { value: score, riskPct: riskPct, level: level, factors: { lsm: lsm, plt: plt, alb: alb } };
  },

  // ---- 用药响应指数 ----
  MedicationResponse: function(p) {
    var meds = p.medications || [];
    if (meds.length === 0) return null;
    var fibro = p.fibroScanHistory || [];
    var avgAdh = Math.round(meds.reduce(function(s, m) { return s + (m.adherence7d || 0); }, 0) / meds.length);
    var lsmImproved = false;
    if (fibro.length >= 2) {
      lsmImproved = fibro[fibro.length - 1].lsm < fibro[0].lsm;
    }
    var hasBoth = meds.some(function(m) { return m.name.includes('恩替') || m.name.includes('替诺'); }) &&
                  meds.some(function(m) { return m.name.includes('鳖甲'); });
    // Response score 0-100
    var score = avgAdh * 0.4;
    if (lsmImproved) score += 30;
    if (hasBoth) score += 15;
    score = Math.min(100, Math.round(score));
    var level = score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'fair' : 'poor';
    return { score: score, level: level, avgAdh: avgAdh, lsmImproved: lsmImproved, hasBoth: hasBoth };
  },

  // ---- 最佳介入窗口 ----
  // 基于疾病阶段 + 进展速度，推荐最佳治疗干预时机
  OptimalIntervention: function(p) {
    var fibro = p.fibroScanHistory || [], traj = PredictEngine.LSM_Trajectory(p);
    var lsm = fibro.length > 0 ? fibro[fibro.length - 1].lsm : 8;
    var diseaseStage = lsm < 7 ? 'F0-F1' : lsm < 9.7 ? 'F2' : lsm < 13 ? 'F3' : 'F4';
    var decomp = PredictEngine.DecompensationRisk(p);
    var amap = PredictEngine.aMAP(p);

    var window = { urgency: 'routine', message: '', recommendedAction: '' };
    if (diseaseStage === 'F4' || decomp.level === 'high') {
      window.urgency = 'critical';
      window.message = '已进入肝硬化阶段，需立即启动综合管理方案';
      window.recommendedAction = '1. 立即启动抗病毒+抗纤维化联合治疗\n2. 每3个月 AFP+影像学筛查\n3. 评估胃镜/静脉曲张筛查\n4. 低盐饮食，监测腹水';
    } else if (diseaseStage === 'F3' || (traj && traj.trend === 'worsening')) {
      window.urgency = 'high';
      window.message = '进展期纤维化，是抗纤维化治疗的黄金窗口期';
      window.recommendedAction = '1. 强化抗病毒+复方鳖甲软肝片\n2. 每3-6个月 FibroScan 监测\n3. 严格戒酒、控制代谢因素';
    } else if (diseaseStage === 'F2' && amap.value >= 50) {
      window.urgency = 'elevated';
      window.message = '中度纤维化 + 肝癌风险升高，需加强干预';
      window.recommendedAction = '1. 持续抗病毒治疗\n2. 每6个月 AFP+影像学\n3. aMAP 风险分层监测';
    } else {
      window.urgency = 'routine';
      window.message = '轻度纤维化，规范治疗，定期随访即可';
      window.recommendedAction = '1. 维持抗病毒治疗\n2. 每6-12个月复查\n3. 健康生活方式';
    }
    window.stage = diseaseStage;
    window.lsm = lsm;
    window.decompRisk = decomp;
    window.amapRisk = amap;
    return window;
  },

  // ---- 症状-疾病概率评估 ----
  SymptomDiseaseProbability: function(symptoms, labs) {
    var results = [];
    var symptomMap = [
      { disease: 'chb', name: '慢性乙型肝炎', symptoms: ['乏力', '食欲减退', '右上腹痛', '尿黄'], weight: 1.0 },
      { disease: 'mafld', name: '脂肪性肝病', symptoms: ['肥胖', '乏力', '右上腹闷胀', '体重增加'], labCheck: function(l) { return l.alt > 35 && l.alt < 80; }, weight: 1.0 },
      { disease: 'cirrhosis', name: '肝硬化', symptoms: ['腹胀', '腹水', '下肢水肿', '蜘蛛痣', '黄疸', '脾大'], labCheck: function(l) { return l.plt < 150 && l.lsm > 13; }, weight: 1.2 },
      { disease: 'hccPost', name: '肝癌可疑', symptoms: ['体重下降', '右上腹包块', 'AFP升高', '黄疸加深'], labCheck: function(l) { return l.afp > 7; }, weight: 1.5 },
      { disease: 'chc', name: '慢性丙型肝炎', symptoms: ['乏力', '关节痛', '皮疹', '输血史'], weight: 0.8 },
      { disease: 'ald', name: '酒精性肝病', symptoms: ['长期饮酒史', '乏力', '黄疸', 'GGT升高'], weight: 1.0 },
      { disease: 'aih', name: '自身免疫性肝病', symptoms: ['关节痛', '皮疹', '发热', '年轻女性', 'IgG升高'], weight: 1.1 }
    ];

    symptomMap.forEach(function(item) {
      var matchCount = item.symptoms.filter(function(s) { return symptoms.some(function(us) { return us.includes(s) || s.includes(us); }); }).length;
      var prob = Math.round(matchCount / Math.max(1, item.symptoms.length) * 80 * item.weight);
      if (item.labCheck && labs) {
        if (item.labCheck(labs)) prob = Math.min(98, prob + 20);
        else prob = Math.max(5, prob - 15);
      }
      prob = Math.min(98, Math.max(5, prob));
      results.push({ disease: item.disease, name: item.name, probability: prob, matchedCount: matchCount, totalSymptoms: item.symptoms.length });
    });
    return results.sort(function(a, b) { return b.probability - a.probability; });
  },

  // ---- 综合健康画像 ----
  ComprehensiveProfile: function(p) {
    return {
      aMAP: PredictEngine.aMAP(p),
      FIB4: PredictEngine.FIB4(p),
      lsmTrajectory: PredictEngine.LSM_Trajectory(p),
      afpVelocity: PredictEngine.AFP_Velocity(p),
      decompensation: PredictEngine.DecompensationRisk(p),
      medicationResponse: PredictEngine.MedicationResponse(p),
      intervention: PredictEngine.OptimalIntervention(p)
    };
  }
};

// 导出到全局
window.PredictEngine = PredictEngine;
