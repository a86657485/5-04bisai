import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawFlowArrow,
  drawQuadcopterDrone,
  drawSceneHeader,
  drawSoftCloud,
  drawSoftShadowCard,
  fillRoundRect,
  FONT_FAMILY,
  MONO_FAMILY,
  STAGE_H,
  STAGE_W,
} from './drawHelpers';

export function renderStation3Shopping(ctx: CanvasRenderingContext2D, t: number): void {
  // Warm commercial daylight sky
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#FFFBEB');
  bg.addColorStop(0.6, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  const p1 = segmentProgress(t, 0, 6);
  const p2 = segmentProgress(t, 6, 11.5);
  const p3 = segmentProgress(t, 11.5, 17.5);
  const p4 = segmentProgress(t, 17.5, 24);

  const phaseLabel =
    t < 6
      ? '① 搜索算法：输入“清淡快餐”精准筛选餐品'
      : t < 11.5
        ? '② 推荐算法：分析口味偏好展示“猜你喜欢”'
        : t < 17.5
          ? '③ 价格分析算法：比对满减算出最划算实付价'
          : '④ 路径与调度算法：派发无人机规划航线送达';
  const ipoStage = t < 6 ? 'input' : t < 17.5 ? 'process' : 'output';

  drawSceneHeader(ctx, '第3站 · 龙岗中心城万科广场商圈（在线购物）', phaseLabel, ipoStage, '#D97706');

  // Left: Realistic Smartphone Ordering Screen (万科广场外卖平台)
  const phoneX = 46;
  const phoneY = 82;
  const phoneW = 248;
  const phoneH = 382;
  drawSoftShadowCard(ctx, phoneX, phoneY, phoneW, phoneH, 24, '#0F172A', '#334155');
  fillRoundRect(ctx, phoneX + 10, phoneY + 12, phoneW - 20, phoneH - 24, 16, '#FFFFFF');
  // Speaker notch
  fillRoundRect(ctx, phoneX + 94, phoneY + 18, 60, 6, 3, '#CBD5E1');

  // App header inside phone
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('万科广场 · 智慧点餐', phoneX + 24, phoneY + 42);

  // Search input bar inside phone
  const searchActive = t >= 0.5 && t < 6;
  fillRoundRect(
    ctx,
    phoneX + 22,
    phoneY + 58,
    phoneW - 44,
    30,
    8,
    '#F8FAFC',
    searchActive ? '#0284C7' : '#CBD5E1',
    searchActive ? 2 : 1
  );
  const qStr = '清淡快餐';
  const typed = qStr.slice(0, Math.ceil(easeOutCubic(segmentProgress(t, 0.8, 3.0)) * qStr.length));
  ctx.fillStyle = '#0F172A';
  ctx.font = `600 12px ${FONT_FAMILY}`;
  ctx.fillText(`🔍 ${typed || '搜索美食...'}`, phoneX + 32, phoneY + 73);

  // Food items inside phone
  const dishes = [
    { name: '鲜蔬鸡胸营养饭', tag: '清淡·猜你喜欢', price: 38, discount: 30, color: '#22C55E', matched: true, rec: true },
    { name: '瑶柱蒸蛋套餐', tag: '清淡·低脂', price: 34, discount: 28, color: '#F59E0B', matched: true, rec: false },
    { name: '特辣麻辣香锅', tag: '重辣', price: 46, discount: 42, color: '#EF4444', matched: false, rec: false },
  ];

  dishes.forEach((dish, idx) => {
    const filteredOut = t >= 3.2 && !dish.matched;
    const dy = phoneY + 102 + idx * 78;
    ctx.save();
    ctx.globalAlpha = filteredOut ? 0.22 : 1;

    const isRecHighlight = t >= 6.8 && dish.rec;
    fillRoundRect(
      ctx,
      phoneX + 22,
      dy,
      phoneW - 44,
      68,
      10,
      isRecHighlight ? '#FFFBEB' : '#F8FAFC',
      isRecHighlight ? '#D97706' : '#E2E8F0',
      isRecHighlight ? 2 : 1
    );

    // Illustrated food bowl icon
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(phoneX + 52, dy + 34, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Food garnish inside bowl
    ctx.fillStyle = dish.color;
    ctx.beginPath();
    ctx.arc(phoneX + 47, dy + 31, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(phoneX + 57, dy + 36, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FB923C';
    ctx.beginPath();
    ctx.arc(phoneX + 52, dy + 40, 5, 0, Math.PI * 2);
    ctx.fill();

    // Dish text
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(dish.name, phoneX + 82, dy + 22);

    ctx.fillStyle = isRecHighlight ? '#B45309' : '#64748B';
    ctx.font = `600 10px ${FONT_FAMILY}`;
    ctx.fillText(isRecHighlight ? '★ 推荐算法：98%匹配口味' : dish.tag, phoneX + 82, dy + 40);

    // Price with discount transition in Phase 3
    if (t >= 12.6 && idx === 0) {
      ctx.fillStyle = '#94A3B8';
      ctx.font = `500 10.5px ${MONO_FAMILY}`;
      ctx.fillText(`¥${dish.price}`, phoneX + 82, dy + 56);
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(phoneX + 80, dy + 56);
      ctx.lineTo(phoneX + 106, dy + 56);
      ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.font = `700 12.5px ${MONO_FAMILY}`;
      ctx.fillText(`满减后 ¥${dish.discount}`, phoneX + 112, dy + 56);
    } else {
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 12px ${MONO_FAMILY}`;
      ctx.fillText(`¥${dish.price}`, phoneX + 82, dy + 56);
    }

    ctx.restore();
  });

  // Order confirmation bar at bottom of phone (strictly aligned with Phase 4 at 17.5s)
  const ordered = t >= 17.4;
  fillRoundRect(ctx, phoneX + 22, phoneY + 334, phoneW - 44, 30, 8, ordered ? '#059669' : '#D97706');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    ordered ? '✓ 已下单 · 无人机极速配送中' : t >= 11.5 ? '✓ 已算好满减价 · 准备下单' : '四类算法协同选餐中...',
    phoneX + phoneW / 2,
    phoneY + 349
  );

  // Center-Top: The 4 Algorithm Helper Cards (2x2 clean grid)
  const helpers = [
    {
      num: '1',
      name: '搜索算法',
      desc: '按关键词秒筛目标餐品',
      detail: '输入“清淡快餐” → 过滤掉重辣',
      color: '#0284C7',
      bg: '#E0F2FE',
      active: t >= 0.4,
      current: t < 6,
    },
    {
      num: '2',
      name: '推荐算法',
      desc: '分析历史口味猜你喜欢',
      detail: '偏好清淡营养 → 置顶鸡胸饭',
      color: '#E11D48',
      bg: '#FFE4E6',
      active: t >= 6,
      current: t >= 6 && t < 11.5,
    },
    {
      num: '3',
      name: '价格分析算法',
      desc: '自动组合满减与优惠券',
      detail: '原价¥38 - 满减¥8 = ¥30 最划算',
      color: '#D97706',
      bg: '#FEF3C7',
      active: t >= 11.5,
      current: t >= 11.5 && t < 17.5,
    },
    {
      num: '4',
      name: '路径与调度算法',
      desc: '智能派单并规划空中航线',
      detail: '调度无人机 · 避障直飞 8分钟达',
      color: '#059669',
      bg: '#DCFCE7',
      active: t >= 17.5,
      current: t >= 17.5,
    },
  ];

  const cardW = 294;
  const cardH = 88;
  helpers.forEach((h, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 322 + col * (cardW + 18);
    const cy = 82 + row * (cardH + 14);

    ctx.save();
    ctx.globalAlpha = h.active ? 1 : 0.42;
    drawSoftShadowCard(
      ctx,
      cx,
      cy,
      cardW,
      cardH,
      12,
      h.current ? '#FFFFFF' : '#F8FAFC',
      h.current ? h.color : '#CBD5E1'
    );
    if (h.current) {
      // Crisp active highlight border
      ctx.strokeStyle = h.color;
      ctx.lineWidth = 2.4;
      fillRoundRect(ctx, cx, cy, cardW, cardH, 12, 'transparent', h.color, 2.4);
    }

    // Number emblem
    fillRoundRect(ctx, cx + 14, cy + 16, 36, 36, 10, h.bg, h.color, 1.5);
    ctx.fillStyle = h.color;
    ctx.font = `700 16px ${MONO_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.num, cx + 32, cy + 34);

    // Title & explanation
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 14px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(h.name, cx + 62, cy + 25);

    ctx.fillStyle = '#475569';
    ctx.font = `600 11.5px ${FONT_FAMILY}`;
    ctx.fillText(h.desc, cx + 62, cy + 45);

    ctx.fillStyle = h.active ? h.color : '#94A3B8';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.fillText(h.detail, cx + 14, cy + 72);

    ctx.restore();
  });

  // Connector arrow from phone to 4 helpers
  drawFlowArrow(ctx, 294, 176, 318, 176, '#D97706', easeOutCubic(segmentProgress(t, 0.5, 1.5)), true, t);

  // Bottom-Right Stage: Live Longgang Vanke Plaza Drone Delivery Corridor!
  const skyX = 322;
  const skyY = 286;
  const skyW = 606;
  const skyH = 178;
  const skyGrad = ctx.createLinearGradient(skyX, skyY, skyX, skyY + skyH);
  skyGrad.addColorStop(0, '#E0F2FE');
  skyGrad.addColorStop(0.75, '#F0F9FF');
  skyGrad.addColorStop(1, '#DCFCE7');
  drawSoftShadowCard(ctx, skyX, skyY, skyW, skyH, 14, '#FFFFFF', '#CBD5E1');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(skyX + 2, skyY + 2, skyW - 4, skyH - 4, 12);
  ctx.clip();
  ctx.fillStyle = skyGrad;
  ctx.fillRect(skyX, skyY, skyW, skyH);

  // Soft drifting daylight clouds
  drawSoftCloud(ctx, skyX + 120 + ((t * 5) % 440), skyY + 28, 0.72, 0.85);
  drawSoftCloud(ctx, skyX + 380 + ((t * 3.5) % 260), skyY + 42, 0.56, 0.75);

  // Longgang skyline silhouette in background
  ctx.fillStyle = '#CBD5E1';
  const buildings = [
    [350, 385, 36, 75],
    [392, 368, 42, 92],
    [450, 392, 34, 68],
    [515, 372, 48, 88],
    [580, 390, 40, 70],
    [650, 362, 52, 98],
    [720, 388, 38, 72],
    [780, 375, 44, 85],
  ];
  buildings.forEach(([bx, by, bw, bh]) => {
    ctx.fillRect(bx, by, bw, bh);
  });

  // Ground road
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(skyX, skyY + 148, skyW, 30);

  // Left building: 万科广场取餐起飞坪
  fillRoundRect(ctx, skyX + 18, skyY + 76, 118, 76, 6, '#FFFFFF', '#D97706', 1.8);
  fillRoundRect(ctx, skyX + 18, skyY + 76, 118, 22, 4, '#D97706');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('万科广场 · 无人机坪', skyX + 77, skyY + 87);
  ctx.fillStyle = '#475569';
  ctx.font = `600 10px ${FONT_FAMILY}`;
  ctx.fillText('出餐装盒完成', skyX + 77, skyY + 116);
  ctx.fillStyle = '#059669';
  ctx.font = `700 10px ${MONO_FAMILY}`;
  ctx.fillText('H 起飞坪', skyX + 77, skyY + 136);

  // Friendly Restaurant Chef preparing order beside Vanke Plaza launchpad
  drawDetailedCharacter(ctx, {
    x: skyX + 162,
    y: skyY + 114,
    scale: 0.68,
    time: t,
    facing: 'right',
    mood: p4 > 0 ? 'happy' : 'speaking',
    variant: 'chef',
    waveArm: p4 > 0.1 && p4 < 0.7,
  });

  // Right destination: Student waiting at pickup locker
  drawDetailedCharacter(ctx, {
    x: skyX + 544,
    y: skyY + 114,
    scale: 0.72,
    time: t,
    facing: 'left',
    mood: p4 > 0.78 ? 'amazed' : 'happy',
    variant: 'girl',
    waveArm: p4 > 0.72,
  });
  fillRoundRect(ctx, skyX + 462, skyY + 128, 54, 24, 5, '#059669');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 10px ${FONT_FAMILY}`;
  ctx.fillText('空投柜', skyX + 489, skyY + 140);

  // Curved aerial drone path
  const dStart: [number, number] = [skyX + 78, skyY + 62];
  const dCtrl: [number, number] = [skyX + 290, skyY + 4];
  const dEnd: [number, number] = [skyX + 488, skyY + 106];

  ctx.strokeStyle = p4 > 0 ? '#059669' : '#94A3B8';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -t * 36;
  ctx.beginPath();
  ctx.moveTo(dStart[0], dStart[1]);
  ctx.quadraticCurveTo(dCtrl[0], dCtrl[1], dEnd[0], dEnd[1]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Aerial route label
  if (p4 > 0.1) {
    fillRoundRect(ctx, skyX + 222, skyY + 14, 152, 24, 6, 'rgba(255,255,255,0.94)', '#059669', 1.2);
    ctx.fillStyle = '#047857';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.fillText('最优空中航线 · 预计8分钟', skyX + 298, skyY + 26);
  }

  // Drone position
  const flyProg = easeInOutCubic(segmentProgress(t, 17.8, 22.6));
  const u = 1 - flyProg;
  const droneX = u * u * dStart[0] + 2 * u * flyProg * dCtrl[0] + flyProg * flyProg * dEnd[0];
  const droneY = u * u * dStart[1] + 2 * u * flyProg * dCtrl[1] + flyProg * flyProg * dEnd[1];
  drawQuadcopterDrone(ctx, droneX, droneY, 0.95, t, flyProg < 0.95);

  // Delivered celebratory badge
  if (flyProg >= 0.92) {
    const pop = easeOutBack(segmentProgress(t, 22.2, 23.3));
    ctx.save();
    ctx.translate(skyX + 478, skyY + 56);
    ctx.scale(pop, pop);
    fillRoundRect(ctx, -64, -15, 128, 30, 8, '#059669', '#FFFFFF', 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillText('✓ 餐品准时送达！', 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '在线购物核心认知：搜索 + 推荐 + 价格分析 + 路径与调度 —— 四大算法默契协同，大幅提升生活效率',
    STAGE_W / 2,
    502
  );
}
