import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawLushTree,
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

export function renderStation6ImageRec(ctx: CanvasRenderingContext2D, t: number): void {
  // Clean urban daylight canvas
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#E0F2FE');
  bg.addColorStop(0.55, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  const p1 = segmentProgress(t, 0, 5.5);
  const p2 = segmentProgress(t, 5.5, 11.5);
  const p3 = segmentProgress(t, 11.5, 17);
  const p4 = segmentProgress(t, 17, 23);

  const phaseLabel =
    t < 5.5
      ? '① 高空巡查镜头采集横岗街区画面'
      : t < 11.5
        ? '② 转为像素矩阵，提取形状·颜色·纹理特征'
        : t < 17
          ? '③ 比对特征库命中目标，自动亮起识别框'
          : '④ 生活中的图像识别：刷脸·车牌·识植物';
  const ipoStage = t < 5.5 ? 'input' : t < 17 ? 'process' : 'output';

  drawSceneHeader(ctx, '第6站 · 横岗街道（图像识别）', phaseLabel, ipoStage, '#0284C7');

  // LEFT LARGE SCENE: Detailed Henggang Street Scene (530x382)
  const stX = 28;
  const stY = 82;
  const stW = 530;
  const stH = 382;
  drawSoftShadowCard(ctx, stX, stY, stW, stH, 14, '#FFFFFF', '#CBD5E1');

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(stX + 2, stY + 2, stW - 4, stH - 4, 12);
  ctx.clip();

  // Street sky + soft daylight clouds
  const streetSky = ctx.createLinearGradient(stX, stY, stX, stY + 220);
  streetSky.addColorStop(0, '#BAE6FD');
  streetSky.addColorStop(1, '#F0F9FF');
  ctx.fillStyle = streetSky;
  ctx.fillRect(stX, stY, stW, 240);
  drawSoftCloud(ctx, stX + 58 + ((t * 4) % 380), stY + 34, 0.7, 0.8);
  drawSoftCloud(ctx, stX + 340 + ((t * 3) % 180), stY + 52, 0.58, 0.72);

  // Shopfront buildings along Henggang street
  fillRoundRect(ctx, stX + 16, stY + 128, 152, 145, 4, '#F8FAFC', '#94A3B8', 1.4);
  fillRoundRect(ctx, stX + 16, stY + 128, 152, 28, 3, '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('横岗眼镜文创街铺', stX + 92, stY + 142);
  // Awning stripes
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#FFFFFF';
    ctx.fillRect(stX + 22 + i * 23, stY + 162, 23, 16);
  }
  fillRoundRect(ctx, stX + 34, stY + 188, 54, 54, 4, '#E0F2FE', '#94A3B8', 1);
  fillRoundRect(ctx, stX + 102, stY + 188, 48, 84, 4, '#CBD5E1', '#64748B', 1);

  fillRoundRect(ctx, stX + 184, stY + 106, 178, 167, 4, '#FEFCE8', '#CBD5E1', 1.4);
  fillRoundRect(ctx, stX + 184, stY + 106, 178, 28, 3, '#0D9488');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('横岗社区党群服务中心', stX + 273, stY + 120);
  // Windows
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      fillRoundRect(ctx, stX + 204 + c * 50, stY + 148 + r * 44, 34, 28, 3, '#BAE6FD', '#64748B', 1);
    }
  }

  // Sidewalk & Road
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(stX, stY + 268, stW, 56);
  ctx.fillStyle = '#475569';
  ctx.fillRect(stX, stY + 324, stW, 60);
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(stX, stY + 354);
  ctx.lineTo(stX + stW, stY + 354);
  ctx.stroke();
  ctx.setLineDash([]);

  // Trees along sidewalk
  drawLushTree(ctx, stX + 412, stY + 248, 0.95);
  drawLushTree(ctx, stX + 492, stY + 252, 0.85);

  // Street trash bin + realistic stray trash bags pile (target object at ~stX + 352, stY + 276)
  const binX = stX + 318;
  const binY = stY + 252;
  fillRoundRect(ctx, binX, binY, 32, 46, 4, '#15803D', '#14532D', 1.4);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 8.5px ${FONT_FAMILY}`;
  ctx.fillText('分类', binX + 16, binY + 24);

  // Piled trash bags next to bin
  const drawTrashBag = (bx: number, by: number, rad: number, col: string) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(bx, by, rad, rad * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Tied top knot
    ctx.beginPath();
    ctx.moveTo(bx - 5, by - rad * 0.72);
    ctx.lineTo(bx, by - rad * 1.15);
    ctx.lineTo(bx + 5, by - rad * 0.72);
    ctx.fill();
  };
  drawTrashBag(stX + 368, stY + 286, 17, '#1E293B');
  drawTrashBag(stX + 392, stY + 290, 15, '#334155');
  drawTrashBag(stX + 378, stY + 272, 13, '#0F172A');
  // Plastic bottle & cardboard box beside bags
  fillRoundRect(ctx, stX + 402, stY + 284, 24, 16, 2, '#D97706', '#92400E', 1.2);

  // Sanitation worker arriving from the right after AI dispatches alert in Phase 3!
  if (t >= 12.6) {
    const walkProg = easeOutCubic(segmentProgress(t, 12.6, 15.8));
    const workerX = lerp(stX + 522, stX + 474, walkProg);
    drawDetailedCharacter(ctx, {
      x: workerX,
      y: stY + 272,
      scale: 0.72,
      time: t,
      facing: 'left',
      mood: 'happy',
      variant: 'sanitation',
      waveArm: walkProg > 0.85,
    });
    fillRoundRect(ctx, workerX - 30, stY + 318, 60, 17, 4, '#EA580C');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 9px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('环卫队员', workerX, stY + 326.5);
  }

  // Patrol drone hovering across street casting translucent scan beam
  const droneX = lerp(stX + 110, stX + 372, easeInOutCubic(segmentProgress(t, 0.4, 5.2)));
  const droneY = stY + 54;
  // Scan light cone
  ctx.save();
  const coneGrad = ctx.createLinearGradient(droneX, droneY + 12, droneX, stY + 305);
  coneGrad.addColorStop(0, 'rgba(14, 165, 233, 0.36)');
  coneGrad.addColorStop(1, 'rgba(14, 165, 233, 0.04)');
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(droneX - 10, droneY + 12);
  ctx.lineTo(droneX - 74, stY + 308);
  ctx.lineTo(droneX + 74, stY + 308);
  ctx.lineTo(droneX + 10, droneY + 12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  drawQuadcopterDrone(ctx, droneX, droneY, 0.9, t, false);

  // Target Bounding Box lock-on in Phase 3+
  if (t >= 11.8) {
    const lockProg = easeOutBack(segmentProgress(t, 11.8, 13.0));
    const bx = stX + 344;
    const by = stY + 250;
    const bw = 92;
    const bh = 62;
    ctx.save();
    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.scale(lockProg, lockProg);
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
    // Label tag on top-left of bounding box so it stays well clear of sanitation worker
    fillRoundRect(ctx, -bw / 2 - 26, -bh / 2 - 25, 122, 22, 4, '#DC2626');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 10px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('命中: 垃圾堆积 97%', -bw / 2 + 35, -bh / 2 - 14);
    ctx.restore();
  }

  // Pixel Matrix Magnification Overlay on street in Phase 2 (scientifically accurate RGB channel values)
  if (t >= 5.5 && t < 17) {
    const matAlpha = easeOutCubic(segmentProgress(t, 5.5, 6.8));
    ctx.save();
    ctx.globalAlpha = matAlpha;
    const mx = stX + 18;
    const my = stY + 18;
    fillRoundRect(ctx, mx, my, 206, 136, 10, 'rgba(15, 23, 42, 0.94)', '#38BDF8', 1.5);
    ctx.fillStyle = '#38BDF8';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('像素数字矩阵（红绿蓝RGB值）', mx + 10, my + 16);

    const gridCols = 4;
    const gridRows = 3;
    const rgbCells: Array<{ col: string; label: string }> = [
      { col: '#1E293B', label: '30,41,59' },
      { col: '#334155', label: '51,65,85' },
      { col: '#0F172A', label: '15,23,42' },
      { col: '#D97706', label: '217,119,6' },
      { col: '#475569', label: '71,85,105' },
      { col: '#92400E', label: '146,64,14' },
    ];
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const px = mx + 11 + c * 46;
        const py = my + 29 + r * 28;
        const item = rgbCells[(r * 2 + c) % rgbCells.length];
        ctx.fillStyle = item.col;
        ctx.fillRect(px, py, 44, 24);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(px, py, 44, 24);
        ctx.fillStyle = '#F1F5F9';
        ctx.font = `600 6.5px ${MONO_FAMILY}`;
        ctx.textAlign = 'center';
        ctx.fillText(item.label, px + 22, py + 13);
      }
    }
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 8.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('每格记录红(R)·绿(G)·蓝(B)三通道数值', mx + 11, my + 123);
    ctx.restore();
  }
  ctx.restore();

  // RIGHT PANEL: Feature Extraction + Feature Library Match + 3 Real-Life Circular Vignettes
  const rX = 578;
  const rY = 82;
  const rW = 356;

  // Top Right Card: Feature Extraction & Library Match
  drawSoftShadowCard(ctx, rX, rY, rW, 184, 14, '#FFFFFF', t >= 5.5 && t < 17 ? '#0284C7' : '#CBD5E1');
  fillRoundRect(ctx, rX + 10, rY + 10, rW - 20, 28, 6, '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('图像识别原理：提取关键特征 → 比对特征库', rX + rW / 2, rY + 24);

  // 3 Extracted Feature Chips (Shape, Color, Texture)
  const feats = [
    { label: '形状轮廓', val: '不规则鼓包', color: '#0284C7', bg: '#E0F2FE' },
    { label: '颜色分布', val: '深灰/黑+纸箱棕', color: '#D97706', bg: '#FEF3C7' },
    { label: '表面纹理', val: '褶皱反光袋面', color: '#0D9488', bg: '#CCFBF1' },
  ];
  feats.forEach((f, idx) => {
    const fProg = easeOutCubic(segmentProgress(t, 6.2 + idx * 1.1, 7.6 + idx * 1.1));
    const fx = rX + 14 + idx * 112;
    const fy = rY + 48;
    ctx.save();
    ctx.globalAlpha = 0.25 + fProg * 0.75;
    fillRoundRect(ctx, fx, fy, 104, 56, 8, f.bg, f.color, 1.3);
    ctx.fillStyle = f.color;
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(f.label, fx + 52, fy + 19);
    ctx.fillStyle = '#334155';
    ctx.font = `600 9.5px ${FONT_FAMILY}`;
    ctx.fillText(f.val, fx + 52, fy + 39);
    ctx.restore();
  });

  // Feature library matching readout
  const matched = t >= 12.2;
  fillRoundRect(
    ctx,
    rX + 14,
    rY + 116,
    rW - 28,
    54,
    8,
    matched ? '#ECFDF5' : '#F8FAFC',
    matched ? '#059669' : '#CBD5E1',
    1.5
  );
  ctx.fillStyle = matched ? '#047857' : '#64748B';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText(
    matched ? '✓ 特征库比对命中：街区垃圾堆积 (97%)' : '等待提取特征后与城市特征库比对...',
    rX + 26,
    rY + 134
  );
  ctx.fillStyle = '#475569';
  ctx.font = `600 10.5px ${FONT_FAMILY}`;
  ctx.fillText(
    matched ? '已自动派单至横岗环卫队员及时清理！' : '特征库含：垃圾/违停/井盖/绿植等类别',
    rX + 26,
    rY + 154
  );

  // Bottom Right Card: 3 Everyday Life Circular Vignettes (Textbook P27!)
  const vY = 282;
  drawSoftShadowCard(ctx, rX, vY, rW, 182, 14, '#FFFFFF', p4 > 0 ? '#059669' : '#CBD5E1');
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('身边的图像识别应用（教材P27）', rX + 14, vY + 22);

  const scenarios = [
    { title: '校园刷脸入校', sub: '识别人脸身份', color: '#0284C7', kind: 'face' as const },
    { title: '车牌识别抬杆', sub: '粤B·886LG', color: '#059669', kind: 'plate' as const },
    { title: '拍照识植物', sub: '勒杜鹃 · 花草', color: '#D97706', kind: 'plant' as const },
  ];

  scenarios.forEach((sc, idx) => {
    const appear = easeOutBack(segmentProgress(t, 17.2 + idx * 1.0, 18.6 + idx * 1.0));
    const cx = rX + 62 + idx * 114;
    const cy = vY + 92;

    ctx.save();
    ctx.globalAlpha = Math.max(0.22, appear);
    ctx.translate(cx, cy);
    ctx.scale(0.85 + appear * 0.15, 0.85 + appear * 0.15);

    // Circular frame
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = sc.color;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    if (sc.kind === 'face') {
      // Mini student face inside scanner bracket
      ctx.fillStyle = '#FCD8B8';
      ctx.beginPath();
      ctx.arc(0, 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(0, -3, 17, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-5, 2, 1.8, 0, Math.PI * 2);
      ctx.arc(5, 2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-20, -20, 40, 40);
    } else if (sc.kind === 'plate') {
      // License plate + raising barrier arm
      fillRoundRect(ctx, -28, -4, 56, 20, 3, '#1D4ED8', '#FFFFFF', 1.2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 8.5px ${MONO_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.fillText('粤B·886LG', 0, 7);
      // Barrier pole lifting up
      ctx.save();
      ctx.translate(-22, -16);
      ctx.rotate(-0.45 * appear);
      fillRoundRect(ctx, 0, -3, 44, 6, 2, '#EF4444');
      ctx.restore();
    } else {
      // Blooming flower (Shenzhen Bougainvillea) + camera corner frame
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(-2, 4, 4, 22);
      const petals = [
        [0, -10],
        [-11, -2],
        [11, -2],
        [-7, 9],
        [7, 9],
      ];
      ctx.fillStyle = '#EC4899';
      petals.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 8.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(sc.title, 0, 56);
    ctx.fillStyle = sc.color;
    ctx.font = `600 9.5px ${FONT_FAMILY}`;
    ctx.fillText(sc.sub, 0, 71);

    ctx.restore();
  });

  // Bottom scientific formula ribbon (includes scientific boundary tip)
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '图像识别原理：采集图像 → 像素矩阵提取特征 → 比对特征库（提示：电子体温计测温度，不属于图像识别哦！）',
    STAGE_W / 2,
    502
  );
}
