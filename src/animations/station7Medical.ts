import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
  drawFlowArrow,
  drawPottedPlant,
  drawSceneHeader,
  drawSoftShadowCard,
  drawSpeechBubble,
  fillRoundRect,
  FONT_FAMILY,
  MONO_FAMILY,
  STAGE_H,
  STAGE_W,
} from './drawHelpers';

function drawRealisticThoracicCT(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  showLesionHighlight: boolean,
  time: number,
  sliceNum: number
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Dark radiographic frame
  fillRoundRect(ctx, -radius - 12, -radius - 14, (radius + 12) * 2, (radius + 14) * 2, 10, '#090D16', '#334155', 1.6);

  // Outer thoracic wall ellipse
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(0, 2, radius * 0.92, radius * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Rib arches (subtle white bone outline)
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 2, radius * 0.84, radius * 0.7, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Standard axial chest CT orientation: image LEFT = Patient Right Lung (R), image RIGHT = Patient Left Lung (L)
  ctx.fillStyle = '#0B1120';
  // Patient Right Lung (on image LEFT)
  ctx.beginPath();
  ctx.ellipse(-radius * 0.36, 0, radius * 0.34, radius * 0.54, 0.14, 0, Math.PI * 2);
  ctx.fill();
  // Patient Left Lung (on image RIGHT, slightly indented by cardiac shadow)
  ctx.beginPath();
  ctx.ellipse(radius * 0.36, 2, radius * 0.32, radius * 0.52, -0.14, 0, Math.PI * 2);
  ctx.fill();

  // Subtle pulmonary vascular branching lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
  ctx.lineWidth = 1.4;
  [
    [-10, -4, -36, -24],
    [-12, 2, -42, 14],
    [-24, -14, -44, -6],
    [10, -4, 36, -22],
    [12, 4, 42, 16],
    [24, -12, 45, -4],
  ].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1 * (radius / 80), y1 * (radius / 80));
    ctx.lineTo(x2 * (radius / 80), y2 * (radius / 80));
    ctx.stroke();
  });

  // Mediastinum / heart shadow (tilts gently toward patient's Left = image RIGHT)
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.ellipse(8 * (radius / 80), -10 * (radius / 80), radius * 0.21, radius * 0.25, -0.18, 0, Math.PI * 2);
  ctx.fill();

  // Spine vertebra (posterior bone)
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.ellipse(0, radius * 0.48, radius * 0.14, radius * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tiny subtle pulmonary nodule on slice 62 in Patient's Right Lung (image LEFT = R)
  const lesionX = -radius * 0.36;
  const lesionY = -radius * 0.14;
  if (sliceNum >= 56 && sliceNum <= 68) {
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.arc(lesionX, lesionY, Math.max(3.2, radius * 0.055), 0, Math.PI * 2);
    ctx.fill();
  }

  // AI Red Highlight Ring & Caliper Crosshair
  if (showLesionHighlight) {
    const pulse = 1 + Math.sin(time * 7) * 0.14;
    ctx.save();
    ctx.translate(lesionX, lesionY);
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, 14 * pulse, 0, Math.PI * 2);
    ctx.stroke();

    // Dashed outer ring
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Callout tag anchored cleanly within dark CT frame
    fillRoundRect(ctx, -36, -46, 116, 22, 5, '#DC2626', '#FFFFFF', 1.2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 10px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('▲ 微小病灶 4.2mm', 22, -35);
    ctx.restore();
  }

  // Radiographic metadata & standard R/L orientation markers (R = left, L = right)
  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 9.5px ${MONO_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText(`CT #${String(sliceNum).padStart(3, '0')}/120`, -radius - 4, -radius - 2);
  ctx.textAlign = 'right';
  ctx.fillText('LUNG-WIN', radius + 4, -radius - 2);

  ctx.fillStyle = '#38BDF8';
  ctx.font = `700 10.5px ${MONO_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('R', -radius - 5, 4);
  ctx.textAlign = 'right';
  ctx.fillText('L', radius + 5, 4);

  ctx.restore();
}

export function renderStation7Medical(ctx: CanvasRenderingContext2D, t: number): void {
  // Clean clinical hospital radiology room backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#F0F9FF');
  bg.addColorStop(0.65, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Subtle medical cross motif in top-left architectural wall
  ctx.fillStyle = 'rgba(220, 38, 38, 0.08)';
  ctx.fillRect(48, 92, 24, 8);
  ctx.fillRect(56, 84, 8, 24);

  const p1 = segmentProgress(t, 0, 5.5);
  const p2 = segmentProgress(t, 5.5, 11.5);
  const p3 = segmentProgress(t, 11.5, 17.5);
  const p4 = segmentProgress(t, 17.5, 23);

  const phaseLabel =
    t < 5.5
      ? '① 海量医学CT切片输入（人工逐张肉眼阅片易疲劳）'
      : t < 11.5
        ? '② 医疗诊断算法高速扫描分析上百张影像'
        : t < 17.5
          ? '③ 自动红圈标出 4.2mm 微小病灶并生成参考单'
          : '④ AI不取代医生 · 辅助医生综合研判精准确诊';
  const ipoStage = t < 5.5 ? 'input' : t < 11.5 ? 'process' : 'output';

  drawSceneHeader(ctx, '第7站 · 龙岗区第三人民医院（医疗诊断）', phaseLabel, ipoStage, '#DC2626');

  // LEFT ZONE: Tall Stack of Medical CT Slices (Input)
  drawSoftShadowCard(ctx, 28, 82, 210, 382, 14, '#FFFFFF', '#CBD5E1');
  fillRoundRect(ctx, 36, 90, 194, 30, 7, '#334155');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('患者胸部CT影像库 (120张)', 133, 105);

  // Isometric stack of film slices
  for (let i = 0; i < 9; i++) {
    const sy = 148 + i * 24;
    const isActiveSlice = t >= 5.5 && t < 12 && Math.floor((t - 5.5) * 3) % 9 === i;
    fillRoundRect(
      ctx,
      54 + (i % 2) * 3,
      sy,
      158,
      20,
      4,
      isActiveSlice ? '#0284C7' : '#0F172A',
      isActiveSlice ? '#38BDF8' : '#475569',
      1.2
    );
    ctx.fillStyle = isActiveSlice ? '#FFFFFF' : '#94A3B8';
    ctx.font = `600 9.5px ${MONO_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CT Slice #${String(i * 12 + 14).padStart(3, '0')}`, 66, sy + 10);
    ctx.fillStyle = isActiveSlice ? '#FEF08A' : '#38BDF8';
    ctx.textAlign = 'right';
    ctx.fillText(isActiveSlice ? '扫描中' : 'DICOM', 202, sy + 10);
  }

  // Note explaining why AI helps
  fillRoundRect(ctx, 42, 378, 182, 74, 8, '#FEF2F2', '#FCA5A5', 1.2);
  ctx.fillStyle = '#B91C1C';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('为什么需要AI好帮手？', 133, 396);
  ctx.fillStyle = '#475569';
  ctx.font = `500 10.5px ${FONT_FAMILY}`;
  ctx.fillText('医生每天要阅片数百张，', 133, 417);
  ctx.fillText('毫米级微小病灶肉眼易漏看', 133, 435);

  // Arrow Input -> AI Scanner
  drawFlowArrow(ctx, 240, 250, 272, 250, '#0284C7', easeOutCubic(segmentProgress(t, 4.8, 5.8)), true, t);

  // CENTER ZONE: AI High-Speed CT Diagnostic Lightbox & Report Generator
  const midX = 276;
  const midY = 82;
  const midW = 336;
  const midH = 382;
  drawSoftShadowCard(ctx, midX, midY, midW, midH, 14, '#FFFFFF', t >= 11.5 ? '#DC2626' : '#0284C7');
  fillRoundRect(ctx, midX + 8, midY + 8, midW - 16, 30, 7, '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('医疗诊断算法 · AI高速影像分析屏', midX + midW / 2, midY + 23);

  // Determine current slice number
  const currentSlice =
    t < 5.5
      ? 14
      : t < 11.5
        ? Math.min(62, Math.floor(lerp(14, 62, easeInOutCubic(p2))))
        : 62;

  // Draw the detailed thoracic CT scan (lesion highlight activates tightly with Phase 3 at 11.5s)
  drawRealisticThoracicCT(
    ctx,
    midX + midW / 2,
    midY + 148,
    92,
    t >= 11.5,
    t,
    currentSlice
  );

  // Sweeping blue AI scan laser bar across CT during Phase 2
  if (t >= 5.5 && t < 11.5) {
    const beamY = midY + 56 + ((t * 145) % 182);
    const beamGrad = ctx.createLinearGradient(0, beamY - 16, 0, beamY + 16);
    beamGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
    beamGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.55)');
    beamGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(midX + 64, beamY - 16, 208, 32);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(midX + 64, beamY);
    ctx.lineTo(midX + 272, beamY);
    ctx.stroke();
  }

  // Bottom of Center Card: Generated "AI参考分析单" (Phase 3+, synced to 11.5s)
  const repY = midY + 264;
  if (t < 11.5) {
    fillRoundRect(ctx, midX + 18, repY, midW - 36, 102, 10, '#F8FAFC', '#CBD5E1', 1);
    ctx.fillStyle = '#0369A1';
    ctx.font = `700 12.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(t < 5.5 ? '等待载入CT切片数据...' : 'AI光束正在逐层检测肺部影像特征...', midX + midW / 2, repY + 38);
    // Progress bar
    const scanPct = t < 5.5 ? 0 : Math.round(p2 * 100);
    fillRoundRect(ctx, midX + 42, repY + 60, midW - 84, 14, 7, '#E2E8F0');
    fillRoundRect(ctx, midX + 42, repY + 60, Math.max(10, (midW - 84) * (scanPct / 100)), 14, 7, '#0284C7');
    ctx.fillStyle = '#475569';
    ctx.font = `700 10.5px ${MONO_FAMILY}`;
    ctx.fillText(`分析进度：${scanPct}% · 用时 2.4 秒`, midX + midW / 2, repY + 88);
  } else {
    const repPop = easeOutBack(segmentProgress(t, 11.5, 12.6));
    ctx.save();
    ctx.translate(midX + midW / 2, repY + 51);
    ctx.scale(repPop, repPop);
    fillRoundRect(ctx, -(midW - 36) / 2, -51, midW - 36, 102, 10, '#FFFBEB', '#D97706', 1.8);
    ctx.fillStyle = '#B45309';
    ctx.font = `700 12.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('AI影像参考分析单（供医生复核）', -(midW - 36) / 2 + 12, -32);
    ctx.fillStyle = '#0F172A';
    ctx.font = `600 11px ${FONT_FAMILY}`;
    ctx.fillText('• 定位切片：第 062 层（右肺中上叶 R）', -(midW - 36) / 2 + 12, -10);
    ctx.fillText('• 可疑大小：4.2 mm 微小高密度结节', -(midW - 36) / 2 + 12, 10);
    ctx.fillStyle = '#DC2626';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.fillText('• 参考建议：标注重点区域，请医生综合临床确诊', -(midW - 36) / 2 + 12, 32);
    ctx.restore();
  }

  // Arrow AI Report -> Doctor
  drawFlowArrow(ctx, 614, 340, 646, 340, '#059669', easeOutCubic(segmentProgress(t, 16.5, 17.6)), true, t);

  // RIGHT ZONE: Caring Doctor Reviewing Report & Confirming Diagnosis!
  const docX = 650;
  const docY = 82;
  const docW = 282;
  const docH = 382;
  drawSoftShadowCard(ctx, docX, docY, docW, docH, 14, '#FFFFFF', p4 > 0 ? '#059669' : '#CBD5E1');
  fillRoundRect(ctx, docX + 8, docY + 8, docW - 16, 30, 7, '#059669');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('临床医生综合研判确诊', docX + docW / 2, docY + 23);

  // Warm clinic interior details: subtle medical wall shelf + potted plant
  fillRoundRect(ctx, docX + 18, docY + 150, 56, 38, 6, '#F0FDF4', '#BBF7D0', 1);
  ctx.fillStyle = '#15803D';
  ctx.fillRect(docX + 41, docY + 162, 10, 3);
  ctx.fillRect(docX + 44.5, docY + 158.5, 3, 10);
  ctx.fillStyle = '#64748B';
  ctx.font = `600 8px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('呼吸内科', docX + 46, docY + 178);
  drawPottedPlant(ctx, docX + 42, docY + 312, 0.72);

  // Doctor Character (White coat, stethoscope, glasses)
  drawDetailedCharacter(ctx, {
    x: docX + 154,
    y: docY + 244,
    scale: 1.18,
    time: t,
    facing: 'left',
    mood: p4 > 0 ? 'happy' : 'curious',
    variant: 'doctor',
    waveArm: p4 > 0.45,
  });

  // Doctor speech bubble tightly synced to Phase 4 (17.5s)
  if (t >= 17.5) {
    const bPop = easeOutBack(segmentProgress(t, 17.5, 18.6));
    ctx.save();
    ctx.translate(docX + 142, docY + 100);
    ctx.scale(bPop, bPop);
    drawSpeechBubble(
      ctx,
      -122,
      -34,
      244,
      68,
      '“AI帮我快速圈出微小病灶，\n我再结合问诊综合确诊！”',
      'bottom',
      '#ECFDF5',
      '#059669',
      '#065F46'
    );
    ctx.restore();
  } else {
    fillRoundRect(ctx, docX + 24, docY + 64, docW - 48, 48, 8, '#F8FAFC', '#E2E8F0', 1);
    ctx.fillStyle = '#475569';
    ctx.font = `600 11.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('等待AI初筛结果，', docX + docW / 2, docY + 80);
    ctx.fillText('准备综合影像与病史确诊', docX + docW / 2, docY + 98);
  }

  // Scientific Core Takeaway Box inside Doctor Card
  fillRoundRect(ctx, docX + 16, docY + 324, docW - 32, 46, 8, '#FEF2F2', '#DC2626', 1.5);
  ctx.fillStyle = '#B91C1C';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('科学观：AI不能取代医生', docX + docW / 2, docY + 340);
  ctx.fillStyle = '#047857';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.fillText('而是辅助医生更高效准确决策！', docX + docW / 2, docY + 358);

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '医疗诊断算法：输入海量医学影像 → AI高速分析标注可疑病灶 → 输出参考分析单，辅助医生临床决策',
    STAGE_W / 2,
    502
  );
}
