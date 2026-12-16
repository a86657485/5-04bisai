import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawFlowArrow,
  drawSceneHeader,
  drawSoftShadowCard,
  fillRoundRect,
  FONT_FAMILY,
  STAGE_H,
  STAGE_W,
} from './drawHelpers';

/**
 * Draws the Longgang Lakeside Pavilion painting progressively from sketch -> underpaint -> maple oil brushstrokes -> final glow.
 */
function drawProgressiveOilPainting(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  paintProgress: number,
  time: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.clip();

  // Base cream canvas paper
  ctx.fillStyle = '#FEFCE8';
  ctx.fillRect(x, y, w, h);

  // Layer 1: Warm Autumn Sky & Lake Underpainting (0.0 -> 0.35)
  const l1 = easeOutCubic(segmentProgress(paintProgress, 0.0, 0.36));
  if (l1 > 0) {
    ctx.save();
    ctx.globalAlpha = l1;
    const skyG = ctx.createLinearGradient(x, y, x, y + h * 0.56);
    skyG.addColorStop(0, '#F59E0B');
    skyG.addColorStop(0.55, '#FDE68A');
    skyG.addColorStop(1, '#FED7AA');
    ctx.fillStyle = skyG;
    ctx.fillRect(x, y, w, h * 0.56);

    // Distant warm hills
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.56);
    ctx.quadraticCurveTo(x + w * 0.28, y + h * 0.34, x + w * 0.58, y + h * 0.52);
    ctx.quadraticCurveTo(x + w * 0.82, y + h * 0.38, x + w, y + h * 0.54);
    ctx.lineTo(x + w, y + h * 0.62);
    ctx.lineTo(x, y + h * 0.62);
    ctx.closePath();
    ctx.fill();

    // Shimmering autumn lake
    const lakeG = ctx.createLinearGradient(x, y + h * 0.56, x, y + h);
    lakeG.addColorStop(0, '#38BDF8');
    lakeG.addColorStop(0.5, '#0284C7');
    lakeG.addColorStop(1, '#1E3A8A');
    ctx.fillStyle = lakeG;
    ctx.fillRect(x, y + h * 0.56, w, h * 0.44);
    ctx.restore();
  }

  // Base Architectural Line Sketch (always visible early, blends into painted pavilion)
  const sketchAlpha = paintProgress < 0.5 ? 1 : lerp(1, 0.25, (paintProgress - 0.5) * 2);
  ctx.save();
  ctx.strokeStyle = `rgba(71, 85, 105, ${sketchAlpha})`;
  ctx.lineWidth = 1.6;
  // Longgang lakeside traditional pavilion silhouette
  const px = x + w * 0.54;
  const py = y + h * 0.48;
  // Upper pagoda roof
  ctx.beginPath();
  ctx.moveTo(px - 36, py - 18);
  ctx.quadraticCurveTo(px, py - 42, px + 36, py - 18);
  ctx.closePath();
  ctx.stroke();
  // Lower roof
  ctx.beginPath();
  ctx.moveTo(px - 44, py - 2);
  ctx.lineTo(px + 44, py - 2);
  ctx.stroke();
  // Pillars
  ctx.strokeRect(px - 26, py - 2, 52, 26);
  // Shore curve
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.56);
  ctx.lineTo(x + w, y + h * 0.56);
  ctx.stroke();
  ctx.restore();

  // Layer 2: Painted Pavilion + Rich Crimson & Golden Maple Trees (0.3 -> 0.72)
  const l2 = easeOutCubic(segmentProgress(paintProgress, 0.28, 0.74));
  if (l2 > 0) {
    ctx.save();
    ctx.globalAlpha = l2;
    const px = x + w * 0.54;
    const py = y + h * 0.48;

    // Terracotta painted pagoda roofs
    ctx.fillStyle = '#9A3412';
    ctx.beginPath();
    ctx.moveTo(px - 38, py - 16);
    ctx.quadraticCurveTo(px, py - 44, px + 38, py - 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.moveTo(px - 46, py);
    ctx.quadraticCurveTo(px, py - 16, px + 46, py);
    ctx.closePath();
    ctx.fill();
    // Red lacquer pillars
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(px - 26, py, 6, 26);
    ctx.fillRect(px + 20, py, 6, 26);
    ctx.fillRect(px - 3, py, 6, 26);
    // Stone terrace
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(px - 42, py + 24, 84, 8);

    // Lush Maple Tree Trunks (Left & Right foreground framing)
    ctx.fillStyle = '#451A03';
    ctx.fillRect(x + 36, y + h * 0.46, 10, 44);
    ctx.fillRect(x + w - 48, y + h * 0.48, 9, 40);

    // Oil brushstroke foliage dabs (Crimson, Burnt Orange, Gold)
    const mapleDabs: Array<[number, number, number, string]> = [
      [x + 28, y + h * 0.36, 24, '#DC2626'],
      [x + 56, y + h * 0.38, 22, '#EA580C'],
      [x + 44, y + h * 0.28, 20, '#EF4444'],
      [x + 74, y + h * 0.44, 18, '#F59E0B'],
      [x + 18, y + h * 0.46, 17, '#B91C1C'],
      [x + w - 44, y + h * 0.38, 23, '#DC2626'],
      [x + w - 22, y + h * 0.44, 19, '#EA580C'],
      [x + w - 62, y + h * 0.44, 17, '#F59E0B'],
    ];
    mapleDabs.forEach(([mx, my, mr, col], idx) => {
      const dabScale = easeOutBack(segmentProgress(l2, idx * 0.06, idx * 0.06 + 0.45));
      if (dabScale <= 0) return;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(mx, my, mr * dabScale, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // Layer 3: Impasto Oil Brushstrokes & Lake Reflections (0.68 -> 1.0)
  const l3 = easeOutCubic(segmentProgress(paintProgress, 0.65, 1.0));
  if (l3 > 0) {
    ctx.save();
    ctx.globalAlpha = l3;
    // Reflections on water
    const streaks = [
      [x + 26, y + h * 0.68, 56, '#F97316'],
      [x + 92, y + h * 0.75, 74, '#FDE047'],
      [x + 48, y + h * 0.84, 64, '#EF4444'],
      [x + 150, y + h * 0.70, 58, '#F59E0B'],
      [x + 168, y + h * 0.82, 52, '#BAE6FD'],
      [x + 86, y + h * 0.90, 80, '#FDBA74'],
    ];
    streaks.forEach(([sx, sy, sw, col], idx) => {
      const shimmer = Math.sin(time * 3 + idx) * 4;
      fillRoundRect(ctx, (sx as number) + shimmer, sy as number, sw as number, 5, 2.5, col as string);
    });

    // Floating falling autumn maple leaves
    for (let i = 0; i < 6; i++) {
      const lx = x + ((i * 47 + time * 18) % w);
      const ly = y + ((i * 33 + time * 14) % (h * 0.85));
      ctx.fillStyle = i % 2 === 0 ? '#EF4444' : '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(lx, ly, 4.5, 2.5, time + i, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}

export function renderStation8Art(ctx: CanvasRenderingContext2D, t: number): void {
  // Warm Dafen Art Museum gallery lighting backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#FFFBEB');
  bg.addColorStop(0.65, '#FAF8F5');
  bg.addColorStop(1, '#E7E5E4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Warm gallery ceiling spotlight cones illuminating left classics & right easel
  [142, 780].forEach((spotX) => {
    const cone = ctx.createLinearGradient(spotX, 66, spotX, 340);
    cone.addColorStop(0, 'rgba(253, 224, 71, 0.22)');
    cone.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(spotX - 24, 66);
    ctx.lineTo(spotX + 24, 66);
    ctx.lineTo(spotX + 128, 340);
    ctx.lineTo(spotX - 128, 340);
    ctx.closePath();
    ctx.fill();
  });

  // Subtle museum gallery wall wainscot
  ctx.fillStyle = '#F5F0E6';
  ctx.fillRect(0, 386, STAGE_W, 92);
  ctx.strokeStyle = '#D6D3D1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.lineTo(STAGE_W, 386);
  ctx.stroke();

  const p1 = segmentProgress(t, 0, 6);
  const p2 = segmentProgress(t, 6, 12);
  const p3 = segmentProgress(t, 12, 18.5);
  const p4 = segmentProgress(t, 18.5, 24);

  const phaseLabel =
    t < 6
      ? '① 规律学习：从海量经典画作吸收构图、笔触与色彩规律'
      : t < 12
        ? '② 创意输入：龙岗风景底图 + “秋枫、油画”提示词'
        : t < 18.5
          ? '③ 算法重绘：按油画规律逐层计算渲染全新画作'
          : '④ 佳作诞生：大芬美术馆专属龙岗秋色油画';
  const ipoStage = t < 6 ? 'process' : t < 12 ? 'input' : t < 18.5 ? 'process' : 'output';

  drawSceneHeader(ctx, '第8站 · 大芬美术馆（艺术创作）', phaseLabel, ipoStage, '#B45309');

  // LEFT ZONE: Classic Masterpieces Gallery Stream -> Golden Particles
  drawSoftShadowCard(ctx, 26, 82, 232, 382, 14, '#FFFFFF', '#D6D3D1');
  fillRoundRect(ctx, 34, 90, 216, 28, 6, '#92400E');
  ctx.fillStyle = '#FEF3C7';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('海量经典画作规律学习库', 142, 104);

  // 3 Miniature framed classic styles
  const classics = [
    { name: '印象派光影', colors: ['#F59E0B', '#38BDF8', '#FDE047'], y: 132 },
    { name: '古典油画肌理', colors: ['#B91C1C', '#D97706', '#451A03'], y: 226 },
    { name: '东方山水构图', colors: ['#0F766E', '#64748B', '#E2E8F0'], y: 320 },
  ];

  classics.forEach((cl, idx) => {
    const cx = 42;
    const cy = cl.y;
    const cw = 200;
    const ch = 80;
    fillRoundRect(ctx, cx, cy, cw, ch, 8, '#FAF8F5', '#D97706', 1.6);

    // Mini artwork thumbnail inside wooden frame
    fillRoundRect(ctx, cx + 10, cy + 10, 74, 60, 4, cl.colors[0]);
    ctx.fillStyle = cl.colors[1];
    ctx.beginPath();
    ctx.arc(cx + 34, cy + 34, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = cl.colors[2];
    ctx.fillRect(cx + 14, cy + 48, 66, 18);

    // Style name & extracted law
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(cl.name, cx + 94, cy + 28);
    ctx.fillStyle = '#78716C';
    ctx.font = `600 10.5px ${FONT_FAMILY}`;
    ctx.fillText(idx === 0 ? '学习色彩冷暖规律' : idx === 1 ? '学习厚涂笔触质感' : '学习层次构图比例', cx + 94, cy + 50);

    // Golden brushstroke particles streaming into Center Algorithm Brain during Phase 1-3
    if (t >= 0.4 && t <= 18.5) {
      for (let k = 0; k < 4; k++) {
        const prog = ((t * 0.55 + idx * 0.28 + k * 0.24) % 1);
        const px = lerp(cx + cw, 314, easeInOutCubic(prog));
        const py = lerp(cy + 40, 212, easeInOutCubic(prog)) + Math.sin(prog * Math.PI * 2) * 12;
        ctx.fillStyle = k % 2 === 0 ? '#F59E0B' : cl.colors[0];
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  // Myth-buster mini footer inside left card
  ctx.fillStyle = '#B45309';
  ctx.font = `700 10.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('学习规律，而非复制粘贴旧画！', 142, 434);

  // CENTER ZONE: Generative Algorithm Brain + Input Prompt Panel
  const midX = 310;
  const midW = 250;

  // Top Center: Generative Algorithm Brain
  drawSoftShadowCard(ctx, midX, 82, midW, 186, 14, '#0F172A', t >= 12 && t < 18.5 ? '#F59E0B' : '#475569');
  ctx.fillStyle = '#FBBF24';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('艺术生成算法大脑', midX + midW / 2, 106);

  // Animated neural brush rings inside brain
  const bx = midX + midW / 2;
  const by = 174;
  for (let ring = 0; ring < 3; ring++) {
    ctx.strokeStyle = ring === 0 ? '#F59E0B' : ring === 1 ? '#38BDF8' : '#FB7185';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(bx, by, 30 + ring * 14, t * (ring % 2 === 0 ? 1.6 : -1.2), t * (ring % 2 === 0 ? 1.6 : -1.2) + Math.PI * 1.35);
    ctx.stroke();
  }
  ctx.fillStyle = '#FEF3C7';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.fillText(t < 6 ? '规律学习中' : t < 12 ? '等待创意输入' : t < 18.5 ? '逐层计算绘制' : '绘制完成 ✓', bx, by);

  // Learned laws indicators
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 10px ${FONT_FAMILY}`;
  ctx.fillText('构图比例 · 油画笔触 · 色彩规律', bx, 246);

  // Bottom Center: User Input Panel (Base Sketch + Style Prompts) — lights up in Phase 2!
  const inY = 284;
  const inActive = t >= 6;
  ctx.save();
  ctx.globalAlpha = inActive ? 1 : 0.4;
  drawSoftShadowCard(ctx, midX, inY, midW, 180, 14, '#FFFFFF', inActive && t < 12 ? '#0284C7' : '#CBD5E1');
  fillRoundRect(ctx, midX + 10, inY + 10, midW - 20, 26, 6, '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('输入 (Input)：底图 + 提示词', midX + midW / 2, inY + 23);

  // Mini sketch preview
  fillRoundRect(ctx, midX + 16, inY + 48, 96, 72, 6, '#F8FAFC', '#64748B', 1.2);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(midX + 34, inY + 86);
  ctx.quadraticCurveTo(midX + 64, inY + 62, midX + 94, inY + 86);
  ctx.stroke();
  ctx.strokeRect(midX + 44, inY + 86, 40, 18);
  ctx.fillStyle = '#475569';
  ctx.font = `600 9.5px ${FONT_FAMILY}`;
  ctx.fillText('龙岗风景底图', midX + 64, inY + 112);

  // Prompt chips
  const promptPop = easeOutBack(segmentProgress(t, 7.2, 8.8));
  ctx.save();
  ctx.translate(midX + 178, inY + 68);
  ctx.scale(promptPop, promptPop);
  fillRoundRect(ctx, -56, -15, 112, 30, 7, '#FEF2F2', '#DC2626', 1.4);
  ctx.fillStyle = '#B91C1C';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.fillText('季节：秋枫', 0, 0);
  ctx.restore();

  const stylePop = easeOutBack(segmentProgress(t, 8.6, 10.2));
  ctx.save();
  ctx.translate(midX + 178, inY + 106);
  ctx.scale(stylePop, stylePop);
  fillRoundRect(ctx, -56, -15, 112, 30, 7, '#FFFBEB', '#D97706', 1.4);
  ctx.fillStyle = '#B45309';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.fillText('风格：油画', 0, 0);
  ctx.restore();

  ctx.fillStyle = '#0369A1';
  ctx.font = `600 10.5px ${FONT_FAMILY}`;
  ctx.fillText('底图与提示词送入生成算法 →', midX + midW / 2, inY + 152);
  ctx.restore();

  // Arrow Center -> Easel
  drawFlowArrow(ctx, 562, 224, 608, 224, '#D97706', easeOutCubic(segmentProgress(t, 11.5, 12.6)), true, t);

  // RIGHT ZONE: Wooden Artist Easel + Young Student Artist at Dafen Art Museum!
  const easelX = 612;
  const easelY = 82;
  const easelW = 322;
  const easelH = 382;
  drawSoftShadowCard(ctx, easelX, easelY, easelW, easelH, 14, '#FFFFFF', p4 > 0 ? '#D97706' : '#CBD5E1');

  // Wooden Easel Legs behind frame (centered at easelCenter = easelX + 192 to leave crisp room for young artist)
  const easelCenter = easelX + 192;
  ctx.strokeStyle = '#92400E';
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(easelCenter, easelY + 18);
  ctx.lineTo(easelCenter - 70, easelY + 366);
  ctx.moveTo(easelCenter, easelY + 18);
  ctx.lineTo(easelCenter + 70, easelY + 366);
  ctx.stroke();

  // Wooden shelf bar of easel
  fillRoundRect(ctx, easelX + 70, easelY + 308, easelW - 86, 13, 4, '#B45309', '#78350F', 1.4);

  // Golden gallery picture frame
  const fX = easelX + 79;
  const fY = easelY + 40;
  const fW = easelW - 102;
  const fH = 256;
  fillRoundRect(ctx, fX - 8, fY - 8, fW + 16, fH + 16, 10, '#D97706', '#92400E', 2);
  fillRoundRect(ctx, fX - 3, fY - 3, fW + 6, fH + 6, 7, '#FDE68A');

  // Progressive Oil Painting — completes cleanly at 18.4s right before Phase 4 celebration starts at 18.5s!
  const paintProg = t < 12 ? 0 : segmentProgress(t, 12, 18.4);
  drawProgressiveOilPainting(ctx, fX, fY, fW, fH, paintProg, t);

  // Animated virtual paintbrush sweeping during Phase 3 (12..18.4s)
  if (t >= 12 && t < 18.4) {
    const brushX = fX + 35 + ((t * 120) % (fW - 70));
    const brushY = fY + 40 + ((Math.sin(t * 3.5) * 0.5 + 0.5) * (fH - 80));
    ctx.save();
    ctx.translate(brushX, brushY);
    ctx.rotate(-0.65);
    // Brush handle
    fillRoundRect(ctx, 0, -4, 48, 8, 4, '#78350F');
    // Metal ferrule
    fillRoundRect(ctx, -10, -4.5, 12, 9, 1, '#CBD5E1');
    // Bristle tip with paint
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(-24, 0);
    ctx.lineTo(-10, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Subtle golden gallery celebration sparkles in Phase 4 (t >= 18.5s)
  if (t >= 18.5) {
    const spPts: Array<[number, number]> = [
      [fX - 4, fY - 6],
      [fX + fW + 4, fY + 12],
      [fX + fW - 14, fY + fH - 12],
      [fX + 18, fY + 14],
    ];
    spPts.forEach(([sx, sy], idx) => {
      const pulse = 0.5 + 0.5 * Math.sin(t * 5 + idx * 1.4);
      const r = 4 + pulse * 3;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = '#F59E0B';
      ctx.globalAlpha = 0.65 + pulse * 0.35;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.35, -r * 0.35);
      ctx.lineTo(r, 0);
      ctx.lineTo(r * 0.35, r * 0.35);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.35, r * 0.35);
      ctx.lineTo(-r, 0);
      ctx.lineTo(-r * 0.35, -r * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  // Cheerful Young Artist Student standing beside easel with beret & paint apron
  drawDetailedCharacter(ctx, {
    x: easelX + 34,
    y: easelY + 308,
    scale: 0.71,
    time: t,
    facing: 'right',
    mood: t >= 18.5 ? 'amazed' : t >= 12 ? 'happy' : 'curious',
    variant: 'artist',
    waveArm: t >= 18.5,
  });

  // Gallery Nameplate below painting (offset cleanly right of the young artist)
  fillRoundRect(
    ctx,
    easelX + 78,
    easelY + 334,
    easelW - 94,
    32,
    6,
    p4 > 0 ? '#FEF3C7' : '#F8FAFC',
    p4 > 0 ? '#D97706' : '#CBD5E1',
    1.3
  );
  ctx.fillStyle = p4 > 0 ? '#92400E' : '#64748B';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    t < 12 ? '等待生成画作...' : t < 18.5 ? `油画渲染中 · ${Math.round(paintProg * 100)}%` : '《龙岗秋色油画》· 激发创意灵感',
    easelX + 78 + (easelW - 94) / 2,
    easelY + 350
  );

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '艺术创作算法：输入（风景底图+季节风格提示词） →  处理（按海量画作笔触色彩规律重绘） →  输出（专属艺术作品）',
    STAGE_W / 2,
    502
  );
}
