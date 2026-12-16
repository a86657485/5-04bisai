export type TrackType = 'morning' | 'afternoon';
export type IpoStage = 'input' | 'process' | 'output';
export type SpeakerId = 'lin' | 'suan';

export interface NarrationSegment {
  start: number;
  end: number;
  speaker: SpeakerId;
  bubble: string;
  text: string;
  keywords: string[];
  ipoStage: IpoStage;
}

export interface AnimationPhase {
  id: string;
  label: string;
  shortLabel: string;
  start: number;
  end: number;
  ipoStage: IpoStage;
}

export interface StationSpec {
  id: number;
  code: string;
  time: string;
  landmark: string;
  domain: string;
  algoName: string;
  track: TrackType;
  trackLabel: string;
  activityTag: string;
  title: string;
  durationSec: number;
  accentHex: string;
  textbookRef: string;
  visualScript: string;
  takeaway: string;
  textbookExtensions: string[];
  ipo: {
    input: string;
    process: string;
    output: string;
  };
  coreRole: string;
  keyTerm: {
    term: string;
    explanation: string;
  };
  sciencePoints: string[];
  mythBuster: {
    myth: string;
    truth: string;
  };
  phases: AnimationPhase[];
  narration: NarrationSegment[];
}

export const STATIONS: StationSpec[] = [
  {
    id: 1,
    code: '01',
    time: '08:30',
    landmark: '龙岗区图书馆吉华街道分馆',
    domain: '信息搜索',
    algoName: '索引匹配与排名算法',
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    activityTag: '活动1 · 生活中的应用',
    title: '什么是“搜索引擎”？',
    durationSec: 30,
    accentHex: '#0284C7',
    textbookRef: '学习活动1 · 教材P26（关键词匹配、内容质量与链接权重排序）',
    visualScript:
      '小林在吉华图书馆输入“五年级 算法”，放大镜关键词飞入海量图书数字矩阵，蓝色扫描波极速匹配书目索引标签，综合相关度、内容质量与链接重要性排序点亮最相关图书与书架定位灯。',
    takeaway: '搜索引擎并非人工翻书，而是按关键词匹配度、内容质量与引用热度综合排名，秒级呈现最相关资料。',
    textbookExtensions: [
      '图书馆书目检索机',
      '百科词条与学术论文检索',
      '网页链接重要性排名（PageRank思想）',
      '学习资料按年级与关键词精准筛选',
    ],
    ipo: {
      input: '读者输入的检索关键词（如“五年级 算法”）',
      process: '搜索算法在海量馆藏索引库中极速匹配关键词，综合匹配度、内容质量与引用权重打分排序',
      output: '精准呈现最相关图书列表与对应书架位置指引',
    },
    coreRole: '在海量信息中快速、准确地筛选并呈现人们需要的资料，大大节省人工逐本翻找的时间。',
    keyTerm: {
      term: '索引库与网页排名算法',
      explanation: '就像超级书目总表，先给每本书和网页建好标签档案，搜索时综合关键词匹配、内容质量与被引用热度打分排序。',
    },
    sciencePoints: [
      '搜索引擎提前为海量资料建立了“索引目录”，无需逐本人工翻找。',
      '排名算法会同时评估关键词匹配度、内容质量以及被其他页面引用的重要程度。',
      '核心作用：在信息海洋中帮助人们快速、准确找到所需资料。',
    ],
    mythBuster: {
      myth: '搜索引擎是后台有人临时帮我们一本本找书吗？',
      truth: '不是！计算机依靠搜索与排名算法在毫秒间检索已建好的数字索引库并自动排序。',
    },
    phases: [
      { id: 'p1', label: '① 提出问题 · 输入关键词', shortLabel: '输入关键词', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 扫描匹配 · 检索数据库', shortLabel: '匹配数据库', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 综合打分 · 相关性排名', shortLabel: '相关性排序', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 精准呈现 · 亮灯指路', shortLabel: '精准呈现', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '藏书这么多，输入“五年级 算法”试试！',
        text: '图书馆藏书成千上万，一本本翻找太慢啦！小林在检索机输入“五年级 算法”关键词。',
        keywords: ['关键词', '一本本翻找'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '索引库已启动，毫秒级扫描全部书目！',
        text: '搜索引擎就像超级图书管理员：搜索算法立刻将关键词与海量图书索引库进行高速匹配。',
        keywords: ['搜索引擎', '搜索算法', '高速匹配'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '综合匹配度、质量与引用热度来排名！',
        text: '算法综合关键词匹配度、内容质量与被引用热度计算相关分，把最贴合的图书排在最前面。',
        keywords: ['匹配度', '内容质量', '相关分'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '哇，书架定位灯一下就亮起来了！',
        text: '屏幕瞬间精准呈现图书列表并点亮书架指引灯，帮我们在信息海洋里快速准确找到所需资料！',
        keywords: ['精准呈现', '快速准确'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 2,
    code: '02',
    time: '10:00',
    landmark: '深圳大运中心周边',
    domain: '交通出行',
    algoName: '动态路径规划算法',
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    activityTag: '活动1 · 生活中的应用',
    title: '交通出行的“智慧大脑”',
    durationSec: 30,
    accentHex: '#059669',
    textbookRef: '学习活动1 · 教材P26（出行偏好、实时路况规划与余位指引）',
    visualScript:
      '俯瞰深圳大运中心“水晶石”场馆道路与停车场：路况雷达与车位传感器实时上传数据至云端，路径规划算法结合“躲避拥堵”偏好对比3条道路、划掉拥堵红线、点亮畅通绿线引导研学小巴直达绿色空车位。',
    takeaway: '导航算法根据出行偏好与实时路况动态重算最优路径，并联动车位数据实现顺畅泊车。',
    textbookExtensions: [
      '出行偏好切换（躲避拥堵 / 步行最少 / 地铁优先）',
      '自动驾驶（感知 → 决策 → 控制）',
      '城市智能信号灯动态调时',
      '网约车与共享出行供需匹配',
    ],
    ipo: {
      input: '出发地、目的地、出行偏好（如躲避拥堵）、道路实时路况与停车场余位数据',
      process: '路径规划算法动态计算各路段通行耗时，对比剔除拥堵红线、重算畅通方案',
      output: '屏幕清晰显示避堵最优路线与B区空余车位精准指引',
    },
    coreRole: '动态感知道路路况与停车场余位，按偏好规划省时畅通的最优出行路线，缓解城市拥堵。',
    keyTerm: {
      term: '动态路径规划算法',
      explanation: '把每条道路的长度和实时拥堵耗时算成“通行代价”，按躲避拥堵等偏好对比多条路线，实时挑出最省时的一条。',
    },
    sciencePoints: [
      '只有与出行相关的数据（位置、偏好、路况、空位）才会作为算法输入，无关信息不参与计算。',
      '路径规划算法会动态评估多条备选道路的通行耗时，遇到突发堵车自动绕行重算。',
      '停车场车位传感器联动导航输出余位指引（如A满转B空），减少绕圈找车位的时间。',
    ],
    mythBuster: {
      myth: '导航路线画好后就不会变，而且只看哪条路距离最短吗？',
      truth: '导航会实时采集路况变化，综合出行偏好、距离与拥堵耗时动态算出最省时的“最优路线”。',
    },
    phases: [
      { id: 'p1', label: '① 实时采集 · 路况与偏好', shortLabel: '采集路况', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 云端对比 · 评估三条路径', shortLabel: '路径对比', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 避堵优选 · 绿线畅行', shortLabel: '最优路线', start: 15, end: 22.5, ipoStage: 'output' },
      { id: 'p4', label: '④ 智慧泊车 · 锁定空位', shortLabel: '空位指引', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '去大运中心怕堵车？我选“躲避拥堵”！',
        text: '去深圳大运中心怕堵车、怕没车位？交通出行算法先采集起终点、出行偏好、实时路况和车位数据。',
        keywords: ['交通出行算法', '出行偏好', '实时路况'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '监测到前方红线拥堵，正在重算路径！',
        text: '数据汇入云端智慧大脑，路径规划算法瞬间对比三条路线，识别出拥堵红线和缓行黄线。',
        keywords: ['路径规划算法', '拥堵红线'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '已切换绿色畅通线，预计省时12分钟！',
        text: '算法果断划掉拥堵路段，点亮省时畅通的绿色最优路线，引导研学小巴一路顺畅前行！',
        keywords: ['最优路线', '省时畅通'],
        ipoStage: 'output',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '太棒了！直接引导到B06绿色空车位！',
        text: '到达场馆后，系统绕开已满车区直接指引绿色空车位B06，让城市出行既高效又轻松！',
        keywords: ['绿色空车位B06', '高效'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 3,
    code: '03',
    time: '11:45',
    landmark: '龙岗中心城万科广场商圈',
    domain: '在线购物',
    algoName: '筛选·推荐·比价·调度协同',
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    activityTag: '活动1 · 生活中的应用',
    title: '在线购物的“四位算法小助手”',
    durationSec: 30,
    accentHex: '#D97706',
    textbookRef: '学习活动1 · 教材P26（条件筛选、个性化推荐、最优满减与库存调度）',
    visualScript:
      '万科广场手机点餐屏旁依次唤醒4位算法小助手：搜索筛选按词筛餐品、推荐算法分析偏好猜你喜欢、价格分析算法比对满减算出划算价、路径与调度算法规划无人机空中航线飞抵研学点。',
    takeaway: '一次顺畅的在线购物由筛选、推荐、比价、库存与配送调度等多类算法默契接力完成。',
    textbookExtensions: [
      '多条件精准筛选（评分 / 价格 / 距离）',
      '基于浏览与购买偏好的个性化推荐',
      '跨店满减与优惠券最优组合计算',
      '商家库存预警与智能进货管理',
    ],
    ipo: {
      input: '搜索条件、历史口味偏好、满减优惠规则与收货地址坐标',
      process: '搜索筛选、个性化推荐、价格分析、库存与配送调度四类算法分步协同处理',
      output: '呈现心仪划算餐品，并由低空无人机沿安全航线准时送达',
    },
    coreRole: '将选品、偏好推荐、优惠比价、库存管理与高效配送串成流畅闭环，大幅提升日常消费效率。',
    keyTerm: {
      term: '多算法协同闭环',
      explanation: '就像一支分工合作的小队：搜索筛选找目标、推荐猜喜好、价格分析算满减、调度算法管库存与配送。',
    },
    sciencePoints: [
      '一次简单的手机点餐背后，往往是“多种算法协同工作”的结果。',
      '筛选算法按条件找目标，推荐算法按偏好猜你喜欢，价格分析算法自动凑出最省钱的满减组合。',
      '后台库存管理算法自动提醒商家补货，路径调度算法安排骑手或无人机高效送达。',
    ],
    mythBuster: {
      myth: '在线购物App里只用到了一个“买东西算法”吗？',
      truth: '不是！从搜索筛选、个性推荐、满减比价到库存与无人机配送，至少有四类算法默契配合。',
    },
    phases: [
      { id: 'p1', label: '① 搜索算法 · 按词筛选', shortLabel: '搜索筛选', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 推荐算法 · 偏好匹配', shortLabel: '智能推荐', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 价格分析 · 满减比价', shortLabel: '价格分析', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 调度算法 · 无人机送达', shortLabel: '路径调度', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '中午点份清淡快餐，怎么这么快就找齐了？',
        text: '在万科广场用手机点餐，背后有四位算法小助手默契配合！第一位搜索算法输入“清淡快餐”，立刻筛出符合条件的餐品。',
        keywords: ['搜索算法', '四位算法小助手'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '推荐算法根据口味偏好，挑出心仪套餐！',
        text: '第二位推荐算法根据你平时的口味偏好，在首页贴心展示“猜你喜欢”的营养套餐。',
        keywords: ['推荐算法', '口味偏好'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '价格分析算法自动配齐最优满减组合！',
        text: '第三位价格分析算法自动对比满减和优惠券，清晰算出最划算的实付价格，帮你省心省钱。',
        keywords: ['价格分析算法', '对比满减和优惠券'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '快看！无人机沿着空中航线送餐来啦！',
        text: '下单后，第四位路径与调度算法立刻核验库存并安排无人机规划安全航线，稳稳飞抵取餐点！',
        keywords: ['路径与调度算法', '规划安全航线', '无人机'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 4,
    code: '04',
    time: '13:15',
    landmark: '龙岗区行政服务大厅',
    domain: '语言翻译',
    algoName: '语义理解与语法转换算法',
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    activityTag: '活动2 · 领域中的应用',
    title: '翻译机怎么“听懂”各国话？',
    durationSec: 30,
    accentHex: '#2563EB',
    textbookRef: '学习活动2 · 教材P28（语音语义提取与不断学习的双语规律转换）',
    visualScript:
      '龙岗行政服务大厅外语窗口，中方工作人员说出中文声波进入2D智能翻译芯片，转化为发光“语义积木”，经“语言规律转换桥”按英语语法重排语序并锁住关键信息，右侧播报流利英文。',
    takeaway: '机器翻译靠不断学习的双语词汇与语法规律重组语序，同时锁住时间、地点等关键信息不丢失。',
    textbookExtensions: [
      '政务大厅多语种实时窗口翻译',
      '拍照翻译路牌与外文说明书',
      '国际会议同声传译字幕生成',
      '跨语种文献阅读与无障碍交流',
    ],
    ipo: {
      input: '中文语音“欢迎来到龙岗科技研学！”',
      process: '语音识别提取语义积木，依据学习到的双语词汇与语法规则重排语序、锁住关键信息',
      output: '实时输出流利英文语音与字幕“Welcome to Longgang Tech Tour!”',
    },
    coreRole: '打破不同国家和地区的语言沟通障碍，让跨文化学习、政务服务与国际交流更顺畅。',
    keyTerm: {
      term: '语义理解与规律转换',
      explanation: '不是死记硬背整句录音，而是先听懂意思拆成“语义积木”，再按目标语言的语法规则重排语序重新组装。',
    },
    sciencePoints: [
      '智能翻译机并不是提前录好全世界的句子，而是依靠不断“学习”的双语规律实时生成。',
      '翻译包含三环：语音转语义（锁住关键意思）→ 语言规律转换（调整中英不同语序）→ 目标语言播报。',
      '核心作用：打破不同国家与地区的语言障碍，让跨文化交流更加顺畅。',
    ],
    mythBuster: {
      myth: '翻译机能说外语，是因为工程师提前录好了人类会说的每一句话吗？',
      truth: '人类的话千变万化不可能录完！翻译算法是按学习到的双语词汇和语法规律实时重组翻译的。',
    },
    phases: [
      { id: 'p1', label: '① 语音输入 · 破除录音误区', shortLabel: '中文声波', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 语义拆解 · 锁住关键信息', shortLabel: '语义积木', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 规律转换 · 重排语法语序', shortLabel: '规律转换', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 目标输出 · 跨国顺畅沟通', shortLabel: '英文播报', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '翻译机里是不是提前录好了全世界所有句子？',
        text: '翻译机里可没有提前录好全世界所有的句子哦！在龙岗行政大厅外语窗口，中文声波进入智能翻译机。',
        keywords: ['没有提前录好', '智能翻译机'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '先识别语音，把关键意思拆成“语义积木”！',
        text: '语言翻译算法先识别语音内容，锁住地点与动作等关键信息，把整句话拆解成发光的“语义积木”。',
        keywords: ['语言翻译算法', '关键信息', '语义积木'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '按不断学习的双语语法规律重新排列语序！',
        text: '接着，这些语义积木走过“语言规律转换桥”，按照学习到的英汉词汇和语法规律重新组合排列。',
        keywords: ['语言规律转换桥', '语法规律'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '外国朋友立刻听懂了，沟通完全没障碍！',
        text: '右侧立刻播报出流利英文，帮中外友人打破语言障碍、实现跨国顺畅沟通！',
        keywords: ['流利英文', '打破语言障碍'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 5,
    code: '05',
    time: '14:15',
    landmark: '园山街道安良湿地公园',
    domain: '体育运动 + 人脸识别',
    algoName: '人脸特征建模与运动计时算法',
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    activityTag: '活动2 · 领域中的应用',
    title: '智慧步道如何“刷脸又计时”？',
    durationSec: 30,
    accentHex: '#0D9488',
    textbookRef: '学习活动2 + 拓展提升 · 教材P28蓝栏（人脸识别三步流程 + 运动计时分析）',
    visualScript:
      '安良湿地公园智慧步道，跑者经过打卡柱：①镜头框住采集人脸图像 → ②亮起蓝色几何特征点网格抽取特征模型 → ③网格飞入特征库配对亮绿灯验证身份 → 起终点时刻相减（并扣除中途休息）自动算出净运动时长。',
    takeaway: '人脸识别经“采集图像→抽取特征模型→比对特征库”三步核验身份，再以时间差算法精准记录净运动成绩。',
    textbookExtensions: [
      '运动学与动力学姿态分析辅助科学训练',
      '校园 AI 智能跳绳自动计数',
      '篮球双循环赛程自动编排算法',
      '步频、配速与扣除休息后的净运动时长统计',
    ],
    ipo: {
      input: '摄像头采集的人脸图像数据 + 起点/终点打卡时刻与休息时长（如8:12→8:24扣休2分）',
      process: '人脸识别三步（采集图像→抽取特征模型→比对特征库）+ 扣除休息的净时间差计算',
      output: '准确确认运动者身份，自动生成实际步行/跑步时长（如10分钟）与里程成绩',
    },
    coreRole: '无须佩戴额外设备即可自动确认运动者身份并科学统计运动数据，助力全民健康与科学训练。',
    keyTerm: {
      term: '人脸特征数据模型（教材P28）',
      explanation: '算法把眼距、鼻梁、轮廓等五官位置算成一组独一无二的数字特征，再送进特征库精准比对身份。',
    },
    sciencePoints: [
      '教材P28人脸识别标准三步：①采集人脸图像（或视频）数据 → ②计算抽取人脸特征数据模型 → ③与特征库比对验证身份。',
      '时间差算法不仅用“终点时刻 − 起点时刻”，还能结合传感器扣除中途休息（如12分−2分=实际运动10分）。',
      '教材拓展：体育领域还广泛使用运动姿态分析、AI跳绳计数与比赛赛程自动编排算法。',
    ],
    mythBuster: {
      myth: '人脸识别是把两张照片直接叠在一起看像不像吗？',
      truth: '不是！算法会先计算抽取出数学化的“人脸特征数据模型”，再与特征库精准比对。',
    },
    phases: [
      { id: 'p1', label: '① 采集人脸图像数据', shortLabel: '①采集图像', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 抽取人脸特征数据模型', shortLabel: '②抽取特征', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 与特征库比对验证身份', shortLabel: '③比对验证', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 时间差计算净运动成绩', shortLabel: '净时长计时', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '没戴运动手环，步道大屏怎么认出我的？',
        text: '在安良湿地公园智慧步道，不用戴手环也能记成绩！第一步，打卡柱镜头先采集跑者的人脸图像数据。',
        keywords: ['第一步', '采集跑者的人脸图像数据'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '定位五官关键点，抽取人脸特征数据模型！',
        text: '第二步，算法通过计算定位五官关键点，抽取出独一无二的人脸特征数据模型。',
        keywords: ['第二步', '人脸特征数据模型'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '特征库匹配成功！绿灯亮起验证身份！',
        text: '第三步，系统将特征模型送入特征库快速比对，亮起绿灯精准验证运动者身份！',
        keywords: ['第三步', '特征库快速比对', '验证运动者身份'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '8:12到8:24扣掉休息2分，净运动10分钟！',
        text: '记下起终点时刻与休息时长后，计时算法用时间差算出实际运动时长，还能助力跳绳计数与科学训练！',
        keywords: ['时间差', '实际运动时长', '科学训练'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 6,
    code: '06',
    time: '15:10',
    landmark: '横岗街道',
    domain: '图像识别',
    algoName: '像素矩阵与特征比对算法',
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    activityTag: '活动2 · 领域中的应用',
    title: '城市的“智慧之眼”——图像识别',
    durationSec: 30,
    accentHex: '#0284C7',
    textbookRef: '学习活动2 · 教材P27蓝栏（像素特征提取比对与多场景图像识别）',
    visualScript:
      '高空巡查镜头扫过横岗街区，画面转为数字像素矩阵→提取垃圾袋与待搬纸箱的形状、颜色与纹理特征→与特征库比对命中垃圾堆积并亮起识别框；画面展开刷脸乘地铁/入校、车牌识别、拍照识植物等生活场景。',
    takeaway: '计算机把画面转成像素数字矩阵并提取形状、颜色与纹理特征去比对，成为城市与生活的“智慧之眼”。',
    textbookExtensions: [
      '刷脸乘地铁 / 高铁进站核验',
      '校园智慧门禁刷脸入校',
      '小区出入口车牌自动识别抬杆',
      '手机拍照识花草植物与物体科普',
    ],
    ipo: {
      input: '巡查摄像头或手机拍到的真实画面图像',
      process: '将画面转为像素数字矩阵，提取形状、颜色、纹理等关键特征并与特征库比对分类',
      output: '区分垃圾堆积与正常物品，精准锁定识别框并触发提醒、抬杆或科普输出',
    },
    coreRole: '充当城市与生活的“智慧之眼”，自动发现街区问题并广泛应用于刷脸、车牌与识植物等场景。',
    keyTerm: {
      term: '像素矩阵与特征比对',
      explanation: '计算机把照片拆成密密麻麻带颜色数值(R,G,B)的小格子，抽出形状、颜色和纹理特征去区分不同物体。',
    },
    sciencePoints: [
      '计算机没有真正的眼睛，它是把画面变成密密麻麻的“像素数字矩阵”来读懂图像的。',
      '通过比对形状、颜色与纹理特征，算法能准确区分路边散落垃圾与整齐待搬纸箱。',
      '身边应用广泛：街区巡查、刷脸乘地铁与入校、车牌识别、拍照识植物（电子体温计靠温度传感，不是图像识别）。',
    ],
    mythBuster: {
      myth: '只要是能自动测出结果的智能仪器（比如电子体温计）都是图像识别吗？',
      truth: '不是！电子体温计靠温度传感器测量热量，只有分析“图像画面特征”的才是图像识别。',
    },
    phases: [
      { id: 'p1', label: '① 街区巡查 · 采集画面', shortLabel: '采集画面', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 像素矩阵 · 提取特征', shortLabel: '提取特征', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 比对特征库 · 区分目标', shortLabel: '比对锁定', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 举一反三 · 身边多场景', shortLabel: '生活场景', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '摄像头怎么分清路边垃圾和整齐纸箱呀？',
        text: '计算机没有真正的眼睛，它是靠图像识别算法“看懂”世界的！高空巡查镜头先采集横岗街区画面。',
        keywords: ['图像识别算法', '采集横岗街区画面'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '画面转为像素矩阵，提取形状颜色与纹理！',
        text: '算法把画面转化为像素数字矩阵，并自动提取物体的形状、颜色、纹理等关键特征。',
        keywords: ['像素数字矩阵', '关键特征'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '特征库比对命中！已锁定堆积垃圾！',
        text: '接着与特征库高速比对，瞬间识别出路边堆积的垃圾并亮起识别框，通知环卫及时清理！',
        keywords: ['特征库高速比对', '亮起识别框'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '刷脸进站、车牌抬杆、识植物全是图像识别！',
        text: '从横岗街区巡查，到刷脸乘地铁与入校、车牌识别抬杆、拍照识植物，图像识别都在默默帮忙！',
        keywords: ['刷脸乘地铁', '车牌识别', '拍照识植物'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 7,
    code: '07',
    time: '15:50',
    landmark: '龙岗区第三人民医院',
    domain: '医疗诊断',
    algoName: '医学影像病灶检测算法',
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    activityTag: '活动2 · 领域中的应用',
    title: '医院里的AI“读片好帮手”',
    durationSec: 30,
    accentHex: '#DC2626',
    textbookRef: '学习活动2 · 教材P27蓝栏（医学影像自动检测、辅助医生把关与药物研发筛选）',
    visualScript:
      '龙岗三院影像科内，一叠2D肺部CT切片高速滑过AI扫描光束，几秒内自动高亮标出一处4.2mm微小病灶红圈并生成“AI参考分析单”，递给医生综合问诊后最终把关确诊。',
    takeaway: '医疗AI高速初筛医学影像并给出参考方案，辅助而非取代医生，同时还能加速新药分子模拟筛选。',
    textbookExtensions: [
      '肺部 CT 与眼底医学影像微小病变检测',
      '辅助医生制定个性化诊疗参考方案',
      '新药研发中的计算机分子模拟与筛选',
      '海量病历数据整理与高风险提前预警',
    ],
    ipo: {
      input: '患者拍摄的海量医学CT影像切片与临床检验数据',
      process: '医疗诊断算法高速扫描分析影像，自动检测并标注毫米级微小可疑病变',
      output: '生成“AI参考分析单”，由人类医生结合临床问诊最终把关确诊',
    },
    coreRole: '高速初筛海量医学影像、减少医生视觉疲劳与漏看风险，并可模拟筛选药物研发方案。',
    keyTerm: {
      term: '辅助临床决策（医生最终把关）',
      explanation: 'AI像不知疲倦的放大镜先标出毫米级可疑区域和参考信息，最终综合问诊并负责确诊的一定是医生。',
    },
    sciencePoints: [
      '一次CT可能产生上百张影像切片，AI算法几秒即可完成初筛，大幅减少医生肉眼疲劳漏看风险。',
      '医疗诊断算法能够自动标注微小病灶位置与尺寸，给出量化参考方案。',
      '严谨科学观：AI不能取代医生开药或手术，而是由医生最终把关；同时算法也用于药物研发的计算机模拟筛选。',
    ],
    mythBuster: {
      myth: '既然医疗AI读片这么快这么准，以后还需要医生看病吗？',
      truth: '绝对需要！AI只能提供影像分析参考，最终结合病情问诊并负责把关确诊的一定是人类医生。',
    },
    phases: [
      { id: 'p1', label: '① 海量CT · 影像输入', shortLabel: '海量CT片', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② AI光束 · 高速初筛', shortLabel: 'AI高速扫描', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 自动标注 · 生成参考单', shortLabel: '标注病灶', start: 15, end: 22.5, ipoStage: 'output' },
      { id: 'p4', label: '④ 医生把关 · 辅助决策', shortLabel: '医生把关', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '一次CT上百张切片，医生肉眼看太辛苦了！',
        text: '医生每天要看成百上千张医学CT影像，微小病灶靠肉眼长时间阅片很容易疲劳漏看。',
        keywords: ['医学CT影像', '微小病灶'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: 'AI逐层高速扫片，不放过毫米级细节！',
        text: '医疗诊断算法能高速分析海量医学影像数据，像细心的显微镜一样逐层扫描每一张切片。',
        keywords: ['医疗诊断算法', '高速分析'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '已红圈标出4.2mm可疑区并生成参考单！',
        text: '几秒钟内，系统自动用红圈高亮标出一处4.2毫米可疑区域，并生成清晰的AI参考分析单。',
        keywords: ['高亮标出', 'AI参考分析单'],
        ipoStage: 'output',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '原来AI是好帮手，最终还是医生来把关！',
        text: '记住哦：AI不能取代医生，而是辅助医生最终把关临床决策，还能帮科学家加速新药模拟筛选！',
        keywords: ['不能取代医生', '最终把关', '新药模拟筛选'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 8,
    code: '08',
    time: '16:45',
    landmark: '大芬美术馆',
    domain: '艺术创作',
    algoName: '内容提取与风格迁移算法',
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    activityTag: '活动2 · 领域中的应用',
    title: 'AI画师是怎么“学会”画画的？',
    durationSec: 30,
    accentHex: '#B45309',
    textbookRef: '学习活动2 · 教材P28蓝栏（内容特征提取、风格迁移重绘与降低创作门槛）',
    visualScript:
      '大芬美术馆内，万幅经典画作化作金色笔触与色彩粒子流入“生成算法大脑”完成规律学习；右侧输入龙岗风景线稿底图+“秋枫、油画”提示词，算法保持内容结构并迁移油画风格，逐层渲染出龙岗秋色佳作。',
    takeaway: '艺术生成算法从海量作品中学习笔触与色彩规律，结合内容与风格提示重绘，大幅降低大众创作门槛。',
    textbookExtensions: [
      '照片一键油画 / 水墨风格迁移重绘',
      'AI 辅助音乐旋律编曲与节奏生成',
      '绘本分镜与文创海报快速创意草图',
      '降低艺术创作门槛，让人人都能表达创意',
    ],
    ipo: {
      input: '龙岗风景底图（内容特征）+ 创作者选择的季节与风格提示词（“秋枫、油画”）',
      process: '艺术生成算法提取画面内容结构，结合学到的构图、笔触与色彩规律进行风格迁移重绘',
      output: '生成独一无二的龙岗秋色艺术纪念画作，激发灵感并降低创作门槛',
    },
    coreRole: '帮助人们将创意想法快速可视化呈现，大幅降低艺术创作门槛，激发创意灵感。',
    keyTerm: {
      term: '内容提取与风格迁移重绘',
      explanation: '算法先总结海量画作的笔触与色彩风格，再保留你底图里的建筑风景内容，用目标画风一层层重新计算绘制。',
    },
    sciencePoints: [
      'AI画画不是凭空变魔术，也不是在网上直接复制粘贴某一张现成旧画。',
      '算法先提取底图的内容结构特征，再结合海量画作学到的色彩与笔触规律进行“风格迁移”重绘。',
      '核心价值：大幅降低艺术创作门槛，辅助人类拓展创意想象，让更多人体验创作乐趣。',
    ],
    mythBuster: {
      myth: 'AI画画是在网上搜一张现成的图片偷偷贴出来吗？',
      truth: '不是！它是根据学到的笔触与色彩规律，结合你的底图和提示词逐像素重新计算绘制的。',
    },
    phases: [
      { id: 'p1', label: '① 规律学习 · 吸收画作精华', shortLabel: '学习规律', start: 0, end: 7.5, ipoStage: 'process' },
      { id: 'p2', label: '② 创意输入 · 底图与提示词', shortLabel: '输入提示词', start: 7.5, end: 15, ipoStage: 'input' },
      { id: 'p3', label: '③ 风格迁移 · 逐层油画重绘', shortLabel: '风格重绘', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 佳作诞生 · 降低创作门槛', shortLabel: '作品输出', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: 'AI也能在大芬画油画？它是直接复制的吗？',
        text: 'AI画画可不是复制粘贴哦！艺术创作算法平时学习了海量优秀画作的构图、笔触与色彩规律。',
        keywords: ['艺术创作算法', '构图、笔触与色彩规律'],
        ipoStage: 'process',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'lin',
        bubble: '输入龙岗风景线稿，再选“秋枫、油画”！',
        text: '来到大芬美术馆，当你输入龙岗风景底图，并选好“秋枫、油画”季节与风格提示词后——',
        keywords: ['风景底图', '季节与风格提示词'],
        ipoStage: 'input',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '保留建筑内容，把油画笔触和秋色迁移上来！',
        text: '生成算法提取画面内容特征，并按照油画规律进行风格迁移，从底涂到红枫光影逐层重新计算绘制！',
        keywords: ['内容特征', '风格迁移', '重新计算绘制'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '太惊艳了！每个人都能轻松当小小艺术家！',
        text: '一幅独一无二的龙岗秋色油画诞生啦！算法大幅降低创作门槛，让更多人感受艺术创作的乐趣！',
        keywords: ['降低创作门槛', '艺术创作'],
        ipoStage: 'output',
      },
    ],
  },
];
