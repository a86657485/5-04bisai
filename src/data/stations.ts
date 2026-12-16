export type TrackType = 'morning' | 'afternoon';
export type IpoStage = 'input' | 'process' | 'output';

export interface NarrationSegment {
  start: number;
  end: number;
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
  track: TrackType;
  trackLabel: string;
  title: string;
  durationSec: number;
  accentHex: string;
  textbookRef: string;
  visualScript: string;
  ipo: {
    input: string;
    process: string;
    output: string;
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
    domain: '搜索引擎',
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    title: '什么是“搜索引擎”？',
    durationSec: 22,
    accentHex: '#0284C7',
    textbookRef: '学习活动1 · 教材P26（关键词匹配与结果呈现）',
    visualScript:
      '乐乐在吉华图书馆输入“五年级 算法”，放大镜关键词飞入海量图书数字矩阵，蓝色扫描波极速匹配书目索引标签，按相关度排序点亮3本最相关图书与书架定位灯。',
    ipo: {
      input: '读者输入的检索关键词（如“五年级 算法”）',
      process: '搜索算法在海量馆藏索引库中极速匹配关键词，并按相关度评分排序',
      output: '精准呈现最相关图书列表与对应书架位置指引',
    },
    sciencePoints: [
      '搜索引擎提前为海量资料建立了“索引目录”，无需逐本人工翻找。',
      '匹配过程会同时比对书名、分类标签和内容关键词，并按相关度高低排序。',
      '核心作用：在信息海洋中帮助人们快速、准确找到所需资料。',
    ],
    mythBuster: {
      myth: '搜索引擎是后台有人临时帮我们一本本找书吗？',
      truth: '不是！计算机依靠搜索算法在毫秒间检索已建好的数字索引库并自动排序。',
    },
    phases: [
      { id: 'p1', label: '① 提出问题 · 输入关键词', shortLabel: '输入关键词', start: 0, end: 5.5, ipoStage: 'input' },
      { id: 'p2', label: '② 扫描匹配 · 检索数据库', shortLabel: '匹配数据库', start: 5.5, end: 11.5, ipoStage: 'process' },
      { id: 'p3', label: '③ 相关度打分 · 智能排序', shortLabel: '相关度排序', start: 11.5, end: 17, ipoStage: 'process' },
      { id: 'p4', label: '④ 精准呈现 · 亮灯指路', shortLabel: '精准呈现', start: 17, end: 22, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 5.5,
        text: '图书馆藏书成千上万，一本本翻找太慢啦！我们在检索机输入“五年级 算法”关键词。',
        keywords: ['关键词', '一本本翻找'],
        ipoStage: 'input',
      },
      {
        start: 5.5,
        end: 11.5,
        text: '搜索引擎就像超级图书管理员：搜索算法立刻将关键词与海量图书数据库进行高速匹配。',
        keywords: ['搜索引擎', '搜索算法', '匹配'],
        ipoStage: 'process',
      },
      {
        start: 11.5,
        end: 17,
        text: '算法根据匹配度计算相关分，把最贴合的图书排在最前面，并按星级有序整理。',
        keywords: ['匹配度', '相关分', '按星级有序整理'],
        ipoStage: 'process',
      },
      {
        start: 17,
        end: 22,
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
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    title: '交通出行的“智慧大脑”',
    durationSec: 22,
    accentHex: '#059669',
    textbookRef: '学习活动1 · 教材P26（路况采集、路径规划与余位指引）',
    visualScript:
      '俯瞰深圳大运中心“水晶石”场馆道路与停车场：路况雷达与车位传感器实时上传数据至云端，路径规划算法对比3条道路、划掉拥堵红线、点亮畅通绿线引导研学小巴直达绿色空车位。',
    ipo: {
      input: '出发地、目的地、道路实时路况与停车场剩余车位数据',
      process: '路径规划算法综合通行时间与拥堵状况，对比计算最优畅通路线',
      output: '屏幕清晰显示避堵导航路线与空余车位精准指引',
    },
    sciencePoints: [
      '只有与出行问题相关的数据（位置、路况、空位）才会作为算法输入，车辆颜色等无关数据不参与计算。',
      '路径规划算法会动态评估多条备选道路的通行耗时，优先避开红线拥堵路段。',
      '停车场车位传感器配合导航输出余位指引，减少绕圈找车位的时间与碳排放。',
    ],
    mythBuster: {
      myth: '导航路线画好后就不会变，而且只看哪条路距离最短吗？',
      truth: '导航会实时采集路况变化，综合距离与拥堵耗时算出最省时的“最优路线”。',
    },
    phases: [
      { id: 'p1', label: '① 实时采集 · 路况与车位', shortLabel: '采集数据', start: 0, end: 5.5, ipoStage: 'input' },
      { id: 'p2', label: '② 云端对比 · 评估三条路径', shortLabel: '路径对比', start: 5.5, end: 11.5, ipoStage: 'process' },
      { id: 'p3', label: '③ 避堵优选 · 绿线畅行', shortLabel: '最优路线', start: 11.5, end: 17, ipoStage: 'output' },
      { id: 'p4', label: '④ 智慧泊车 · 锁定空位', shortLabel: '空位指引', start: 17, end: 22, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 5.5,
        text: '去深圳大运中心怕堵车、怕没车位？交通出行算法先实时采集出发地、目的地、道路路况和停车场空位数据。',
        keywords: ['交通出行算法', '道路路况', '停车场空位数据'],
        ipoStage: 'input',
      },
      {
        start: 5.5,
        end: 11.5,
        text: '数据汇入云端智慧大脑，路径规划算法瞬间对比三条路线，识别出拥堵红线和缓行黄线。',
        keywords: ['路径规划算法', '拥堵红线'],
        ipoStage: 'process',
      },
      {
        start: 11.5,
        end: 17,
        text: '算法果断划掉拥堵路段，点亮省时畅通的绿色最优路线，引导研学小巴一路顺畅前行！',
        keywords: ['最优路线', '省时畅通'],
        ipoStage: 'output',
      },
      {
        start: 17,
        end: 22,
        text: '到达场馆后，系统继续指引绿色空车位B06，让城市出行既高效又轻松！',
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
    track: 'morning',
    trackLabel: '上午 · 智慧生活畅行线',
    title: '在线购物的“四位算法小助手”',
    durationSec: 24,
    accentHex: '#D97706',
    textbookRef: '学习活动1 · 教材P26（搜索、推荐、价格分析、路径与调度四算法协同）',
    visualScript:
      '万科广场手机点餐屏旁依次唤醒4位算法小助手：搜索算法按词筛餐品、推荐算法分析偏好猜你喜欢、价格分析算法比对满减算出划算价、路径与调度算法规划无人机空中航线飞抵研学点。',
    ipo: {
      input: '搜索词、历史口味偏好、满减优惠规则与收货地址坐标',
      process: '搜索、推荐、价格分析、路径与调度四类算法分步协同处理',
      output: '呈现心仪划算餐品，并由无人机沿最优航线准时送达',
    },
    sciencePoints: [
      '一次简单的手机点餐背后，往往是“多种算法协同工作”的结果。',
      '搜索算法负责“按词精准找”，推荐算法负责“根据偏好猜你喜欢”，价格分析算法负责“比对优惠算划算价”。',
      '路径与调度算法统筹运力与安全航线，让骑手或低空无人机高效送达。',
    ],
    mythBuster: {
      myth: '在线购物App里只用到了一个“买东西算法”吗？',
      truth: '不是！从找商品、猜喜好、算优惠到派无人机配送，至少有四类算法默契配合。',
    },
    phases: [
      { id: 'p1', label: '① 搜索算法 · 按词筛选', shortLabel: '搜索筛选', start: 0, end: 6, ipoStage: 'input' },
      { id: 'p2', label: '② 推荐算法 · 偏好匹配', shortLabel: '智能推荐', start: 6, end: 11.5, ipoStage: 'process' },
      { id: 'p3', label: '③ 价格分析 · 满减比价', shortLabel: '价格分析', start: 11.5, end: 17.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 调度算法 · 无人机送达', shortLabel: '路径调度', start: 17.5, end: 24, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 6,
        text: '在万科广场用手机点餐，背后有四位算法小助手默契配合！第一位搜索算法输入“清淡快餐”，立刻筛出符合条件的餐品。',
        keywords: ['搜索算法', '四位算法小助手'],
        ipoStage: 'input',
      },
      {
        start: 6,
        end: 11.5,
        text: '第二位推荐算法根据你平时的口味偏好，在首页贴心展示“猜你喜欢”的营养套餐。',
        keywords: ['推荐算法', '口味偏好'],
        ipoStage: 'process',
      },
      {
        start: 11.5,
        end: 17.5,
        text: '第三位价格分析算法自动对比满减和优惠券，清晰算出最划算的实付价格，帮你省心省钱。',
        keywords: ['价格分析算法', '对比满减和优惠券'],
        ipoStage: 'process',
      },
      {
        start: 17.5,
        end: 24,
        text: '下单后，第四位路径与调度算法立刻安排低空无人机并规划安全航线，稳稳飞抵取餐点，大大提升配送效率！',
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
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    title: '翻译机怎么“听懂”各国话？',
    durationSec: 22,
    accentHex: '#2563EB',
    textbookRef: '学习活动2 · 教材P28（语音语义识别与跨语言规律转换）',
    visualScript:
      '龙岗行政服务大厅外语窗口，中方工作人员说出中文声波进入2D智能翻译芯片，转化为发光“语义积木”，经“语言规律转换桥”按英语语法重组词块，右侧播报流利英文，中外友人微笑握手。',
    ipo: {
      input: '中文语音“欢迎来到龙岗科技研学！”',
      process: '语音识别提取语义积木，再依据双语语法与词汇规律重新组织表达',
      output: '实时输出流利英文语音与字幕“Welcome to Longgang Tech Tour!”',
    },
    sciencePoints: [
      '智能翻译机并不是提前录好全世界的句子，而是按算法实时理解并重新生成。',
      '翻译过程包含三环：语音转语义（听懂意思）→ 语言规律转换（调整语序与词汇）→ 目标语言播报。',
      '核心作用：打破不同国家与地区的语言障碍，让跨文化交流更加顺畅。',
    ],
    mythBuster: {
      myth: '翻译机能说外语，是因为工程师提前录好了人类会说的每一句话吗？',
      truth: '人类的话千变万化不可能录完！翻译算法是按学习到的语言规律实时重组翻译的。',
    },
    phases: [
      { id: 'p1', label: '① 语音输入 · 破除录音误区', shortLabel: '中文声波', start: 0, end: 5.5, ipoStage: 'input' },
      { id: 'p2', label: '② 语义拆解 · 生成语义积木', shortLabel: '语义积木', start: 5.5, end: 11, ipoStage: 'process' },
      { id: 'p3', label: '③ 规律转换 · 跨越语法之桥', shortLabel: '规律转换', start: 11, end: 17, ipoStage: 'process' },
      { id: 'p4', label: '④ 目标输出 · 跨国顺畅沟通', shortLabel: '英文播报', start: 17, end: 22, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 5.5,
        text: '翻译机里可没有提前录好全世界所有的句子哦！在龙岗行政大厅外语窗口，中文声波进入智能翻译机。',
        keywords: ['没有提前录好', '智能翻译机'],
        ipoStage: 'input',
      },
      {
        start: 5.5,
        end: 11,
        text: '语言翻译算法先识别语音内容，把整句话理解并拆解成一个个会发光的“语义积木”。',
        keywords: ['语言翻译算法', '语义积木'],
        ipoStage: 'process',
      },
      {
        start: 11,
        end: 17,
        text: '接着，这些语义积木走过“语言规律转换桥”，按照学习到的英汉转换规律重新组合排列。',
        keywords: ['语言规律转换桥', '英汉转换规律'],
        ipoStage: 'process',
      },
      {
        start: 17,
        end: 22,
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
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    title: '智慧步道如何“刷脸又计时”？',
    durationSec: 25,
    accentHex: '#0D9488',
    textbookRef: '学习活动2 + 拓展提升 · 教材P28蓝栏（人脸识别三步流程 + 运动计时）',
    visualScript:
      '安良湿地公园智慧步道，跑者经过打卡柱：①镜头框住采集人脸图像 → ②人脸亮起蓝色几何特征点网格抽取特征模型 → ③网格飞入特征库配对亮绿灯验证身份 → 起终点时刻相减自动算出运动时长。',
    ipo: {
      input: '摄像头采集的人脸图像数据 + 起点与终点打卡时刻',
      process: '人脸识别三步（采集图像→抽取特征模型→比对特征库）+ 时间差计算',
      output: '准确确认运动者身份，自动记录跑步时长与里程成绩',
    },
    sciencePoints: [
      '教材P28人脸识别标准三步：①采集人脸图像（或视频）数据 → ②计算抽取人脸特征数据模型 → ③与特征库比对验证身份。',
      '人脸特征模型记录的是眼距、鼻梁、轮廓等数学特征，每个人独一无二。',
      '起终点确认同一人后，用“终点时刻 − 起点时刻”的时间差算法自动记录运动数据，无需佩戴手环。',
    ],
    mythBuster: {
      myth: '人脸识别是把两张照片直接叠在一起看像不像吗？',
      truth: '不是！算法会先计算抽取出数学化的“人脸特征数据模型”，再与特征库精准比对。',
    },
    phases: [
      { id: 'p1', label: '① 采集人脸图像数据', shortLabel: '①采集图像', start: 0, end: 6.5, ipoStage: 'input' },
      { id: 'p2', label: '② 抽取人脸特征数据模型', shortLabel: '②抽取特征', start: 6.5, end: 13, ipoStage: 'process' },
      { id: 'p3', label: '③ 与特征库比对验证身份', shortLabel: '③比对验证', start: 13, end: 19, ipoStage: 'process' },
      { id: 'p4', label: '④ 时间差计算运动成绩', shortLabel: '时间差计时', start: 19, end: 25, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 6.5,
        text: '在安良湿地公园智慧步道，不用戴手环也能记成绩！第一步，打卡柱镜头先采集跑者的人脸图像数据。',
        keywords: ['第一步', '采集跑者的人脸图像数据'],
        ipoStage: 'input',
      },
      {
        start: 6.5,
        end: 13,
        text: '第二步，算法通过计算定位五官关键点，抽取出独一无二的人脸特征数据模型。',
        keywords: ['第二步', '人脸特征数据模型'],
        ipoStage: 'process',
      },
      {
        start: 13,
        end: 19,
        text: '第三步，系统将特征模型送入特征库快速比对，亮起绿灯精准验证运动者身份！',
        keywords: ['第三步', '特征库快速比对', '验证运动者身份'],
        ipoStage: 'process',
      },
      {
        start: 19,
        end: 25,
        text: '记下起点与终点打卡时刻后，计时算法用时间差计算得出运动时长，科学记录运动数据、助力全民健身！',
        keywords: ['时间差计算', '运动时长', '全民健身'],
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
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    title: '城市的“智慧之眼”——图像识别',
    durationSec: 23,
    accentHex: '#0284C7',
    textbookRef: '学习活动2 · 教材P27蓝栏（特征提取比对与校园刷脸/车牌/识植物多场景）',
    visualScript:
      '高空巡查镜头扫过横岗街区，画面转为数字像素矩阵→提取垃圾袋形状、颜色与纹理特征→与特征库比对命中并亮起识别框；画面展开校园刷脸、车牌抬杆、拍照识植物3个身边生活场景。',
    ipo: {
      input: '巡查摄像头或手机拍到的真实画面图像',
      process: '将画面转为像素矩阵，提取形状、颜色、纹理等关键特征并与特征库比对',
      output: '精准锁定目标识别框并输出结果（街区预警、抬杆、植物科普等）',
    },
    sciencePoints: [
      '计算机没有真正的眼睛，它是把画面变成密密麻麻的“像素数字矩阵”来读懂图像的。',
      '图像识别核心步：采集图像 → 提取形状、颜色、纹理特征 → 与特征库比对分类。',
      '身边应用广泛：街区巡查、校园刷脸入校、小区车牌识别抬杆、手机拍照识植物等（注意：电子体温计属于温度传感测量，不是图像识别）。',
    ],
    mythBuster: {
      myth: '只要是能自动测出结果的智能仪器（比如电子体温计）都是图像识别吗？',
      truth: '不是！电子体温计靠温度传感器测量热量，只有分析“图像画面特征”的才是图像识别。',
    },
    phases: [
      { id: 'p1', label: '① 街区巡查 · 采集画面', shortLabel: '采集画面', start: 0, end: 5.5, ipoStage: 'input' },
      { id: 'p2', label: '② 像素矩阵 · 提取特征', shortLabel: '提取特征', start: 5.5, end: 11.5, ipoStage: 'process' },
      { id: 'p3', label: '③ 比对特征库 · 锁定目标', shortLabel: '比对锁定', start: 11.5, end: 17, ipoStage: 'process' },
      { id: 'p4', label: '④ 举一反三 · 身边多场景', shortLabel: '生活场景', start: 17, end: 23, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 5.5,
        text: '计算机没有真正的眼睛，它是靠图像识别算法“看懂”世界的！高空巡查镜头先采集横岗街区画面。',
        keywords: ['图像识别算法', '采集横岗街区画面'],
        ipoStage: 'input',
      },
      {
        start: 5.5,
        end: 11.5,
        text: '算法把画面转化为像素数字矩阵，并自动提取物体的形状、颜色、纹理等关键特征。',
        keywords: ['像素数字矩阵', '关键特征'],
        ipoStage: 'process',
      },
      {
        start: 11.5,
        end: 17,
        text: '接着与特征库高速比对，瞬间识别出路边堆积的垃圾并亮起识别框，通知环卫及时清理！',
        keywords: ['特征库高速比对', '亮起识别框'],
        ipoStage: 'process',
      },
      {
        start: 17,
        end: 23,
        text: '从横岗街区巡查，到校园刷脸入校、小区车牌识别抬杆、手机拍照识植物，图像识别都在默默帮忙！',
        keywords: ['校园刷脸', '车牌识别', '拍照识植物'],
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
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    title: '医院里的AI“读片好帮手”',
    durationSec: 23,
    accentHex: '#DC2626',
    textbookRef: '学习活动2 · 教材P27蓝栏（分析医学影像数据、提供参考方案、辅助临床决策）',
    visualScript:
      '龙岗三院影像科内，一叠2D肺部CT切片高速滑过AI扫描光束，几秒内自动高亮标出一处4.2mm微小病灶红圈并生成“AI参考分析单”，递给穿白大褂的医生综合研判后点头确诊。',
    ipo: {
      input: '患者拍摄的海量医学CT影像切片与临床数据',
      process: '医疗诊断算法高速扫描分析影像，自动识别并标注微小可疑区域',
      output: '生成“AI参考分析单”，辅助医生更高效、准确地做出临床决策',
    },
    sciencePoints: [
      '一位患者一次CT可能产生上百张影像切片，AI算法几秒即可完成初筛，大幅减少医生肉眼疲劳漏看风险。',
      '医疗诊断算法能够自动标注微小病灶位置与尺寸，并给出量化分析参考方案。',
      '严谨科学观：AI不能取代医生开药或做手术，而是作为得力助手辅助医生综合临床决策。',
    ],
    mythBuster: {
      myth: '既然医疗AI读片这么快这么准，以后还需要医生看病吗？',
      truth: '绝对需要！AI只能提供影像分析参考，最终结合病情问诊与负责确诊的一定是人类医生。',
    },
    phases: [
      { id: 'p1', label: '① 海量CT · 影像输入', shortLabel: '海量CT片', start: 0, end: 5.5, ipoStage: 'input' },
      { id: 'p2', label: '② AI光束 · 高速初筛', shortLabel: 'AI高速扫描', start: 5.5, end: 11.5, ipoStage: 'process' },
      { id: 'p3', label: '③ 自动标注 · 生成参考单', shortLabel: '标注病灶', start: 11.5, end: 17.5, ipoStage: 'output' },
      { id: 'p4', label: '④ 医生复核 · 辅助决策', shortLabel: '辅助医生', start: 17.5, end: 23, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 5.5,
        text: '医生每天要看成百上千张医学CT影像，微小病灶靠肉眼长时间阅片很容易疲劳漏看。',
        keywords: ['医学CT影像', '微小病灶'],
        ipoStage: 'input',
      },
      {
        start: 5.5,
        end: 11.5,
        text: '医疗诊断算法能高速分析海量医学影像数据，像细心的显微镜一样逐层扫描每一张切片。',
        keywords: ['医疗诊断算法', '高速分析'],
        ipoStage: 'process',
      },
      {
        start: 11.5,
        end: 17.5,
        text: '几秒钟内，系统自动用红圈高亮标出一处4.2毫米可疑区域，并生成清晰的AI参考分析单。',
        keywords: ['高亮标出', 'AI参考分析单'],
        ipoStage: 'output',
      },
      {
        start: 17.5,
        end: 23,
        text: '记住哦：它不能取代医生，而是作为得力助手辅助医生更高效、准确地做出临床决策，守护生命健康！',
        keywords: ['不能取代医生', '辅助医生', '临床决策'],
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
    track: 'afternoon',
    trackLabel: '下午 · 前沿领域探秘线',
    title: 'AI画师是怎么“学会”画画的？',
    durationSec: 24,
    accentHex: '#B45309',
    textbookRef: '学习活动2 · 教材P28蓝栏（学习海量画作规律、按提示词重新计算绘制）',
    visualScript:
      '大芬美术馆内，万幅经典画作化作金色笔触与色彩粒子流入“生成算法大脑”完成规律学习；右侧输入龙岗风景线稿底图+“秋枫、油画”提示词，画架上的油画逐层渲染出龙岗秋色佳作。',
    ipo: {
      input: '龙岗风景底图 + 创作者选择的季节与风格提示词（“秋枫、油画”）',
      process: '艺术生成算法依据学习到的海量画作构图、笔触与色彩规律重新计算绘制',
      output: '生成独一无二的龙岗秋色艺术纪念画作，激发创意灵感',
    },
    sciencePoints: [
      'AI画画不是凭空变魔术，也不是简单复制粘贴某一张旧画。',
      '生成算法先从海量优秀画作中学习构图比例、油画笔触肌理与色彩搭配规律。',
      '创作者输入风景底图与提示词后，算法按数学规律逐层计算渲染出全新画作，拓展人类创意想象。',
    ],
    mythBuster: {
      myth: 'AI画画是在网上搜一张现成的图片偷偷贴出来吗？',
      truth: '不是！它是根据学到的笔触与色彩规律，结合你的底图和提示词逐像素重新计算绘制的。',
    },
    phases: [
      { id: 'p1', label: '① 规律学习 · 吸收画作精华', shortLabel: '学习规律', start: 0, end: 6, ipoStage: 'process' },
      { id: 'p2', label: '② 创意输入 · 底图与提示词', shortLabel: '输入提示词', start: 6, end: 12, ipoStage: 'input' },
      { id: 'p3', label: '③ 算法重绘 · 逐层油画渲染', shortLabel: '逐层重绘', start: 12, end: 18.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 佳作诞生 · 激发艺术灵感', shortLabel: '作品输出', start: 18.5, end: 24, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 6,
        text: 'AI画画可不是凭空变魔术哦！艺术创作算法平时学习了海量优秀画作的构图、笔触与色彩规律。',
        keywords: ['艺术创作算法', '构图、笔触与色彩规律'],
        ipoStage: 'process',
      },
      {
        start: 6,
        end: 12,
        text: '来到大芬美术馆，当你输入龙岗风景底图，并选好“秋枫、油画”季节与风格提示词后——',
        keywords: ['风景底图', '季节与风格提示词'],
        ipoStage: 'input',
      },
      {
        start: 12,
        end: 18.5,
        text: '生成算法就会按照学到的油画规律，从暖色底涂到红枫笔触、湖面光影，一层层重新计算绘制！',
        keywords: ['油画规律', '重新计算绘制'],
        ipoStage: 'process',
      },
      {
        start: 18.5,
        end: 24,
        text: '一幅独一无二的龙岗秋色油画诞生啦！算法帮大家激发创意灵感，让更多人感受艺术创作的乐趣！',
        keywords: ['激发创意灵感', '艺术创作'],
        ipoStage: 'output',
      },
    ],
  },
];
