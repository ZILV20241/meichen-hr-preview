(function () {
  "use strict";

  const PAGE_META = {
    dashboard: { label: "经营总览", group: "工作台" },
    organization: { label: "组织与岗位", group: "组织人才" },
    employees: { label: "员工档案", group: "组织人才" },
    recruitment: { label: "招聘与入职", group: "组织人才" },
    scheduling: { label: "排班与考勤", group: "项目运营" },
    projects: { label: "项目交付", group: "项目运营" },
    payroll: { label: "薪酬核算", group: "薪酬福利" },
    benefits: { label: "假勤福利", group: "薪酬福利" },
    relations: { label: "员工关系", group: "组织人才" },
    performance: { label: "绩效管理", group: "人才发展" },
    training: { label: "培训发展", group: "人才发展" },
    reports: { label: "人事报表", group: "经营管控" },
    finance: { label: "财务结算", group: "经营管控" },
    approvals: { label: "审批中心", group: "经营管控" },
    audit: { label: "内审与风控", group: "经营管控" }
  };

  const NAV_GROUPS = [
    { label: "工作台", items: ["dashboard"] },
    { label: "组织人才", items: ["organization", "employees", "recruitment", "relations"] },
    { label: "人才发展", items: ["performance", "training"] },
    { label: "项目运营", items: ["scheduling", "projects"] },
    { label: "薪酬福利", items: ["payroll", "benefits"] },
    { label: "经营管控", items: ["finance", "approvals", "audit", "reports"] }
  ];

  const NAV_ICONS = {
    dashboard: "ti-layout-dashboard",
    organization: "ti-sitemap",
    employees: "ti-users-group",
    recruitment: "ti-user-search",
    scheduling: "ti-calendar-time",
    projects: "ti-briefcase-2",
    payroll: "ti-wallet",
    finance: "ti-receipt-yen",
    approvals: "ti-checks",
    audit: "ti-shield-check",
    relations: "ti-arrows-exchange",
    performance: "ti-chart-bar",
    training: "ti-school",
    benefits: "ti-beach",
    reports: "ti-report-analytics"
  };

  const ROLES = [
    { id: "gm", name: "顾承岳", role: "集团总经理", avatar: "顾", color: "avatar-green", canApprove: true },
    { id: "hrd", name: "林知夏", role: "人力资源总监", avatar: "林", color: "avatar-gold", canApprove: true },
    { id: "finance", name: "梁书仪", role: "财务总监", avatar: "梁", color: "avatar-blue", canApprove: true },
    { id: "audit", name: "纪明远", role: "内审负责人", avatar: "纪", color: "avatar-slate", canApprove: false },
    { id: "delivery", name: "陆景行", role: "交付运营负责人", avatar: "陆", color: "avatar-teal", canApprove: true }
  ];

  const DEPARTMENTS = [
    { name: "集团总经办", short: "总经办", code: "CEO", count: 22, icon: "ti-building-skyscraper", tone: "", detail: "集团战略、经营决策与治理" },
    { name: "人力资源中心", short: "人力资源", code: "HR", count: 108, icon: "ti-users", tone: "", detail: "招聘、组织发展、薪酬绩效与员工关系" },
    { name: "行政中心", short: "行政", code: "ADM", count: 86, icon: "ti-building-cog", tone: "", detail: "职场、资产、采购、证照与后勤保障" },
    { name: "财务中心", short: "财务", code: "FIN", count: 94, icon: "ti-report-money", tone: "", detail: "核算、资金、税务、预算与项目结算" },
    { name: "内审部", short: "内审", code: "IA", count: 28, icon: "ti-shield-check", tone: "", detail: "运营审计、内控评价与舞弊调查" },
    { name: "运营管理部", short: "运营管理", code: "PMO", count: 78, icon: "ti-route", tone: "", detail: "交付治理、劳动力规划与经营分析" },
    { name: "呼叫中心事业部", short: "呼叫中心", code: "CC", count: 3118, icon: "ti-headset", tone: "avatar-teal", detail: "呼入客服、电话回访、邀约与营销" },
    { name: "电商客服事业部", short: "电商客服", code: "EC", count: 1806, icon: "ti-device-laptop", tone: "avatar-blue", detail: "售前、售后、在线客服与大促保障" },
    { name: "内容审核事业部", short: "内容审核", code: "RM", count: 1558, icon: "ti-file-search", tone: "avatar-plum", detail: "图文、视频与直播内容安全审核" },
    { name: "数据服务事业部", short: "数据服务", code: "DS", count: 1318, icon: "ti-database-cog", tone: "avatar-gold", detail: "数据标注、采集与垂类数据集交付" }
  ];

  const FUNCTION_PEOPLE = {
    ceo: "顾承岳", hr: "林知夏", admin: "杜远洲", finance: "梁书仪", audit: "纪明远", pmo: "陆景行"
  };

  const PROJECTS = [
    { code: "MC-P01", name: "通信呼入服务项目", client: "华北通信客户", type: "呼叫中心", actual: 1180, planned: 1220, quality: 96.7, attendance: 97.4, risk: "正常", region: "华北运营中心", manager: "徐知远", deputy: "许言川", lead: "方景和", color: "avatar-teal" },
    { code: "MC-P02", name: "电商全渠道客服项目", client: "头部电商平台", type: "电商客服", actual: 1308, planned: 1360, quality: 97.2, attendance: 96.9, risk: "正常", region: "华东运营中心", manager: "姜晚晴", deputy: "苏明澈", lead: "顾屿", color: "avatar-blue" },
    { code: "MC-P03", name: "内容安全图文审核项目", client: "互联网内容平台", type: "内容审核", actual: 1086, planned: 1130, quality: 98.1, attendance: 97.8, risk: "关注", region: "华北运营中心", manager: "谢云舟", deputy: "叶星阑", lead: "宋予川", color: "avatar-plum" },
    { code: "MC-P04", name: "大模型数据标注项目", client: "人工智能研发客户", type: "数据标注", actual: 920, planned: 960, quality: 97.6, attendance: 98.2, risk: "正常", region: "西南运营中心", manager: "叶青禾", deputy: "贺知屿", lead: "林见山", color: "avatar-gold" },
    { code: "MC-P05", name: "金融客户回访项目", client: "金融服务中心", type: "电话回访", actual: 744, planned: 780, quality: 96.4, attendance: 96.7, risk: "正常", region: "华北运营中心", manager: "温予宁", deputy: "宋南乔", lead: "苏砚", color: "avatar-slate" },
    { code: "MC-P06", name: "汽车线索邀约项目", client: "汽车行业客户", type: "电话邀约", actual: 626, planned: 670, quality: 95.8, attendance: 96.2, risk: "关注", region: "华东运营中心", manager: "贺闻川", deputy: "陈星野", lead: "周以安", color: "avatar-red" },
    { code: "MC-P07", name: "保险售后回访项目", client: "保险服务客户", type: "电话回访", actual: 568, planned: 610, quality: 96.9, attendance: 97.1, risk: "正常", region: "西南运营中心", manager: "罗星野", deputy: "秦书宁", lead: "孟清川", color: "avatar-green" },
    { code: "MC-P08", name: "直播内容审核项目", client: "短视频直播平台", type: "内容审核", actual: 472, planned: 520, quality: 97.9, attendance: 97.5, risk: "关注", region: "华东运营中心", manager: "秦砚秋", deputy: "程晚舟", lead: "江予白", color: "avatar-blue" },
    { code: "MC-P09", name: "语音数据采集项目", client: "智能语音研发客户", type: "数据采集", actual: 398, planned: 440, quality: 98.3, attendance: 98.6, risk: "正常", region: "西南运营中心", manager: "叶南乔", deputy: "唐见微", lead: "沈星回", color: "avatar-teal" },
    { code: "MC-P10", name: "综合在线客服项目", client: "消费品牌客户", type: "在线客服", actual: 498, planned: 540, quality: 96.6, attendance: 97.2, risk: "正常", region: "华北运营中心", manager: "何清越", deputy: "顾青岚", lead: "方知遥", color: "avatar-plum" }
  ];
  const PROJECT_DEPT_INDEX = [6, 7, 8, 9, 6, 6, 6, 8, 9, 7];

  const QUICK_LEADERS = [
    { index: 0, name: "顾承岳", position: "集团总经理", dept: 0 },
    { index: 1, name: "苏婉宁", position: "总经理助理", dept: 0 },
    { index: 2, name: "周既明", position: "战略运营经理", dept: 0 },
    { index: 3, name: "秦书白", position: "董事会事务专员", dept: 0 },
    { index: 4, name: "谢知微", position: "经营分析经理", dept: 0 },
    { index: 5, name: "程予川", position: "品牌与公共关系专员", dept: 0 },
    { index: 22, name: "林知夏", position: "人力资源总监", dept: 1 },
    { index: 23, name: "江以宁", position: "组织发展经理", dept: 1 },
    { index: 24, name: "程予安", position: "招聘经理", dept: 1 },
    { index: 25, name: "许嘉禾", position: "薪酬绩效经理", dept: 1 },
    { index: 26, name: "何清越", position: "员工关系经理", dept: 1 },
    { index: 27, name: "沈清和", position: "HRBP（华北）", dept: 1 },
    { index: 28, name: "温书瑶", position: "HRBP（华东）", dept: 1 },
    { index: 29, name: "叶南乔", position: "HRBP（西南）", dept: 1 },
    { index: 30, name: "方云舒", position: "招聘交付主管", dept: 1 },
    { index: 31, name: "顾青岚", position: "薪酬核算主管", dept: 1 },
    { index: 130, name: "杜远洲", position: "行政总监", dept: 2 },
    { index: 131, name: "顾南星", position: "行政经理", dept: 2 },
    { index: 132, name: "邵闻溪", position: "资产与采购主管", dept: 2 },
    { index: 133, name: "宋清越", position: "职场运营主管", dept: 2 },
    { index: 134, name: "白知夏", position: "证照与档案专员", dept: 2 },
    { index: 216, name: "梁书仪", position: "财务总监", dept: 3 },
    { index: 217, name: "宋谨行", position: "财务经理", dept: 3 },
    { index: 218, name: "唐若溪", position: "薪酬会计主管", dept: 3 },
    { index: 219, name: "冯知行", position: "资金主管", dept: 3 },
    { index: 220, name: "裴嘉木", position: "税务经理", dept: 3 },
    { index: 221, name: "方南枝", position: "应收会计主管", dept: 3 },
    { index: 310, name: "纪明远", position: "审计总监", dept: 4 },
    { index: 311, name: "温衡", position: "内控与合规经理", dept: 4 },
    { index: 312, name: "阮清和", position: "运营审计主管", dept: 4 },
    { index: 313, name: "许砚舟", position: "IT 审计主管", dept: 4 },
    { index: 314, name: "沈知远", position: "舞弊调查专员", dept: 4 },
    { index: 338, name: "陆景行", position: "交付运营副总裁", dept: 5 },
    { index: 339, name: "陈望舒", position: "PMO 经理", dept: 5 },
    { index: 340, name: "叶知行", position: "劳动力规划经理", dept: 5 },
    { index: 341, name: "苏明远", position: "交付质量经理", dept: 5 },
    { index: 342, name: "周予安", position: "经营分析经理", dept: 5 }
  ];

  const BASE_APPROVALS = [
    { id: "AP-261228-018", type: "人员调岗", icon: "ti-arrow-route", requester: "姜晚晴", department: "电商客服事业部", title: "大促项目跨中心支援调岗", detail: "华东运营中心 → 华北运营中心 · 涉及 18 人 · 14 天", time: "今天 09:42", level: "待交付运营负责人确认", urgent: true },
    { id: "AP-261228-017", type: "员工离职", icon: "ti-user-minus", requester: "谢云舟", department: "内容审核事业部", title: "项目成员离职与岗位替补", detail: "内容审核专员 2 人 · 已确认替补人选", time: "今天 09:16", level: "待人力资源复核" },
    { id: "AP-261228-016", type: "付款申请", icon: "ti-receipt-yen", requester: "唐若溪", department: "财务中心", title: "12 月项目运营费用结算", detail: "供应商费用 · ¥186,400.00 · 已附合同及验收单", time: "今天 08:55", level: "待财务总监审批", urgent: true },
    { id: "AP-261227-044", type: "加班申请", icon: "ti-clock-plus", requester: "许言川", department: "呼叫中心事业部", title: "年末业务高峰周末加班", detail: "通信呼入项目 · 46 人 · 周六日两班", time: "昨天 18:24", level: "待项目经理审批" },
    { id: "AP-261227-039", type: "薪酬调整", icon: "ti-adjustments", requester: "许嘉禾", department: "人力资源中心", title: "核心交付团队年度调薪", detail: "23 人 · 平均调幅 6.8% · 已通过薪酬委员会", time: "昨天 16:40", level: "待总经理审批" },
    { id: "AP-261227-032", type: "采购申请", icon: "ti-package", requester: "邵闻溪", department: "行政中心", title: "新增项目座席终端采购", detail: "台式终端 60 台 · 耳机 80 副 · ¥248,600", time: "昨天 14:08", level: "待财务复核" },
    { id: "AP-261227-026", type: "合同用印", icon: "ti-file-certificate", requester: "苏婉宁", department: "集团总经办", title: "数据标注服务补充协议", detail: "客户框架协议补充件 · 已通过法务审查", time: "昨天 11:30", level: "待总经办用印" }
  ];

  const AUDIT_FINDINGS = [
    { id: "IA-2026-018", title: "夜班考勤补录缺少二次复核", area: "华东运营中心 · 排班考勤", owner: "秦砚秋", severity: "高", status: "整改中", due: "2027-01-05", progress: 62 },
    { id: "IA-2026-016", title: "项目离职补发未关联最终考勤", area: "西南运营中心 · 薪酬核算", owner: "唐若溪", severity: "中", status: "待复核", due: "2027-01-08", progress: 84 },
    { id: "IA-2026-012", title: "供应商验收单签批日期晚于付款日", area: "财务中心 · 采购付款", owner: "冯知行", severity: "中", status: "整改中", due: "2027-01-12", progress: 46 },
    { id: "IA-2026-009", title: "部分项目成员岗位资质即将到期", area: "华北运营中心 · 人员资质", owner: "沈清和", severity: "低", status: "待复核", due: "2027-01-15", progress: 91 },
    { id: "IA-2026-006", title: "排班调整与考勤修订权限重叠", area: "集团 · 职责分离", owner: "温衡", severity: "高", status: "整改中", due: "2027-01-02", progress: 38 }
  ];

  const STORAGE_KEYS = {
    added: "mc_hr_demo_added_v1",
    approvals: "mc_hr_demo_approvals_v1",
    payroll: "mc_hr_demo_payroll_v1",
    resolved: "mc_hr_demo_resolved_v1"
  };

  const state = {
    page: "dashboard",
    role: ROLES[0],
    employeeFilters: { query: "", department: "", project: "", status: "" },
    employeePage: 1,
    pageSize: 12,
    payrollStage: Number(localStorage.getItem(STORAGE_KEYS.payroll) || 3),
    resolvedAnomalies: JSON.parse(localStorage.getItem(STORAGE_KEYS.resolved) || "[]"),
    approvalOverrides: JSON.parse(localStorage.getItem(STORAGE_KEYS.approvals) || "{}"),
    addedEmployees: JSON.parse(localStorage.getItem(STORAGE_KEYS.added) || "[]"),
    commandResults: []
  };

  /* ===================== 统一数据底稿 =====================
     所有页面的人数、入离职、结构类数字都从这里取，保证各页一致。
     口径：2026 年 12 月 28 日；2025-12 月末在册 7,532 人。 */
  const HR_TODAY = "2026-12-28";
  const HR_MONTHLY = (() => {
    let hc = 7532;
    return [[1, 268, 240], [2, 156, 228], [3, 352, 236], [4, 286, 238], [5, 298, 232], [6, 318, 241],
            [7, 286, 245], [8, 312, 236], [9, 324, 238], [10, 284, 236], [11, 318, 236], [12, 306, 218]]
      .map(([month, hires, exits]) => {
        const start = hc;
        hc += hires - exits;
        return { month, label: month + " 月", hires, exits, start, headcount: hc, onsite: hc - (month < 7 ? 404 + month * 2 : 416), rate: exits / ((start + hc) / 2) * 100 };
      });
  })();
  const HR_YEAR = {
    startHeadcount: 7532,
    hires: HR_MONTHLY.reduce((a, m) => a + m.hires, 0),
    exits: HR_MONTHLY.reduce((a, m) => a + m.exits, 0),
    get net() { return this.hires - this.exits; },
    monthNet: HR_MONTHLY[11].headcount - HR_MONTHLY[10].headcount,
    halfNet: HR_MONTHLY[11].headcount - HR_MONTHLY[5].headcount,
    halfRate: HR_MONTHLY.slice(6).reduce((a, m) => a + m.rate, 0) / 6,
    payrollTotal: 56.82e6,          /* 本月人工成本（含社保公积金与福利） */
    payrollBudget: 58.94e6,
    revenue: 92.3e6                 /* 本月服务收入 */
  };
  /* 本月人工成本按核算单元拆分：合计 = HR_YEAR.payrollTotal；人数 = 各部门在册 */
  const PAYROLL_UNITS = (() => {
    const units = [["呼叫中心事业部", 3118, 6450], ["电商客服事业部", 1806, 6700], ["内容审核事业部", 1558, 6900], ["数据服务事业部", 1318, 7100], ["集团职能中心", 416, 13500]];
    const raw = units.reduce((a, u) => a + u[1] * u[2], 0);
    const k = 56.82e6 / raw;
    return units.map(([name, count, per]) => {
      const total = count * per * k;
      return { name, count, base: total * 0.64, bonus: total * 0.12, overtime: total * 0.07, social: total * 0.17, total };
    });
  })();
  const M = (v) => (v / 1e6).toFixed(2) + "M";
  const EXIT_REASONS = [["薪资与福利", 27.4], ["个人发展 / 转行", 21.6], ["家庭与异地", 16.8], ["工作强度 / 夜班", 14.9], ["试用期未通过", 10.2], ["其他", 9.1]];

  const SURNAMES = "顾沈林江许程苏温何叶陆秦谢宋唐梁纪罗贺白方周陈徐姜谢邵冯裴阮孟顾叶".split("");
  const GIVEN_A = "知景清予安明书星云若承远嘉闻晚南砚望言以青".split("");
  const GIVEN_B = "夏和宁川舟野衡舒乔木瑶岚微白溪遥澈屿衡安远宁溪".split("");
  const POSITIONS_FUNCTION = {
    0: ["经营分析专员", "战略项目主管", "总经理办公室专员", "法务合规专员"],
    1: ["招聘专员", "薪酬专员", "员工关系专员", "培训发展专员", "人事共享专员", "HRBP"],
    2: ["行政专员", "资产管理员", "前台与接待专员", "职场安全专员", "采购专员"],
    3: ["总账会计", "费用会计", "薪酬会计", "应收会计", "税务专员", "资金专员"],
    4: ["运营审计专员", "IT 审计专员", "内控评价专员", "审计数据分析师"],
    5: ["交付质量专员", "经营分析专员", "劳动力计划专员", "项目治理专员", "报表开发专员"]
  };

  function hash(index, salt) {
    const x = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function makeName(index) {
    const a = SURNAMES[(index * 7 + 3) % SURNAMES.length];
    const b = GIVEN_A[(index * 11 + 5) % GIVEN_A.length];
    const c = GIVEN_B[(index * 17 + 9) % GIVEN_B.length];
    return a + b + c;
  }

  function pad(value, length) {
    return String(value).padStart(length, "0");
  }

  function regionFor(index) {
    const n = (index * 37 + 11) % 100;
    if (n < 41) return "华北运营中心";
    if (n < 76) return "华东运营中心";
    return "西南运营中心";
  }

  function projectIndexForEmployee(index) {
    let offset = 416;
    for (let p = 0; p < PROJECTS.length; p += 1) {
      if (index < offset + PROJECTS[p].actual) return p;
      offset += PROJECTS[p].actual;
    }
    return PROJECTS.length - 1;
  }

  function employmentType(index) {
    const n = hash(index, 5);
    if (n < 0.64) return "全职";
    if (n < 0.91) return "项目制";
    if (n < 0.965) return "非全日制";
    if (n < 0.988) return "实习";
    return "外包协作";
  }

  function employeeStatus(index) {
    const n = hash(index, 7);
    if (n < 0.966) return "在职";
    if (n < 0.986) return "试用期";
    if (n < 0.993) return "休假";
    return "待离职";
  }

  function projectPosition(hashValue) {
    if (hashValue < 0.055) return { title: "班组长", rank: 3 };
    if (hashValue < 0.105) return { title: "质检专员", rank: 3 };
    if (hashValue < 0.145) return { title: "培训师", rank: 3 };
    if (hashValue < 0.175) return { title: "排班专员", rank: 3 };
    return null;
  }

  function frontLineTitle(projectIndex) {
    const type = PROJECTS[projectIndex].type;
    if (type.includes("审核")) return "内容审核专员";
    if (type.includes("标注")) return "数据标注师";
    if (type.includes("采集")) return "数据采集专员";
    if (type.includes("电商") || type.includes("在线客服")) return "在线客服专员";
    if (type.includes("邀约")) return "电话邀约专员";
    if (type.includes("营销")) return "电话营销专员";
    if (type.includes("回访")) return "电话回访专员";
    return "呼入客服专员";
  }

  /* 一线员工入职月份分布：近 12 个月按 HR_MONTHLY 入职量 × 留存率，其余按 1–3 / 3–5 / 5 年以上分配 */
  const HIRE_BUCKETS = (() => {
    const recent = HR_MONTHLY.map((m) => ({ y: 2026, m: m.month, w: m.hires * (0.97 - (12 - m.month) * 0.045) }));
    const recentW = recent.reduce((a, b) => a + b.w, 0);
    const frontline = 7800;
    const rest = Math.max(0, frontline - recentW);
    const older = [];
    for (let k = 0; k < 24; k += 1) older.push({ y: 2025 - Math.floor(k / 12), m: 12 - (k % 12), w: rest * 0.55 / 24 });
    for (let k = 0; k < 24; k += 1) older.push({ y: 2023 - Math.floor(k / 12), m: 12 - (k % 12), w: rest * 0.29 / 24 });
    for (let k = 0; k < 60; k += 1) older.push({ y: 2021 - Math.floor(k / 12), m: 12 - (k % 12), w: rest * 0.16 / 60 });
    const all = recent.concat(older);
    const total = all.reduce((a, b) => a + b.w, 0);
    let acc = 0;
    return all.map((b) => { acc += b.w / total; return { y: b.y, m: b.m, c: acc }; });
  })();

  function frontlineHire(index) {
    const h = hash(index, 13);
    const b = HIRE_BUCKETS.find((x) => h <= x.c) || HIRE_BUCKETS[HIRE_BUCKETS.length - 1];
    return { y: b.y, m: b.m };
  }

  function gradeFor(position, isFunction, index) {
    const map = { "集团总经理": "M6", "项目经理": "M3", "项目副经理": "M2", "运营主管": "M1", "质量主管": "M1", "培训主管": "M1", "排班主管": "M1", "班组长": "P4", "质检专员": "P3", "培训师": "P3", "排班专员": "P3" };
    if (map[position]) return map[position];
    if (/总监|负责人/.test(position)) return "M4";
    if (/经理/.test(position)) return "M2";
    if (isFunction) return "P" + (3 + Math.floor(hash(index, 41) * 4));
    return hash(index, 41) < 0.62 ? "P1" : "P2";
  }

  function contractEndFor(hireDate) {
    let y = Number(hireDate.slice(0, 4)) + 3;
    const md = hireDate.slice(4);
    while (`${y}${md}` <= HR_TODAY) y += 3;
    return `${y}${md}`;
  }

  function buildSeedEmployees() {
    const pinnedByIndex = new Map(QUICK_LEADERS.map((item) => [item.index, item]));
    let projectOffset = 416;
    PROJECTS.forEach((project, pIndex) => {
      pinnedByIndex.set(projectOffset, { index: projectOffset, name: project.manager, position: "项目经理", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      pinnedByIndex.set(projectOffset + 1, { index: projectOffset + 1, name: project.deputy, position: "项目副经理", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      pinnedByIndex.set(projectOffset + 2, { index: projectOffset + 2, name: project.lead, position: "运营主管", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      pinnedByIndex.set(projectOffset + 3, { index: projectOffset + 3, name: makeName(projectOffset + 3), position: "质量主管", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      pinnedByIndex.set(projectOffset + 4, { index: projectOffset + 4, name: makeName(projectOffset + 4), position: "培训主管", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      pinnedByIndex.set(projectOffset + 5, { index: projectOffset + 5, name: makeName(projectOffset + 5), position: "排班主管", dept: PROJECT_DEPT_INDEX[pIndex], projectOverride: project.code });
      projectOffset += project.actual;
    });

    const employees = [];
    for (let i = 0; i < 8216; i += 1) {
      const pinned = pinnedByIndex.get(i);
      let deptIndex = 0;
      if (i >= 22) deptIndex = 1;
      if (i >= 130) deptIndex = 2;
      if (i >= 216) deptIndex = 3;
      if (i >= 310) deptIndex = 4;
      if (i >= 338) deptIndex = 5;
      if (i >= 416) deptIndex = PROJECT_DEPT_INDEX[projectIndexForEmployee(i)];

      let position = "";
      let project = "集团职能";
      if (i >= 416) {
        const pIndex = projectIndexForEmployee(i);
        project = PROJECTS[pIndex].code;
        const pHash = hash(i, 11);
        const special = projectPosition(pHash);
        position = special ? special.title : frontLineTitle(pIndex);
      } else {
        const list = POSITIONS_FUNCTION[deptIndex];
        position = list[(i * 13 + 7) % list.length];
      }
      if (pinned) {
        position = pinned.position;
        if (pinned.projectOverride) project = pinned.projectOverride;
      }

      const name = pinned ? pinned.name : makeName(i);
      const isFunction = i < 416;
      let hireYear, hireMonth;
      if (isFunction) {
        hireYear = 2016 + Math.floor(Math.pow(hash(i, 13), 0.8) * 11);
        hireMonth = 1 + Math.floor(hash(i, 17) * 12);
      } else {
        const hb = frontlineHire(i);
        hireYear = hb.y; hireMonth = hb.m;
      }
      if (pinned && hireYear >= 2025) hireYear -= 3 + (i % 4);
      const hireDay = 1 + Math.floor(hash(i, 19) * 27);
      const recentHire = hireYear === 2026 && hireMonth >= 10;
      const eh = hash(i, 37);
      const education = isFunction
        ? (eh < 0.18 ? "硕士" : eh < 0.78 ? "本科" : eh < 0.97 ? "大专" : "高中/中专")
        : (eh < 0.01 ? "硕士" : eh < 0.19 ? "本科" : eh < 0.70 ? "大专" : "高中/中专");
      const age = isFunction ? 24 + Math.floor(hash(i, 23) * 24) : 19 + Math.floor(Math.pow(hash(i, 23), 1.7) * 21);
      const statusHash = hash(i, 7);
      let status = "在职";
      if (i >= 338 && !pinned) {
        if (recentHire) status = "试用期";
        else if (statusHash < 0.007) status = "休假";
        else if (statusHash < 0.014) status = "待离职";
      }
      const basePay = i < 416 ? 7200 + Math.floor(hash(i, 21) * 9500) : 4300 + Math.floor(hash(i, 21) * 4200);
      const employee = {
        id: "MC" + pad(i + 1, 5),
        name,
        department: DEPARTMENTS[deptIndex].name,
        deptIndex,
        project,
        position,
        region: regionFor(i),
        type: i < 416 ? "全职" : employmentType(i),
        status,
        hireDate: `${hireYear}-${pad(hireMonth, 2)}-${pad(hireDay, 2)}`,
        gender: hash(i, 43) < (isFunction ? 0.55 : 0.62) ? "女" : "男",
        age,
        grade: gradeFor(position, isFunction, i),
        socialCity: { "华北运营中心": "北京", "华东运营中心": "上海", "西南运营中心": "成都" }[regionFor(i)],
        phone: `138****${pad((i * 7919 + 1043) % 10000, 4)}`,
        idNumber: `1101********${pad((i * 3571 + 86) % 10000, 4)}`,
        birthDate: `${2026 - age}-${pad(1 + Math.floor(hash(i, 29) * 12), 2)}-${pad(1 + Math.floor(hash(i, 31) * 28), 2)}`,
        education,
        basePay,
        bank: `招商银行 尾号 ${pad((i * 431 + 92) % 10000, 4)}`,
        contractEnd: "",
        emergency: makeName(i + 713) + " · 139****" + pad((i * 193 + 771) % 10000, 4),
        avatarTone: ["avatar-green", "avatar-blue", "avatar-gold", "avatar-plum", "avatar-teal", "avatar-slate"][i % 6]
      };
      employee.contractEnd = contractEndFor(employee.hireDate);
      employees.push(employee);
    }
    return employees;
  }

  const seedEmployees = buildSeedEmployees();
  const addedEmployees = state.addedEmployees.map((item, i) => ({
    ...item,
    deptIndex: Math.max(0, DEPARTMENTS.findIndex((d) => d.name === item.department)),
    avatarTone: ["avatar-green", "avatar-blue", "avatar-gold", "avatar-plum"][i % 4]
  }));
  const EMPLOYEES = seedEmployees.concat(addedEmployees);

  /* 基于员工档案实时汇总，供各页统一引用 */
  const HR_STATS = (() => {
    const count = (fn) => EMPLOYEES.reduce((acc, e) => { const k = fn(e); acc[k] = (acc[k] || 0) + 1; return acc; }, {});
    const monthsSince = (d) => (2026 - Number(d.slice(0, 4))) * 12 + (12 - Number(d.slice(5, 7)));
    return {
      total: EMPLOYEES.length,
      region: count((e) => e.region),
      type: count((e) => e.type),
      status: count((e) => e.status),
      education: count((e) => e.education),
      gender: count((e) => e.gender || "女"),
      tenure: count((e) => { const m = monthsSince(e.hireDate); return m < 12 ? "1 年以内" : m < 36 ? "1–3 年" : m < 60 ? "3–5 年" : "5 年以上"; }),
      age: count((e) => { const a = e.age || 30; return a < 25 ? "25 岁以下" : a < 30 ? "25–29 岁" : a < 35 ? "30–34 岁" : a < 40 ? "35–39 岁" : "40 岁及以上"; }),
      contractDue30: EMPLOYEES.filter((e) => e.contractEnd && e.contractEnd > HR_TODAY && e.contractEnd <= "2027-01-27").length
    };
  })();
  const fmt = (n) => Number(n).toLocaleString("zh-CN");
  const pctOf = (n, total) => (n / (total || HR_STATS.total) * 100);

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getRoleById(id) {
    return ROLES.find((role) => role.id === id) || ROLES[0];
  }

  function deptByShort(short) {
    return DEPARTMENTS.find((dept) => dept.short === short);
  }

  function getApprovals() {
    return BASE_APPROVALS.map((item) => ({ ...item, status: state.approvalOverrides[item.id] || "pending" }));
  }

  function pendingApprovalCount() {
    return getApprovals().filter((item) => item.status === "pending").length;
  }

  function avatarInitial(name) {
    return name ? name.slice(-1) : "人";
  }

  function formatMoney(value, compact) {
    if (compact) return "¥" + (value / 1000000).toFixed(2) + "M";
    return "¥" + Number(value).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function showToast(message, icon) {
    const stack = document.getElementById("toastStack");
    const toast = document.createElement("div");
    toast.className = "mc-toast";
    toast.innerHTML = `<i class="ti ${icon || "ti-circle-check"}"></i><span>${escapeHtml(message)}</span>`;
    stack.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("removing");
      window.setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  function pageHead(eyebrow, title, description, actions) {
    return `
      <div class="page-head">
        <div>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(description)}</p>
        </div>
        <div class="page-actions">${actions || ""}</div>
      </div>`;
  }

  function trendSvg() {
    const x = (i) => 52 + i * 55;
    const y = (v) => 156 - (v - 7000) / 1600 * 132;
    const line = (key) => HR_MONTHLY.map((m, i) => `${i ? "L" : "M"}${x(i)} ${y(m[key]).toFixed(1)}`).join(" ");
    const hl = 10;
    const p = HR_MONTHLY[hl];
    return `
      <path class="chart-area" d="${line("headcount")} L${x(11)} 156 L${x(0)} 156 Z"/>
      <path class="chart-line" d="${line("headcount")}"/>
      <path class="chart-line" style="stroke:#a3bdf5;stroke-width:1.6" d="${line("onsite")}"/>
      ${HR_MONTHLY.map((m, i) => `<circle cx="${x(i)}" cy="${y(m.headcount).toFixed(1)}" r="2.2" fill="#fff" stroke="#1a56db" stroke-width="1.4"><title>${m.label} 在册 ${fmt(m.headcount)} · 入职 ${m.hires} · 离职 ${m.exits}</title></circle>`).join("")}
      <line class="chart-cursor" x1="${x(hl)}" y1="26" x2="${x(hl)}" y2="156"/>
      <rect x="${x(hl) - 62}" y="${y(p.headcount) - 40}" width="124" height="30" rx="3" fill="#0a2a6e"/>
      <text x="${x(hl)}" y="${y(p.headcount) - 27}" fill="#fff" font-size="10" text-anchor="middle">${p.label} 在册 ${fmt(p.headcount)}</text>
      <text x="${x(hl)}" y="${y(p.headcount) - 15}" fill="#a3bdf5" font-size="9" text-anchor="middle">入职 ${p.hires} · 离职 ${p.exits}</text>`;
  }

  function regionRows(withOwner) {
    const owners = { "华北运营中心": "贺闻川", "华东运营中心": "罗星野", "西南运营中心": "秦砚秋" };
    const colors = ["#1a56db", "#6e97ee", "#a3bdf5"];
    const max = Math.max(...Object.values(HR_STATS.region));
    return ["华北运营中心", "华东运营中心", "西南运营中心"].map((r, i) => {
      const n = HR_STATS.region[r] || 0;
      const label = withOwner ? `<strong>${r}</strong> · 负责人 ${owners[r]}` : `<i style="background:${colors[i]}"></i>${r}`;
      const right = withOwner ? `${fmt(n)} 人` : `${pctOf(n).toFixed(1)}% · ${fmt(n)}`;
      const w = withOwner ? n / max * 100 : pctOf(n);
      return `<div><div class="region-item-top"><span>${label}</span><strong>${right}</strong></div><div class="mini-progress"><i style="width:${w.toFixed(1)}%;background:${colors[i]}"></i></div></div>`;
    }).join("");
  }

  function renderDashboard() {
    const total = EMPLOYEES.length;
    const actual = PROJECTS.reduce((sum, p) => sum + p.actual, 0);
    const planned = PROJECTS.reduce((sum, p) => sum + p.planned, 0);
    const coverage = ((actual / planned) * 100).toFixed(1);
    const pending = pendingApprovalCount();
    const topProjects = [PROJECTS[2], PROJECTS[0], PROJECTS[1], PROJECTS[5], PROJECTS[7]];
    const hour = new Date().getHours();
    const greeting = hour < 11 ? "上午好" : hour < 18 ? "下午好" : "晚上好";

    return `
      <div class="page-enter">
        <section class="mc-hero">
          <div class="mc-hero-inner">
            <div class="mc-hero-top">
              <div class="mc-hero-copy">
                <div class="mc-hero-live"><i></i>实时 · 2026 年 12 月 28 日 · 数据更新于 2 分钟前</div>
                <h1>经营总览</h1>
                <p class="mc-hero-lead">本月集团在册 <u>${total.toLocaleString("zh-CN")} 人</u>，项目到岗率 <u>${coverage}%</u>，低于 96% 目标，仍有 <u>${(planned - actual).toLocaleString("zh-CN")} 人</u>缺口待补齐；人工成本在预算内。</p>
              </div>
              <div class="page-actions">
                <button class="btn btn-secondary" data-action="export-brief"><i class="ti ti-download"></i>导出经营简报</button>
                <button class="btn btn-primary" data-action="open-add-employee"><i class="ti ti-user-plus"></i>新增人员</button>
              </div>
            </div>
            <div class="mc-hero-kpis">
              <div class="mc-kpi"><span class="mc-kpi-label">集团在册人数</span><div class="mc-kpi-value" data-count="${total}" data-decimals="0">${total.toLocaleString("zh-CN")}<small>人</small></div><div class="mc-kpi-foot"><span class="mc-kpi-delta">↑ ${(HR_YEAR.monthNet / HR_MONTHLY[10].headcount * 100).toFixed(2)}%</span>较上月净增 ${HR_YEAR.monthNet} 人</div></div>
              <div class="mc-kpi"><span class="mc-kpi-label">项目人员到岗率</span><div class="mc-kpi-value" data-count="${coverage}" data-decimals="1">${coverage}<small>%</small></div><div class="mc-kpi-foot"><span class="mc-kpi-delta is-alert">↓ 0.6pt</span>缺口 ${planned - actual} 人</div></div>
              <div class="mc-kpi"><span class="mc-kpi-label">本月综合出勤率</span><div class="mc-kpi-value" data-count="97.18" data-decimals="2">97.18<small>%</small></div><div class="mc-kpi-foot"><span class="mc-kpi-delta">↑ 0.36pt</span>异常待处理 46 条</div></div>
              <div class="mc-kpi"><span class="mc-kpi-label">本月人工成本</span><div class="mc-kpi-value" data-count="56.82" data-decimals="2" data-prefix="¥">¥56.82<small>百万</small></div><div class="mc-kpi-foot"><span class="mc-kpi-delta">预算内</span>预算执行率 ${(HR_YEAR.payrollTotal / HR_YEAR.payrollBudget * 100).toFixed(1)}%</div></div>
              <div class="mc-kpi"><span class="mc-kpi-label">待审批事项</span><div class="mc-kpi-value" data-count="${pending}" data-decimals="0">${pending}<small>项</small></div><div class="mc-kpi-foot"><span class="mc-kpi-delta">待处理</span>需管理层确认</div></div>
            </div>
          </div>
        </section>

        <section class="content-grid wide-left mc-lift">
          <article class="mc-card">
            <div class="card-head">
              <div class="card-title"><h2>人力规模与交付保障趋势</h2><p>近 12 个月在册人数、项目在岗人数与交付目标覆盖</p></div>
              <div class="card-tools">
                <div class="segmented" data-segmented="trend">
                  <button class="active" type="button">规模</button><button type="button">到岗率</button>
                </div>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-summary">
                <div class="chart-main"><strong>${total.toLocaleString("zh-CN")}</strong><span>当前在册 · 全年入职 ${fmt(HR_YEAR.hires)} / 离职 ${fmt(HR_YEAR.exits)} · 净增 ${HR_YEAR.net} 人</span></div>
                <div class="legend"><span><i style="background:#1a56db"></i>在册人数</span><span><i style="background:#a3bdf5"></i>项目在岗</span></div>
              </div>
              <div class="trend-chart">
                <svg viewBox="0 0 680 190" role="img" aria-label="2026 年人员规模趋势图">
                  <defs>
                    <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#3d74e6" stop-opacity=".22"/>
                      <stop offset="100%" stop-color="#3d74e6" stop-opacity=".015"/>
                    </linearGradient>
                  </defs>
                  ${[8.6, 8.2, 7.8, 7.4, 7.0].map((v, i) => `<line class="chart-grid-line" x1="48" y1="${24 + i * 33}" x2="660" y2="${24 + i * 33}"/><text class="chart-axis-label" x="9" y="${28 + i * 33}">${v.toFixed(1)}k</text>`).join("")}
                  ${trendSvg()}
                  ${["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"].map((m, i) => `<text class="chart-axis-label" x="${52 + i * 55}" y="177" text-anchor="middle">${m}</text>`).join("")}
                </svg>
              </div>
            </div>
          </article>

          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>今日待办</h2><p>需要管理者关注的事项</p></div><button class="link-button" data-nav="approvals">查看全部 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body">
              <div class="todo-list">
                <div class="todo-item"><span class="todo-icon"><i class="ti ti-checks"></i></span><div class="todo-copy"><strong>待审批事项</strong><small>调岗、付款、调薪与采购</small></div><span class="todo-count">${pending}</span></div>
                <div class="todo-item"><span class="todo-icon red"><i class="ti ti-clock-exclamation"></i></span><div class="todo-copy"><strong>考勤异常待确认</strong><small>主要集中在夜班与跨班人员</small></div><span class="todo-count">46</span></div>
                <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-user-search"></i></span><div class="todo-copy"><strong>关键岗位招聘</strong><small>面试与录用跟进</small></div><span class="todo-count">12</span></div>
                <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-file-alert"></i></span><div class="todo-copy"><strong>内审整改待复核</strong><small>3 项临近整改期限</small></div><span class="todo-count">5</span></div>
              </div>
            </div>
          </article>
        </section>

        <section class="risk-panel">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>重点项目交付矩阵</h2><p>按项目在岗、服务质量和考勤情况综合观察</p></div><button class="link-button" data-nav="projects">项目全景 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>项目</th><th>负责人</th><th>在岗 / 计划</th><th>到岗覆盖</th><th>服务质量</th><th>状态</th></tr></thead>
                <tbody>
                  ${topProjects.map((p) => {
                    const ratio = Math.round((p.actual / p.planned) * 100);
                    return `<tr class="clickable" data-project="${p.code}">
                      <td><div class="cell-primary"><span><strong>${p.name}</strong><small>${p.code} · ${p.type}</small></span></div></td>
                      <td>${p.manager}</td>
                      <td class="mono">${p.actual.toLocaleString()} / ${p.planned.toLocaleString()}</td>
                      <td><div class="project-progress"><div class="mini-progress"><i style="width:${ratio}%" class="${ratio < 97 ? "danger" : ""}"></i></div><strong>${ratio}%</strong></div></td>
                      <td class="mono">${p.quality}%</td>
                      <td><span class="status-badge ${p.risk === "正常" ? "status-green" : "status-amber"}">${p.risk}</span></td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </article>

          <div style="display:flex;flex-direction:column;gap:16px">
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>运营中心分布</h2><p>在册人员区域结构</p></div></div>
              <div class="card-body">
                <div class="donut-wrap">
                  <div class="donut"><div class="donut-center"><strong>${total.toLocaleString("zh-CN")}</strong><small>在册人员</small></div></div>
                  <div class="region-list">
                    ${regionRows(false)}
                  </div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>经营风险提示</h2><p>需在近期处理的风险</p></div><button class="link-button" data-nav="audit">内审看板 <i class="ti ti-arrow-right"></i></button></div>
              <div class="card-body">
                <div class="risk-list">
                  <div class="risk-item"><span class="alert-icon red"><i class="ti ti-user-off"></i></span><div class="risk-copy"><strong>审核项目人员缺口</strong><small>内容审核事业部 · 高于 3% 预警线</small></div><span class="risk-value">44</span></div>
                  <div class="risk-item"><span class="alert-icon amber"><i class="ti ti-clock-exclamation"></i></span><div class="risk-copy"><strong>夜班考勤异常</strong><small>华东运营中心 · 待班组确认</small></div><span class="risk-value">17</span></div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section class="content-grid equal">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>人员动态</h2><p>近 24 小时组织与用工变化</p></div><button class="link-button" data-nav="employees">员工档案 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body">
              <div class="activity-list">
                <div class="activity-item"><span class="avatar avatar-md avatar-green">许</span><div class="activity-copy"><p><strong>许嘉禾</strong> 发起核心交付团队年度调薪，23 人进入审批。</p><time>09:36</time></div></div>
                <div class="activity-item"><span class="avatar avatar-md avatar-gold">姜</span><div class="activity-copy"><p><strong>姜晚晴</strong> 提交大促项目跨中心支援调岗，涉及 18 人。</p><time>09:20</time></div></div>
                <div class="activity-item"><span class="avatar avatar-md avatar-blue">程</span><div class="activity-copy"><p><strong>程予安</strong> 完成今日 12 名客服岗候选人面试安排。</p><time>08:48</time></div></div>
                <div class="activity-item"><span class="avatar avatar-md avatar-plum">谢</span><div class="activity-copy"><p><strong>谢云舟</strong> 确认内容审核项目 2 名成员离职替补方案。</p><time>08:25</time></div></div>
              </div>
            </div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>用工结构</h2><p>按用工类型观察灵活用工占比</p></div></div>
            <div class="card-body">
              <div class="region-list">
                ${[["全职员工", HR_STATS.type["全职"] || 0, ""], ["项目制用工", HR_STATS.type["项目制"] || 0, "#a3bdf5"], ["非全日制", HR_STATS.type["非全日制"] || 0, "#6e97ee"], ["实习与外包协作", (HR_STATS.type["实习"] || 0) + (HR_STATS.type["外包协作"] || 0), "#a9adb5"]].map((r) => `<div><div class="region-item-top"><span>${r[0]}</span><strong>${pctOf(r[1]).toFixed(1)}% · ${fmt(r[1])} 人</strong></div><div class="mini-progress"><i style="width:${pctOf(r[1]).toFixed(1)}%${r[2] ? ";background:" + r[2] : ""}"></i></div></div>`).join("")}
              </div>
            </div>
          </article>
        </section>
        ${dashboardExtras()}
      </div>`;
  }

  function renderOrganization() {
    const ownerByCode = {
      CEO: FUNCTION_PEOPLE.ceo,
      HR: FUNCTION_PEOPLE.hr,
      ADM: FUNCTION_PEOPLE.admin,
      FIN: FUNCTION_PEOPLE.finance,
      IA: FUNCTION_PEOPLE.audit,
      PMO: FUNCTION_PEOPLE.pmo,
      CC: "徐知远",
      EC: "姜晚晴",
      RM: "谢云舟",
      DS: "叶青禾"
    };
    const ownerTitle = {
      CEO: "集团总经理",
      HR: "人力资源总监",
      ADM: "行政总监",
      FIN: "财务总监",
      IA: "审计总监",
      PMO: "交付运营副总裁",
      CC: "事业部总经理",
      EC: "事业部总经理",
      RM: "事业部总经理",
      DS: "事业部总经理"
    };
    return `
      <div class="page-enter">
        ${pageHead("ORGANIZATION DESIGN", "组织与岗位", "集团职能、交付事业部与运营中心权责清晰，关键管理岗位 100% 到岗", `
          <button class="btn btn-secondary" data-action="export-org"><i class="ti ti-download"></i>导出组织名册</button>
          <button class="btn btn-primary" data-action="open-add-employee"><i class="ti ti-user-plus"></i>新增人员</button>
        `)}

        <section class="org-overview">
          <article class="org-lead-card">
            <span class="org-lead-label">集团经营管理责任人</span>
            <div class="org-lead-person"><span class="avatar avatar-lg" style="background:#dbe6fd;color:#0a2a6e;border-radius:12px">顾</span><div><strong>顾承岳</strong><small>集团总经理 · 总经办</small></div></div>
            <p class="org-lead-quote">以客户交付为中心，建立“集团管控—事业部经营—项目交付—班组执行”的四级责任体系。</p>
          </article>
          <div class="org-metrics">
            <div class="org-metric"><span>在册人员</span><strong>${EMPLOYEES.length.toLocaleString("zh-CN")}</strong><small>全职占比 ${pctOf(HR_STATS.type["全职"] || 0).toFixed(1)}% · 试用期 ${fmt(HR_STATS.status["试用期"] || 0)} 人</small></div>
            <div class="org-metric"><span>组织单元</span><strong>42</strong><small>中心 6 · 事业部 4 · 项目部 32</small></div>
            <div class="org-metric"><span>岗位序列</span><strong>86</strong><small>管理、专业、交付与支持</small></div>
            <div class="org-metric"><span>管理岗位配置率</span><strong>100%</strong><small>关键岗位均设责任人</small></div>
            <div class="org-metric"><span>运营中心</span><strong>3</strong><small>华北 · 华东 · 西南</small></div>
            <div class="org-metric"><span>管理跨度</span><strong>1 : 12</strong><small>一线班组平均管理幅度</small></div>
          </div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>集团职能与业务单元</h2><p>点击部门查看对应人员档案</p></div><span class="status-badge status-green">岗位配置完整</span></div>
            <div class="card-body">
              <div class="department-grid">
                ${DEPARTMENTS.map((dept, index) => `
                  <article class="department-card ${index === 0 ? "featured" : ""}" data-department="${dept.name}" tabindex="0">
                    <div class="department-card-top">
                      <span class="department-glyph"><i class="ti ${dept.icon}"></i></span>
                      <div class="department-headcount"><strong>${dept.count.toLocaleString("zh-CN")}</strong><small>在册人数</small></div>
                    </div>
                    <h3>${dept.name}</h3>
                    <p>${dept.detail}</p>
                    <div class="department-owner">
                      <span class="avatar avatar-sm ${index % 2 ? "avatar-gold" : "avatar-green"}">${avatarInitial(ownerByCode[dept.code])}</span>
                      <span><strong>${ownerByCode[dept.code]}</strong><small>${ownerTitle[dept.code]}</small></span>
                    </div>
                  </article>
                `).join("")}
              </div>
            </div>
          </article>

          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>关键岗位覆盖</h2><p>每个角色均已配置责任人及备份</p></div></div>
            <div class="card-body" style="padding-top:4px">
              <div class="todo-list">
                ${[
                  ["ti-building-bank", "总经办 / 经营管理", "顾承岳 · 苏婉宁", "green"],
                  ["ti-users", "人事 / 招聘 / 薪酬 / 行政", "林知夏 · 杜远洲", ""],
                  ["ti-report-money", "会计 / 资金 / 税务 / 结算", "梁书仪 · 宋谨行", "blue"],
                  ["ti-shield-check", "内审 / 内控 / 调查", "纪明远 · 温衡", "amber"],
                  ["ti-route", "PMO / 劳动力规划", "陆景行 · 陈望舒", ""],
                  ["ti-headset", "项目经理 / 班组长 / 质检", "10 名项目经理到岗", "blue"]
                ].map((item) => `<div class="todo-item"><span class="todo-icon ${item[3]}"><i class="ti ${item[0]}"></i></span><div class="todo-copy"><strong>${item[1]}</strong><small>${item[2]}</small></div><i class="ti ti-circle-check" style="color:#3d74e6;font-size:16px"></i></div>`).join("")}
              </div>
            </div>
          </aside>
        </section>

        <section class="content-grid">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>管理与专业岗位负责人</h2><p>演示人员均为虚构，覆盖经营管理所需岗位</p></div><button class="link-button" data-nav="employees">全部档案 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>姓名</th><th>岗位</th><th>所属部门</th><th>主要职责</th><th>状态</th></tr></thead>
                <tbody>
                  ${QUICK_LEADERS.slice(0, 8).map((person, i) => `<tr class="clickable" data-employee="${person.index}"><td><div class="cell-primary"><span class="avatar avatar-md ${["avatar-green","avatar-gold","avatar-blue","avatar-plum"][i%4]}">${avatarInitial(person.name)}</span><span><strong>${person.name}</strong><small>${EMPLOYEES[person.index].id}</small></span></div></td><td>${person.position}</td><td>${EMPLOYEES[person.index].department}</td><td>${["集团经营管理与重大决策", "人力资源体系与组织发展", "人员配置与核心人才引进", "薪酬绩效与激励管理", "员工关系与用工合规", "华北业务伙伴支持", "华东业务伙伴支持", "西南业务伙伴支持"][i]}</td><td><span class="status-badge status-green">在岗</span></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>运营中心配置</h2><p>区域负责人及在册分布</p></div></div>
            <div class="card-body">
              <div class="region-list" style="gap:19px">
                ${regionRows(true)}
              </div>
              <div class="formula-band" style="margin-top:20px"><span>区域治理原则</span><strong>业务线负责交付</strong><i>+</i><strong>区域负责现场保障</strong><i>+</i><strong>职能中心统一标准</strong></div>
            </div>
          </article>
        </section>
      </div>`;
  }

  function filteredEmployees() {
    const f = state.employeeFilters;
    const query = f.query.trim().toLowerCase();
    return EMPLOYEES.filter((employee) => {
      if (query && !`${employee.name} ${employee.id} ${employee.position} ${employee.project}`.toLowerCase().includes(query)) return false;
      if (f.department && employee.department !== f.department) return false;
      if (f.project && employee.project !== f.project) return false;
      if (f.status && employee.status !== f.status) return false;
      return true;
    });
  }

  function renderEmployees() {
    const list = filteredEmployees();
    const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    if (state.employeePage > totalPages) state.employeePage = totalPages;
    const start = (state.employeePage - 1) * state.pageSize;
    const pageItems = list.slice(start, start + state.pageSize);
    const f = state.employeeFilters;
    const pageButtons = [];
    for (let p = Math.max(1, state.employeePage - 2); p <= Math.min(totalPages, state.employeePage + 2); p += 1) {
      pageButtons.push(`<button type="button" class="${p === state.employeePage ? "active" : ""}" data-page-number="${p}">${p}</button>`);
    }

    return `
      <div class="page-enter">
        ${pageHead("EMPLOYEE MASTER DATA", "员工档案", "统一管理人员主数据、项目归属、用工类型与在职状态", `
          <button class="btn btn-secondary" data-action="export-employees"><i class="ti ti-file-spreadsheet"></i>导出当前名单</button>
          <button class="btn btn-primary" data-action="open-add-employee"><i class="ti ti-user-plus"></i>新增人员</button>
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>当前名单</span><strong>${list.length.toLocaleString("zh-CN")}</strong><small>筛选结果</small></div>
          <div class="summary-cell"><span>全职员工</span><strong>${EMPLOYEES.filter((e) => e.type === "全职").length.toLocaleString("zh-CN")}</strong><small class="good">占比 ${pctOf(HR_STATS.type["全职"] || 0).toFixed(1)}%</small></div>
          <div class="summary-cell"><span>项目制与灵活用工</span><strong>${EMPLOYEES.filter((e) => e.type !== "全职").length.toLocaleString("zh-CN")}</strong><small>试用期 ${fmt(HR_STATS.status["试用期"] || 0)} 人 · 30 天内合同到期 ${fmt(HR_STATS.contractDue30)} 人</small></div>
          <div class="summary-cell"><span>人员数据完整率</span><strong>99.8%</strong><small class="warn">18 份资料待补充</small></div>
        </section>

        <section class="mc-card">
          <div class="toolbar">
            <div class="field"><i class="ti ti-search"></i><input id="employeeSearch" type="search" value="${escapeHtml(f.query)}" placeholder="搜索姓名、工号、岗位或项目" /></div>
            <div class="field"><select id="employeeDepartment"><option value="">全部部门</option>${DEPARTMENTS.map((d) => `<option value="${escapeHtml(d.name)}" ${f.department === d.name ? "selected" : ""}>${d.short}</option>`).join("")}</select></div>
            <div class="field"><select id="employeeProject"><option value="">全部项目</option><option value="集团职能" ${f.project === "集团职能" ? "selected" : ""}>集团职能</option>${PROJECTS.map((p) => `<option value="${p.code}" ${f.project === p.code ? "selected" : ""}>${p.code} · ${p.name}</option>`).join("")}</select></div>
            <div class="field"><select id="employeeStatus"><option value="">全部状态</option>${["在职","试用期","休假","待离职"].map((s) => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
            <span class="toolbar-spacer"></span>
            <button class="btn btn-ghost btn-sm" data-action="clear-employee-filters"><i class="ti ti-filter-off"></i>清除筛选</button>
          </div>
          <div class="employee-table-wrap">
            ${pageItems.length ? `<table class="mc-table">
              <thead><tr><th>员工</th><th>部门 / 项目</th><th>岗位</th><th>运营中心</th><th>用工类型</th><th>入职日期</th><th>状态</th><th></th></tr></thead>
              <tbody>
                ${pageItems.map((employee) => {
                  const index = EMPLOYEES.indexOf(employee);
                  return `<tr class="clickable" data-employee="${index}">
                    <td><button class="employee-name-button" type="button"><span class="avatar avatar-md ${employee.avatarTone}">${avatarInitial(employee.name)}</span><span><strong style="display:block;font-size:12.5px">${escapeHtml(employee.name)}</strong><small class="mono" style="color:var(--mc-muted);font-size:11px">${employee.id}</small></span></button></td>
                    <td><strong style="display:block;color:var(--mc-ink);font-size:12px;font-weight:550">${employee.department}</strong><small style="color:var(--mc-muted);font-size:11px">${employee.project === "集团职能" ? employee.project : PROJECTS.find((p) => p.code === employee.project)?.name || employee.project}</small></td>
                    <td>${employee.position}</td><td>${employee.region.replace("运营中心", "")}</td><td>${employee.type}</td><td class="mono">${employee.hireDate}</td>
                    <td><span class="status-badge ${employee.status === "在职" ? "status-green" : employee.status === "试用期" ? "status-blue" : employee.status === "休假" ? "status-amber" : "status-red"}">${employee.status}</span></td>
                    <td><i class="ti ti-chevron-right" style="color:#a3a4a9"></i></td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>` : `<div class="empty-state"><i class="ti ti-user-search"></i><strong>没有符合条件的员工</strong><span>调整关键词或筛选条件后再试</span></div>`}
          </div>
          <div class="table-meta">
            <span>第 ${list.length ? start + 1 : 0}–${Math.min(start + state.pageSize, list.length)} 条，共 ${list.length.toLocaleString("zh-CN")} 条</span>
            <div class="pagination">
              <button type="button" data-page-number="${state.employeePage - 1}" ${state.employeePage === 1 ? "disabled" : ""}><i class="ti ti-chevron-left"></i></button>
              ${pageButtons.join("")}
              <button type="button" data-page-number="${state.employeePage + 1}" ${state.employeePage === totalPages ? "disabled" : ""}><i class="ti ti-chevron-right"></i></button>
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderRecruitment() {
    const vacancies = [
      ["电商客服专员", "电商客服事业部", "大促项目增补", 36, 24, "姜晚晴", "进行中"],
      ["内容审核专员", "内容审核事业部", "夜班项目补员", 22, 9, "谢云舟", "紧缺"],
      ["数据标注师", "数据服务事业部", "大模型标注扩项", 18, 14, "叶青禾", "进行中"],
      ["电话回访专员", "呼叫中心事业部", "金融回访新批次", 12, 8, "温予宁", "进行中"],
      ["项目经理", "项目管理办公室", "西南新项目储备", 3, 1, "陆景行", "关注"],
      ["薪酬核算专员", "人力资源中心", "共享服务增编", 2, 2, "许嘉禾", "即将关闭"]
    ];
    return `
      <div class="page-enter">
        ${pageHead("TALENT ACQUISITION", "招聘与入职", "围绕项目交付缺口安排招聘优先级，并跟踪候选人从初试到入职的全流程", `
          <button class="btn btn-secondary" data-action="export-recruitment"><i class="ti ti-download"></i>导出招聘周报</button>
          <button class="btn btn-primary" data-action="new-requisition"><i class="ti ti-plus"></i>发起招聘需求</button>
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>开放岗位</span><strong>93</strong><small>6 个招聘需求进行中</small></div>
          <div class="summary-cell"><span>本月已到岗</span><strong>186</strong><small class="good">较计划提前 9 人</small></div>
          <div class="summary-cell"><span>候选人池</span><strong>428</strong><small>近 30 天有效简历</small></div>
          <div class="summary-cell"><span>平均招聘周期</span><strong>8.6 天</strong><small class="good">较上月缩短 1.2 天</small></div>
        </section>

        <section class="mc-card" style="margin-bottom:16px">
          <div class="card-head"><div class="card-title"><h2>候选人转化漏斗</h2><p>一线交付岗位 · 本月累计</p></div><span class="status-badge status-green">转化优于目标</span></div>
          <div class="card-body">
            <div class="pipeline">
              <div class="pipeline-stage"><span>有效简历</span><strong>428</strong><div class="mini-progress"><i style="width:100%"></i></div></div>
              <div class="pipeline-stage"><span>电话初筛</span><strong>286</strong><div class="mini-progress"><i style="width:67%"></i></div></div>
              <div class="pipeline-stage"><span>安排面试</span><strong>219</strong><div class="mini-progress"><i style="width:51%"></i></div></div>
              <div class="pipeline-stage"><span>通过录用</span><strong>207</strong><div class="mini-progress"><i style="width:48%;background:#a3bdf5"></i></div></div>
              <div class="pipeline-stage"><span>实际到岗</span><strong>186</strong><div class="mini-progress"><i style="width:43%;background:#1a56db"></i></div></div>
            </div>
          </div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>招聘需求执行看板</h2><p>按项目缺口、负责和到岗进度管理</p></div><button class="link-button" data-nav="projects">交付项目 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>招聘岗位 / 需求</th><th>用人部门</th><th>缺口</th><th>到岗进度</th><th>招聘负责人</th><th>状态</th><th></th></tr></thead>
                <tbody>
                  ${vacancies.map((v, i) => `<tr class="clickable" data-action="schedule-interviews"><td><div class="cell-primary"><span><strong>${v[0]}</strong><small>${v[2]}</small></span></div></td><td>${v[1]}</td><td class="mono" style="color:${v[3] > 20 ? "var(--mc-red)" : "var(--mc-ink)"};font-weight:600">${v[3]}</td><td><div class="project-progress"><div class="mini-progress"><i style="width:${Math.round((v[4]/(v[3]+v[4]))*100)}%"></i></div><strong>${v[4]}/${v[3]+v[4]}</strong></div></td><td>${v[5]}</td><td><span class="status-badge ${v[6] === "紧缺" ? "status-red" : v[6] === "即将关闭" ? "status-green" : v[6] === "关注" ? "status-amber" : "status-blue"}">${v[6]}</span></td><td><i class="ti ti-chevron-right" style="color:#a3a4a9"></i></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </article>

          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>今日面试安排</h2><p>12 人 · 4 个岗位</p></div><button class="link-button" data-action="schedule-interviews">日程</button></div>
            <div class="card-body" style="padding-top:5px">
              <div class="todo-list">
                <div class="todo-item"><span class="avatar avatar-md avatar-green">罗</span><div class="todo-copy"><strong>罗嘉禾 · 电商客服专员</strong><small>10:00 · 华东运营中心 · 线上面试</small></div><span class="status-badge status-blue">待面试</span></div>
                <div class="todo-item"><span class="avatar avatar-md avatar-gold">唐</span><div class="todo-copy"><strong>唐予宁 · 内容审核专员</strong><small>11:00 · 华北运营中心 · 群面</small></div><span class="status-badge status-blue">待面试</span></div>
                <div class="todo-item"><span class="avatar avatar-md avatar-blue">贺</span><div class="todo-copy"><strong>贺见山 · 数据标注师</strong><small>14:00 · 西南运营中心 · 复试</small></div><span class="status-badge status-amber">待复试</span></div>
                <div class="todo-item"><span class="avatar avatar-md avatar-plum">苏</span><div class="todo-copy"><strong>苏晚晴 · 项目经理</strong><small>15:30 · 总部会议室 · 终面</small></div><span class="status-badge status-green">已通过</span></div>
              </div>
            </div>
          </aside>
        </section>

        <section class="mc-card" style="margin-top:16px">
          <div class="card-head"><div class="card-title"><h2>新员工入职进度</h2><p>本周 42 人入职 · 当前 9 人办理中</p></div><button class="link-button" data-nav="employees">人员档案 <i class="ti ti-arrow-right"></i></button></div>
          <div class="card-body">
            <div class="payroll-flow">
              <div class="flow-step done"><span class="flow-marker"><i class="ti ti-check"></i></span><div><strong>录用确认</strong><small>42 人已完成</small></div></div>
              <div class="flow-step done"><span class="flow-marker"><i class="ti ti-check"></i></span><div><strong>资料收集</strong><small>40 人已完成</small></div></div>
              <div class="flow-step current"><span class="flow-marker"><i class="ti ti-file-text"></i></span><div><strong>合同审批</strong><small>9 人办理中</small></div></div>
              <div class="flow-step"><span class="flow-marker"><i class="ti ti-id-badge-2"></i></span><div><strong>账号与工位</strong><small>待完成</small></div></div>
              <div class="flow-step"><span class="flow-marker"><i class="ti ti-user-check"></i></span><div><strong>正式到岗</strong><small>待完成</small></div></div>
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderScheduling() {
    const people = [
      ["许言川", "运营主管", "avatar-teal"], ["方景和", "班组长", "avatar-blue"], ["苏明澈", "班组长", "avatar-gold"], ["顾屿", "质检专员", "avatar-plum"],
      ["宋予川", "班组长", "avatar-green"], ["林见山", "培训师", "avatar-slate"], ["周以安", "排班专员", "avatar-red"], ["叶星阑", "客服专员", "avatar-teal"]
    ];
    const shifts = [
      ["morning", "早班 08–16"], ["day", "日班 09–18"], ["night", "夜班 20–05"], ["rest", "休息"], ["rest", "休息"], ["shift", "待排"], ["night", "夜班 20–05"]
    ];
    const rows = people.map((person, r) => {
      const cells = Array.from({ length: 7 }, (_, c) => {
        let shift = shifts[(r * 2 + c * 3) % shifts.length];
        if (r === 0) shift = c < 5 ? ["morning", "早班 08–16"] : ["rest", "休息"];
        if (r === 2) shift = c === 3 || c === 4 ? ["rest", "休息"] : c === 6 ? ["night", "夜班 20–05"] : ["day", "日班 09–18"];
        if (r === 6) shift = c < 5 ? ["day", "日班 09–18"] : ["rest", "休息"];
        if (shift[0] === "shift") shift = ["morning", "早班 08–16"];
        return `<td><span class="shift ${shift[0]}">${shift[1]}</span></td>`;
      }).join("");
      return `<tr><td class="schedule-person"><span class="avatar avatar-sm ${person[2]}">${avatarInitial(person[0])}</span><span><strong>${person[0]}</strong><small>${person[1]} · 早班组</small></span></td>${cells}</tr>`;
    }).join("");
    const anomalies = [
      ["MC00318", "苏明澈", "夜班下班未打卡", "12-27 20:00–05:00", "华东运营中心"],
      ["MC00674", "顾予安", "排班与打卡班次不一致", "12-27 日班 / 夜班打卡", "华北运营中心"],
      ["MC01186", "唐景宁", "连续工时超过 10 小时", "12-27 实际上班 10.4h", "西南运营中心"]
    ].filter((item) => !state.resolvedAnomalies.includes(item[0]));
    return `
      <div class="page-enter">
        ${pageHead("WORKFORCE MANAGEMENT", "排班与考勤", "面向多班次、跨昼夜项目，管理排班覆盖、人员出勤与异常处理", `
          <button class="btn btn-secondary" data-action="sync-attendance"><i class="ti ti-refresh"></i>同步考勤设备</button>
          <button class="btn btn-primary" data-action="auto-schedule"><i class="ti ti-wand"></i>智能排班建议</button>
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>排班覆盖率</span><strong>98.6%</strong><small class="good">未来 7 天已排 7,694 人</small></div>
          <div class="summary-cell"><span>今日出勤率</span><strong>97.18%</strong><small class="good">环比上升 0.36 个百分点</small></div>
          <div class="summary-cell"><span>夜班在岗</span><strong>1,248</strong><small>覆盖 16 个项目班组</small></div>
          <div class="summary-cell"><span>异常待确认</span><strong>${43 + anomalies.length}</strong><small class="warn">${anomalies.length} 条高危异常待处理</small></div>
        </section>

        <section class="mc-card" style="margin-bottom:16px">
          <div class="card-head">
            <div class="card-title"><h2>项目排班表 · 通信呼入服务项目</h2><p>MC-P01 · 华北运营中心 · 班组长视图</p></div>
            <div class="card-tools">
              <div class="field"><select id="scheduleProject"><option>MC-P01 · 通信呼入服务项目</option><option>MC-P02 · 电商全渠道客服项目</option><option>MC-P03 · 内容安全图文审核项目</option></select></div>
              <div class="week-controls"><button type="button" data-action="prev-week"><i class="ti ti-chevron-left"></i></button><strong>12月28日 – 1月3日</strong><button type="button" data-action="next-week"><i class="ti ti-chevron-right"></i></button></div>
            </div>
          </div>
          <div class="schedule-wrap">
            <table class="schedule-table">
              <thead><tr><th>人员 / 班组</th><th>周一<br><small>12-28</small></th><th>周二<br><small>12-29</small></th><th>周三<br><small>12-30</small></th><th>周四<br><small>12-31</small></th><th>周五<br><small>01-01</small></th><th>周六<br><small>01-02</small></th><th>周日<br><small>01-03</small></th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="table-meta"><div class="legend"><span><i style="background:#1a56db"></i>早班 08:00–16:00</span><span><i style="background:#6e97ee"></i>日班 09:00–18:00</span><span><i style="background:#0a2a6e"></i>夜班 20:00–05:00</span><span><i style="background:#d5d6d9"></i>休息</span></div><span>排班工时已按项目规则校验</span></div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>考勤异常待办</h2><p>优先展示影响薪资计算的高风险异常</p></div><span class="status-badge ${anomalies.length ? "status-red" : "status-green"}">${anomalies.length ? anomalies.length + " 条待处理" : "已全部处理"}</span></div>
            <div class="card-body flush">
              ${anomalies.length ? `<table class="mc-table"><thead><tr><th>员工</th><th>异常类型</th><th>发生时间</th><th>所属中心</th><th>操作</th></tr></thead><tbody>${anomalies.map((a) => `<tr><td><div class="cell-primary"><span class="avatar avatar-md avatar-soft">${avatarInitial(a[1])}</span><span><strong>${a[1]}</strong><small class="mono">${a[0]}</small></span></div></td><td><span class="status-badge status-red">${a[2]}</span></td><td class="mono">${a[3]}</td><td>${a[4]}</td><td><button class="btn btn-success-soft btn-sm" data-action="resolve-anomaly" data-id="${a[0]}"><i class="ti ti-check"></i>确认处理</button></td></tr>`).join("")}</tbody></table>` : `<div class="empty-state"><i class="ti ti-circle-check"></i><strong>高危异常已全部处理</strong><span>处理记录已进入考勤操作日志</span></div>`}
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>今日班次分布</h2><p>按在岗时段统计</p></div></div>
            <div class="card-body">
              <div class="region-list">
                <div><div class="region-item-top"><span>早班 08:00–16:00</span><strong>2,684 人</strong></div><div class="mini-progress"><i style="width:82%"></i></div></div>
                <div><div class="region-item-top"><span>日班 09:00–18:00</span><strong>3,142 人</strong></div><div class="mini-progress"><i style="width:96%;background:#6e97ee"></i></div></div>
                <div><div class="region-item-top"><span>夜班 20:00–05:00</span><strong>1,248 人</strong></div><div class="mini-progress"><i style="width:38%;background:#0a2a6e"></i></div></div>
                <div><div class="region-item-top"><span>非全日制 / 弹性班</span><strong>620 人</strong></div><div class="mini-progress"><i style="width:19%;background:#a3bdf5"></i></div></div>
              </div>
            </div>
          </aside>
        </section>
      </div>`;
  }

  function renderProjects() {
    return `
      <div class="page-enter">
        ${pageHead("DELIVERY PORTFOLIO", "项目交付", "统一查看客户项目的人员配置、交付质量、出勤表现与经营风险", `
          <button class="btn btn-secondary" data-action="export-projects"><i class="ti ti-download"></i>导出项目简报</button>
          <button class="btn btn-primary" data-action="new-project"><i class="ti ti-plus"></i>新建项目</button>
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>在管交付项目</span><strong>${PROJECTS.length}</strong><small>覆盖 5 类 BPO 服务</small></div>
          <div class="summary-cell"><span>项目在岗人数</span><strong>7,800</strong><small>计划编制 8,310 人</small></div>
          <div class="summary-cell"><span>综合到岗率</span><strong>93.9%</strong><small class="warn">缺口 510 人</small></div>
          <div class="summary-cell"><span>平均服务质量</span><strong>97.2%</strong><small class="good">高于年度目标 0.7pt</small></div>
        </section>

        <section class="project-grid">
          ${PROJECTS.map((p) => {
            const ratio = Math.round((p.actual / p.planned) * 100);
            return `<article class="project-card" data-project="${p.code}" tabindex="0">
              <div class="project-card-top">
                <div><span class="project-code">${p.code} · ${p.type}</span><h3>${p.name}</h3><p>${p.client} · ${p.region}</p></div>
                <span class="status-badge ${p.risk === "正常" ? "status-green" : "status-amber"}">${p.risk}</span>
              </div>
              <div class="project-numbers">
                <div class="project-number"><span>在岗 / 计划</span><strong>${p.actual.toLocaleString()} / ${p.planned.toLocaleString()}</strong></div>
                <div class="project-number"><span>服务质量</span><strong>${p.quality}%</strong></div>
                <div class="project-number"><span>出勤率</span><strong>${p.attendance}%</strong></div>
              </div>
              <div class="project-card-top" style="align-items:center">
                <div class="project-staffing" style="flex:1"><span class="avatar avatar-sm ${p.color}">${avatarInitial(p.manager)}</span><div><div style="font-size:11px;color:var(--mc-muted)">项目经理</div><div style="font-size:12px;font-weight:600">${p.manager}</div></div></div>
                <div style="width:110px"><div class="project-progress"><div class="mini-progress"><i style="width:${ratio}%" class="${ratio < 97 ? "danger" : ""}"></i></div><strong>${ratio}%</strong></div><div style="text-align:right;font-size:10px;color:var(--mc-muted);margin-top:3px">岗位覆盖</div></div>
              </div>
            </article>`;
          }).join("")}
        </section>
      </div>`;
  }

  function renderPayroll() {
    const stage = state.payrollStage;
    const steps = [
      ["考勤锁定", "12-26 已完成"],
      ["绩效确认", "12-27 已完成"],
      ["薪酬核算", stage >= 4 ? "12-28 已完成" : "处理中 · 92%"],
      ["财务复核", stage >= 5 ? "12-29 已完成" : stage >= 4 ? "等待发起" : "待处理"],
      ["审批发放", "计划 12-30"]
    ];
    return `
      <div class="page-enter">
        ${pageHead("PAYROLL", "薪酬核算", "融合考勤、项目绩效与薪酬规则，按月完成核算、复核和发放", `
          <button class="btn btn-secondary" data-action="export-payroll"><i class="ti ti-file-spreadsheet"></i>薪酬汇总表</button>
          ${stage < 5 ? `<button class="btn btn-primary" data-action="advance-payroll"><i class="ti ti-send"></i>${stage === 3 ? "发起财务复核" : "提交发放审批"}</button>` : `<span class="status-badge status-green">已提交发放审批</span>`}
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>本月人工成本</span><strong>¥56.82M</strong><small>应发 ¥${M(PAYROLL_UNITS.reduce((a, u) => a + u.total - u.social, 0))} + 单位社保公积金</small></div>
          <div class="summary-cell"><span>已核算人数</span><strong>${stage >= 4 ? EMPLOYEES.length.toLocaleString("zh-CN") : "7,558"}</strong><small class="${stage >= 4 ? "good" : "warn"}">${stage >= 4 ? "全员核算完成" : "完成 92.0%"}</small></div>
          <div class="summary-cell"><span>人工成本预算</span><strong>¥58.94M</strong><small class="good">结余 ¥2.12M</small></div>
          <div class="summary-cell"><span>数据校验结果</span><strong>0 项</strong><small class="good">通过 36 项核算规则</small></div>
        </section>

        <section class="mc-card" style="margin-bottom:16px">
          <div class="card-head"><div class="card-title"><h2>2026 年 12 月薪酬核算进度</h2><p>当前周期：12 月 1 日–12 月 31 日 · 计划 12 月 30 日发放</p></div><span class="status-badge ${stage >= 4 ? "status-blue" : "status-amber"}">${stage >= 5 ? "待审批发放" : stage >= 4 ? "待财务复核" : "薪酬核算中"}</span></div>
          <div class="card-body">
            <div class="payroll-flow">
              ${steps.map((step, i) => `<div class="flow-step ${i < stage - 1 || (stage >= 5 && i === 3) ? "done" : i === stage - 1 || (stage === 3 && i === 2) ? "current" : ""}"><span class="flow-marker"><i class="ti ${i < stage - 1 || (stage >= 5 && i === 3) ? "ti-check" : i === 2 ? "ti-calculator" : i === 3 ? "ti-file-check" : "ti-send"}"></i></span><div><strong>${step[0]}</strong><small>${step[1]}</small></div></div>`).join("")}
            </div>
          </div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>薪酬构成与项目归集</h2><p>集团职能及事业部薪酬成本归集口径</p></div><div class="segmented"><button class="active" type="button">按部门</button><button type="button">按项目</button></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>核算单元</th><th>在册人数</th><th>基本薪酬</th><th>绩效与奖金</th><th>加班与补贴</th><th>单位社保公积金</th><th>人工成本合计</th></tr></thead>
                <tbody>
                  ${PAYROLL_UNITS.map((u) => `<tr><td><strong style="color:var(--mc-ink)">${u.name}</strong></td><td class="mono">${fmt(u.count)}</td><td class="mono">${M(u.base)}</td><td class="mono">${M(u.bonus)}</td><td class="mono">${M(u.overtime)}</td><td class="mono">${M(u.social)}</td><td class="mono" style="color:var(--mc-ink);font-weight:600">${M(u.total)}</td></tr>`).join("")}
                  <tr class="total-row"><td><strong>合计</strong></td><td class="mono">${fmt(HR_STATS.total)}</td>${["base", "bonus", "overtime", "social", "total"].map((key) => `<td class="mono"><strong>${M(PAYROLL_UNITS.reduce((acc, u) => acc + u[key], 0))}</strong></td>`).join("")}</tr>
                </tbody>
              </table>
            </div>
            <div class="table-meta"><span>薪酬数据为系统生成的演示口径，不对应真实个人薪资。</span><span>币种：人民币</span></div>
          </article>

          <div style="display:flex;flex-direction:column;gap:16px">
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>核算规则校验</h2><p>本月 36 项规则全部通过</p></div><span class="status-badge status-green">校验通过</span></div>
              <div class="card-body" style="padding-top:4px">
                <div class="todo-list">
                  <div class="todo-item"><span class="todo-icon"><i class="ti ti-calendar-check"></i></span><div class="todo-copy"><strong>考勤与休假数据已锁定</strong><small>12 个项目 · 8,216 人</small></div><i class="ti ti-circle-check" style="color:#3d74e6;font-size:16px"></i></div>
                  <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-target-arrow"></i></span><div class="todo-copy"><strong>项目绩效系数已确认</strong><small>10 个项目经理提交完毕</small></div><i class="ti ti-circle-check" style="color:#3d74e6;font-size:16px"></i></div>
                  <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-calculator"></i></span><div class="todo-copy"><strong>个税与社保规则版本</strong><small>2026-12 · 生效中</small></div><i class="ti ti-circle-check" style="color:#3d74e6;font-size:16px"></i></div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>核算口径</h2><p>工资项归集逻辑</p></div></div>
              <div class="card-body"><div class="formula-band"><strong>应发工资</strong><i>+</i><strong>绩效奖金</strong><i>+</i><strong>加班补贴</strong><i>−</i><strong>税前扣款</strong><i>−</i><strong>个人法定扣缴</strong></div></div>
            </article>
          </div>
        </section>
      </div>`;
  }

  function renderFinance() {
    const settlements = [
      ["JS-2612-018", "电商全渠道客服项目", "华东运营中心", "1,360 人", "¥18.42M", "¥14.96M", "23.2%", "待确认"],
      ["JS-2612-017", "内容安全图文审核项目", "华北运营中心", "1,130 人", "¥15.68M", "¥12.84M", "22.1%", "已确认"],
      ["JS-2612-016", "大模型数据标注项目", "西南运营中心", "960 人", "¥14.26M", "¥11.72M", "21.7%", "待确认"],
      ["JS-2612-015", "通信呼入服务项目", "华北运营中心", "1,220 人", "¥12.86M", "¥10.08M", "27.6%", "已确认"],
      ["JS-2612-014", "金融客户回访项目", "华北运营中心", "780 人", "¥8.92M", "¥6.74M", "32.3%", "复核中"],
      ["JS-2612-013", "汽车线索邀约项目", "华东运营中心", "670 人", "¥7.58M", "¥6.12M", "23.9%", "复核中"]
    ];
    return `
      <div class="page-enter">
        ${pageHead("FINANCE OPERATIONS", "财务结算", "按客户项目归集收入、人工成本和运营费用，跟踪结算与毛利表现", `
          <button class="btn btn-secondary" data-action="export-finance"><i class="ti ti-file-invoice"></i>导出结算台账</button>
          <button class="btn btn-primary" data-action="finance-new"><i class="ti ti-plus"></i>新建结算单</button>
        `)}

        <section class="summary-strip">
          <div class="summary-cell"><span>本月项目收入</span><strong>¥72.86M</strong><small class="good">较预算增加 ¥2.18M</small></div>
          <div class="summary-cell"><span>项目直接成本</span><strong>¥55.94M</strong><small>人工成本占 94.2%</small></div>
          <div class="summary-cell"><span>综合毛利率</span><strong>23.2%</strong><small class="good">高于预算 0.8 个百分点</small></div>
          <div class="summary-cell"><span>待结算金额</span><strong>¥41.26M</strong><small class="warn">4 个项目在复核</small></div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>项目结算台账</h2><p>2026 年 12 月 · 收入成本按项目归集</p></div><div class="segmented"><button class="active" type="button">全部项目</button><button type="button">待确认</button></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>结算单 / 项目</th><th>核算人数</th><th>项目收入</th><th>直接成本</th><th>毛利率</th><th>状态</th><th></th></tr></thead>
                <tbody>
                  ${settlements.map((s, i) => `<tr><td><div class="cell-primary"><span><strong>${s[1]}</strong><small class="mono">${s[0]} · ${s[2]}</small></span></div></td><td class="mono">${s[3]}</td><td class="mono">${s[4]}</td><td class="mono">${s[5]}</td><td class="mono" style="color:var(--mc-green-700);font-weight:650">${s[6]}</td><td><span class="status-badge ${s[7] === "已确认" ? "status-green" : s[7] === "复核中" ? "status-blue" : "status-amber"}">${s[7]}</span></td><td><button class="btn btn-secondary btn-sm" data-action="view-settlement" data-id="${s[0]}" ${s[7] === "已确认" ? "disabled" : ""}>${s[7] === "已确认" ? "已归档" : "查看"}</button></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div class="table-meta"><span>共 10 个交付项目 · 当前显示前 6 项</span><span>单位：人民币</span></div>
          </article>

          <div style="display:flex;flex-direction:column;gap:16px">
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>本月回款进度</h2><p>按已开票应收金额跟踪</p></div></div>
              <div class="card-body">
                <div class="ring-summary">
                  <div class="progress-ring" style="--value:78"><span>78%</span></div>
                  <div class="ring-copy"><strong>已回款 ¥56.24M</strong><p>应收总额 ¥72.86M<br>逾期金额 ¥1.86M，占比 2.6%</p></div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>待财务确认</h2><p>来自业务单位和项目交付</p></div><button class="link-button" data-nav="approvals">审批中心 <i class="ti ti-arrow-right"></i></button></div>
              <div class="card-body" style="padding-top:4px">
                <div class="todo-list">
                  <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-file-dollar"></i></span><div class="todo-copy"><strong>项目运营费用结算</strong><small>唐若溪 · ¥186,400.00</small></div><span class="todo-count">1</span></div>
                  <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-file-check"></i></span><div class="todo-copy"><strong>项目月度结算复核</strong><small>电商客服、数据标注项目</small></div><span class="todo-count">2</span></div>
                  <div class="todo-item"><span class="todo-icon red"><i class="ti ti-alert-triangle"></i></span><div class="todo-copy"><strong>成本偏差超阈值</strong><small>汽车线索邀约项目 · 2.1%</small></div><span class="todo-count">1</span></div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>`;
  }

  function renderApprovals() {
    const approvals = getApprovals();
    const pending = approvals.filter((item) => item.status === "pending");
    const handled = approvals.filter((item) => item.status !== "pending");
    const decided = [...handled, ...pending];
    return `
      <div class="page-enter">
        ${pageHead("WORKFLOW CENTER", "审批中心", "统一处理人员、薪酬、付款、采购与合同事项，审批过程全程留痕", `
          <button class="btn btn-secondary" data-action="approval-rules"><i class="ti ti-settings-automation"></i>审批流程配置</button>
          <button class="btn btn-primary" data-action="batch-approve" ${pending.length ? "" : "disabled"}><i class="ti ti-checks"></i>批量通过 ${pending.length ? `(${pending.length})` : ""}</button>
        `)}

        <div class="approval-layout">
          <section class="mc-card">
            <div class="card-head">
              <div class="card-title"><h2>我的待办审批</h2><p>${state.role.name} · ${state.role.role} · ${state.role.canApprove ? "可处理" : "只读观察"}</p></div>
              <div class="segmented"><button class="active" type="button">全部 ${decided.length}</button><button type="button">待我处理 ${pending.length}</button></div>
            </div>
            <div class="approval-list">
              ${decided.length ? decided.map((item) => `
                <article class="approval-item">
                  <span class="todo-icon ${item.urgent ? "amber" : item.type === "付款申请" ? "blue" : ""}"><i class="ti ${item.icon}"></i></span>
                  <div class="approval-copy">
                    <div class="approval-copy-top"><strong>${item.title}</strong><span class="status-badge ${item.status === "approved" ? "status-green" : item.status === "rejected" ? "status-red" : item.urgent ? "status-amber" : "status-blue"}">${item.status === "approved" ? "已通过" : item.status === "rejected" ? "已驳回" : item.urgent ? "优先处理" : "待审批"}</span></div>
                    <p>${item.department} · ${item.requester} · ${item.type}</p>
                    <p style="margin-top:3px;color:var(--mc-ink-2)">${item.detail}</p>
                    <small>${item.id} · ${item.time} · ${item.status === "pending" ? item.level : item.status === "approved" ? `已由 ${state.role.name} 通过` : `已由 ${state.role.name} 驳回`}</small>
                  </div>
                  ${item.status === "pending" ? `<div class="approval-actions"><button class="btn btn-success-soft btn-sm" data-action="approve-item" data-id="${item.id}" ${!state.role.canApprove ? "disabled" : ""}><i class="ti ti-check"></i>通过</button><button class="btn btn-danger-soft btn-sm" data-action="reject-item" data-id="${item.id}" ${!state.role.canApprove ? "disabled" : ""}><i class="ti ti-x"></i>驳回</button></div>` : `<span class="status-badge ${item.status === "approved" ? "status-green" : "status-red"}"><i class="ti ${item.status === "approved" ? "ti-check" : "ti-x"}"></i>${item.status === "approved" ? "已通过" : "已驳回"}</span>`}
                </article>`).join("") : `<div class="empty-state"><i class="ti ti-checks"></i><strong>当前没有待审批事项</strong><span>新的申请会出现在这里</span></div>`}
            </div>
          </section>

          <aside class="approval-side">
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>审批运行情况</h2><p>本月截至今日</p></div></div>
              <div class="card-body">
                <div class="ring-summary">
                  <div class="progress-ring" style="--value:94"><span>94%</span></div>
                  <div class="ring-copy"><strong>按时办结率</strong><p>本月 1,286 件已办结<br>平均处理时长 4.2 小时</p></div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>我的待办摘要</h2><p>当前角色视角</p></div></div>
              <div class="card-body" style="padding-top:4px">
                <div class="todo-list">
                  <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-arrow-route"></i></span><div class="todo-copy"><strong>人员调动</strong><small>需关注项目连续性</small></div><span class="todo-count">1</span></div>
                  <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-receipt-yen"></i></span><div class="todo-copy"><strong>资金与采购</strong><small>核验合同、验收与预算</small></div><span class="todo-count">2</span></div>
                  <div class="todo-item"><span class="todo-icon"><i class="ti ti-users"></i></span><div class="todo-copy"><strong>人员与薪酬</strong><small>核验组织与薪酬规则</small></div><span class="todo-count">${Math.max(0, pending.length - 3)}</span></div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>职责分离提醒</h2></div></div>
              <div class="card-body" style="padding-top:5px">
                <div class="todo-list">
                  <div class="todo-item"><span class="todo-icon"><i class="ti ti-shield-check"></i></span><div class="todo-copy"><strong>申请与审批职责已分离</strong><small>当前规则运行正常</small></div></div>
                  <div class="todo-item"><span class="todo-icon"><i class="ti ti-history"></i></span><div class="todo-copy"><strong>所有审批意见留痕</strong><small>不可删除、可追溯</small></div></div>
                </div>
              </div>
            </article>
          </aside>
        </div>
      </div>`;
  }

  function renderAudit() {
    return `
      <div class="page-enter">
        ${pageHead("INTERNAL AUDIT & RISK", "内审与风控", "围绕人员、薪酬、采购和项目结算建立风险台账，监督整改闭环与职责分离", `
          <button class="btn btn-secondary" data-action="export-audit"><i class="ti ti-download"></i>导出整改清单</button>
          <button class="btn btn-primary" data-action="new-audit"><i class="ti ti-plus"></i>新建审计事项</button>
        `)}

        <section class="audit-grid">
          <article class="audit-tile"><span class="audit-tile-icon blue"><i class="ti ti-clipboard-search"></i></span><div><span>年度审计计划</span><strong>18 项</strong></div></article>
          <article class="audit-tile"><span class="audit-tile-icon"><i class="ti ti-circle-check"></i></span><div><span>已完成</span><strong>12 项</strong></div></article>
          <article class="audit-tile"><span class="audit-tile-icon amber"><i class="ti ti-list-check"></i></span><div><span>进行中</span><strong>6 项</strong></div></article>
          <article class="audit-tile"><span class="audit-tile-icon red"><i class="ti ti-clock-exclamation"></i></span><div><span>整改逾期风险</span><strong>2 项</strong></div></article>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>审计发现与整改闭环</h2><p>按风险等级、整改责任人与截止日期管理</p></div><span class="status-badge status-amber">5 项开放整改</span></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>审计编号 / 发现事项</th><th>审计范围</th><th>责任人</th><th>风险</th><th>整改进度</th><th>截止日期</th><th></th></tr></thead>
                <tbody>
                  ${AUDIT_FINDINGS.map((item) => `<tr><td><div class="cell-primary"><span class="sev-dot sev-${item.severity === "高" ? "high" : item.severity === "中" ? "mid" : "low"}"></span><span><strong>${item.title}</strong><small class="mono">${item.id} · ${item.status}</small></span></div></td><td>${item.area}</td><td>${item.owner}</td><td><span class="status-badge ${item.severity === "高" ? "status-red" : item.severity === "中" ? "status-amber" : "status-blue"}">${item.severity}风险</span></td><td><div class="project-progress"><div class="mini-progress"><i style="width:${item.progress}%" class="${item.progress < 60 ? "danger" : item.progress < 85 ? "warn" : ""}"></i></div><strong>${item.progress}%</strong></div></td><td class="mono">${item.due}</td><td><button class="btn btn-secondary btn-sm" data-action="view-finding" data-id="${item.id}">查看</button></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div class="table-meta"><span>整改材料通过内审复核后方可关闭</span><button class="link-button" data-action="view-audit-plan">年度审计计划 <i class="ti ti-arrow-right"></i></button></div>
          </article>

          <div style="display:flex;flex-direction:column;gap:16px">
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>职责分离检查</h2><p>系统权限与流程岗位互斥规则</p></div><span class="status-badge status-amber">1 项关注</span></div>
              <div class="card-body">
                <div class="segregation-list">
                  <div class="segregation-item"><span class="segregation-status"><i class="ti ti-check"></i></span><div><strong>薪酬计算与付款审批分离</strong><small>财务中心 / 总经办 · 正常</small></div></div>
                  <div class="segregation-item"><span class="segregation-status"><i class="ti ti-check"></i></span><div><strong>人员档案维护与薪资审批分离</strong><small>人力资源 / 财务 · 正常</small></div></div>
                  <div class="segregation-item"><span class="segregation-status"><i class="ti ti-check"></i></span><div><strong>采购申请、验收与付款分离</strong><small>行政 / 项目 / 财务 · 正常</small></div></div>
                  <div class="segregation-item"><span class="segregation-status warn"><i class="ti ti-alert-triangle"></i></span><div><strong>排班调整与考勤修订权限重叠</strong><small>华东运营中心 · 3 个账号待整改</small></div></div>
                  <div class="segregation-item"><span class="segregation-status"><i class="ti ti-check"></i></span><div><strong>内审查询权限与业务操作分离</strong><small>内审部仅只读访问 · 正常</small></div></div>
                </div>
              </div>
            </article>
            <article class="mc-card">
              <div class="card-head"><div class="card-title"><h2>风险事项趋势</h2><p>近 6 个月开放事项变化</p></div></div>
              <div class="card-body">
                <div class="region-list">
                  <div><div class="region-item-top"><span>高风险事项</span><strong>2 项</strong></div><div class="mini-progress"><i style="width:28%;background:#d92d3a"></i></div></div>
                  <div><div class="region-item-top"><span>中风险事项</span><strong>2 项</strong></div><div class="mini-progress"><i style="width:44%;background:#c27a0e"></i></div></div>
                  <div><div class="region-item-top"><span>低风险事项</span><strong>1 项</strong></div><div class="mini-progress"><i style="width:18%;background:#6e97ee"></i></div></div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section class="mc-card" style="margin-top:16px">
          <div class="card-head"><div class="card-title"><h2>近期操作留痕</h2><p>关键业务字段变更、审批与导出操作均记录日志</p></div><button class="link-button" data-action="view-audit-log">查看完整日志 <i class="ti ti-arrow-right"></i></button></div>
          <div class="card-body flush">
            <table class="mc-table">
              <thead><tr><th>时间</th><th>操作人员</th><th>系统模块</th><th>操作内容</th><th>来源</th><th>结果</th></tr></thead>
              <tbody>
                <tr><td class="mono">12-28 09:42</td><td>姜晚晴</td><td>人员调配</td><td>提交 18 人跨中心支援调岗申请</td><td>企业门户</td><td><span class="status-badge status-green">成功</span></td></tr>
                <tr><td class="mono">12-28 09:36</td><td>许嘉禾</td><td>薪酬调整</td><td>提交 23 人年度调薪批次</td><td>内部工作台</td><td><span class="status-badge status-green">成功</span></td></tr>
                <tr><td class="mono">12-28 09:12</td><td>唐若溪</td><td>薪酬核算</td><td>锁定 12 月工资计算批次</td><td>内部工作台</td><td><span class="status-badge status-green">成功</span></td></tr>
                <tr><td class="mono">12-28 08:56</td><td>谢云舟</td><td>考勤管理</td><td>发起 2 条夜班考勤补录</td><td>移动端</td><td><span class="status-badge status-amber">待复核</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>`;
  }

  /* ===================== 扩展模块：员工关系 / 绩效 / 培训 / 假勤福利 / 人事报表 ===================== */
  const EXTRA_KEY = "mc_hr_demo_extra_v1";
  const extra = Object.assign({ moves: {}, contracts: {}, leaves: {}, reviews: {}, certs: {} }, JSON.parse(localStorage.getItem(EXTRA_KEY) || "{}"));
  function saveExtra() { localStorage.setItem(EXTRA_KEY, JSON.stringify(extra)); }

  const TONES = ["avatar-green", "avatar-blue", "avatar-gold", "avatar-plum", "avatar-teal", "avatar-slate"];
  function person(i) { const e = EMPLOYEES[i % EMPLOYEES.length]; return { ...e, index: i % EMPLOYEES.length }; }
  function personCell(i, sub) {
    const p = person(i);
    return `<div class="cell-primary" data-employee="${p.index}" style="cursor:pointer"><span class="avatar avatar-md ${p.avatarTone || TONES[i % 6]}">${avatarInitial(p.name)}</span><span><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(sub || p.id + " · " + p.position)}</small></span></div>`;
  }
  function barList(rows) {
    return `<div class="mc-bars">${rows.map((r) => `
      <div class="mc-bar-row"><span class="mc-bar-label">${r[0]}</span><div class="mini-progress"><i style="width:${Math.min(100, r[2])}%;${r[3] ? "background:" + r[3] : ""}"></i></div><strong class="mono">${r[1]}</strong></div>`).join("")}</div>`;
  }
  function badge(text, tone) { return `<span class="status-badge status-${tone}">${text}</span>`; }

  /* ---------- 员工关系 ---------- */
  const MOVES = [
    { id: "HR-M-1228-01", type: "转正", icon: "ti-user-check", who: 1210, dept: "电商客服事业部", detail: "试用期 6 个月届满 · 考核 A", date: "2026-12-30", node: "部门负责人已确认" },
    { id: "HR-M-1228-02", type: "调岗", icon: "ti-arrows-exchange", who: 1532, dept: "呼叫中心事业部", detail: "客服专员 → 质检专员 · 薪级 P3", date: "2027-01-01", node: "待 HRBP 办理" },
    { id: "HR-M-1228-03", type: "离职", icon: "ti-user-minus", who: 2207, dept: "内容审核事业部", detail: "个人发展 · 已完成工作交接", date: "2026-12-31", node: "待结算与退工" },
    { id: "HR-M-1228-04", type: "入职", icon: "ti-user-plus", who: 3105, dept: "数据服务事业部", detail: "数据标注师 · 西南运营中心", date: "2026-12-29", node: "待签署劳动合同" },
    { id: "HR-M-1228-05", type: "转正", icon: "ti-user-check", who: 2876, dept: "呼叫中心事业部", detail: "试用期 3 个月届满 · 考核 B+", date: "2026-12-31", node: "待员工确认" },
    { id: "HR-M-1228-06", type: "晋升", icon: "ti-trending-up", who: 1880, dept: "电商客服事业部", detail: "班组长 → 运营主管 · 年度晋升", date: "2027-01-01", node: "待人力资源总监审批" },
    { id: "HR-M-1228-07", type: "离职", icon: "ti-user-minus", who: 4410, dept: "呼叫中心事业部", detail: "家庭原因 · 申请 12-31 最后工作日", date: "2026-12-31", node: "待离职面谈" }
  ];
  const CONTRACTS = [
    { who: 640, type: "固定期限 · 第 1 次", end: "2027-01-08", days: 10 },
    { who: 912, type: "固定期限 · 第 2 次", end: "2027-01-12", days: 14 },
    { who: 1377, type: "劳务协议", end: "2027-01-15", days: 17 },
    { who: 2045, type: "固定期限 · 第 1 次", end: "2027-01-20", days: 22 },
    { who: 2561, type: "实习协议", end: "2027-01-24", days: 26 },
    { who: 3320, type: "固定期限 · 第 2 次", end: "2027-01-27", days: 29 }
  ];

  function renderRelations() {
    const moveTone = { 入职: "blue", 转正: "green", 调岗: "gray", 晋升: "blue", 离职: "red" };
    const doneCount = Object.keys(extra.moves).length;
    return `
      <div class="page-enter">
        ${pageHead("EMPLOYEE RELATIONS", "员工关系", "入转调离全流程办理、劳动合同管理、离职分析与员工关怀", `
          <button class="btn btn-secondary" data-action="export-relations"><i class="ti ti-download"></i>导出异动月报</button>
          <button class="btn btn-primary" data-action="new-move"><i class="ti ti-plus"></i>发起人事异动</button>
        `)}
        <section class="summary-strip">
          <div class="summary-cell"><span>本月入职</span><strong>186</strong><small class="good">计划完成 104%</small></div>
          <div class="summary-cell"><span>待转正</span><strong>64</strong><small>其中 12 人本周到期</small></div>
          <div class="summary-cell"><span>本月离职</span><strong>97</strong><small class="warn">离职率 1.18% · 预警线 1.5%</small></div>
          <div class="summary-cell"><span>30 天内合同到期</span><strong>38</strong><small class="warn">需在到期前 30 天书面通知</small></div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>待办理人事异动</h2><p>${MOVES.length - doneCount} 项待办 · 已办理 ${doneCount} 项</p></div><div class="segmented"><button class="active" type="button">全部</button><button type="button">入转调</button><button type="button">离职</button></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>员工</th><th>异动类型</th><th>异动内容</th><th>生效日期</th><th>当前节点</th><th></th></tr></thead>
                <tbody>
                  ${MOVES.map((m) => { const done = extra.moves[m.id]; return `<tr>
                    <td>${personCell(m.who, person(m.who).department)}</td>
                    <td>${badge(m.type, moveTone[m.type])}</td>
                    <td style="max-width:220px">${m.detail}</td>
                    <td class="mono">${m.date}</td>
                    <td>${done ? `<span style="color:var(--mc-ok)">已办结 · 档案已更新</span>` : m.node}</td>
                    <td>${done ? badge("已办结", "green") : `<button class="btn btn-secondary btn-sm" data-action="handle-move" data-id="${m.id}">办理</button>`}</td>
                  </tr>`; }).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>离职原因分析</h2><p>近 3 个月 · 主动离职 268 人</p></div></div>
            <div class="card-body">
              ${barList([["个人发展", "31%", 31], ["薪酬待遇", "22%", 22], ["工作强度 / 夜班", "18%", 18, "#6e97ee"], ["家庭与通勤", "15%", 15, "#a3bdf5"], ["试用期不适应", "9%", 9, "#a9adb5"], ["其他", "5%", 5, "#c9ccd2"]])}
              <div class="mc-note"><i class="ti ti-bulb"></i><span>夜班岗位离职占比较上季度上升 4.2pt，建议在内容审核与直播审核项目试行夜班补贴阶梯。</span></div>
            </div>
          </aside>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>劳动合同到期提醒</h2><p>到期前 30 天需确认续签意向，并书面通知员工</p></div><button class="link-button" data-action="export-contracts">合同台账 <i class="ti ti-arrow-right"></i></button></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>员工</th><th>合同类型</th><th>到期日</th><th>剩余</th><th>续签意向</th></tr></thead>
                <tbody>
                  ${CONTRACTS.map((c, i) => { const d = extra.contracts[i]; return `<tr>
                    <td>${personCell(c.who)}</td><td>${c.type}</td><td class="mono">${c.end}</td>
                    <td class="mono" style="color:${c.days <= 14 ? "var(--mc-red)" : "var(--mc-ink-2)"};font-weight:600">${c.days} 天</td>
                    <td>${d ? badge(d === "renew" ? "已发起续签" : "不再续签", d === "renew" ? "green" : "gray") : `<div class="approval-actions"><button class="btn btn-success-soft btn-sm" data-action="contract-renew" data-id="${i}"><i class="ti ti-check"></i>续签</button><button class="btn btn-secondary btn-sm" data-action="contract-end" data-id="${i}">不续签</button></div>`}</td>
                  </tr>`; }).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>员工关怀</h2><p>本周生日、司龄与慰问</p></div></div>
            <div class="card-body" style="padding-top:4px">
              <div class="todo-list">
                <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-cake"></i></span><div class="todo-copy"><strong>本周生日 126 人</strong><small>生日券已自动发放 · 1 月集体生日会 1-08</small></div></div>
                <div class="todo-item"><span class="todo-icon"><i class="ti ti-award"></i></span><div class="todo-copy"><strong>司龄满 5 年 18 人 · 满 10 年 3 人</strong><small>年会表彰名单已同步行政中心</small></div></div>
                <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-heart-handshake"></i></span><div class="todo-copy"><strong>困难员工慰问 4 人</strong><small>工会慰问金审批中 · 待 HRBP 走访</small></div></div>
                <div class="todo-item"><span class="todo-icon red"><i class="ti ti-message-report"></i></span><div class="todo-copy"><strong>员工意见箱新留言 7 条</strong><small>2 条涉及夜班餐食，已转行政中心</small></div></div>
              </div>
            </div>
          </aside>
        </section>
      </div>`;
  }

  /* ---------- 绩效管理 ---------- */
  const REVIEWS = [
    { who: 1210, goal: "客户满意度 ≥ 96%", self: "A" },
    { who: 1388, goal: "质检合格率 ≥ 98%", self: "S" },
    { who: 1520, goal: "人均日处理量 ≥ 180", self: "B" },
    { who: 1702, goal: "新人带教 6 人并全部转正", self: "A" },
    { who: 1955, goal: "大促峰值接通率 ≥ 92%", self: "A" }
  ];
  function renderPerformance() {
    const doneCount = Object.keys(extra.reviews).length;
    const depts = [
      ["呼叫中心事业部", 3118, 96, 82, "校准中", 3.42],
      ["电商客服事业部", 1806, 94, 79, "待校准", 3.51],
      ["内容审核事业部", 1558, 91, 71, "待校准", 3.38],
      ["数据服务事业部", 1318, 98, 88, "已校准", 3.47],
      ["集团职能中心", 416, 100, 93, "已校准", 3.56]
    ];
    const box = [
      ["待观察", 186, "高潜力 · 绩效待提升"], ["潜力之星", 324, "高潜力 · 绩效达标"], ["超级明星", 96, "高潜力 · 高绩效"],
      ["差距员工", 142, "中潜力 · 绩效待提升"], ["中坚力量", 3870, "中潜力 · 绩效达标"], ["绩效之星", 612, "中潜力 · 高绩效"],
      ["问题员工", 58, "低潜力 · 绩效待提升"], ["基础员工", 2316, "低潜力 · 绩效达标"], ["熟练员工", 612, "低潜力 · 高绩效"]
    ];
    return `
      <div class="page-enter">
        ${pageHead("PERFORMANCE", "绩效管理", "2026 年度绩效考核：目标设定、自评、上级评估、校准与结果沟通全流程", `
          <button class="btn btn-secondary" data-action="export-performance"><i class="ti ti-download"></i>导出考核结果</button>
          <button class="btn btn-primary" data-action="remind-review"><i class="ti ti-bell-ringing"></i>催办未评估</button>
        `)}
        <section class="summary-strip">
          <div class="summary-cell"><span>参与考核人数</span><strong>8,216</strong><small>年度考核 · 含项目制用工</small></div>
          <div class="summary-cell"><span>自评提交率</span><strong>95.2%</strong><small class="good">较去年同期 +3.1pt</small></div>
          <div class="summary-cell"><span>上级评估完成</span><strong>80.4%</strong><small class="warn">截止 2027-01-05</small></div>
          <div class="summary-cell"><span>平均绩效得分</span><strong>3.46</strong><small>满分 5 分 · 正态分布</small></div>
        </section>

        <section class="mc-card" style="margin-bottom:16px">
          <div class="card-head"><div class="card-title"><h2>2026 年度考核进度</h2><p>考核周期 2026-01-01 至 2026-12-31 · 结果用于年终奖与调薪</p></div>${badge("上级评估中", "amber")}</div>
          <div class="card-body">
            <div class="payroll-flow">
              <div class="flow-step done"><span class="flow-marker"><i class="ti ti-check"></i></span><div><strong>目标设定</strong><small>01-15 已完成</small></div></div>
              <div class="flow-step done"><span class="flow-marker"><i class="ti ti-check"></i></span><div><strong>员工自评</strong><small>12-20 已完成</small></div></div>
              <div class="flow-step current"><span class="flow-marker"><i class="ti ti-user-star"></i></span><div><strong>上级评估</strong><small>进行中 · 80.4%</small></div></div>
              <div class="flow-step"><span class="flow-marker"><i class="ti ti-scale"></i></span><div><strong>绩效校准</strong><small>计划 01-08</small></div></div>
              <div class="flow-step"><span class="flow-marker"><i class="ti ti-messages"></i></span><div><strong>结果沟通</strong><small>计划 01-15</small></div></div>
            </div>
          </div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>部门考核进度</h2><p>自评、上级评估与校准状态</p></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>部门</th><th>考核人数</th><th>自评</th><th>上级评估</th><th>平均分</th><th>校准</th></tr></thead>
                <tbody>
                  ${depts.map((d, i) => `<tr>
                    <td><div class="cell-primary"><strong>${d[0]}</strong></div></td>
                    <td class="mono">${d[1].toLocaleString("zh-CN")}</td>
                    <td class="mono">${d[2]}%</td>
                    <td><div class="project-progress"><div class="mini-progress"><i style="width:${d[3]}%;${d[3] < 75 ? "background:var(--mc-red)" : ""}"></i></div><strong>${d[3]}%</strong></div></td>
                    <td class="mono" style="font-weight:600;color:var(--mc-ink)">${d[5].toFixed(2)}</td>
                    <td>${badge(d[4], d[4] === "已校准" ? "green" : d[4] === "校准中" ? "blue" : "amber")}</td>
                  </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>等级分布</h2><p>实际分布 vs 建议分布</p></div></div>
            <div class="card-body">
              <div class="mc-dist">
                ${[["S", 6, 5], ["A", 24, 20], ["B", 55, 60], ["C", 12, 12], ["D", 3, 3]].map((g) => `
                  <div class="mc-dist-col"><div class="mc-dist-bars"><i class="actual" style="height:${g[1] * 1.6}px"></i><i class="target" style="height:${g[2] * 1.6}px"></i></div><strong>${g[0]}</strong><small>${g[1]}%</small></div>`).join("")}
              </div>
              <div class="mc-legend"><span><i style="background:var(--mc-green-600)"></i>实际</span><span><i style="background:#c9d7f8"></i>建议（S5 / A20 / B60 / C12 / D3）</span></div>
              <div class="mc-note warn"><i class="ti ti-alert-triangle"></i><span>A 档占比超出建议 4pt，主要集中在电商客服事业部，校准会需重点讨论。</span></div>
            </div>
          </aside>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>人才盘点九宫格</h2><p>绩效 × 潜力 · 点击格子查看人员</p></div><span style="font-size:12px;color:var(--mc-muted)">纵轴：潜力 ↑ · 横轴：绩效 →</span></div>
            <div class="card-body">
              <div class="nine-box">
                ${box.map((b, i) => `<button type="button" class="nine-cell lvl-${[2,3,4,1,2,3,0,1,2][i]}" data-action="nine-box" data-label="${b[0]}" data-count="${b[1]}"><strong>${b[0]}</strong><span class="mono">${b[1].toLocaleString("zh-CN")}</span><small>${b[2]}</small></button>`).join("")}
              </div>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>待我评估</h2><p>${REVIEWS.length - doneCount} 人待评 · 已评 ${doneCount} 人</p></div></div>
            <div class="card-body" style="padding-top:4px">
              <div class="todo-list">
                ${REVIEWS.map((r, i) => { const p = person(r.who); const done = extra.reviews[i]; return `<div class="todo-item"><span class="avatar avatar-md ${p.avatarTone}">${avatarInitial(p.name)}</span><div class="todo-copy"><strong>${escapeHtml(p.name)} · 自评 ${r.self}</strong><small>${r.goal}</small></div>${done ? badge("已评 " + done, "green") : `<button class="btn btn-secondary btn-sm" data-action="open-review" data-id="${i}">去评估</button>`}</div>`; }).join("")}
              </div>
            </div>
          </aside>
        </section>
      </div>`;
  }

  function openReviewDrawer(i) {
    const r = REVIEWS[i]; const p = person(r.who);
    const kpis = [[r.goal, "40%", "达成 103%"], ["服务质量与合规", "25%", "零重大投诉"], ["团队协作与带教", "20%", "带教 2 人"], ["出勤与纪律", "15%", "出勤率 98.6%"]];
    openDrawer(`
      ${drawerHeader("年度绩效评估")}
      <div class="drawer-profile"><span class="avatar avatar-xl ${p.avatarTone}">${avatarInitial(p.name)}</span><div><h2>${escapeHtml(p.name)}</h2><p class="mono">${p.id} · ${p.position}</p><div class="drawer-profile-tags">${badge("自评 " + r.self, "blue")}${badge(p.department, "gray")}</div></div></div>
      <div class="drawer-section"><div class="drawer-section-title"><h3>考核指标</h3><span style="font-size:12px;color:var(--mc-muted)">权重合计 100%</span></div>
        <div class="todo-list">${kpis.map((k) => `<div class="todo-item"><span class="todo-icon blue"><i class="ti ti-target-arrow"></i></span><div class="todo-copy"><strong>${k[0]}</strong><small>权重 ${k[1]} · ${k[2]}</small></div></div>`).join("")}</div>
      </div>
      <div class="drawer-section"><div class="drawer-section-title"><h3>上级评定等级</h3></div>
        <div class="rating-picker">${["S", "A", "B", "C", "D"].map((g) => `<button type="button" data-action="submit-review" data-id="${i}" data-grade="${g}"><strong>${g}</strong><small>${{ S: "卓越", A: "优秀", B: "达标", C: "待改进", D: "不合格" }[g]}</small></button>`).join("")}</div>
        <p style="margin:12px 0 0;color:var(--mc-muted);font-size:12px">选择等级即提交，结果进入部门校准环节。</p>
      </div>`);
  }

  /* ---------- 培训发展 ---------- */
  const COURSES = [
    ["新员工入职训练营", "新员工", "程予安", "12-30 09:00", 48, 50, "报名中"],
    ["客服沟通与情绪管理", "岗位技能", "温书瑶", "12-30 14:00", 120, 120, "已满员"],
    ["内容安全审核标准（2027 版）", "合规必修", "谢云舟", "01-02 10:00", 860, 1558, "进行中"],
    ["一线班组长管理基础", "管理", "江以宁", "01-05 09:30", 32, 40, "报名中"],
    ["数据标注质量规范", "岗位技能", "叶青禾", "01-06 14:00", 210, 260, "报名中"],
    ["个人信息保护与保密", "合规必修", "温衡", "全月 · 线上", 7410, 8216, "进行中"]
  ];
  function renderTraining() {
    return `
      <div class="page-enter">
        ${pageHead("LEARNING & DEVELOPMENT", "培训发展", "新员工培养、岗位技能与合规必修、证书管理和关键岗位人才梯队", `
          <button class="btn btn-secondary" data-action="export-training"><i class="ti ti-download"></i>导出培训台账</button>
          <button class="btn btn-primary" data-action="new-course"><i class="ti ti-plus"></i>新建培训计划</button>
        `)}
        <section class="summary-strip">
          <div class="summary-cell"><span>本月培训场次</span><strong>148</strong><small>线下 62 · 线上 86</small></div>
          <div class="summary-cell"><span>参训人次</span><strong>6,420</strong><small class="good">人均学时 6.8 小时</small></div>
          <div class="summary-cell"><span>合规必修完成率</span><strong>90.2%</strong><small class="warn">截止 12-31 · 剩余 806 人</small></div>
          <div class="summary-cell"><span>岗位证书即将到期</span><strong>${12 - Object.keys(extra.certs).length}</strong><small class="warn">30 天内 · 需安排复训</small></div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>培训计划</h2><p>近两周开班 · 点击课程查看详情</p></div><div class="segmented"><button class="active" type="button">全部</button><button type="button">必修</button><button type="button">管理</button></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>课程</th><th>类别</th><th>讲师</th><th>时间</th><th>报名 / 覆盖</th><th>状态</th><th></th></tr></thead>
                <tbody>
                  ${COURSES.map((c, i) => `<tr class="clickable" data-course="${i}">
                    <td><div class="cell-primary"><strong>${c[0]}</strong></div></td>
                    <td>${badge(c[1], c[1] === "合规必修" ? "amber" : c[1] === "管理" ? "blue" : "gray")}</td>
                    <td>${c[2]}</td><td class="mono">${c[3]}</td>
                    <td><div class="project-progress"><div class="mini-progress"><i style="width:${Math.round(c[4] / c[5] * 100)}%"></i></div><strong>${c[4].toLocaleString("zh-CN")}/${c[5].toLocaleString("zh-CN")}</strong></div></td>
                    <td>${badge(c[6], c[6] === "已满员" ? "gray" : c[6] === "进行中" ? "blue" : "green")}</td>
                    <td><i class="ti ti-chevron-right" style="color:#a3a4a9"></i></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>合规必修完成率</h2><p>《个人信息保护与保密》· 按事业部</p></div></div>
            <div class="card-body">
              ${barList([["数据服务", "97.1%", 97.1], ["集团职能", "96.4%", 96.4], ["呼叫中心", "91.8%", 91.8], ["电商客服", "88.6%", 88.6], ["内容审核", "82.3%", 82.3, "var(--mc-red)"]])}
              <div class="mc-note warn"><i class="ti ti-alert-triangle"></i><span>内容审核事业部低于 85% 底线，夜班人员建议安排班前 30 分钟集中学习。</span></div>
            </div>
          </aside>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>关键岗位人才梯队</h2><p>继任者准备度 · 年度人才盘点结果</p></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>关键岗位</th><th>在任者</th><th>可立即接任</th><th>1–2 年内可接任</th><th>梯队健康度</th></tr></thead>
                <tbody>
                  ${[["交付运营副总裁", "陆景行", "陈望舒", "叶知行、苏明远", "green", "健康"], ["华东运营中心总监", "姜晚晴", "—", "苏明澈、顾屿", "amber", "需关注"], ["薪酬绩效经理", "许嘉禾", "顾青岚", "唐若溪", "green", "健康"], ["内容审核事业部总经理", "谢云舟", "—", "叶星阑", "red", "断层风险"], ["招聘经理", "程予安", "方云舒", "沈清和", "green", "健康"]].map((r) => `<tr><td><strong style="color:var(--mc-ink)">${r[0]}</strong></td><td>${r[1]}</td><td>${r[2] === "—" ? `<span style="color:var(--mc-red)">暂无</span>` : r[2]}</td><td>${r[3]}</td><td>${badge(r[5], r[4])}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>证书到期提醒</h2><p>上岗必需资质</p></div></div>
            <div class="card-body" style="padding-top:4px">
              <div class="todo-list">
                ${[[2210, "内容审核员上岗证", "2027-01-06"], [2318, "内容审核员上岗证", "2027-01-09"], [905, "普通话二级甲等", "2027-01-14"], [3140, "数据安全培训证明", "2027-01-20"]].map((c, i) => { const p = person(c[0]); const done = extra.certs[i]; return `<div class="todo-item"><span class="avatar avatar-md ${p.avatarTone}">${avatarInitial(p.name)}</span><div class="todo-copy"><strong>${escapeHtml(p.name)} · ${c[1]}</strong><small>到期 ${c[2]}</small></div>${done ? badge("已通知", "green") : `<button class="btn btn-secondary btn-sm" data-action="notify-cert" data-id="${i}">通知复训</button>`}</div>`; }).join("")}
              </div>
            </div>
          </aside>
        </section>
      </div>`;
  }

  function openCourseDrawer(i) {
    const c = COURSES[i];
    openDrawer(`
      ${drawerHeader("培训课程详情")}
      <div class="drawer-profile"><span class="avatar avatar-xl ${TONES[i]}"><i class="ti ti-school"></i></span><div><h2>${c[0]}</h2><p>${c[1]} · 讲师 ${c[2]}</p><div class="drawer-profile-tags">${badge(c[6], "blue")}${badge(c[3], "gray")}</div></div></div>
      <div class="drawer-section"><div class="drawer-section-title"><h3>课程信息</h3></div>
        <div class="info-grid">
          <div class="info-cell"><span>报名 / 覆盖</span><strong class="mono">${c[4].toLocaleString("zh-CN")} / ${c[5].toLocaleString("zh-CN")}</strong></div>
          <div class="info-cell"><span>课时</span><strong>${c[1] === "合规必修" ? "1.5 小时 · 线上" : "6 小时 · 线下"}</strong></div>
          <div class="info-cell"><span>考核方式</span><strong>${c[1] === "合规必修" ? "线上考试 ≥ 80 分" : "实操考核 + 笔试"}</strong></div>
          <div class="info-cell"><span>培训地点</span><strong>${c[3].includes("线上") ? "美宸学堂" : "总部 3F 培训教室"}</strong></div>
        </div>
      </div>
      <div class="drawer-section"><div class="drawer-section-title"><h3>课程大纲</h3></div>
        <div class="lifecycle">${["课程导入与目标", "核心知识讲解", "案例研讨与演练", "考核与反馈"].map((s, k) => `<div class="life-item ${k === 0 ? "latest" : ""}"><span class="life-dot"></span><div class="life-copy"><strong>第 ${k + 1} 节 · ${s}</strong><small>${[20, 90, 60, 30][k]} 分钟</small></div></div>`).join("")}</div>
      </div>
      <div class="drawer-section"><button class="btn btn-primary" style="width:100%" data-action="assign-course" data-id="${i}"><i class="ti ti-user-plus"></i>指派学员</button></div>`);
  }

  /* ---------- 假勤福利 ---------- */
  const LEAVES = [
    { who: 1450, type: "年假", days: "3 天", range: "01-02 至 01-04", reason: "元旦探亲" },
    { who: 1622, type: "病假", days: "1 天", range: "12-29", reason: "就医 · 已上传病历" },
    { who: 2730, type: "婚假", days: "10 天", range: "01-06 至 01-15", reason: "婚假 · 已提交结婚证" },
    { who: 3018, type: "调休", days: "0.5 天", range: "12-30 下午", reason: "周末加班调休" },
    { who: 4122, type: "事假", days: "2 天", range: "01-03 至 01-04", reason: "办理户籍事务" }
  ];
  function renderBenefits() {
    const pending = LEAVES.filter((_, i) => !extra.leaves[i]).length;
    return `
      <div class="page-enter">
        ${pageHead("LEAVE & BENEFITS", "假勤福利", "假期额度与请假审批、社保公积金申报和员工福利项目", `
          <button class="btn btn-secondary" data-action="export-benefits"><i class="ti ti-download"></i>导出社保台账</button>
          <button class="btn btn-primary" data-action="leave-policy"><i class="ti ti-settings"></i>假期规则</button>
        `)}
        <section class="summary-strip">
          <div class="summary-cell"><span>今日休假</span><strong>214</strong><small>占在册 2.6%</small></div>
          <div class="summary-cell"><span>待审批假期</span><strong>${pending + 13}</strong><small>其中 ${pending} 条需我审批</small></div>
          <div class="summary-cell"><span>年假使用率</span><strong>71.2%</strong><small class="warn">剩余 9,840 天 · 可结转至 3 月</small></div>
          <div class="summary-cell"><span>本月社保公积金</span><strong>¥9.84M</strong><small class="good">单位部分 · 3 城申报完成 2 城</small></div>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>请假审批</h2><p>需我审批 ${pending} 条</p></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>申请人</th><th>假期类型</th><th>时长</th><th>日期</th><th>事由</th><th></th></tr></thead>
                <tbody>
                  ${LEAVES.map((l, i) => { const d = extra.leaves[i]; return `<tr><td>${personCell(l.who)}</td><td>${badge(l.type, l.type === "病假" ? "amber" : l.type === "婚假" ? "blue" : "gray")}</td><td class="mono">${l.days}</td><td class="mono">${l.range}</td><td>${l.reason}</td>
                    <td>${d ? badge(d === "ok" ? "已同意" : "已驳回", d === "ok" ? "green" : "red") : `<div class="approval-actions"><button class="btn btn-success-soft btn-sm" data-action="leave-ok" data-id="${i}"><i class="ti ti-check"></i>同意</button><button class="btn btn-danger-soft btn-sm" data-action="leave-no" data-id="${i}"><i class="ti ti-x"></i>驳回</button></div>`}</td></tr>`; }).join("")}
                </tbody>
              </table>
            </div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>本月假期构成</h2><p>共 4,268 人天</p></div></div>
            <div class="card-body">
              ${barList([["年假", "1,862", 44], ["调休", "1,026", 24, "#3d74e6"], ["病假", "684", 16, "#6e97ee"], ["事假", "412", 10, "#a3bdf5"], ["婚产假等", "284", 7, "#a9adb5"]])}
            </div>
          </aside>
        </section>

        <section class="content-grid wide-left">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>社保公积金申报</h2><p>2026 年 12 月 · 按参保城市</p></div></div>
            <div class="card-body flush" style="overflow-x:auto">
              <table class="mc-table">
                <thead><tr><th>参保城市</th><th>参保人数</th><th>本月增员 / 减员</th><th>单位缴纳</th><th>个人缴纳</th><th>状态</th></tr></thead>
                <tbody>
                  ${[["北京", "3,368", "+78 / −41", "¥4.12M", "¥1.58M", "已申报", "green"], ["上海", "2,876", "+64 / −35", "¥3.76M", "¥1.41M", "已申报", "green"], ["成都", "1,972", "+44 / −21", "¥1.96M", "¥0.79M", "待申报 · 截止 12-31", "amber"]].map((r, i) => `<tr><td><div class="cell-primary"><strong>${r[0]}</strong></div></td><td class="mono">${r[1]}</td><td class="mono">${r[2]}</td><td class="mono" style="color:var(--mc-ink);font-weight:600">${r[3]}</td><td class="mono">${r[4]}</td><td>${badge(r[5], r[6])}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div class="table-meta"><span>缴费基数按 2026 年度社平工资口径执行。</span><span>币种：人民币</span></div>
          </article>
          <aside class="mc-card">
            <div class="card-head"><div class="card-title"><h2>福利项目</h2><p>覆盖率</p></div></div>
            <div class="card-body">
              ${barList([["补充医疗保险", "100%", 100], ["年度体检", "86%", 86], ["春节福利礼包", "已采购", 100, "#3d74e6"], ["夜班餐补", "1,946 人", 72, "#6e97ee"], ["交通补贴", "3,120 人", 38, "#a3bdf5"]])}
              <div class="mc-note"><i class="ti ti-gift"></i><span>春节福利礼包 1 月 20 日前发放至各运营中心。</span></div>
            </div>
          </aside>
        </section>
      </div>`;
  }

  /* ---------- 人事报表 ---------- */
  const REPORTS = [
    ["员工花名册", "ti-address-book", "全员基础信息 · 实时"],
    ["人员异动月报", "ti-arrows-exchange", "入转调离明细"],
    ["离职分析报告", "ti-user-minus", "离职率与原因结构"],
    ["人工成本分析", "ti-coin-yuan", "按部门 / 项目归集"],
    ["考勤汇总表", "ti-calendar-stats", "出勤、加班、异常"],
    ["社保公积金台账", "ti-shield-heart", "按城市参保明细"],
    ["培训统计报表", "ti-school", "场次、人次、学时"],
    ["绩效结果报表", "ti-chart-bar", "等级分布与得分"]
  ];
  function renderReports() {
    const total = HR_STATS.total;
    const pct = (n) => pctOf(n, total);
    const order = (obj, keys) => keys.map((k) => [k, obj[k] || 0]);
    const tenure = order(HR_STATS.tenure, ["1 年以内", "1–3 年", "3–5 年", "5 年以上"]);
    const edu = order(HR_STATS.education, ["高中/中专", "大专", "本科", "硕士"]);
    const ages = order(HR_STATS.age, ["25 岁以下", "25–29 岁", "30–34 岁", "35–39 岁", "40 岁及以上"]);
    const shades = ["", "#3d74e6", "#6e97ee", "#a3bdf5", "#c9d7f8"];
    const rows = (list) => barList(list.map((r, i) => [r[0], fmt(r[1]), pct(r[1]), shades[i]]));
    const months = HR_MONTHLY.slice(6);
    return `
      <div class="page-enter">
        ${pageHead("HR ANALYTICS", "人事报表", "核心人事指标、人员结构分析与常用报表一键导出", `
          <button class="btn btn-secondary" data-action="subscribe-report"><i class="ti ti-mail"></i>订阅月报</button>
          <button class="btn btn-primary" data-action="export-report" data-id="0"><i class="ti ti-download"></i>导出花名册</button>
        `)}
        <section class="summary-strip">
          <div class="summary-cell"><span>在册人数</span><strong>${EMPLOYEES.length.toLocaleString("zh-CN")}</strong><small class="good">半年净增 ${HR_YEAR.halfNet} 人</small></div>
          <div class="summary-cell"><span>月均离职率（近 6 月）</span><strong>${HR_YEAR.halfRate.toFixed(2)}%</strong><small class="good">低于行业均值 4.5%</small></div>
          <div class="summary-cell"><span>人均月人工成本</span><strong>¥${fmt(Math.round(HR_YEAR.payrollTotal / total))}</strong><small>含社保公积金与福利</small></div>
          <div class="summary-cell"><span>人效（月营收 / 人）</span><strong>¥${(HR_YEAR.revenue / total / 10000).toFixed(2)} 万</strong><small class="good">同比 +6.4%</small></div>
        </section>

        <section class="mc-card" style="margin-bottom:16px">
          <div class="card-head"><div class="card-title"><h2>核心人事指标 · 近 6 个月</h2><p>月初在册、入职、离职、月末在册与月离职率 · 离职率 = 离职 ÷ 平均在册</p></div></div>
          <div class="card-body flush" style="overflow-x:auto">
            <table class="mc-table">
              <thead><tr><th>月份</th><th>月初在册</th><th>入职</th><th>离职</th><th>月末在册</th><th>离职率</th><th>净增</th></tr></thead>
              <tbody>
                ${months.map((m) => `<tr><td><strong style="color:var(--mc-ink)">${m.label}</strong></td><td class="mono">${fmt(m.start)}</td><td class="mono">${m.hires}</td><td class="mono">${m.exits}</td><td class="mono">${fmt(m.headcount)}</td><td class="mono" style="color:${m.rate > 3.1 ? "var(--mc-red)" : "var(--mc-ink-2)"}">${m.rate.toFixed(2)}%</td><td class="mono" style="color:${m.hires >= m.exits ? "var(--mc-ok)" : "var(--mc-red)"}">${m.hires >= m.exits ? "+" : "−"}${Math.abs(m.hires - m.exits)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="report-structure">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>司龄结构</h2><p>一线流动性高，1 年以内占 ${pct(tenure[0][1]).toFixed(1)}%</p></div></div>
            <div class="card-body">${rows(tenure)}</div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>学历结构</h2><p>大专及以下占 ${pct(edu[0][1] + edu[1][1]).toFixed(1)}%</p></div></div>
            <div class="card-body">${rows(edu)}</div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>年龄结构</h2><p>女性 ${pct(HR_STATS.gender["女"] || 0).toFixed(1)}% · 男性 ${pct(HR_STATS.gender["男"] || 0).toFixed(1)}%</p></div></div>
            <div class="card-body">${rows(ages)}</div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>离职原因</h2><p>近 6 个月 · 离职面谈 ${fmt(months.reduce((a, m) => a + m.exits, 0))} 人</p></div></div>
            <div class="card-body">${barList(EXIT_REASONS.map((r, i) => [r[0], r[1].toFixed(1) + "%", r[1] / 30 * 100, shades[Math.min(i, 4)]]))}</div>
          </article>
        </section>

        <section class="mc-card">
          <div class="card-head"><div class="card-title"><h2>报表中心</h2><p>常用报表 · 点击导出演示数据（CSV）</p></div></div>
          <div class="card-body">
            <div class="report-grid">
              ${REPORTS.map((r, i) => `<button type="button" class="report-tile" data-action="export-report" data-id="${i}"><span class="todo-icon blue"><i class="ti ${r[1]}"></i></span><span class="report-copy"><strong>${r[0]}</strong><small>${r[2]}</small></span><i class="ti ti-download"></i></button>`).join("")}
            </div>
          </div>
        </section>
      </div>`;
  }

  /* ---------- 首页补充：人事日历 + 快捷入口 ---------- */
  function dashboardExtras() {
    const quick = [["employees", "ti-user-plus", "办理入职"], ["relations", "ti-arrows-exchange", "人事异动"], ["benefits", "ti-beach", "请假审批"], ["performance", "ti-chart-bar", "绩效评估"], ["training", "ti-school", "培训计划"], ["payroll", "ti-wallet", "薪酬核算"], ["approvals", "ti-checks", "审批中心"], ["reports", "ti-report-analytics", "人事报表"]];
    const cal = [["12-29", "周二", "数据标注师 42 人集中入职", "relations"], ["12-30", "周三", "12 月工资发放 · 新员工训练营开班", "payroll"], ["12-31", "周四", "成都社保申报截止 · 合规必修截止", "benefits"], ["01-05", "下周一", "年度绩效上级评估截止", "performance"], ["01-08", "下周四", "绩效校准会 · 集体生日会", "performance"]];
    return `
        <section class="content-grid equal" style="margin-top:16px">
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>人事日历</h2><p>近期关键节点</p></div></div>
            <div class="card-body" style="padding-top:4px">
              <div class="hr-calendar">
                ${cal.map((c) => `<button type="button" class="hr-cal-item" data-nav="${c[3]}"><span class="hr-cal-date"><strong class="mono">${c[0]}</strong><small>${c[1]}</small></span><span class="hr-cal-text">${c[2]}</span><i class="ti ti-chevron-right"></i></button>`).join("")}
              </div>
            </div>
          </article>
          <article class="mc-card">
            <div class="card-head"><div class="card-title"><h2>快捷入口</h2><p>常用人事业务</p></div></div>
            <div class="card-body">
              <div class="quick-grid">
                ${quick.map((q) => `<button type="button" class="quick-tile" data-nav="${q[0]}"><i class="ti ${q[1]}"></i><span>${q[2]}</span></button>`).join("")}
              </div>
            </div>
          </article>
        </section>`;
  }

  function extraAction(action, el) {
    const id = el && el.dataset ? el.dataset.id : null;
    switch (action) {
      case "handle-move": extra.moves[id] = 1; saveExtra(); renderCurrentPage(); showToast(`异动 ${id} 已办理，员工档案与薪酬信息已同步更新`); return true;
      case "contract-renew": extra.contracts[id] = "renew"; saveExtra(); renderCurrentPage(); showToast("已发起续签，续签通知书将推送至员工"); return true;
      case "contract-end": extra.contracts[id] = "end"; saveExtra(); renderCurrentPage(); showToast("已记录不续签，系统将生成终止通知书", "ti-file-text"); return true;
      case "new-move": showToast("请选择异动类型：入职、转正、调岗、晋升或离职（演示）", "ti-arrows-exchange"); return true;
      case "export-relations": exportGenericCsv("美宸人力-人事异动月报-演示.csv", [["单号", "员工", "类型", "内容", "生效日期", "节点"], ...MOVES.map((m) => [m.id, person(m.who).name, m.type, m.detail, m.date, extra.moves[m.id] ? "已办结" : m.node])], "人事异动月报已导出"); return true;
      case "export-contracts": exportGenericCsv("美宸人力-合同到期台账-演示.csv", [["员工", "工号", "合同类型", "到期日", "剩余天数"], ...CONTRACTS.map((c) => [person(c.who).name, person(c.who).id, c.type, c.end, c.days])], "合同台账已导出"); return true;
      case "open-review": openReviewDrawer(Number(id)); return true;
      case "submit-review": extra.reviews[id] = el.dataset.grade; saveExtra(); closeDrawer(); renderCurrentPage(); showToast(`已评定为 ${el.dataset.grade}，进入部门校准`); return true;
      case "remind-review": showToast("已向 1,610 名未完成评估的管理者发送催办提醒", "ti-bell-ringing"); return true;
      case "nine-box": showToast(`${el.dataset.label}：${Number(el.dataset.count).toLocaleString("zh-CN")} 人，名单已按事业部生成（演示）`, "ti-layout-grid"); return true;
      case "export-performance": exportGenericCsv("美宸人力-绩效结果-演示.csv", [["等级", "实际占比", "建议占比"], ["S", "6%", "5%"], ["A", "24%", "20%"], ["B", "55%", "60%"], ["C", "12%", "12%"], ["D", "3%", "3%"]], "绩效结果已导出"); return true;
      case "new-course": showToast("演示版已保留培训计划创建入口", "ti-school"); return true;
      case "assign-course": closeDrawer(); showToast(`《${COURSES[id][0]}》已指派至相关岗位人员`); return true;
      case "notify-cert": extra.certs[id] = 1; saveExtra(); renderCurrentPage(); showToast("复训通知已发送，并同步至员工直属上级"); return true;
      case "export-training": exportGenericCsv("美宸人力-培训台账-演示.csv", [["课程", "类别", "讲师", "时间", "报名", "覆盖", "状态"], ...COURSES], "培训台账已导出"); return true;
      case "leave-ok": case "leave-no": extra.leaves[id] = action === "leave-ok" ? "ok" : "no"; saveExtra(); renderCurrentPage(); showToast(action === "leave-ok" ? "已同意，假期余额与排班已同步" : "已驳回并通知申请人"); return true;
      case "leave-policy": showToast("假期规则：年假按司龄 5/10/15 天，病假需附证明（演示）", "ti-settings"); return true;
      case "export-benefits": exportGenericCsv("美宸人力-社保台账-演示.csv", [["城市", "参保人数", "增减员", "单位缴纳", "个人缴纳"], ["北京", 3368, "+78/-41", "4.12M", "1.58M"], ["上海", 2876, "+64/-35", "3.76M", "1.41M"], ["成都", 1972, "+44/-21", "1.96M", "0.79M"]], "社保台账已导出"); return true;
      case "subscribe-report": showToast("已订阅人事月报，每月 1 日 09:00 发送至邮箱", "ti-mail"); return true;
      case "export-report": {
        const r = REPORTS[Number(id)];
        const rows = [["工号", "姓名", "部门", "岗位", "运营中心", "用工类型", "入职日期", "状态"]];
        EMPLOYEES.slice(0, 200).forEach((e) => rows.push([e.id, e.name, e.department, e.position, e.region, e.type, e.hireDate, e.status]));
        exportGenericCsv(`美宸人力-${r[0]}-演示.csv`, rows, `${r[0]}已导出（演示数据）`);
        return true;
      }
      default: return false;
    }
  }

  const PAGE_RENDERERS = {
    relations: renderRelations,
    performance: renderPerformance,
    training: renderTraining,
    benefits: renderBenefits,
    reports: renderReports,
    dashboard: renderDashboard,
    organization: renderOrganization,
    employees: renderEmployees,
    recruitment: renderRecruitment,
    scheduling: renderScheduling,
    projects: renderProjects,
    payroll: renderPayroll,
    finance: renderFinance,
    approvals: renderApprovals,
    audit: renderAudit
  };

  function buildNavigation() {
    const nav = document.getElementById("mainNav");
    nav.innerHTML = NAV_GROUPS.map((group) => `
      <div class="nav-group">
        <span class="nav-group-label">${group.label}</span>
        ${group.items.map((page) => `
          <button class="nav-item ${state.page === page ? "active" : ""}" type="button" data-nav="${page}">
            <i class="ti ${NAV_ICONS[page]}"></i>
            <span>${PAGE_META[page].label}</span>
            ${page === "approvals" && pendingApprovalCount() ? `<em>${pendingApprovalCount()}</em>` : ""}
          </button>`).join("")}
      </div>`).join("");
    const active = nav.querySelector(".nav-item.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function updateTopbar() {
    const meta = PAGE_META[state.page];
    document.getElementById("breadcrumbCurrent").textContent = meta.label;
    document.getElementById("topAvatar").textContent = state.role.avatar;
    document.getElementById("topAvatar").className = `avatar avatar-sm ${state.role.color}`;
    document.getElementById("topUserName").textContent = state.role.name;
    document.getElementById("topUserRole").textContent = state.role.role;
    document.getElementById("noticeCount").textContent = "3";
  }

  function renderCurrentPage() {
    const content = document.getElementById("pageContent");
    content.innerHTML = PAGE_RENDERERS[state.page]();
    buildNavigation();
    updateTopbar();
    document.title = `${PAGE_META[state.page].label} · 美宸人力`;
    if (lastAnimatedPage !== state.page) animateHeroNumbers(content);
    lastAnimatedPage = state.page;
  }

  let lastAnimatedPage = null;

  function animateHeroNumbers(root) {
    const nodes = root.querySelectorAll(".mc-kpi-value[data-count]");
    if (!nodes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nodes.forEach((node) => {
      const target = parseFloat(node.dataset.count);
      const decimals = Number(node.dataset.decimals || 0);
      const prefix = node.dataset.prefix || "";
      const unit = node.querySelector("small");
      const unitHtml = unit ? unit.outerHTML : "";
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = (target * eased).toLocaleString("zh-CN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        node.innerHTML = prefix + value + unitHtml;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function navigate(page) {
    if (!PAGE_META[page]) return;
    state.page = page;
    renderCurrentPage();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  function openDrawer(html) {
    document.getElementById("detailDrawer").innerHTML = html;
    const layer = document.getElementById("drawerLayer");
    layer.classList.add("open");
    layer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const layer = document.getElementById("drawerLayer");
    layer.classList.remove("open");
    layer.setAttribute("aria-hidden", "true");
  }

  function openModal(html) {
    document.getElementById("modalCard").innerHTML = html;
    const layer = document.getElementById("modalLayer");
    layer.classList.add("open");
    layer.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const layer = document.getElementById("modalLayer");
    layer.classList.remove("open");
    layer.setAttribute("aria-hidden", "true");
  }

  function drawerHeader(title) {
    return `<div class="drawer-head"><strong>${title}</strong><button class="icon-button" data-action="close-drawer" aria-label="关闭"><i class="ti ti-x"></i></button></div>`;
  }

  function openEmployeeDrawer(index) {
    const employee = EMPLOYEES[Number(index)];
    if (!employee) return;
    const project = employee.project === "集团职能" ? null : PROJECTS.find((p) => p.code === employee.project);
    const latestDate = employee.hireDate;
    const statusClass = employee.status === "在职" ? "status-green" : employee.status === "试用期" ? "status-blue" : employee.status === "休假" ? "status-amber" : "status-red";
    const salaryVisible = employee.type !== "外包协作";
    openDrawer(`
      ${drawerHeader("员工档案详情")}
      <div class="drawer-profile">
        <span class="avatar avatar-xl ${employee.avatarTone}">${avatarInitial(employee.name)}</span>
        <div>
          <h2>${escapeHtml(employee.name)}</h2>
          <p class="mono">${employee.id} · ${employee.position}</p>
          <div class="drawer-profile-tags"><span class="status-badge ${statusClass}">${employee.status}</span><span class="status-badge status-gray">${employee.type}</span><span class="status-badge status-blue">${employee.department}</span></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>基本信息</h3><button class="link-button" data-action="edit-employee">申请修改 <i class="ti ti-edit"></i></button></div>
        <div class="info-grid">
          <div class="info-cell"><span>所属部门</span><strong>${employee.department}</strong></div>
          <div class="info-cell"><span>当前岗位</span><strong>${employee.position}</strong></div>
          <div class="info-cell"><span>运营中心</span><strong>${employee.region}</strong></div>
          <div class="info-cell"><span>入职日期</span><strong class="mono">${employee.hireDate}</strong></div>
          <div class="info-cell"><span>联系电话</span><strong class="mono">${employee.phone}</strong></div>
          <div class="info-cell"><span>身份证件</span><strong class="mono">${employee.idNumber}</strong></div>
          <div class="info-cell"><span>出生日期</span><strong class="mono">${employee.birthDate}</strong></div>
          <div class="info-cell"><span>最高学历</span><strong>${employee.education}</strong></div>
          <div class="info-cell"><span>性别 / 年龄</span><strong>${employee.gender || "—"} · ${employee.age || "—"} 岁</strong></div>
          <div class="info-cell"><span>职级</span><strong class="mono">${employee.grade || "—"}</strong></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>用工与项目</h3><span class="status-badge status-green">资料完整</span></div>
        <div class="info-grid">
          <div class="info-cell"><span>用工类型</span><strong>${employee.type}</strong></div>
          <div class="info-cell"><span>项目归属</span><strong>${project ? project.name : "集团职能"}</strong></div>
          <div class="info-cell"><span>项目负责人</span><strong>${project ? project.manager : FUNCTION_PEOPLE[employee.deptIndex] || "顾承岳"}</strong></div>
          <div class="info-cell"><span>项目状态</span><strong>${project ? project.risk : "职能管理"}</strong></div>
          <div class="info-cell"><span>紧急联系人</span><strong>${employee.emergency}</strong></div>
          <div class="info-cell"><span>工资代发账户</span><strong>${salaryVisible ? employee.bank : "按权限隐藏"}</strong></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>员工全生命周期</h3><span style="font-size:11px;color:var(--mc-muted)">关键事件</span></div>
        <div class="lifecycle">
          <div class="life-item latest"><span class="life-dot"></span><div class="life-copy"><strong>当前岗位与项目安排</strong><small>${employee.position} · ${project ? project.name : employee.department}</small></div></div>
          <div class="life-item"><span class="life-dot"></span><div class="life-copy"><strong>完成试用期转正</strong><small>${employee.status === "试用期" ? "试用期进行中，预计 2027-03-28 前完成" : "考核通过，劳动合同与人事档案已归档"}</small></div></div>
          <div class="life-item"><span class="life-dot"></span><div class="life-copy"><strong>完成入职办理</strong><small class="mono">${latestDate} · 合同、证照与岗位培训已完成</small></div></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>合同与证照</h3>${employee.status === "试用期" ? '<span class="status-badge status-blue">试用期</span>' : '<span class="status-badge status-green">合同有效</span>'}</div>
        <div class="info-grid">
          <div class="info-cell"><span>合同类型</span><strong>${employee.type === "全职" ? "固定期限劳动合同" : employee.type === "实习" ? "实习协议" : "劳务 / 项目协议"}</strong></div>
          <div class="info-cell"><span>合同期限</span><strong class="mono">${employee.hireDate} 至 ${employee.contractEnd || "—"}</strong></div>
          <div class="info-cell"><span>社保公积金</span><strong>${employee.socialCity || employee.region.replace("运营中心", "")} · ${employee.status === "试用期" ? "入职当月起缴" : "正常缴纳"}</strong></div>
          <div class="info-cell"><span>上岗证书</span><strong>${employee.deptIndex === 8 ? "内容审核员上岗证 · 有效" : "岗位培训合格证 · 有效"}</strong></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>绩效与培训</h3><button class="link-button" data-nav-drawer="performance">绩效管理 <i class="ti ti-arrow-right"></i></button></div>
        <div class="info-grid">
          <div class="info-cell"><span>2025 年度绩效</span><strong>${["A", "B+", "B", "A", "S", "B"][employee.name.charCodeAt(0) % 6]}</strong></div>
          <div class="info-cell"><span>2026 上半年</span><strong>${["B+", "A", "B", "A", "B", "S"][employee.name.charCodeAt(1 % employee.name.length) % 6]}</strong></div>
          <div class="info-cell"><span>本年学时</span><strong class="mono">${18 + (employee.name.charCodeAt(0) % 30)} 小时</strong></div>
          <div class="info-cell"><span>剩余年假</span><strong class="mono">${(employee.name.charCodeAt(0) % 8) + 2} 天</strong></div>
        </div>
      </div>
      <div class="drawer-section" style="background:#fafafb">
        <div class="drawer-section-title"><h3>演示档案</h3></div>
        <p style="margin:0;color:var(--mc-muted);font-size:12px;line-height:1.7">本页姓名、证件、联系方式与薪酬均为系统生成的虚构演示数据。正式上线后需按岗位权限对敏感字段进行脱敏和访问审计。</p>
      </div>`);
  }

  function openProjectDrawer(code) {
    const project = PROJECTS.find((p) => p.code === code);
    if (!project) return;
    const ratio = Math.round((project.actual / project.planned) * 100);
    const employeeCount = EMPLOYEES.filter((e) => e.project === project.code).length;
    openDrawer(`
      ${drawerHeader("项目交付详情")}
      <div class="drawer-profile">
        <span class="avatar avatar-xl ${project.color}">${project.code.slice(-2)}</span>
        <div><h2>${project.name}</h2><p>${project.code} · ${project.type} · ${project.client}</p><div class="drawer-profile-tags"><span class="status-badge ${project.risk === "正常" ? "status-green" : "status-amber"}">${project.risk}</span><span class="status-badge status-blue">${project.region}</span></div></div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>本月交付摘要</h3><span class="mono" style="font-size:11.5px;color:var(--mc-muted)">2026 年 12 月</span></div>
        <div class="info-grid">
          <div class="info-cell"><span>在岗人数</span><strong class="mono">${employeeCount.toLocaleString()} 人</strong></div>
          <div class="info-cell"><span>计划编制</span><strong class="mono">${project.planned.toLocaleString()} 人</strong></div>
          <div class="info-cell"><span>岗位覆盖率</span><strong class="mono">${ratio}%</strong></div>
          <div class="info-cell"><span>人员缺口</span><strong class="mono" style="color:${project.planned - project.actual > 40 ? "var(--mc-red)" : "var(--mc-ink)"}">${project.planned - project.actual} 人</strong></div>
          <div class="info-cell"><span>服务质量得分</span><strong class="mono">${project.quality}%</strong></div>
          <div class="info-cell"><span>综合出勤率</span><strong class="mono">${project.attendance}%</strong></div>
        </div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>项目核心团队</h3><span class="status-badge status-green">100% 配置</span></div>
        <div class="todo-list">
          <div class="todo-item"><span class="avatar avatar-md avatar-green">${avatarInitial(project.manager)}</span><div class="todo-copy"><strong>${project.manager}</strong><small>项目经理 · 对交付、成本与客户满意度负责</small></div><span class="status-badge status-green">在岗</span></div>
          <div class="todo-item"><span class="avatar avatar-md avatar-gold">${avatarInitial(project.deputy)}</span><div class="todo-copy"><strong>${project.deputy}</strong><small>项目副经理 · 对人员排班与现场运营负责</small></div><span class="status-badge status-green">在岗</span></div>
          <div class="todo-item"><span class="avatar avatar-md avatar-blue">${avatarInitial(project.lead)}</span><div class="todo-copy"><strong>${project.lead}</strong><small>运营主管 · 负责班组、产能与质量辅导</small></div><span class="status-badge status-green">在岗</span></div>
        </div>
      </div>
      <div class="drawer-section" style="background:#fafafb">
        <div class="drawer-section-title"><h3>人员补齐建议</h3></div>
        <p style="margin:0;color:var(--mc-muted);font-size:12px;line-height:1.7">当前岗位缺口 ${project.planned - project.actual} 人。建议优先从同类型储备人才池补员，并将缺口拆解为班次和技能要求后交由招聘中心执行。</p>
      </div>`);
  }

  function openFindingDrawer(id) {
    const item = AUDIT_FINDINGS.find((finding) => finding.id === id);
    if (!item) return;
    openDrawer(`
      ${drawerHeader("审计发现详情")}
      <div class="drawer-profile">
        <span class="avatar avatar-xl ${item.severity === "高" ? "avatar-red" : item.severity === "中" ? "avatar-gold" : "avatar-slate"}"><i class="ti ti-shield-search" style="font-size:28px"></i></span>
        <div><h2>${item.title}</h2><p class="mono">${item.id} · ${item.status}</p><div class="drawer-profile-tags"><span class="status-badge ${item.severity === "高" ? "status-red" : item.severity === "中" ? "status-amber" : "status-blue"}">${item.severity}风险</span><span class="status-badge status-gray">${item.area}</span></div></div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>整改责任</h3></div>
        <div class="info-grid">
          <div class="info-cell"><span>整改责任人</span><strong>${item.owner}</strong></div>
          <div class="info-cell"><span>整改截止日期</span><strong class="mono">${item.due}</strong></div>
          <div class="info-cell"><span>当前进度</span><strong class="mono">${item.progress}%</strong></div>
          <div class="info-cell"><span>内审复核状态</span><strong>${item.status}</strong></div>
        </div>
        <div class="mini-progress" style="margin-top:15px"><i style="width:${item.progress}%"></i></div>
      </div>
      <div class="drawer-section">
        <div class="drawer-section-title"><h3>整改要求</h3></div>
        <p style="margin:0;color:var(--mc-ink-2);font-size:12px;line-height:1.85">完善关键操作复核机制，明确申请、审批与执行岗位职责；补充系统权限控制，并将整改前后证据上传至审计事项。内审部确认控制持续有效后方可关闭事项。</p>
      </div>
      <div class="drawer-section" style="background:#fafafb">
        <div class="drawer-section-title"><h3>审计留痕</h3></div>
        <div class="lifecycle">
          <div class="life-item latest"><span class="life-dot"></span><div class="life-copy"><strong>提交整改材料</strong><small>${item.owner} · 已上传 3 份附件</small></div></div>
          <div class="life-item"><span class="life-dot"></span><div class="life-copy"><strong>内审部发出整改通知</strong><small>${item.id} · 风险等级：${item.severity}</small></div></div>
        </div>
      </div>`);
  }

  function openAddEmployeeModal() {
    const nextNumber = EMPLOYEES.length + 1;
    const nextId = "MC" + pad(nextNumber, 5);
    openModal(`
      <div class="modal-head"><div><h2>新增人员档案</h2><p>创建一条虚构员工档案，保存后会立即出现在员工列表中</p></div><button class="icon-button" data-action="close-modal"><i class="ti ti-x"></i></button></div>
      <form id="addEmployeeForm">
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group"><label>姓名 <em>*</em></label><input class="form-control" id="newName" name="name" maxlength="20" placeholder="例如：顾明远" required></div>
            <div class="form-group"><label>工号</label><input class="form-control mono" value="${nextId}" disabled></div>
            <div class="form-group"><label>所属部门 <em>*</em></label><select class="form-control" id="newDepartment" name="department" required>${DEPARTMENTS.map((d) => `<option value="${d.name}">${d.name}</option>`).join("")}</select></div>
            <div class="form-group"><label>岗位 <em>*</em></label><input class="form-control" id="newPosition" name="position" maxlength="30" placeholder="例如：内容审核专员" required></div>
            <div class="form-group"><label>项目归属</label><select class="form-control" id="newProject" name="project"><option value="集团职能">集团职能</option>${PROJECTS.map((p) => `<option value="${p.code}">${p.code} · ${p.name}</option>`).join("")}</select></div>
            <div class="form-group"><label>运营中心</label><select class="form-control" id="newRegion" name="region"><option>华北运营中心</option><option>华东运营中心</option><option>西南运营中心</option></select></div>
            <div class="form-group"><label>用工类型</label><select class="form-control" id="newType" name="type"><option>全职</option><option>项目制</option><option>非全日制</option><option>实习</option><option>外包协作</option></select></div>
            <div class="form-group"><label>入职状态</label><select class="form-control" id="newStatus" name="status"><option>试用期</option><option>在职</option></select></div>
            <div class="form-group full"><span class="form-hint"><i class="ti ti-shield-lock"></i> 演示系统不会要求填写真实身份证号、手机号或银行账号；新档案将自动生成虚构的脱敏信息。</span></div>
          </div>
        </div>
        <div class="modal-foot"><button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="submit"><i class="ti ti-device-floppy"></i>保存人员档案</button></div>
      </form>`);
    window.setTimeout(() => document.getElementById("newName")?.focus(), 40);
  }

  function saveNewEmployee(form) {
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const department = String(formData.get("department") || "");
    const position = String(formData.get("position") || "").trim();
    if (!name || !position) {
      showToast("请完整填写姓名和岗位", "ti-alert-circle");
      return;
    }
    const idNumber = EMPLOYEES.length + 1;
    const id = "MC" + pad(idNumber, 5);
    const storedEmployee = {
      id,
      name,
      department,
      project: String(formData.get("project") || "集团职能"),
      position,
      region: String(formData.get("region") || "华北运营中心"),
      type: String(formData.get("type") || "全职"),
      status: String(formData.get("status") || "试用期"),
      hireDate: "2026-12-28",
      phone: "138****" + pad((idNumber * 97 + 31) % 10000, 4),
      idNumber: "1101********" + pad((idNumber * 131 + 57) % 10000, 4),
      birthDate: "1995-06-18",
      education: "本科",
      basePay: 7600,
      bank: "招商银行 尾号 " + pad((idNumber * 53 + 17) % 10000, 4),
      emergency: "演示联系人 · 139****" + pad((idNumber * 113 + 61) % 10000, 4)
    };
    state.addedEmployees.push(storedEmployee);
    localStorage.setItem(STORAGE_KEYS.added, JSON.stringify(state.addedEmployees));
    EMPLOYEES.push({
      ...storedEmployee,
      deptIndex: Math.max(0, DEPARTMENTS.findIndex((d) => d.name === department)),
      avatarTone: ["avatar-green", "avatar-blue", "avatar-gold", "avatar-plum"][state.addedEmployees.length % 4]
    });
    closeModal();
    state.employeeFilters = { query: "", department: "", project: "", status: "" };
    state.employeePage = 1;
    navigate("employees");
    showToast(`已创建 ${name} 的演示档案（${id}）`);
  }

  function openGuide() {
    openModal(`
      <div class="modal-head"><div><h2>美宸人力演示说明</h2><p>这是一个不依赖服务器的本地交互预览</p></div><button class="icon-button" data-action="close-modal"><i class="ti ti-x"></i></button></div>
      <div class="modal-body">
        <div class="todo-list">
          <div class="todo-item"><span class="todo-icon"><i class="ti ti-users-group"></i></span><div class="todo-copy"><strong>8,216 条人员与完整组织</strong><small>覆盖总经办、人资、行政、财务、内审、PMO、项目和一线岗位</small></div></div>
          <div class="todo-item"><span class="todo-icon blue"><i class="ti ti-pointer"></i></span><div class="todo-copy"><strong>绝大部分元素可以点击</strong><small>员工详情、项目卡片、部门筛选、审批处理和全局搜索均可操作</small></div></div>
          <div class="todo-item"><span class="todo-icon amber"><i class="ti ti-device-floppy"></i></span><div class="todo-copy"><strong>修改仅用于演示</strong><small>新增人员、审批结果等保存在当前浏览器，可在角色菜单中重置</small></div></div>
          <div class="todo-item"><span class="todo-icon"><i class="ti ti-shield-lock"></i></span><div class="todo-copy"><strong>不包含任何真实个人信息</strong><small>全部姓名、证件、电话、薪酬与经营数据均为虚构</small></div></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-modal">开始查看</button></div>`);
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob(["\ufeff", content], { type: mimeType || "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 800);
  }

  function csvCell(value) {
    return `"${String(value ?? "").replaceAll('"', '""')}"`;
  }

  function exportEmployeesCsv() {
    const list = filteredEmployees();
    const rows = [["工号", "姓名", "部门", "项目", "岗位", "运营中心", "用工类型", "入职日期", "状态"]];
    list.forEach((e) => rows.push([e.id, e.name, e.department, e.project, e.position, e.region, e.type, e.hireDate, e.status]));
    downloadFile("美宸人力-员工档案-演示.csv", rows.map((row) => row.map(csvCell).join(",")).join("\r\n"));
    showToast(`已导出 ${list.length.toLocaleString("zh-CN")} 条演示档案`, "ti-file-download");
  }

  function exportGenericCsv(filename, rows, toastMessage) {
    downloadFile(filename, rows.map((row) => row.map(csvCell).join(",")).join("\r\n"));
    showToast(toastMessage || "演示数据已导出", "ti-file-download");
  }

  function handlePageAction(action, element) {
    if (extraAction(action, element)) return;
    switch (action) {
      case "open-add-employee":
        if (state.role.id === "audit") {
          showToast("当前为内审只读视角，不能新增人员档案", "ti-lock");
          break;
        }
        openAddEmployeeModal();
        break;
      case "export-employees":
        exportEmployeesCsv();
        break;
      case "clear-employee-filters":
        state.employeeFilters = { query: "", department: "", project: "", status: "" };
        state.employeePage = 1;
        renderCurrentPage();
        break;
      case "export-org":
        exportGenericCsv("美宸人力-组织负责人-演示.csv", [
          ["部门", "负责人", "在册人数", "主要职责"],
          ...DEPARTMENTS.map((d, i) => [d.name, [FUNCTION_PEOPLE.ceo, FUNCTION_PEOPLE.hr, FUNCTION_PEOPLE.admin, FUNCTION_PEOPLE.finance, FUNCTION_PEOPLE.audit, FUNCTION_PEOPLE.pmo, "徐知远", "姜晚晴", "谢云舟", "叶青禾"][i], d.count, d.detail])
        ], "组织名册已导出");
        break;
      case "export-brief":
        exportGenericCsv("美宸人力-经营简报-2026-12.csv", [
          ["指标", "数值", "说明"],
          ["在册人数", EMPLOYEES.length, "演示数据"],
          ["项目在岗", 7800, "10 个项目"],
          ["项目计划编制", 8310, "岗位计划"],
          ["综合出勤率", "97.18%", "2026 年 12 月"],
          ["本月人工成本", "56820000", "演示口径"]
        ], "经营简报已导出");
        break;
      case "export-recruitment":
        exportGenericCsv("美宸人力-招聘周报-演示.csv", [
          ["岗位", "用人部门", "需求来源", "缺口", "已到岗", "负责人", "状态"],
          ["电商客服专员", "电商客服事业部", "大促项目增补", 36, 24, "姜晚晴", "进行中"],
          ["内容审核专员", "内容审核事业部", "夜班项目补员", 22, 9, "谢云舟", "紧缺"],
          ["数据标注师", "数据服务事业部", "大模型标注扩项", 18, 14, "叶青禾", "进行中"]
        ], "招聘周报已导出");
        break;
      case "new-requisition":
        showToast("演示版已保留招聘需求创建入口", "ti-user-search");
        break;
      case "schedule-interviews":
        showToast("今日 12 名候选人面试安排已同步到日程");
        break;
      case "sync-attendance":
        showToast("已同步 42 台考勤设备 · 最近同步 09:48");
        break;
      case "auto-schedule":
        showToast("已生成 7 天排班建议，覆盖缺员班次 18 个", "ti-calendar-check");
        break;
      case "prev-week":
      case "next-week":
        showToast(action === "prev-week" ? "已切换到上一周（演示）" : "已切换到下一周（演示）", "ti-calendar-event");
        break;
      case "resolve-anomaly": {
        const id = element.dataset.id;
        if (!state.resolvedAnomalies.includes(id)) state.resolvedAnomalies.push(id);
        localStorage.setItem(STORAGE_KEYS.resolved, JSON.stringify(state.resolvedAnomalies));
        renderCurrentPage();
        showToast("考勤异常已确认处理，并写入操作日志");
        break;
      }
      case "export-projects":
        exportGenericCsv("美宸人力-项目交付简报-2026-12.csv", [
          ["项目编号", "项目名称", "类型", "在岗人数", "计划编制", "服务质量", "出勤率", "风险状态", "项目经理"],
          ...PROJECTS.map((p) => [p.code, p.name, p.type, p.actual, p.planned, p.service || p.quality, p.attendance, p.risk, p.manager])
        ], "项目简报已导出");
        break;
      case "new-project":
        showToast("新建项目入口已预留，正式版将连接客户合同与人员编制", "ti-briefcase-plus");
        break;
      case "export-payroll":
        exportGenericCsv("美宸人力-薪酬汇总-2026-12-演示.csv", [
          ["核算单元", "在册人数", "基本薪酬", "绩效与奖金", "加班与补贴", "单位社保公积金", "人工成本合计"],
          ...PAYROLL_UNITS.map((u) => [u.name, u.count, M(u.base), M(u.bonus), M(u.overtime), M(u.social), M(u.total)])
        ], "薪酬汇总表已导出");
        break;
      case "advance-payroll":
        if (state.role.id === "audit") {
          showToast("当前为内审只读视角，不能提交薪酬批次", "ti-lock");
          break;
        }
        if (state.payrollStage < 5) {
          state.payrollStage += 1;
          localStorage.setItem(STORAGE_KEYS.payroll, String(state.payrollStage));
          renderCurrentPage();
          showToast(state.payrollStage === 4 ? "薪酬批次已提交财务复核" : "薪酬批次已提交发放审批");
        }
        break;
      case "export-finance":
        exportGenericCsv("美宸人力-项目结算台账-2026-12-演示.csv", [
          ["结算单", "项目", "运营中心", "核算人数", "项目收入", "直接成本", "毛利率", "状态"],
          ["JS-2612-018", "电商全渠道客服项目", "华东运营中心", 1360, "18.42M", "14.96M", "23.2%", "待确认"],
          ["JS-2612-017", "内容安全图文审核项目", "华北运营中心", 1130, "15.68M", "12.84M", "22.1%", "已确认"]
        ], "结算台账已导出");
        break;
      case "finance-new":
        showToast("新建结算单入口已预留，正式版将自动读取项目考勤和成本", "ti-file-dollar");
        break;
      case "view-settlement":
        showToast(`${element.dataset.id} 结算明细：收入、直接成本及毛利各项已核对`, "ti-file-check");
        break;
      case "approval-rules":
        showToast("当前启用了 12 条审批流程与 8 条职责分离规则", "ti-settings-automation");
        break;
      case "approve-item":
      case "reject-item": {
        if (!state.role.canApprove) {
          showToast("当前为内审只读视角，不能处理业务审批", "ti-lock");
          break;
        }
        const id = element.dataset.id;
        state.approvalOverrides[id] = action === "approve-item" ? "approved" : "rejected";
        localStorage.setItem(STORAGE_KEYS.approvals, JSON.stringify(state.approvalOverrides));
        renderCurrentPage();
        showToast(action === "approve-item" ? `审批 ${id} 已通过并进入下一节点` : `审批 ${id} 已驳回并通知申请人`);
        break;
      }
      case "batch-approve": {
        if (!state.role.canApprove) {
          showToast("当前为内审只读视角，不能批量处理审批", "ti-lock");
          break;
        }
        const pending = getApprovals().filter((item) => item.status === "pending");
        pending.forEach((item) => { state.approvalOverrides[item.id] = "approved"; });
        localStorage.setItem(STORAGE_KEYS.approvals, JSON.stringify(state.approvalOverrides));
        renderCurrentPage();
        showToast(`已批量通过 ${pending.length} 项审批，操作已留痕`);
        break;
      }
      case "export-audit":
        exportGenericCsv("美宸人力-内审整改清单-演示.csv", [
          ["审计编号", "发现事项", "审计范围", "责任人", "风险", "状态", "截止日期", "进度"],
          ...AUDIT_FINDINGS.map((a) => [a.id, a.title, a.area, a.owner, a.severity, a.status, a.due, a.progress + "%"])
        ], "内审整改清单已导出");
        break;
      case "new-audit":
        showToast("新建审计事项入口已预留，可配置范围、负责人和计划日期", "ti-clipboard-plus");
        break;
      case "view-audit-plan":
        showToast("2026 年度 18 项审计计划：12 项完成、6 项进行中", "ti-clipboard-list");
        break;
      case "view-audit-log":
        showToast("演示版展示最近 3 条日志，正式版支持按人员、模块和时间检索", "ti-history");
        break;
      case "close-drawer":
        closeDrawer();
        break;
      case "close-modal":
        closeModal();
        break;
      case "edit-employee":
        showToast("人员信息修改将进入审批流程，并保留字段变更前后记录", "ti-edit");
        break;
      default:
        break;
    }
  }

  function commandItems(query) {
    const q = query.trim().toLowerCase();
    const pages = Object.entries(PAGE_META)
      .filter(([key, meta]) => !q || `${meta.label} ${meta.group} ${key}`.toLowerCase().includes(q))
      .slice(0, q ? 4 : 6)
      .map(([key, meta]) => ({ kind: "page", page: key, icon: NAV_ICONS[key], title: meta.label, subtitle: `前往 · ${meta.group}` }));
    const people = (q
      ? EMPLOYEES.filter((e) => `${e.name} ${e.id} ${e.position} ${e.department}`.toLowerCase().includes(q)).slice(0, 8)
      : QUICK_LEADERS.slice(0, 6).map((p) => EMPLOYEES[p.index])
    ).map((employee) => {
      const index = EMPLOYEES.indexOf(employee);
      return { kind: "employee", index, icon: "ti-user", title: `${employee.name} · ${employee.position}`, subtitle: `${employee.id} · ${employee.department}` };
    });
    const projects = q ? PROJECTS.filter((p) => `${p.code} ${p.name} ${p.type} ${p.manager}`.toLowerCase().includes(q)).slice(0, 5).map((p) => ({ kind: "project", code: p.code, icon: "ti-briefcase", title: p.name, subtitle: `${p.code} · ${p.manager}` })) : [];
    return [...pages, ...people, ...projects];
  }

  function renderCommandResults(query) {
    const items = commandItems(query);
    state.commandResults = items;
    const container = document.getElementById("commandResults");
    if (!items.length) {
      container.innerHTML = `<div class="command-empty"><i class="ti ti-search-off" style="display:block;font-size:26px;margin-bottom:7px"></i>没有找到“${escapeHtml(query)}”，可尝试输入姓名、工号或项目名称。</div>`;
      return;
    }
    const groups = [];
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      const label = item.kind === "page" ? "功能入口" : item.kind === "employee" ? "人员" : "项目";
      const lastGroup = groups[groups.length - 1];
      if (!lastGroup || lastGroup.label !== label) groups.push({ label, items: [] });
      groups[groups.length - 1].items.push({ ...item, originalIndex: i });
    }
    const html = groups.map((group) => `<span class="command-group-label">${group.label}</span>${group.items.map((item) => `<button type="button" class="command-result ${item.originalIndex === 0 ? "selected" : ""}" data-command-index="${item.originalIndex}"><span class="command-result-icon"><i class="ti ${item.icon}"></i></span><span class="command-result-copy"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.subtitle)}</small></span><i class="ti ti-arrow-narrow-right"></i></button>`).join("")}`).join("");
    container.innerHTML = html;
  }

  function openCommand() {
    const layer = document.getElementById("commandLayer");
    layer.classList.add("open");
    layer.setAttribute("aria-hidden", "false");
    const input = document.getElementById("commandInput");
    input.value = "";
    renderCommandResults("");
    window.setTimeout(() => input.focus(), 30);
  }

  function closeCommand() {
    const layer = document.getElementById("commandLayer");
    layer.classList.remove("open");
    layer.setAttribute("aria-hidden", "true");
  }

  function executeCommand(item) {
    if (!item) return;
    closeCommand();
    if (item.kind === "page") navigate(item.page);
    if (item.kind === "employee") openEmployeeDrawer(item.index);
    if (item.kind === "project") openProjectDrawer(item.code);
  }

  function togglePopover(id) {
    document.querySelectorAll(".popover-menu.open").forEach((menu) => {
      if (menu.id !== id) menu.classList.remove("open");
    });
    const menu = document.getElementById(id);
    menu.classList.toggle("open");
    menu.setAttribute("aria-hidden", menu.classList.contains("open") ? "false" : "true");
  }

  function buildRoleOptions() {
    document.getElementById("roleOptions").innerHTML = ROLES.map((role) => `
      <button type="button" data-role="${role.id}" class="${state.role.id === role.id ? "active" : ""}">
        <span class="avatar avatar-md ${role.color}">${role.avatar}</span>
        <span><strong>${role.name}</strong><small>${role.role}${role.canApprove ? " · 可审批" : " · 只读审计"}</small></span>
        ${state.role.id === role.id ? `<i class="ti ti-check"></i>` : ""}
      </button>`).join("");
  }

  function resetDemoData() {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  }

  function initEvents() {
    document.getElementById("mainNav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-nav]");
      if (button) navigate(button.dataset.nav);
    });

    document.getElementById("pageContent").addEventListener("click", (event) => {
      const nav = event.target.closest("[data-nav]");
      if (nav) {
        navigate(nav.dataset.nav);
        return;
      }
      const employee = event.target.closest("[data-employee]");
      if (employee) {
        openEmployeeDrawer(employee.dataset.employee);
        return;
      }
      const course = event.target.closest("[data-course]");
      if (course && !event.target.closest("[data-action]")) {
        openCourseDrawer(Number(course.dataset.course));
        return;
      }
      const department = event.target.closest("[data-department]");
      if (department) {
        state.employeeFilters = { query: "", department: department.dataset.department, project: "", status: "" };
        state.employeePage = 1;
        navigate("employees");
        return;
      }
      const project = event.target.closest("[data-project]");
      if (project) {
        openProjectDrawer(project.dataset.project);
        return;
      }
      const pageButton = event.target.closest("[data-page-number]");
      if (pageButton && !pageButton.disabled) {
        state.employeePage = Number(pageButton.dataset.pageNumber);
        renderCurrentPage();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const action = event.target.closest("[data-action]");
      if (action) {
        if (action.tagName === "TR") return;
        handlePageAction(action.dataset.action, action);
        return;
      }
      const segment = event.target.closest(".segmented button");
      if (segment) {
        const parent = segment.closest(".segmented");
        parent.querySelectorAll("button").forEach((button) => button.classList.remove("active"));
        segment.classList.add("active");
        if (parent.dataset.segmented === "trend") showToast(`趋势图已切换为“${segment.textContent}”视角（演示）`, "ti-chart-line");
      }
    });

    document.getElementById("pageContent").addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-project], [data-department]")) {
        event.preventDefault();
        event.target.click();
      }
    });

    document.getElementById("pageContent").addEventListener("change", (event) => {
      const id = event.target.id;
      if (id === "employeeDepartment") {
        state.employeeFilters.department = event.target.value;
        state.employeeFilters.query = document.getElementById("employeeSearch")?.value || state.employeeFilters.query;
        state.employeePage = 1;
        renderCurrentPage();
      }
      if (id === "employeeProject") {
        state.employeeFilters.project = event.target.value;
        state.employeeFilters.query = document.getElementById("employeeSearch")?.value || state.employeeFilters.query;
        state.employeePage = 1;
        renderCurrentPage();
      }
      if (id === "employeeStatus") {
        state.employeeFilters.status = event.target.value;
        state.employeeFilters.query = document.getElementById("employeeSearch")?.value || state.employeeFilters.query;
        state.employeePage = 1;
        renderCurrentPage();
      }
      if (id === "scheduleProject") showToast(`已切换至 ${event.target.value}`, "ti-calendar-event");
    });

    let searchTimer;
    document.getElementById("pageContent").addEventListener("input", (event) => {
      if (event.target.id !== "employeeSearch") return;
      state.employeeFilters.query = event.target.value;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.employeePage = 1;
        renderCurrentPage();
        const input = document.getElementById("employeeSearch");
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }, 220);
    });

    document.getElementById("modalCard").addEventListener("submit", (event) => {
      if (event.target.id === "addEmployeeForm") {
        event.preventDefault();
        saveNewEmployee(event.target);
      }
    });
    document.getElementById("detailDrawer").addEventListener("click", (event) => {
      const jump = event.target.closest("[data-nav-drawer]");
      if (jump) { closeDrawer(); navigate(jump.dataset.navDrawer); return; }
      const action = event.target.closest("[data-action]");
      if (action) handlePageAction(action.dataset.action, action);
    });
    document.getElementById("modalCard").addEventListener("click", (event) => {
      const action = event.target.closest("[data-action]");
      if (action) handlePageAction(action.dataset.action, action);
    });

    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
    document.getElementById("modalBackdrop").addEventListener("click", closeModal);
    document.getElementById("commandBackdrop").addEventListener("click", closeCommand);
    document.getElementById("openGuide").addEventListener("click", openGuide);
    document.getElementById("mobileMenu").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("open");
    });
    document.getElementById("sidebarClose").addEventListener("click", closeSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeSidebar);
    document.getElementById("entityButton").addEventListener("click", () => showToast("当前演示组织：美宸人力集团及 3 个运营中心", "ti-building-estate"));
    document.getElementById("periodButton").addEventListener("click", () => showToast("当前经营期间：2026 年 12 月", "ti-calendar-event"));
    document.getElementById("globalSearchButton").addEventListener("click", openCommand);
    document.getElementById("noticeButton").addEventListener("click", (event) => {
      event.stopPropagation();
      togglePopover("noticeMenu");
    });
    document.getElementById("userButton").addEventListener("click", (event) => {
      event.stopPropagation();
      buildRoleOptions();
      togglePopover("userMenu");
    });
    document.getElementById("roleOptions").addEventListener("click", (event) => {
      const option = event.target.closest("[data-role]");
      if (!option) return;
      state.role = getRoleById(option.dataset.role);
      document.getElementById("userMenu").classList.remove("open");
      renderCurrentPage();
      showToast(`已切换为 ${state.role.name} · ${state.role.role}`, "ti-user-switch");
    });
    document.getElementById("resetDemo").addEventListener("click", resetDemoData);
    document.querySelector(".notice-menu").addEventListener("click", (event) => {
      const notice = event.target.closest("[data-notice]");
      if (!notice) return;
      document.getElementById("noticeMenu").classList.remove("open");
      const target = { audit: "audit", attendance: "scheduling", finance: "finance" }[notice.dataset.notice];
      navigate(target);
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".popover-menu") && !event.target.closest("#userButton") && !event.target.closest("#noticeButton")) {
        document.querySelectorAll(".popover-menu.open").forEach((menu) => menu.classList.remove("open"));
      }
    });

    const commandInput = document.getElementById("commandInput");
    commandInput.addEventListener("input", () => renderCommandResults(commandInput.value));
    commandInput.addEventListener("keydown", (event) => {
      const results = [...document.querySelectorAll(".command-result")];
      let selectedIndex = results.findIndex((item) => item.classList.contains("selected"));
      if (event.key === "ArrowDown" && results.length) {
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % results.length;
      } else if (event.key === "ArrowUp" && results.length) {
        event.preventDefault();
        selectedIndex = (selectedIndex - 1 + results.length) % results.length;
      } else if (event.key === "Enter" && results.length) {
        event.preventDefault();
        executeCommand(state.commandResults[Number(results[Math.max(0, selectedIndex)].dataset.commandIndex)]);
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        results.forEach((item, i) => item.classList.toggle("selected", i === selectedIndex));
        results[selectedIndex]?.scrollIntoView({ block: "nearest" });
      }
    });
    document.getElementById("commandResults").addEventListener("click", (event) => {
      const result = event.target.closest("[data-command-index]");
      if (result) executeCommand(state.commandResults[Number(result.dataset.commandIndex)]);
    });

    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommand();
      }
      if (event.key === "Escape") {
        closeCommand();
        closeDrawer();
        closeModal();
        closeSidebar();
        document.querySelectorAll(".popover-menu.open").forEach((menu) => menu.classList.remove("open"));
      }
      if (event.key === "?" && !event.target.matches("input, textarea, select")) openGuide();
    });
  }

  function init() {
    state.role = state.role || ROLES[0];
    buildNavigation();
    renderCurrentPage();
    buildRoleOptions();
    initEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
