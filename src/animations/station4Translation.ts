import { easeInOutCubic, easeOutBack, easeOutCubic, lerp, segmentProgress } from '../engine/timeline';
import {
  drawDetailedCharacter,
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

export function renderStation4Translation(ctx: CanvasRenderingContext2D, t: number): void {
  // Bright modern civic service hall interior
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#EFF6FF');
  bg.addColorStop(0.68, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Architectural hall columns & soft sunlit windows
  ctx.fillStyle = 'rgba(219, 234, 254, 0.55)';
  fillRoundRect(ctx, 42, 74, 150, 120, 8, 'rgba(219, 234, 254, 0.55)', '#BFDBFE', 1);
  fillRoundRect(ctx, 768, 74, 150, 120, 8, 'rgba(219, 234, 254, 0.55)', '#BFDBFE', 1);
  // Subtle hall pillars
  fillRoundRect(ctx, 214, 70, 18, 326, 2, '#E2E8F0');
  fillRoundRect(ctx, 728, 70, 18, 326, 2, '#E2E8F0');

  // Civic Hall wall signage in background
  fillRoundRect(ctx, 290, 74, 380, 32, 6, '#1E3A8A');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('龙岗区行政服务大厅 · 外语智慧窗口', STAGE_W / 2, 90);

  // Desk surface across bottom
  fillRoundRect(ctx, 24, 396, 912, 74, 10, '#E2E8F0', '#CBD5E1', 1.5);
  fillRoundRect(ctx, 24, 396, 912, 16, 4, '#CBD5E1');
  // Indoor potted greenery flanking counter
  drawPottedPlant(ctx, 200, 372, 0.85);
  drawPottedPlant(ctx, 760, 372, 0.85);

  const p1 = segmentProgress(t, 0, 5.5);
  const p2 = segmentProgress(t, 5.5, 11);
  const p3 = segmentProgress(t, 11, 17);
  const p4 = segmentProgress(t, 17, 22);

  const phaseLabel =
    t < 5.5
      ? '① 采集中文语音声波（不是提前录好的录音！）'
      : t < 11
        ? '② 语音识别拆解成发光的“语义积木”'
        : t < 17
          ? '③ 经“语言规律转换桥”按英语规则重组'
          : '④ 实时播报流利英文，跨国顺畅沟通';
  const ipoStage = t < 5.5 ? 'input' : t < 17 ? 'process' : 'output';

  drawSceneHeader(ctx, '第4站 · 龙岗区行政服务大厅（语言翻译）', phaseLabel, ipoStage, '#2563EB');

  // Left character: Chinese service hall staff
  drawDetailedCharacter(ctx, {
    x: 112,
    y: 342,
    scale: 1.05,
    time: t,
    facing: 'right',
    mood: t < 5.5 ? 'speaking' : 'happy',
    variant: 'staff',
    waveArm: t > 18.2,
  });
  fillRoundRect(ctx, 64, 422, 96, 26, 6, '#1D4ED8');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('政务窗口人员', 112, 435);

  // Right character: International visitor
  drawDetailedCharacter(ctx, {
    x: 848,
    y: 342,
    scale: 1.05,
    time: t,
    facing: 'left',
    mood: t < 17 ? 'curious' : 'happy',
    variant: 'foreigner',
    waveArm: t > 18.2,
  });
  fillRoundRect(ctx, 800, 422, 96, 26, 6, '#0F766E');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11.5px ${FONT_FAMILY}`;
  ctx.fillText('国际友人', 848, 435);

  // Left speech bubble (Chinese input)
  if (p1 > 0.08) {
    const a = easeOutCubic(segmentProgress(t, 0.3, 1.2));
    ctx.save();
    ctx.globalAlpha = a;
    drawSpeechBubble(
      ctx,
      36,
      148,
      198,
      58,
      '“欢迎来到龙岗\n科技研学！”',
      'bottom',
      '#FFFFFF',
      '#2563EB',
      '#1E3A8A'
    );
    ctx.restore();
  }

  // Myth-buster badge in Phase 1 (cross out pre-recorded tape myth!)
  if (t >= 1.2 && t <= 6.2) {
    const mAlpha = t < 5.2 ? easeOutCubic(segmentProgress(t, 1.2, 2.0)) : 1 - segmentProgress(t, 5.2, 6.2);
    ctx.save();
    ctx.globalAlpha = mAlpha;
    drawSoftShadowCard(ctx, 360, 120, 240, 46, 10, '#FEF2F2', '#DC2626');
    ctx.fillStyle = '#B91C1C';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✘ 不是提前录好全世界每句话的录音机！', 480, 143);
    ctx.restore();
  }

  // Central Smart Translation Chip Processor
  const chipX = 250;
  const chipY = 182;
  const chipW = 460;
  const chipH = 198;
  drawSoftShadowCard(ctx, chipX, chipY, chipW, chipH, 16, '#0F172A', '#334155');

  // Circuit traces along chip border
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const py = chipY + 34 + i * 26;
    ctx.beginPath();
    ctx.moveTo(chipX - 10, py);
    ctx.lineTo(chipX, py);
    ctx.moveTo(chipX + chipW, py);
    ctx.lineTo(chipX + chipW + 10, py);
    ctx.stroke();
  }

  // Chip title bar + live 4-stage pipeline indicators
  fillRoundRect(ctx, chipX + 12, chipY + 10, chipW - 24, 28, 6, '#1E293B');
  const stepNames = ['①语音识别', '②语义积木', '③规律转换', '④英文播报'];
  const activeIdx = t < 5.5 ? 0 : t < 11 ? 1 : t < 17 ? 2 : 3;
  stepNames.forEach((st, idx) => {
    const sx = chipX + 68 + idx * 108;
    const isAct = idx === activeIdx;
    if (isAct) {
      fillRoundRect(ctx, sx - 44, chipY + 14, 88, 20, 4, '#0284C7');
    }
    ctx.fillStyle = isAct ? '#FFFFFF' : idx < activeIdx ? '#38BDF8' : '#94A3B8';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st, sx, chipY + 24);
  });

  // Incoming Chinese sound wave (Left -> Chip)
  if (t >= 0.8 && t <= 7.5) {
    ctx.save();
    const waveAlpha = t < 5.5 ? 1 : 1 - segmentProgress(t, 5.5, 7.5);
    ctx.globalAlpha = waveAlpha;
    for (let i = 0; i < 9; i++) {
      const bx = 178 + i * 7;
      const amp = 10 + Math.abs(Math.sin(t * 10 + i * 0.7)) * 22;
      fillRoundRect(ctx, bx, 276 - amp / 2, 4, amp, 2, '#2563EB');
    }
    ctx.fillStyle = '#1D4ED8';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('中文声波', 208, 310);
    ctx.restore();
  }

  // Inside Chip: Language Grammar Conversion Bridge!
  const bridgeY = chipY + 132;
  ctx.save();
  ctx.strokeStyle = t >= 11 ? '#38BDF8' : '#475569';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(chipX + 34, bridgeY + 16);
  ctx.quadraticCurveTo(chipX + chipW / 2, bridgeY - 22, chipX + chipW - 34, bridgeY + 16);
  ctx.stroke();
  // Bridge pillars
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1.5;
  for (let px = chipX + 76; px <= chipX + chipW - 76; px += 46) {
    ctx.beginPath();
    ctx.moveTo(px, bridgeY + 2);
    ctx.lineTo(px, bridgeY + 16);
    ctx.stroke();
  }
  fillRoundRect(ctx, chipX + 130, bridgeY + 18, 200, 24, 6, t >= 11 && t < 17 ? '#0284C7' : '#1E293B', '#38BDF8', 1);
  ctx.fillStyle = '#E0F2FE';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('语言规律转换桥（词汇+语法规则）', chipX + chipW / 2, bridgeY + 30);
  ctx.restore();

  // Animated Semantic Blocks (语义积木)
  const blocks = [
    { zh: '欢迎', en: 'Welcome', color: '#38BDF8', dark: '#0369A1' },
    { zh: '来到', en: 'to', color: '#34D399', dark: '#047857' },
    { zh: '龙岗', en: 'Longgang', color: '#FBBF24', dark: '#B45309' },
    { zh: '科技研学', en: 'Tech Tour!', color: '#FB7185', dark: '#BE123C' },
  ];

  if (t >= 5.2) {
    blocks.forEach((b, idx) => {
      const appear = easeOutBack(segmentProgress(t, 5.4 + idx * 0.75, 6.8 + idx * 0.75));
      if (appear <= 0) return;

      // Cross bridge during phase 3 (11..16.8s)
      const crossProg = easeInOutCubic(segmentProgress(t, 11.2 + idx * 0.85, 13.6 + idx * 0.85));
      const flipped = crossProg >= 0.5;

      const xLeft = chipX + 30 + idx * 102;
      const yBase = chipY + 64;
      const arcLift = Math.sin(crossProg * Math.PI) * 24;
      const bx = xLeft;
      const by = yBase - arcLift + (flipped ? 28 : 0);

      // Horizontal scale flip animation when converting ZH -> EN
      const flipScaleX = Math.max(0.12, Math.abs(Math.cos(crossProg * Math.PI)));

      ctx.save();
      ctx.translate(bx + 46, by + 20);
      ctx.scale(appear * flipScaleX, appear);

      fillRoundRect(ctx, -46, -20, 92, 40, 8, flipped ? b.color : '#1E293B', b.color, 2);
      ctx.fillStyle = flipped ? '#0F172A' : '#FFFFFF';
      ctx.font = `700 ${flipped ? '12px' : '13px'} ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(flipped ? b.en : b.zh, 0, -4);

      ctx.fillStyle = flipped ? b.dark : '#94A3B8';
      ctx.font = `600 9px ${MONO_FAMILY}`;
      ctx.fillText(flipped ? '目标语言词块' : '语义积木', 0, 11);

      ctx.restore();
    });
  } else {
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 12.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('正在接收语音信号并准备解析语义...', chipX + chipW / 2, chipY + 86);
  }

  // Outgoing English sound wave (Chip -> Right)
  if (t >= 16.8) {
    const outAlpha = easeOutCubic(segmentProgress(t, 16.8, 17.8));
    ctx.save();
    ctx.globalAlpha = outAlpha;
    for (let i = 0; i < 9; i++) {
      const bx = 720 + i * 7;
      const amp = 10 + Math.abs(Math.sin(t * 10 + i * 0.7)) * 22;
      fillRoundRect(ctx, bx, 276 - amp / 2, 4, amp, 2, '#059669');
    }
    ctx.fillStyle = '#047857';
    ctx.font = `700 11px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('英文播报', 750, 310);
    ctx.restore();

    // Right English speech bubble
    const pop = easeOutBack(segmentProgress(t, 17.2, 18.4));
    ctx.save();
    ctx.translate(824, 176);
    ctx.scale(pop, pop);
    drawSpeechBubble(
      ctx,
      -104,
      -30,
      208,
      60,
      '“Welcome to Longgang\nTech Tour!”',
      'bottom',
      '#ECFDF5',
      '#059669',
      '#065F46'
    );
    ctx.restore();

    // Friendly handshake / mutual understanding badge
    if (p4 > 0.35) {
      const happyPop = easeOutBack(segmentProgress(t, 18.8, 20.0));
      ctx.save();
      ctx.translate(480, 434);
      ctx.scale(happyPop, happyPop);
      fillRoundRect(ctx, -142, -17, 284, 34, 8, '#059669', '#FFFFFF', 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 12.5px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✓ 打破语言障碍 · 跨国顺畅微笑交流！', 0, 0);
      ctx.restore();
    }
  }

  // Desktop translator device sitting on desk in front of chip
  fillRoundRect(ctx, 434, 386, 92, 22, 6, '#334155', '#0F172A', 1.4);
  ctx.fillStyle = '#38BDF8';
  ctx.font = `700 10px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('政务智能翻译机', 480, 397);

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.95)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '语言翻译算法：输入语音/文字  →  识别语义积木 + 按双语规律重组  →  实时输出目标语言',
    STAGE_W / 2,
    502
  );
}
