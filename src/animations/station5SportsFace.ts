import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawFlowArrow,
  drawFlyingBird,
  drawLushTree,
  drawSceneHeader,
  drawSoftCloud,
  drawSoftShadowCard,
  fillRoundRect,
  FONT_FAMILY,
  MONO_FAMILY,
  STAGE_H,
  STAGE_W,
} from './drawHelpers';

function drawAnimatedRunner(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, running: boolean): void {
  const stride = running ? Math.sin(time * 11) : 0;
  const bob = running ? Math.abs(Math.cos(time * 11)) * 4 : 0;

  ctx.save();
  ctx.translate(x, y - bob);

  // Ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 44 + bob, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Back leg
  ctx.save();
  ctx.translate(0, 14);
  ctx.rotate(-stride * 0.65);
  fillRoundRect(ctx, -4, 0, 8, 24, 4, '#1E293B');
  fillRoundRect(ctx, -3, 21, 13, 6, 3, '#0EA5E9');
  ctx.restore();

  // Front leg
  ctx.save();
  ctx.translate(0, 14);
  ctx.rotate(stride * 0.65);
  fillRoundRect(ctx, -4, 0, 8, 24, 4, '#334155');
  fillRoundRect(ctx, -3, 21, 13, 6, 3, '#38BDF8');
  ctx.restore();

  // Back arm
  ctx.save();
  ctx.translate(0, -6);
  ctx.rotate(stride * 0.65);
  fillRoundRect(ctx, -3.5, 0, 7, 18, 3.5, '#FCD8B8');
  ctx.restore();

  // Athletic jersey
  fillRoundRect(ctx, -11, -12, 22, 28, 7, '#0D9488', '#0F766E', 1.2);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 8px ${MONO_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('05', 0, 4);

  // Front arm
  ctx.save();
  ctx.translate(2, -6);
  ctx.rotate(-stride * 0.65);
  fillRoundRect(ctx, -3.5, 0, 7, 18, 3.5, '#FCD8B8');
  ctx.restore();

  // Head + sporty headband
  ctx.fillStyle = '#FCD8B8';
  ctx.beginPath();
  ctx.arc(2, -24, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(1, -27, 13.5, Math.PI, Math.PI * 2);
  ctx.fill();
  // Headband
  fillRoundRect(ctx, -11, -31, 26, 4.5, 2, '#F59E0B');
  // Eye & smile
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(8, -23, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(8, -19, 3.5, 0.2, Math.PI * 0.75);
  ctx.stroke();

  ctx.restore();
}

export function renderStation5SportsFace(ctx: CanvasRenderingContext2D, t: number): void {
  // Scenic Anliang Wetland Park sky, hills, lake, and red running boardwalk
  const sky = ctx.createLinearGradient(0, 0, 0, 290);
  sky.addColorStop(0, '#E0F2FE');
  sky.addColorStop(1, '#F0FDF4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Distant Yuanshan green hills
  ctx.fillStyle = '#BBF7D0';
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(220, 150, 460, 235);
  ctx.quadraticCurveTo(720, 145, STAGE_W, 240);
  ctx.lineTo(STAGE_W, 330);
  ctx.lineTo(0, 330);
  ctx.closePath();
  ctx.fill();

  // Soft wetland clouds & graceful flying white egrets
  drawSoftCloud(ctx, 290 + ((t * 4) % 520), 210, 0.72, 0.75);
  drawFlyingBird(ctx, (310 + t * 24) % STAGE_W, 224 + Math.sin(t * 2) * 6, t, 0.9);
  drawFlyingBird(ctx, (356 + t * 21) % STAGE_W, 238 + Math.cos(t * 2.2) * 5, t + 0.5, 0.72);

  // Shimmering Wetland Lake
  const lake = ctx.createLinearGradient(0, 250, 0, 350);
  lake.addColorStop(0, '#7DD3FC');
  lake.addColorStop(1, '#BAE6FD');
  ctx.fillStyle = lake;
  ctx.fillRect(0, 262, STAGE_W, 92);

  // Water ripples
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const rx = (110 + i * 155 + t * 14) % STAGE_W;
    ctx.beginPath();
    ctx.moveTo(rx, 286 + (i % 3) * 18);
    ctx.lineTo(rx + 46, 286 + (i % 3) * 18);
    ctx.stroke();
  }

  // Park lush trees
  drawLushTree(ctx, 72, 260, 0.85, '#15803D', '#4ADE80');
  drawLushTree(ctx, 215, 256, 0.72, '#16A34A', '#86EFAC');
  drawLushTree(ctx, 745, 256, 0.78, '#15803D', '#4ADE80');
  drawLushTree(ctx, 888, 258, 0.9, '#16A34A', '#86EFAC');

  // Red rubberized smart trail track across bottom
  fillRoundRect(ctx, 0, 352, STAGE_W, 118, 0, '#E11D48');
  fillRoundRect(ctx, 0, 352, STAGE_W, 12, 0, '#CBD5E1');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(0, 412);
  ctx.lineTo(STAGE_W, 412);
  ctx.stroke();
  ctx.setLineDash([]);

  const p1 = segmentProgress(t, 0, 6.5);
  const p2 = segmentProgress(t, 6.5, 13);
  const p3 = segmentProgress(t, 13, 19);
  const p4 = segmentProgress(t, 19, 25);

  const phaseLabel =
    t < 6.5
      ? '步骤①：采集人脸图像（或视频）数据'
      : t < 13
        ? '步骤②：计算抽取人脸特征数据模型'
        : t < 19
          ? '步骤③：与特征库比对并验证身份'
          : '步骤④：起终点时间差计算运动时长';
  const ipoStage = t < 6.5 ? 'input' : t < 19 ? 'process' : 'output';

  drawSceneHeader(ctx, '第5站 · 安良湿地公园（体育+人脸）', phaseLabel, ipoStage, '#0D9488');

  // Start Smart Check-in Pillar (Left)
  const drawPillar = (px: number, label: string, clockText: string, active: boolean) => {
    fillRoundRect(ctx, px - 18, 304, 36, 98, 7, '#1E293B', '#0F172A', 1.5);
    fillRoundRect(ctx, px - 13, 312, 26, 36, 4, active ? '#0EA5E9' : '#334155');
    // Camera lens
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(px, 322, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = active ? '#4ADE80' : '#94A3B8';
    ctx.beginPath();
    ctx.arc(px, 322, 2, 0, Math.PI * 2);
    ctx.fill();
    // Pillar tag
    fillRoundRect(ctx, px - 42, 276, 84, 24, 6, active ? '#0D9488' : '#334155');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px, 288);
    // Clock badge
    fillRoundRect(ctx, px - 40, 428, 80, 22, 5, '#FFFFFF', '#0D9488', 1.2);
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 10.5px ${MONO_FAMILY}`;
    ctx.fillText(clockText, px, 439);
  };

  const arrivedAtFinish = t >= 21.2;

  drawPillar(150, '起点打卡柱', '08:15:00', t >= 1.2);
  drawPillar(810, '终点打卡柱', arrivedAtFinish ? '08:33:20' : '--:--:--', arrivedAtFinish);

  // Cheering classmate waving beside the finish pillar
  drawDetailedCharacter(ctx, {
    x: 882,
    y: 374,
    scale: 0.72,
    time: t,
    facing: 'left',
    mood: arrivedAtFinish ? 'amazed' : 'happy',
    variant: 'girl',
    waveArm: arrivedAtFinish,
  });

  // Runner moving along track (strictly reaches finish pillar right at 21.2s when clock updates!)
  let runnerX = 90;
  let isRunning = false;
  if (t < 2.6) {
    runnerX = lerp(65, 186, easeOutCubic(segmentProgress(t, 0, 2.6)));
    isRunning = true;
  } else if (t < 19.0) {
    runnerX = 186;
    isRunning = false;
  } else if (t < 21.2) {
    runnerX = lerp(186, 770, easeInOutCubic(segmentProgress(t, 19.0, 21.2)));
    isRunning = true;
  } else {
    runnerX = 770;
    isRunning = false;
  }
  drawAnimatedRunner(ctx, runnerX, 376, t, isRunning);

  // Camera cone during capture (Phase 1)
  if (t >= 2.2 && t <= 7.0) {
    ctx.save();
    ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
    ctx.beginPath();
    ctx.moveTo(156, 322);
    ctx.lineTo(205, 336);
    ctx.lineTo(205, 372);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // CENTER TOP: Textbook P28 Three-Step Face Recognition Pipeline Cards!
  const cardY = 82;
  const cardH = 176;
  const cardW = 266;

  // --- Card 1: ① 采集人脸图像数据 ---
  const c1X = 36;
  const c1Active = t >= 1.5;
  drawSoftShadowCard(ctx, c1X, cardY, cardW, cardH, 12, '#FFFFFF', c1Active && t < 6.5 ? '#0284C7' : '#CBD5E1');
  fillRoundRect(ctx, c1X + 8, cardY + 8, cardW - 16, 28, 6, c1Active ? '#0284C7' : '#94A3B8');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('① 采集人脸图像数据', c1X + cardW / 2, cardY + 22);

  // Portrait viewfinder inside Card 1
  const drawFacePortrait = (fx: number, fy: number, withMesh: boolean, meshProg: number) => {
    fillRoundRect(ctx, fx - 54, fy - 46, 108, 92, 10, '#F1F5F9', '#CBD5E1', 1);
    // Face silhouette
    ctx.fillStyle = '#FCD8B8';
    ctx.beginPath();
    ctx.ellipse(fx, fy + 2, 28, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hair
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(fx, fy - 6, 30, Math.PI * 1.05, Math.PI * 1.95);
    ctx.closePath();
    ctx.fill();
    // Headband
    fillRoundRect(ctx, fx - 27, fy - 24, 54, 6, 3, '#F59E0B');
    // Eyes, nose, mouth
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(fx - 10, fy - 2, 2.8, 0, Math.PI * 2);
    ctx.arc(fx + 10, fy - 2, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9A3412';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 1);
    ctx.lineTo(fx - 2, fy + 10);
    ctx.lineTo(fx + 2, fy + 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx, fy + 15, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Camera corner brackets
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2.4;
    const bx = 40;
    const by = 38;
    const L = 12;
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(fx + sx * bx, fy + sy * (by - L));
      ctx.lineTo(fx + sx * bx, fy + sy * by);
      ctx.lineTo(fx + sx * (bx - L), fy + sy * by);
      ctx.stroke();
    });

    // Biometric blue feature mesh (Step 2)
    if (withMesh && meshProg > 0) {
      const pts: Array<[number, number]> = [
        [fx - 14, fy - 10],
        [fx + 14, fy - 10],
        [fx - 10, fy - 2],
        [fx + 10, fy - 2],
        [fx, fy + 8],
        [fx - 16, fy + 12],
        [fx + 16, fy + 12],
        [fx - 8, fy + 20],
        [fx + 8, fy + 20],
        [fx, fy + 30],
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [2, 4],
        [3, 4],
        [2, 5],
        [3, 6],
        [4, 7],
        [4, 8],
        [5, 7],
        [6, 8],
        [7, 8],
        [7, 9],
        [8, 9],
      ];
      ctx.save();
      ctx.globalAlpha = meshProg;
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.4;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.stroke();
      });
      pts.forEach(([px, py]) => {
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0369A1';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.restore();
    }
  };

  if (c1Active) {
    drawFacePortrait(c1X + 94, cardY + 102, false, 0);
    // Capture scan line moving vertically
    if (t < 6.5) {
      const scanY = cardY + 62 + ((t * 54) % 82);
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(c1X + 44, scanY);
      ctx.lineTo(c1X + 144, scanY);
      ctx.stroke();
    }
    ctx.fillStyle = '#334155';
    ctx.font = `600 11px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('高清镜头框住', c1X + 160, cardY + 86);
    ctx.fillText('跑者正面图像', c1X + 160, cardY + 104);
    ctx.fillStyle = '#0284C7';
    ctx.font = `700 11px ${MONO_FAMILY}`;
    ctx.fillText('1080P 捕获✓', c1X + 160, cardY + 130);
  }

  // Arrow 1 -> 2
  drawFlowArrow(ctx, c1X + cardW + 4, cardY + 96, c1X + cardW + 38, cardY + 96, '#0D9488', easeOutCubic(segmentProgress(t, 6.2, 7.2)), true, t);

  // --- Card 2: ② 抽取人脸特征数据模型 ---
  const c2X = 346;
  const c2Active = t >= 6.5;
  ctx.save();
  ctx.globalAlpha = c2Active ? 1 : 0.38;
  drawSoftShadowCard(ctx, c2X, cardY, cardW, cardH, 12, '#FFFFFF', c2Active && t < 13 ? '#0D9488' : '#CBD5E1');
  fillRoundRect(ctx, c2X + 8, cardY + 8, cardW - 16, 28, 6, c2Active ? '#0D9488' : '#94A3B8');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('② 抽取人脸特征数据模型', c2X + cardW / 2, cardY + 22);

  drawFacePortrait(c2X + 76, cardY + 102, true, easeOutCubic(segmentProgress(t, 6.8, 9.5)));

  // Extracted feature vector readout on right side of Card 2
  fillRoundRect(ctx, c2X + 140, cardY + 54, 114, 96, 8, '#0F172A');
  ctx.fillStyle = '#5EEAD4';
  ctx.font = `700 10.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('特征数值模型', c2X + 150, cardY + 72);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = `600 9.5px ${MONO_FAMILY}`;
  ctx.fillText('眼距: 0.428', c2X + 150, cardY + 92);
  ctx.fillText('鼻梁: 0.615', c2X + 150, cardY + 108);
  ctx.fillText('轮廓: 0.892', c2X + 150, cardY + 124);
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('VEC[128维]', c2X + 150, cardY + 140);
  ctx.restore();

  // Arrow 2 -> 3
  drawFlowArrow(ctx, c2X + cardW + 4, cardY + 96, c2X + cardW + 38, cardY + 96, '#0D9488', easeOutCubic(segmentProgress(t, 12.6, 13.6)), true, t);

  // --- Card 3: ③ 与特征库比对验证身份 ---
  const c3X = 656;
  const c3Active = t >= 13.0;
  ctx.save();
  ctx.globalAlpha = c3Active ? 1 : 0.38;
  drawSoftShadowCard(ctx, c3X, cardY, cardW, cardH, 12, '#FFFFFF', c3Active && t < 19 ? '#059669' : '#CBD5E1');
  fillRoundRect(ctx, c3X + 8, cardY + 8, cardW - 16, 28, 6, c3Active ? '#059669' : '#94A3B8');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('③ 与特征库比对验证身份', c3X + cardW / 2, cardY + 22);

  // Feature database candidate rows
  const profiles = [
    { name: '陈思远', sim: '34%', match: false },
    { name: '林小明（本人）', sim: '99.4%', match: true },
    { name: '周雨桐', sim: '28%', match: false },
  ];
  const scanIdx = Math.floor(segmentProgress(t, 13.2, 15.6) * 3);
  profiles.forEach((prof, idx) => {
    const py = cardY + 48 + idx * 36;
    const isFound = t >= 15.8 && prof.match;
    const isScanning = t >= 13.2 && t < 15.8 && scanIdx === idx;
    fillRoundRect(
      ctx,
      c3X + 14,
      py,
      cardW - 28,
      30,
      6,
      isFound ? '#DCFCE7' : isScanning ? '#E0F2FE' : '#F8FAFC',
      isFound ? '#059669' : isScanning ? '#0284C7' : '#E2E8F0',
      isFound ? 2 : 1
    );
    ctx.fillStyle = isFound ? '#065F46' : '#334155';
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(prof.name, c3X + 24, py + 15);
    ctx.fillStyle = isFound ? '#059669' : '#64748B';
    ctx.font = `700 11px ${MONO_FAMILY}`;
    ctx.textAlign = 'right';
    ctx.fillText(isFound ? `✓ ${prof.sim}` : prof.sim, c3X + cardW - 22, py + 15);
  });

  if (t >= 16.0) {
    fillRoundRect(ctx, c3X + 14, cardY + 154, cardW - 28, 18, 4, '#059669');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('绿灯亮起 · 身份验证通过！', c3X + cardW / 2, cardY + 163);
  }
  ctx.restore();

  // Phase 4: Time-Difference Sports Calculation Card pops in right after finish pillar clocks 08:33:20
  if (t >= 21.3) {
    const pop = easeOutBack(segmentProgress(t, 21.3, 22.4));
    ctx.save();
    ctx.translate(STAGE_W / 2, 336);
    ctx.scale(pop, pop);
    drawSoftShadowCard(ctx, -206, -54, 412, 108, 14, '#FFFFFF', '#0D9488');
    fillRoundRect(ctx, -196, -44, 392, 26, 6, '#0D9488');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('时间差计算算法 · 自动记录运动成绩', 0, -31);

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 18px ${MONO_FAMILY}`;
    ctx.fillText('08:33:20  −  08:15:00  =  18分20秒', 0, 8);

    ctx.fillStyle = '#0F766E';
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillText('林小明 · 湿地步道 2.4 公里 · 无需手环自动记录！', 0, 34);
    ctx.restore();
  }

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '教材P28人脸识别三步：①采集人脸图像 → ②抽取特征数据模型 → ③与特征库比对验证  +  时间差计时',
    STAGE_W / 2,
    502
  );
}
