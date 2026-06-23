/**
 * Document Style Prototyper - Shared Types
 */

export interface DocumentStyle {
  themeName: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontSans: string;
  fontSerif: string;
  headingFontPreference: "sans" | "serif" | "mono";
  bodyFontPreference: "sans" | "serif";
  paddingDensity: "compact" | "standard" | "spacious";
  headerStyle: "line" | "minimal" | "box" | "none";
  footerStyle: "page-only" | "with-date" | "none";
  dividerStyle: "thick-accent" | "thin-gray" | "double" | "dashed";
  accentBarPosition: "left-border" | "top-page" | "bottom-header" | "none";
  editorialFocus: string;
}

export type DocumentType = 
  | "Analytical Report"
  | "Enterprise Strategy"
  | "Strategic Proposal"
  | "Product Manual"
  | "Executive Brief"
  | "Policy Guideline";

export interface SpecimenTemplate {
  id: string;
  title: string;
  category: DocumentType;
  markdownContent: string;
}

export const STYLE_PRESETS: DocumentStyle[] = [
  {
    themeName: "Industrial Vision Proposal (工业视觉方案书)",
    primaryColor: "#12323B",
    secondaryColor: "#2563EB",
    accentColor: "#F97316",
    backgroundColor: "#FFFFFF",
    textColor: "#1F2937",
    fontSans: "Inter",
    fontSerif: "Georgia",
    headingFontPreference: "sans",
    bodyFontPreference: "sans",
    paddingDensity: "standard",
    headerStyle: "line",
    footerStyle: "with-date",
    dividerStyle: "thin-gray",
    accentBarPosition: "bottom-header",
    editorialFocus: "适合工业视觉检测、光学筛选和标机方案书。深青灰主色保证工程可信度，蓝色用于技术层级，橙色强调风险、交付节点和关键参数。"
  },
  {
    themeName: "Classic Executive (金融与战略报告)",
    primaryColor: "#0F172A", // Deep slate navy
    secondaryColor: "#1E3A8A", // Deep blue
    accentColor: "#D97706", // Amber gold
    backgroundColor: "#F8FAFC", // Cold slate white
    textColor: "#1E293B", // Charcoal body
    fontSans: "Inter",
    fontSerif: "Georgia",
    headingFontPreference: "sans",
    bodyFontPreference: "sans",
    paddingDensity: "standard",
    headerStyle: "line",
    footerStyle: "with-date",
    dividerStyle: "thick-accent",
    accentBarPosition: "left-border",
    editorialFocus: "A standard for premium reports. Navies convey stability, while an amber accent bar on the left margin creates a rigorous grounding mechanism."
  },
  {
    themeName: "Editorial Serif (高级行业白皮书)",
    primaryColor: "#450A0A", // Rich burgundy/wine
    secondaryColor: "#741B47", // Muted purple
    accentColor: "#92400E", // Warm wood accent
    backgroundColor: "#FAF8F5", // Warm ivory/alabaster
    textColor: "#2D2621", // Warm dark gray
    fontSans: "Inter",
    fontSerif: "Georgia",
    headingFontPreference: "serif",
    bodyFontPreference: "serif",
    paddingDensity: "spacious",
    headerStyle: "minimal",
    footerStyle: "with-date",
    dividerStyle: "double",
    accentBarPosition: "top-page",
    editorialFocus: "A highly literary styling relying on rich warm colors and classic Georgia serif typography. Ideal for sovereign research, investments, and creative annual reports."
  },
  {
    themeName: "Nordic Tech Minimal (现代科技设计)",
    primaryColor: "#111827", // Jet gray
    secondaryColor: "#0D9488", // Pure teal accent
    accentColor: "#14B8A6", // Active light teal
    backgroundColor: "#FFFFFF", // Standard pure white
    textColor: "#374151", // Soft black
    fontSans: "Playfair Display", // Just in case, but uses sans preference
    fontSerif: "Georgia",
    headingFontPreference: "sans",
    bodyFontPreference: "sans",
    paddingDensity: "compact",
    headerStyle: "box",
    footerStyle: "page-only",
    dividerStyle: "thin-gray",
    accentBarPosition: "bottom-header",
    editorialFocus: "Extremely tidy. Designed around geometric alignment, teal status bar lines, and ample space. Excellent for product documentations or analytical software sheets."
  },
  {
    themeName: "Gold Slate Executive (高雅典藏指南)",
    primaryColor: "#1A2530", // Slate gray
    secondaryColor: "#854D0E", // Muted golden ochre
    accentColor: "#EAB308", // Vivid gold yellow
    backgroundColor: "#FAF9F6", // Warm paper white
    textColor: "#1F2329", // Onyx body
    fontSans: "Inter",
    fontSerif: "Georgia",
    headingFontPreference: "sans",
    bodyFontPreference: "serif",
    paddingDensity: "standard",
    headerStyle: "minimal",
    footerStyle: "page-only",
    dividerStyle: "thick-accent",
    accentBarPosition: "none",
    editorialFocus: "Offers the high premium quality of a physical hardcover notebook. Employs a serif body for high structural readability and gorgeous golden headers as highlight markers."
  }
];

