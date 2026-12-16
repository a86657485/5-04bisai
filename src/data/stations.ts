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
    landmark: '吉华图书馆',
    domain: '信息搜索',
    algoName: '索引与排名算法',
    track: 'morning',
    trackLabel: '上午 · 生活线',
    activityTag: '活动1 · 生活应用',
    title: '什么是“搜索引擎”？',
    durationSec: 30,
    accentHex: '#0284C7',
    textbookRef: '教材P26 · 关键词匹配与排名',
    visualScript: '输入关键词，秒扫索引库，按相关度排序并点亮书架。',
    takeaway: '按关键词匹配、质量与热度排名，秒找资料。',
    textbookExtensions: [
      '图书馆书目检索机',
      '百科词条快速查找',
      '网页热度排名推荐',
      '按年级筛选学习资料',
    ],
    ipo: {
      input: '输入关键词（如“五年级 算法”）',
      process: '秒扫索引库，按相关度和热度打分排名',
      output: '列出最相关图书，并点亮书架定位灯',
    },
    coreRole: '在海量信息里快速、准确找到需要的资料。',
    keyTerm: {
      term: '索引库与排名算法',
      explanation: '先给资料建标签总表，再按匹配度和热度排序。',
    },
    sciencePoints: [
      '提前建好数字索引目录，不用一本本翻找。',
      '综合匹配度、内容质量和引用热度来排序。',
      '帮我们在信息海洋里又快又准找资料。',
    ],
    mythBuster: {
      myth: '后台有人临时帮我们一本本找书吗？',
      truth: '不是！算法毫秒级检索数字索引库自动排序。',
    },
    phases: [
      { id: 'p1', label: '① 输入关键词', shortLabel: '输入关键词', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 扫描索引库', shortLabel: '扫描索引库', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 打分排顺序', shortLabel: '打分排序', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 亮灯指书架', shortLabel: '亮灯指路', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '书太多怎么找呀？',
        text: '书太多翻不完，先输入关键词“五年级 算法”！',
        keywords: ['关键词'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '秒扫数字索引库！',
        text: '搜索算法立刻扫描索引库，飞速匹配每本书。',
        keywords: ['搜索算法', '索引库'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '按匹配和热度打分！',
        text: '算法按匹配度、质量和热度打分，把好书排最前。',
        keywords: ['匹配度', '热度打分'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '书架定位灯亮啦！',
        text: '屏幕秒出书单还亮灯指路，找资料又快又准！',
        keywords: ['亮灯指路', '又快又准'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 2,
    code: '02',
    time: '10:00',
    landmark: '深圳大运中心',
    domain: '交通出行',
    algoName: '动态路径规划算法',
    track: 'morning',
    trackLabel: '上午 · 生活线',
    activityTag: '活动1 · 生活应用',
    title: '交通出行的“智慧大脑”',
    durationSec: 30,
    accentHex: '#059669',
    textbookRef: '教材P26 · 实时路况规划与空位指引',
    visualScript: '采集路况和偏好，避开红线拥堵，选绿线直达空车位。',
    takeaway: '结合偏好与实时路况重算路线，并指引空车位。',
    textbookExtensions: [
      '切换躲避拥堵 / 步行最少',
      '自动驾驶感知与决策',
      '智能红绿灯动态调时',
      '网约车智能派单匹配',
    ],
    ipo: {
      input: '起终点、出行偏好、实时路况与余位',
      process: '动态对比多条道路耗时，剔除拥堵红线',
      output: '规划绿色避堵路线，直达B区空车位',
    },
    coreRole: '按偏好动态规划省时路线，缓解堵车和停车难。',
    keyTerm: {
      term: '动态路径规划',
      explanation: '按实时路况算通行时间，遇堵车立刻改道。',
    },
    sciencePoints: [
      '只采集位置、偏好、路况等与出行相关的数据。',
      '实时算各条路耗时，遇到堵车自动绕行重算。',
      '联动车位传感器，直接指引到空闲车位。',
    ],
    mythBuster: {
      myth: '导航路线画好就不变，只挑最短的吗？',
      truth: '不是！它会按实时路况动态算最省时的路线。',
    },
    phases: [
      { id: 'p1', label: '① 采集路况偏好', shortLabel: '采集路况', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 对比三条道路', shortLabel: '路径对比', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 选中畅通绿线', shortLabel: '最优路线', start: 15, end: 22.5, ipoStage: 'output' },
      { id: 'p4', label: '④ 指引绿色空位', shortLabel: '空位指引', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '我选“躲避拥堵”！',
        text: '去大运中心怕堵车，先采集出行偏好和实时路况。',
        keywords: ['出行偏好', '实时路况'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '前方红线堵车啦！',
        text: '路径规划算法立刻对比三条路，标出拥堵红线。',
        keywords: ['路径规划算法', '拥堵红线'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '切绿线省12分钟！',
        text: '算法划掉堵车路，点亮最省时的绿色畅通路线！',
        keywords: ['最省时', '绿色畅通路线'],
        ipoStage: 'output',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '直达B06空车位！',
        text: '到场馆还绕开满区，直接带你停进B06空车位！',
        keywords: ['B06空车位'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 3,
    code: '03',
    time: '11:45',
    landmark: '万科广场商圈',
    domain: '在线购物',
    algoName: '筛选·推荐·比价·调度',
    track: 'morning',
    trackLabel: '上午 · 生活线',
    activityTag: '活动1 · 生活应用',
    title: '在线购物的“四位小助手”',
    durationSec: 30,
    accentHex: '#D97706',
    textbookRef: '教材P26 · 筛选、推荐、比价与调度协同',
    visualScript: '四类算法接力：先筛选、再推荐、算满减、派无人机送达。',
    takeaway: '筛选、推荐、比价与调度四类算法接力完成购物。',
    textbookExtensions: [
      '按评分和价格筛选商品',
      '首页“猜你喜欢”推荐',
      '自动凑最优满减优惠券',
      '商家库存预警自动补货',
    ],
    ipo: {
      input: '搜索词、口味偏好、满减规则与地址',
      process: '筛选、推荐、比价、库存与配送接力计算',
      output: '挑出划算套餐，无人机沿航线准时送达',
    },
    coreRole: '多类算法默契配合，让选品、省钱和配送更高效。',
    keyTerm: {
      term: '多算法协同',
      explanation: '搜、推、算、送四个小助手分工接力完成下单。',
    },
    sciencePoints: [
      '一次手机点餐，是多种算法协同工作的结果。',
      '筛选找目标，推荐猜喜好，价格分析算最省满减。',
      '调度算法管库存，并规划骑手或无人机配送。',
    ],
    mythBuster: {
      myth: '购物软件里只用了一个“买东西算法”吗？',
      truth: '不是！筛选、推荐、比价、配送至少四类配合。',
    },
    phases: [
      { id: 'p1', label: '① 搜索按词筛选', shortLabel: '搜索筛选', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 偏好智能推荐', shortLabel: '智能推荐', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 满减自动比价', shortLabel: '价格分析', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 无人机派送', shortLabel: '路径调度', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '找份清淡快餐！',
        text: '手机点餐有四位帮手！搜索算法先筛出清淡快餐。',
        keywords: ['搜索算法', '筛出'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '推荐你爱吃的！',
        text: '推荐算法按你的口味偏好，挑出“猜你喜欢”套餐。',
        keywords: ['推荐算法', '口味偏好'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '自动凑最省满减！',
        text: '价格分析算法自动比对满减券，算出最划算实付价。',
        keywords: ['价格分析算法', '满减券'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '无人机送餐来啦！',
        text: '调度算法查好库存，派无人机沿安全航线飞来送餐！',
        keywords: ['调度算法', '无人机'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 4,
    code: '04',
    time: '13:15',
    landmark: '区行政服务大厅',
    domain: '语言翻译',
    algoName: '语义与语法转换算法',
    track: 'afternoon',
    trackLabel: '下午 · 领域线',
    activityTag: '活动2 · 领域应用',
    title: '翻译机怎么“听懂”外语？',
    durationSec: 30,
    accentHex: '#2563EB',
    textbookRef: '教材P28 · 语义提取与双语规律转换',
    visualScript: '中文声波拆成语义积木，按英语语法重排，输出流利英文。',
    takeaway: '先拆成语义积木，再按双语语法规律重组翻译。',
    textbookExtensions: [
      '服务窗口多语种翻译机',
      '拍照翻译路牌与说明书',
      '国际会议实时同声字幕',
      '跨语种文献阅读翻译',
    ],
    ipo: {
      input: '中文语音“欢迎来到龙岗科技研学！”',
      process: '拆成语义积木，按英语语法规律重排语序',
      output: '播报流利英文语音并显示字幕',
    },
    coreRole: '打破不同国家的语言障碍，让跨国沟通更顺畅。',
    keyTerm: {
      term: '语义与规律转换',
      explanation: '听懂意思拆成积木，再按外语语法重新拼装。',
    },
    sciencePoints: [
      '翻译机不是提前录好句子，而是靠学习双语规律。',
      '先提取关键语义，再按目标语言的语序重新排列。',
      '帮助不同国家的人轻松交流，打破语言障碍。',
    ],
    mythBuster: {
      myth: '翻译机提前录好了全世界每句话吗？',
      truth: '录不完！它是按学到的词汇和语法实时重组的。',
    },
    phases: [
      { id: 'p1', label: '① 接收中文语音', shortLabel: '中文声波', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 拆解语义积木', shortLabel: '语义积木', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 按语法换语序', shortLabel: '规律转换', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 播报流利英文', shortLabel: '英文播报', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '是提前录好的吗？',
        text: '翻译机可不是提前录音！中文声波正进入翻译芯片。',
        keywords: ['不是提前录音', '中文声波'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '拆成发光语义积木！',
        text: '翻译算法先听懂意思，锁住关键信息拆成语义积木。',
        keywords: ['翻译算法', '语义积木'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '按英语语法重排！',
        text: '积木走过规律转换桥，按英语词汇和语法重排语序。',
        keywords: ['规律转换桥', '语法重排'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '外国朋友听懂啦！',
        text: '立刻播报流利英文，跨国沟通一点障碍都没有！',
        keywords: ['流利英文', '跨国沟通'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 5,
    code: '05',
    time: '14:15',
    landmark: '安良湿地公园',
    domain: '体育与人脸识别',
    algoName: '人脸建模与计时算法',
    track: 'afternoon',
    trackLabel: '下午 · 领域线',
    activityTag: '活动2 · 领域应用',
    title: '智慧步道如何“刷脸计时”？',
    durationSec: 30,
    accentHex: '#0D9488',
    textbookRef: '教材P28蓝栏 · 人脸识别三步与运动计时',
    visualScript: '镜头采人脸→抽特征模型→比对特征库→时间差算净运动时长。',
    takeaway: '人脸识别三步验身份，再用时间差算出净运动时长。',
    textbookExtensions: [
      '运动姿态分析科学训练',
      '校园 AI 智能跳绳计数',
      '篮球赛程自动编排算法',
      '自动扣休算净运动时长',
    ],
    ipo: {
      input: '人脸图像、起终点时刻与休息时长',
      process: '采图→抽特征模型→比对特征库 + 算净时间差',
      output: '确认运动者身份，生成净时长与里程成绩',
    },
    coreRole: '不用戴手环也能自动认人并科学记录运动成绩。',
    keyTerm: {
      term: '人脸特征数据模型',
      explanation: '把眼距、鼻梁等五官位置算成专属数字特征。',
    },
    sciencePoints: [
      '人脸识别三步：采图像 → 抽特征模型 → 比对特征库。',
      '净运动时长 = 终点时刻 − 起点时刻 − 休息时间。',
      '体育算法还能帮跳绳计数、分析动作和排赛程。',
    ],
    mythBuster: {
      myth: '刷脸是把两张照片叠一起看像不像吗？',
      truth: '不是！算法先算出数字特征模型，再进库比对。',
    },
    phases: [
      { id: 'p1', label: '① 采集人脸图像', shortLabel: '①采集图像', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 抽取特征模型', shortLabel: '②抽取特征', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 比对验证身份', shortLabel: '③比对验证', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 算出净运动时长', shortLabel: '净时长计时', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '没戴手环怎么认我？',
        text: '第一步，智慧步道镜头先采集跑者的人脸图像。',
        keywords: ['第一步', '采集', '人脸图像'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '定位五官抽特征！',
        text: '第二步，定位五官关键点，抽取人脸特征数据模型。',
        keywords: ['第二步', '人脸特征数据模型'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '特征库匹配成功！',
        text: '第三步，把模型送进特征库比对，绿灯亮起验证身份！',
        keywords: ['第三步', '特征库比对', '验证身份'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '净运动刚好10分钟！',
        text: '用时间差扣掉休息2分钟，自动算出净运动10分钟！',
        keywords: ['时间差', '净运动'],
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
    algoName: '像素矩阵与特征比对',
    track: 'afternoon',
    trackLabel: '下午 · 领域线',
    activityTag: '活动2 · 领域应用',
    title: '城市的“智慧之眼”',
    durationSec: 30,
    accentHex: '#0284C7',
    textbookRef: '教材P27蓝栏 · 像素特征比对与多场景识别',
    visualScript: '画面变像素数字矩阵，抽形状颜色比对特征库，框出垃圾。',
    takeaway: '把画面变像素矩阵并比对特征，让电脑“看懂”图像。',
    textbookExtensions: [
      '刷脸乘地铁进站核验',
      '校园智慧门禁刷脸入校',
      '车牌自动识别抬杆放行',
      '手机拍照识花草植物',
    ],
    ipo: {
      input: '摄像头或手机拍到的真实画面',
      process: '转为像素矩阵，提取形状、颜色特征并比对',
      output: '区分垃圾与纸箱，框出目标并通知清理',
    },
    coreRole: '当城市的“智慧之眼”，自动发现问题、便利生活。',
    keyTerm: {
      term: '像素矩阵与特征比对',
      explanation: '把照片拆成带颜色数值的小格子，抽特征分物体。',
    },
    sciencePoints: [
      '电脑没有眼睛，是把照片变成“像素数字矩阵”来读。',
      '通过形状、颜色和纹理特征，分清垃圾和待搬纸箱。',
      '刷脸进站、车牌抬杆、拍照识植物都是图像识别。',
    ],
    mythBuster: {
      myth: '电子体温计自动测温也是图像识别吗？',
      truth: '不是！它靠温度传感，分析画面的才是图像识别。',
    },
    phases: [
      { id: 'p1', label: '① 采集街区画面', shortLabel: '采集画面', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② 像素提取特征', shortLabel: '提取特征', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 比对锁定目标', shortLabel: '比对锁定', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 身边多种场景', shortLabel: '生活场景', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '怎么分清垃圾和纸箱？',
        text: '电脑靠图像识别“看懂”世界！镜头先拍下街区画面。',
        keywords: ['图像识别', '街区画面'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: '画面变像素数字矩阵！',
        text: '算法把画面变像素矩阵，提取形状、颜色和纹理特征。',
        keywords: ['像素矩阵', '纹理特征'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '特征库命中锁定垃圾！',
        text: '和特征库一比对，立刻框出堆积垃圾通知环卫清理！',
        keywords: ['特征库', '框出堆积垃圾'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '身边到处都在用呀！',
        text: '刷脸进站、车牌抬杆、拍照识植物，全是图像识别！',
        keywords: ['刷脸进站', '车牌抬杆', '拍照识植物'],
        ipoStage: 'output',
      },
    ],
  },
  {
    id: 7,
    code: '07',
    time: '15:50',
    landmark: '龙岗第三人民医院',
    domain: '医疗诊断',
    algoName: '影像病灶检测算法',
    track: 'afternoon',
    trackLabel: '下午 · 领域线',
    activityTag: '活动2 · 领域应用',
    title: '医院里的AI“读片帮手”',
    durationSec: 30,
    accentHex: '#DC2626',
    textbookRef: '教材P27蓝栏 · 医学影像初筛与医生把关',
    visualScript: 'CT片滑过AI光束，标出微小病灶生成参考单，由医生把关。',
    takeaway: '医疗AI高速初筛影像并给参考，最终由医生把关。',
    textbookExtensions: [
      '肺部CT微小病变初筛',
      '辅助医生定诊疗方案',
      '新药研发计算机模拟',
      '病历整理与风险预警',
    ],
    ipo: {
      input: '患者拍摄的海量CT影像切片',
      process: 'AI高速逐层扫描，自动标出毫米级病灶',
      output: '生成参考分析单，交由医生最终把关',
    },
    coreRole: '帮医生快速初筛影像防漏看，还能加速新药研发。',
    keyTerm: {
      term: '辅助临床决策',
      explanation: 'AI先标出可疑处做参考，最终确诊一定是医生。',
    },
    sciencePoints: [
      '一次CT上百张切片，AI几秒初筛，减少疲劳漏看。',
      '自动圈出毫米级可疑区域，给出清晰的参考单。',
      'AI不能取代医生，最终问诊确诊必须由医生把关。',
    ],
    mythBuster: {
      myth: '有了医疗AI读片，以后不需要医生了吗？',
      truth: '一定要医生！AI只给参考，最终确诊靠医生。',
    },
    phases: [
      { id: 'p1', label: '① 输入海量CT片', shortLabel: '海量CT片', start: 0, end: 7.5, ipoStage: 'input' },
      { id: 'p2', label: '② AI逐层高速扫', shortLabel: 'AI高速扫描', start: 7.5, end: 15, ipoStage: 'process' },
      { id: 'p3', label: '③ 红圈标出病灶', shortLabel: '标注病灶', start: 15, end: 22.5, ipoStage: 'output' },
      { id: 'p4', label: '④ 医生最终把关', shortLabel: '医生把关', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: '一次CT有上百张片！',
        text: '一次CT有上百张切片，肉眼长时间看容易漏掉细节。',
        keywords: ['CT', '切片'],
        ipoStage: 'input',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'suan',
        bubble: 'AI光束逐层扫细节！',
        text: '医疗诊断算法高速扫片，像显微镜一样不放过细节。',
        keywords: ['医疗诊断算法', '高速扫片'],
        ipoStage: 'process',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '标出4.2mm可疑区！',
        text: '几秒钟就用红圈标出4.2毫米可疑区，生成参考单。',
        keywords: ['红圈标出', '参考单'],
        ipoStage: 'output',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '最终还是医生把关！',
        text: '记住啦：AI辅助医生把关确诊，还能加速新药研发！',
        keywords: ['辅助医生把关', '新药研发'],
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
    algoName: '内容与风格迁移算法',
    track: 'afternoon',
    trackLabel: '下午 · 领域线',
    activityTag: '活动2 · 领域应用',
    title: 'AI画师怎么“学会”画画？',
    durationSec: 30,
    accentHex: '#B45309',
    textbookRef: '教材P28蓝栏 · 风格迁移与降低创作门槛',
    visualScript: '学海量画作笔触色彩，保留风景底图，重绘龙岗秋色油画。',
    takeaway: '学习笔触与色彩规律，结合提示重绘，降低创作门槛。',
    textbookExtensions: [
      '照片一键变油画水墨',
      'AI 辅助音乐旋律编曲',
      '绘本海报快速出草图',
      '让人人都能表达创意',
    ],
    ipo: {
      input: '龙岗风景底图 + “秋枫、油画”提示词',
      process: '保留画面内容，按油画笔触色彩逐层重绘',
      output: '生成龙岗秋色油画，激发创意灵感',
    },
    coreRole: '快速把创意画出来，降低艺术创作门槛。',
    keyTerm: {
      term: '风格迁移重绘',
      explanation: '保留底图内容，用学到的画风重新计算绘制。',
    },
    sciencePoints: [
      'AI画画不是复制粘贴，而是学了海量画作的规律。',
      '先留住底图内容，再迁移油画笔触和色彩逐层重绘。',
      '降低艺术创作门槛，让每个人都能体验创作乐趣。',
    ],
    mythBuster: {
      myth: 'AI画画是在网上搜图直接贴出来吗？',
      truth: '不是！它按学到的画风规律逐像素重新绘制。',
    },
    phases: [
      { id: 'p1', label: '① 学习画作规律', shortLabel: '学习规律', start: 0, end: 7.5, ipoStage: 'process' },
      { id: 'p2', label: '② 输入底图提示', shortLabel: '输入提示词', start: 7.5, end: 15, ipoStage: 'input' },
      { id: 'p3', label: '③ 逐层油画重绘', shortLabel: '风格重绘', start: 15, end: 22.5, ipoStage: 'process' },
      { id: 'p4', label: '④ 秋色佳作诞生', shortLabel: '作品输出', start: 22.5, end: 30, ipoStage: 'output' },
    ],
    narration: [
      {
        start: 0,
        end: 7.5,
        speaker: 'lin',
        bubble: 'AI画画是复制的吗？',
        text: '可不是复制哦！算法先学了海量画作的笔触和色彩。',
        keywords: ['不是复制', '笔触和色彩'],
        ipoStage: 'process',
      },
      {
        start: 7.5,
        end: 15,
        speaker: 'lin',
        bubble: '选好“秋枫、油画”！',
        text: '放入龙岗风景线稿，再选好“秋枫、油画”提示词！',
        keywords: ['风景线稿', '提示词'],
        ipoStage: 'input',
      },
      {
        start: 15,
        end: 22.5,
        speaker: 'suan',
        bubble: '把油画风迁移上来！',
        text: '算法保留建筑内容，把油画笔触和秋色逐层重绘！',
        keywords: ['油画笔触', '逐层重绘'],
        ipoStage: 'process',
      },
      {
        start: 22.5,
        end: 30,
        speaker: 'lin',
        bubble: '人人都是小画家！',
        text: '龙岗秋色油画完成！算法降低门槛，人人都能创作！',
        keywords: ['降低门槛', '人人都能创作'],
        ipoStage: 'output',
      },
    ],
  },
];
