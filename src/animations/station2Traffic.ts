import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawLushTree,
  drawSceneHeader,
  drawSoftShadowCard,
  drawTopDownVehicle,
  fillRoundRect,
  FONT_FAMILY,
  MONO_FAMILY,
  STAGE_H,
  STAGE_W,
} from './drawHelpers';

function sampleQuadBezier(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): { x: number; y: number; angle: number } {
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
  const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
  const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return { x, y, angle: Math.atan2(dy, dx) };
}

export function renderStation2Traffic(ctx: CanvasRenderingContext2D, t: number): void {
  // Aerial city park green-neutral map surface
  ctx.fillStyle = '#E8F0E8';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Subtle city blocks & Universiade scenic lake pool
  fillRoundRect(ctx, 24, 72, 912, 396, 14, '#EEF4EC', '#CBD5E1', 1.5);
  // Decorative city lawn blocks
  fillRoundRect(ctx, 130, 125, 190, 95, 12, '#DCEAD8');
  fillRoundRect(ctx, 280, 290, 210, 125, 12, '#DCEAD8');
  // Scenic Universiade Park lake (大运湖)
  const lakeG = ctx.createLinearGradient(500, 95, 650, 195);
  lakeG.addColorStop(0, '#BAE6FD');
  lakeG.addColorStop(1, '#7DD3FC');
  fillRoundRect(ctx, 488, 96, 152, 92, 34, lakeG, '#38BDF8', 1.2);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(516 + Math.sin(t * 2) * 5, 128);
  ctx.lineTo(568 + Math.sin(t * 2) * 5, 128);
  ctx.moveTo(552 - Math.sin(t * 2) * 4, 156);
  ctx.lineTo(604 - Math.sin(t * 2) * 4, 156);
  ctx.stroke();

  const p1 = segmentProgress(t, 0, 5.5);
  const p2 = segmentProgress(t, 5.5, 11.5);
  const p3 = segmentProgress(t, 11.5, 17);
  const p4 = segmentProgress(t, 17, 22);

  const phaseLabel =
    t < 5.5
      ? '① 路况与车位传感器实时上传数据至云端'
      : t < 11.5
        ? '② 路径规划算法对比 3 条备选道路通行耗时'
        : t < 17
          ? '③ 划掉拥堵红线，点亮畅通绿线引导小巴'
          : '④ 智慧泊车指引直达绿色空车位 B06';
  const ipoStage = t < 5.5 ? 'input' : t < 11.5 ? 'process' : 'output';

  drawSceneHeader(ctx, '第2站 · 深圳大运中心周边（交通出行）', phaseLabel, ipoStage, '#059669');

  // 3 Route geometry: Start (95, 345) -> Venue parking entry (658, 250)
  const startPt: [number, number] = [96, 355];
  const endPt: [number, number] = [656, 255];

  // Route A (Top - Red Congested)
  const ctrlA: [number, number] = [310, 96];
  // Route B (Middle - Amber Slow)
  const ctrlB: [number, number] = [375, 258];
  // Route C (Bottom - Emerald Optimal)
  const ctrlC: [number, number] = [415, 435];

  // Draw base asphalt roads for all 3 routes
  const drawRoadBase = (c: [number, number]) => {
    ctx.save();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(startPt[0], startPt[1]);
    ctx.quadraticCurveTo(c[0], c[1], endPt[0], endPt[1]);
    ctx.stroke();

    // Dashed lane line
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 8]);
    ctx.beginPath();
    ctx.moveTo(startPt[0], startPt[1]);
    ctx.quadraticCurveTo(c[0], c[1], endPt[0], endPt[1]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  };

  drawRoadBase(ctrlA);
  drawRoadBase(ctrlB);
  drawRoadBase(ctrlC);

  // Decorative Longgang trees around roads
  drawLushTree(ctx, 185, 175, 0.72);
  drawLushTree(ctx, 232, 165, 0.6);
  drawLushTree(ctx, 350, 345, 0.74);
  drawLushTree(ctx, 435, 330, 0.64);
  drawLushTree(ctx, 565, 155, 0.7);
  drawLushTree(ctx, 152, 425, 0.65);

  // Colored traffic overlays during Phase 2+
  if (t >= 5.5) {
    const overlayAlpha = easeOutCubic(segmentProgress(t, 5.5, 7.2));
    ctx.save();
    ctx.globalAlpha = overlayAlpha;

    // Route A: Congested Red
    const redDim = t >= 11.5 ? 0.32 : 0.85;
    ctx.strokeStyle = `rgba(220, 38, 38, ${redDim})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(startPt[0], startPt[1]);
    ctx.quadraticCurveTo(ctrlA[0], ctrlA[1], endPt[0], endPt[1]);
    ctx.stroke();

    // Route B: Slow Amber
    const amberDim = t >= 11.5 ? 0.3 : 0.82;
    ctx.strokeStyle = `rgba(217, 119, 6, ${amberDim})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(startPt[0], startPt[1]);
    ctx.quadraticCurveTo(ctrlB[0], ctrlB[1], endPt[0], endPt[1]);
    ctx.stroke();

    // Route C: Optimal Emerald Green (bright glowing in Phase 3+)
    ctx.strokeStyle = t >= 11.5 ? '#10B981' : 'rgba(16, 185, 129, 0.82)';
    ctx.lineWidth = t >= 11.5 ? 14 : 10;
    ctx.beginPath();
    ctx.moveTo(startPt[0], startPt[1]);
    ctx.quadraticCurveTo(ctrlC[0], ctrlC[1], endPt[0], endPt[1]);
    ctx.stroke();

    // Animated directional flow dashes on optimal route C
    if (t >= 11.5) {
      ctx.strokeStyle = '#ECFDF5';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([10, 12]);
      ctx.lineDashOffset = -t * 48;
      ctx.beginPath();
      ctx.moveTo(startPt[0], startPt[1]);
      ctx.quadraticCurveTo(ctrlC[0], ctrlC[1], endPt[0], endPt[1]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // Realistic congested little cars crawling slowly on Route A
  const jamOffsets = [0.22, 0.34, 0.45, 0.56, 0.67];
  const carColors = ['#EF4444', '#F97316', '#64748B', '#EAB308', '#FFFFFF'];
  jamOffsets.forEach((base, idx) => {
    const pos = sampleQuadBezier(startPt, ctrlA, endPt, (base + t * 0.008) % 0.82);
    drawTopDownVehicle(ctx, pos.x, pos.y, pos.angle, 'car', carColors[idx]);
  });

  // 2 moderate cars on Route B
  [0.32, 0.6].forEach((base, idx) => {
    const pos = sampleQuadBezier(startPt, ctrlB, endPt, (base + t * 0.018) % 0.85);
    drawTopDownVehicle(ctx, pos.x, pos.y, pos.angle, 'car', idx === 0 ? '#94A3B8' : '#3B82F6');
  });

  // Route comparison labels (Phase 2+)
  if (t >= 6.8) {
    const lblAlpha = easeOutCubic(segmentProgress(t, 6.8, 8.2));
    ctx.save();
    ctx.globalAlpha = lblAlpha;

    // Label A: Red congested + crossed out in Phase 3
    fillRoundRect(ctx, 250, 174, 134, 30, 6, '#FEF2F2', '#DC2626', 1.4);
    ctx.fillStyle = '#B91C1C';
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('▲ 路线A：严重拥堵 28分', 317, 189);
    if (t >= 11.6) {
      // Big red X cross-out
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(256, 178);
      ctx.lineTo(378, 200);
      ctx.moveTo(378, 178);
      ctx.lineTo(256, 200);
      ctx.stroke();
    }

    // Label B: Amber slow
    fillRoundRect(ctx, 315, 258, 124, 28, 6, '#FFFBEB', '#D97706', 1.2);
    ctx.fillStyle = '#B45309';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.fillText('● 路线B：缓行 18分', 377, 272);

    // Label C: Optimal Emerald
    const cScale = t >= 11.8 ? 1 + Math.sin(t * 5) * 0.03 : 1;
    ctx.save();
    ctx.translate(415, 396);
    ctx.scale(cScale, cScale);
    fillRoundRect(ctx, -78, -17, 156, 34, 8, '#059669', '#FFFFFF', 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText('★ 最优绿线：畅通 9分钟', 0, 0);
    ctx.restore();

    ctx.restore();
  }

  // Start point marker (研学出发点)
  fillRoundRect(ctx, 42, 316, 86, 24, 6, '#0F172A');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('出发 · 研学小巴', 85, 328);

  // Right: Shenzhen Universiade Center ("水晶石" faceted dome) + Smart Parking Garage
  // Faceted Crystal Dome Stadium (Top Right)
  ctx.save();
  ctx.translate(790, 146);
  // Stadium outer plaza ring
  ctx.fillStyle = '#DBEAFE';
  ctx.beginPath();
  ctx.ellipse(0, 0, 108, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#93C5FD';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Crystal faceted roof polygons
  const facets: Array<[number[], string]> = [
    [[-82, 4, -42, -32, 0, -18, -32, 18], '#E0F2FE'],
    [[-42, -32, 18, -36, 0, -18], '#BAE6FD'],
    [[18, -36, 78, -8, 36, 12, 0, -18], '#7DD3FC'],
    [[-32, 18, 0, -18, 36, 12, 8, 32], '#38BDF8'],
    [[36, 12, 78, -8, 62, 24, 8, 32], '#0284C7'],
    [[-82, 4, -32, 18, 8, 32, -52, 28], '#93C5FD'],
  ];
  facets.forEach(([pts, col]) => {
    ctx.fillStyle = col;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) {
      ctx.lineTo(pts[i], pts[i + 1]);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });
  fillRoundRect(ctx, -64, 34, 128, 22, 5, '#0F172A');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('深圳大运中心场馆', 0, 45);
  ctx.restore();

  // Smart Parking Lot (Bottom Right)
  const pkX = 668;
  const pkY = 224;
  const pkW = 248;
  const pkH = 224;
  drawSoftShadowCard(ctx, pkX, pkY, pkW, pkH, 12, '#334155', '#1E293B');

  const busParkedInB06 = t >= 20.1;

  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('P 大运中心智慧停车场', pkX + 14, pkY + 22);
  ctx.fillStyle = '#4ADE80';
  ctx.font = `700 11.5px ${MONO_FAMILY}`;
  ctx.textAlign = 'right';
  ctx.fillText(busParkedInB06 ? '余位: 1' : '余位: 2', pkX + pkW - 14, pkY + 22);

  // 8 Parking bays (2 rows of 4)
  const bays = [
    { id: 'B01', occupied: true },
    { id: 'B02', occupied: true },
    { id: 'B03', occupied: true },
    { id: 'B04', occupied: true },
    { id: 'B05', occupied: true },
    { id: 'B06', occupied: false, target: true },
    { id: 'B07', occupied: true },
    { id: 'B08', occupied: false, target: false },
  ];

  bays.forEach((bay, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const bx = pkX + 14 + col * 56;
    const by = pkY + 42 + row * 98;
    const bw = 48;
    const bh = 68;

    const isTarget = bay.target;
    const isNowOccupied = bay.occupied || (isTarget && busParkedInB06);
    const bayBg = isNowOccupied
      ? '#475569'
      : isTarget && p4 > 0
        ? `rgba(16, 185, 129, ${0.35 + Math.sin(t * 7) * 0.16})`
        : 'rgba(16, 185, 129, 0.2)';
    const bayBorder = isNowOccupied ? '#94A3B8' : '#34D399';
    fillRoundRect(ctx, bx, by, bw, bh, 5, bayBg, bayBorder, isTarget && p4 > 0 && !busParkedInB06 ? 2.5 : 1.2);

    // Bay ID & LED dot
    ctx.fillStyle = isNowOccupied ? '#CBD5E1' : '#A7F3D0';
    ctx.font = `700 10px ${MONO_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(bay.id, bx + bw / 2, by + 13);

    // Overhead sensor LED (turns red automatically when bus occupies B06!)
    ctx.fillStyle = isNowOccupied ? '#EF4444' : '#22C55E';
    ctx.beginPath();
    ctx.arc(bx + bw / 2, by + bh - 8, 3.5, 0, Math.PI * 2);
    ctx.fill();

    if (bay.occupied) {
      drawTopDownVehicle(ctx, bx + bw / 2, by + 37, Math.PI / 2, 'car', idx % 2 === 0 ? '#94A3B8' : '#64748B');
    } else if (!isTarget || !busParkedInB06) {
      ctx.fillStyle = '#ECFDF5';
      ctx.font = `700 11px ${FONT_FAMILY}`;
      ctx.fillText('空位', bx + bw / 2, by + 38);
    }
  });

  // Cloud "智慧大脑" Hub (Top Left) + Live Sensor Pulses in Phase 1-2
  const cloudX = 112;
  const cloudY = 128;
  drawSoftShadowCard(ctx, 42, 86, 212, 92, 14, '#FFFFFF', '#0284C7');
  ctx.fillStyle = '#0369A1';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('云端 · 路径规划智慧大脑', 58, 108);
  ctx.fillStyle = '#475569';
  ctx.font = `500 11px ${FONT_FAMILY}`;
  if (t < 5.5) {
    ctx.fillText('● 接收路况雷达与空位传感器信号', 58, 130);
    ctx.fillText('● 过滤无关数据（如车身颜色）', 58, 150);
  } else if (t < 11.5) {
    ctx.fillStyle = '#059669';
    ctx.fillText('● 正在对比 3 条道路通行时间...', 58, 130);
    ctx.fillText('● 锁定停车场绿色空车位 B06', 58, 150);
  } else {
    ctx.fillStyle = '#047857';
    ctx.fillText('✓ 输出最优绿线：预计 9 分钟', 58, 130);
    ctx.fillText('✓ 实时引导泊入空位 B06', 58, 150);
  }

  // Animated sensor telemetry rings flying to Cloud Brain in Phase 1
  if (p1 > 0 && t < 6.8) {
    const pulse = (t * 1.4) % 1;
    const sensorPts: Array<[number, number]> = [
      [300, 150],
      [410, 395],
      [760, 360],
    ];
    sensorPts.forEach(([sx, sy]) => {
      // Radar ripple
      ctx.strokeStyle = `rgba(2, 132, 199, ${1 - pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 6 + pulse * 22, 0, Math.PI * 2);
      ctx.stroke();
      // Signal packet traveling to cloud
      const px = lerp(sx, cloudX + 100, pulse);
      const py = lerp(sy, cloudY + 20, pulse);
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Longgang Study Minibus driving smoothly along Route C into Parking Bay B06
  if (t < 11.8) {
    drawTopDownVehicle(ctx, startPt[0], startPt[1], -0.1, 'bus', '#0284C7');
  } else if (t < 17.2) {
    const driveProg = easeInOutCubic(segmentProgress(t, 11.8, 17.2));
    const busPos = sampleQuadBezier(startPt, ctrlC, endPt, driveProg);
    drawTopDownVehicle(ctx, busPos.x, busPos.y, busPos.angle, 'bus', '#0284C7');
  } else {
    // Parking smoothly into B06 (center: pkX + 14 + 56 + 24 = 762, pkY + 42 + 98 + 34 = 398)
    const parkProg = easeInOutCubic(segmentProgress(t, 17.2, 20.5));
    const bx = lerp(662, 762, parkProg);
    const by = lerp(258, 398, parkProg);
    const angle = lerp(0.25, Math.PI / 2, parkProg);
    drawTopDownVehicle(ctx, bx, by, angle, 'bus', '#0284C7');

    if (parkProg > 0.85) {
      const okPop = easeOutBack(segmentProgress(t, 20.1, 21.2));
      ctx.save();
      ctx.translate(762, 340);
      ctx.scale(okPop, okPop);
      fillRoundRect(ctx, -56, -15, 112, 30, 8, '#059669', '#FFFFFF', 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 12px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✓ 已顺利泊入 B06', 0, 0);
      ctx.restore();
    }
  }

  // Friendly Grade-5 Student Guide observing the smart navigation on bottom-left corner
  drawDetailedCharacter(ctx, {
    x: 78,
    y: 416,
    scale: 0.68,
    time: t,
    facing: 'right',
    mood: t >= 11.5 ? 'happy' : 'curious',
    variant: 'girl',
    waveArm: t >= 19.5,
  });
  fillRoundRect(ctx, 42, 452, 74, 16, 4, '#059669');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 9px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('研学小导游', 79, 460);

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '交通出行算法：输入（起终点+实时路况+车位数据） →  处理（路径规划避开拥堵） →  输出（畅通绿线+空位指引）',
    STAGE_W / 2,
    502
  );
}