export const MOCK_DOCUMENTS: SpecimenTemplate[] = [
  {
    id: "industrial-vision-proposal",
    title: "玻璃盘多工位 AI 视觉检测标机技术方案书",
    category: "Strategic Proposal",
    markdownContent: `# 玻璃盘多工位 AI 视觉检测标机技术方案书
> **项目类型**: 标准化视觉检测设备方案
> **适用对象**: 小件产品外观、尺寸、字符及轮廓缺陷检测
> **方案版本**: V1.0 技术交流版

---

## 1. 项目目标
本方案面向客户现有小件产品自动化检测需求，采用 **矩形箱体 + 透明玻璃转盘 + 多工位视觉检测** 的设备结构，将上料、定位、正面检测、侧面检测、背光轮廓检测、复检与剔除动作拆分到不同角度工位。

系统目标不是单纯替代人工观察，而是建立一套可复用、可扩展、可验收的标准化视觉平台，使后续产品换型时能够通过工位配置、相机数量、光源类型和算法规则进行快速调整。

---

## 2. 设备方案构成
### 机械与输送
* **玻璃转盘**: 用于承载产品并提供下方背光检测窗口。
* **矩形箱体**: 用于确认相机、光源、支架、电控和维护空间是否充足。
* **多工位布局**: 每个工位独立定义检测任务，便于后期扩展侧面相机或复检机构。

### 视觉检测
* **正面检测工位**: 识别表面划伤、脏污、颜色差异、字符异常。
* **侧面/边缘检测工位**: 识别边缘破损、毛刺、缺口及外形异常。
* **背光轮廓检测工位**: 检测尺寸、孔位、轮廓边界及装配偏差。
* **复检工位**: 对前序疑似缺陷进行二次确认，降低误剔率。

> [!NOTE]
> **上料工位约束**: 上料区域原则上不布置相机。方案图中应明确标注上料工位，避免后续机械、电气和客户评审时误把该区域作为可用视觉空间。

---

## 3. 推荐工位配置
| 工位 | 功能定位 | 相机建议 | 光源建议 | 关键风险 |
| :---: | :--- | :---: | :--- | :--- |
| 1 | 上料定位 | 0 | none | 不摆相机，预留上料空间 |
| 2 | 正面检测 | 1 | 同轴光/环形光 | 高反光表面可能需要偏振 |
| 3 | 侧面检测 | 2 | 条形光 | 支架空间和景深需提前确认 |
| 4 | 背光轮廓 | 1 | 背光源 | 玻璃盘厚度会影响成像边界 |
| 5 | 复检确认 | 1 | 低角度光 | 需要和算法阈值联动 |
| 6 | 剔除/下料 | 0-1 | 按机构确定 | 气吹或拨料机构节拍要验证 |

---

## 4. 验收指标
1. **检出率**: 关键缺陷样本检出率达到双方确认标准。
2. **误剔率**: 在稳定来料条件下控制在约定范围内。
3. **节拍**: 满足客户产线目标产能，并保留 10%-20% 调试余量。
4. **换型能力**: 支持通过参数配置切换产品规格、检测区域和缺陷规则。

## 5. 后续推进
建议先完成样品测试与缺陷边界定义，再冻结相机、镜头、光源和工位布局。方案图应作为机械评审和客户沟通的第一版共识材料。`
  },
  {
    id: "standard-report",
    title: "2026年企业数字化转型与人工智能研发框架战略白皮书",
    category: "Strategic Proposal",
    markdownContent: `# 2026年人工智能赋能数字化转型战略规划
> **文件类别**: 集团机密战略提案  
> **制定部门**: 全球数字化转型攻坚小组与人工智能实验室  
> **发文时间**: 2026年Q2中期会议 

---

## 1. 执行摘要 (Executive Summary)
随着跨入2026年，大语言模型与多模态AI正在深入实体生产系统的底层血脉。本红头战略书规划了集团在未来十八个月内实现从「数据驱动」向「AI自主代理驱动(Agent-Centric)」的深层演化方案。

本转型战略侧重于通过高度稳定的服务架构将核心算力安全集成到财务结算、供应链敏捷预测和个性化客户交互中，预计将使全局人均效能提升 **32%**，运营决策时滞缩短至 **分钟级**。

---

## 2. 核心战略支柱：基础建设与模型矩阵 (Core Pillars)
企业级AI实施的核心不在于选择最大的公募模型，而在于“因地制宜”的混合算力布局与可信隔离屏障。

### 精准的模型路由矩阵 (Routing Optimization)
*   **高密集推理模型**: 部署于机密私有算力中心，承载交易预测、保密并购估值与复杂战略推演。
*   **敏捷端侧模型**: 承载在移动平板与生产车间物联网，处理零低网络环境下的设备状态识别。
*   **公有云托管基座**: 经过多重脱敏路由连接，协助大规模日常通识咨询及国际外贸翻译。

> [!NOTE]
> **保密协议红线**: 所有外部API请求必须经过 **DataGuard 2.0 智能脱敏机**。凡包含客户姓名、财务数字、战略目标明细的数据，严禁直接跨越私有防火墙。违者直接予以追究行政和法律责任。

---

## 3. 全球运营提升指标 (Performance Metrics)
下表展示了三个关键创新板块在部署前后的主要效益参数与成本回收预测。

| 模块名称 (Module Name) | 部署核心目标 (Primary Target) | 原基线时滞 | AI重构后时滞 | 预计ROI (12月计) | 状态 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **智能敏捷供应链** | 实现自适应国际集装箱调度与免堆期最优化 | 48小时 | 4.5分钟 | +240% | 🚀 全局灰度中 |
| **机密合同风控中心** | 20秒自动交叉审查合规漏洞与对赌条款 | 14天 | 18秒 | +500% | 🟢 生产中 |
| **全球多国研发协同** | 构建虚拟设计评审助理，智能记录与代码追踪 | 6小时 | 实时同步 | +180% | 🧪 概念验证 |

---

## 4. 落地推进时间表与步骤 (Roadmap)
我们采取「小步快跑、多端联动」的推进节奏。
1.  **阶段 I (2026.Q3 - Q4)**: 完成三大核心私有数据库知识图谱结构化，构建AI中间件。
2.  **阶段 II (2027.Q1)**: 全员上线专属“智理大师”生产助手，开放高管多模态可视化看板。
3.  **阶段 III (2027.Q2)**: 实现由外部AI独立执行自动化生产任务，转为“人工终审与异常监管”双机协作机制。`
  },
  {
    id: "product-manual",
    title: "IoT 边缘控制器 MX-400 部署与网络接入标准指南",
    category: "Product Manual",
    markdownContent: `# IoT 边缘智能控制器 MX-400 安装与配置手册
> **手册版本**: Rev. 4.1.2-C  
> **适用领域**: 智能重卡、石化监控、电网微域控制  
> **作者**: 核心工程部设备硬件研发中心 

---

## 5. 安全声明与硬件概述
MX-400 属于高可用工业控制网关。在开始任何安装步骤之前，请务必切断总闸，并在机柜上挂“防止误闭合”警戒牌。

### 接口线序与引脚对应表
*   **端口 A**: 工业级光纤百兆接入 (用于连接SCADA机柜)
*   **端口 B**: 双重隔离 RS-485 总线 (Modbus RTU 标准协议)
*   **端口 C**: 自适应冗余直流供电输入 (9V - 36V 冗余自切)

---

## 6. 标准安装程序与网络拓扑
请沿机柜35mm工业标准DIN导轨垂直装载。设备锁扣自动扣合后，依次连接底线、直流端口、以及光电总线。

| 引脚编号 (Pin) | 电信号功能 (Signal) | 颜色标识 (Color) | 耐压最大值 (Limit) | 状态 |
| :---: | :--- | :---: | :---: | :---: |
| 1 | DC+ (主供电) | 🔴 红色 | 40V DC | 正常工作 |
| 2 | DC- (主地线) | ⚫ 黑色 | 0V | 正常工作 |
| 3 | RS-485 TR+ | 🟡 黄色 | 5.5V | 有载波 |
| 4 | RS-485 TR- | 🟢 绿色 | 5.5V | 有载波 |

> [!WARNING]
> **危险警示**: 严禁将 220V 交流市电直接接入引脚 1 与 2，否则会引发核心数字隔离电容瞬时击穿，严重时导致高压弧光释放与设备损毁。`
  }
];
