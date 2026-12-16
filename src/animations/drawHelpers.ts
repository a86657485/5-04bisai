/**
 * Shared high-DPI 2D vector illustration helpers for the 8 Longgang algorithm animations.
 * Logical stage coordinates: 960 x 540.
 */

export const STAGE_W = 960;
export const STAGE_H = 540;

export const FONT_FAMILY =
  '"Plus Jakarta Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
export const MONO_FAMILY = '"JetBrains Mono", ui-monospace, monospace';

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
  stroke?: string,
  lineWidth = 1.5
): void {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawSoftShadowCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 14,
  fill = '#FFFFFF',
  stroke = '#CBD5E1'
): void {
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.09)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  fillRoundRect(ctx, x, y, w, h, r, fill, stroke, 1.5);
  ctx.restore();
}

export function drawSceneHeader(
  ctx: CanvasRenderingContext2D,
  stationLabel: string,
  phaseLabel: string,
  ipoStage: 'input' | 'process' | 'output',
  accentColor: string
): void {
  // Subtle architectural header strip inside canvas
  ctx.save();
  fillRoundRect(ctx, 24, 18, 912, 42, 10, 'rgba(255,255,255,0.94)', '#E2E8F0', 1);

  // Left: Station & landmark (measure width so center label never overlaps)
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 14px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(stationLabel, 38, 39);
  const leftEnd = 38 + ctx.measureText(stationLabel).width + 18;

  // Vertical subtle divider
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(leftEnd - 9, 28);
  ctx.lineTo(leftEnd - 9, 50);
  ctx.stroke();

  // Right: IPO active indicator
  const ipoX = 818;
  const ipoText =
    ipoStage === 'input'
      ? '输入 Input'
      : ipoStage === 'process'
        ? '处理 Process'
        : '输出 Output';
  const ipoBg =
    ipoStage === 'input'
      ? '#E0F2FE'
      : ipoStage === 'process'
        ? '#FEF3C7'
        : '#DCFCE7';
  const ipoFg =
    ipoStage === 'input'
      ? '#0369A1'
      : ipoStage === 'process'
        ? '#B45309'
        : '#047857';

  fillRoundRect(ctx, ipoX, 25, 104, 28, 7, ipoBg, ipoFg, 1);
  ctx.fillStyle = ipoFg;
  ctx.font = `700 12.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText(ipoText, ipoX + 52, 39);

  // Middle: Current step placed cleanly in available span [leftEnd, ipoX - 12]
  const availW = Math.max(120, ipoX - 12 - leftEnd);
  let fontSize = 14;
  ctx.font = `700 ${fontSize}px ${FONT_FAMILY}`;
  while (fontSize > 11 && ctx.measureText(phaseLabel).width > availW) {
    fontSize -= 0.5;
    ctx.font = `700 ${fontSize}px ${FONT_FAMILY}`;
  }
  ctx.fillStyle = accentColor;
  ctx.textAlign = 'left';
  ctx.fillText(phaseLabel, leftEnd, 39);
  ctx.restore();
}

export function drawFlowArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  progress = 1,
  dashed = false,
  time = 0
): void {
  if (progress <= 0) return;
  const ex = x1 + (x2 - x1) * progress;
  const ey = y1 + (y2 - y1) * progress;
  const angle = Math.atan2(y2 - y1, x2 - x1);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  if (dashed) {
    ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -time * 32;
  }
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.setLineDash([]);

  if (progress > 0.2) {
    const headLen = 10;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - headLen * Math.cos(angle - Math.PI / 6), ey - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(ex - headLen * Math.cos(angle + Math.PI / 6), ey - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  tailSide: 'left' | 'right' | 'bottom' = 'bottom',
  bg = '#FFFFFF',
  border = '#94A3B8',
  textColor = '#0F172A'
): void {
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  fillRoundRect(ctx, x, y, w, h, 12, bg, border, 1.5);
  ctx.restore();

  // Tail triangle
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (tailSide === 'bottom') {
    ctx.moveTo(x + w * 0.44, y + h - 1);
    ctx.lineTo(x + w * 0.5, y + h + 10);
    ctx.lineTo(x + w * 0.56, y + h - 1);
  } else if (tailSide === 'left') {
    ctx.moveTo(x + 1, y + h * 0.38);
    ctx.lineTo(x - 10, y + h * 0.5);
    ctx.lineTo(x + 1, y + h * 0.62);
  } else {
    ctx.moveTo(x + w - 1, y + h * 0.38);
    ctx.lineTo(x + w + 10, y + h * 0.5);
    ctx.lineTo(x + w - 1, y + h * 0.62);
  }
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = textColor;
  ctx.font = `600 13.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = text.split('\n');
  const lineH = 19;
  const startY = y + h / 2 - ((lines.length - 1) * lineH) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, x + w / 2, startY + idx * lineH);
  });
  ctx.restore();
}

export interface CharacterOptions {
  x: number;
  y: number;
  scale?: number;
  time: number;
  facing?: 'right' | 'left';
  mood?: 'happy' | 'curious' | 'amazed' | 'speaking';
  shirtColor?: string;
  hairColor?: string;
  variant?:
    | 'boy'
    | 'girl'
    | 'staff'
    | 'foreigner'
    | 'doctor'
    | 'librarian'
    | 'chef'
    | 'sanitation'
    | 'artist';
  waveArm?: boolean;
}

/**
 * Draws an expressive, detailed Grade-5 textbook character (student, librarian, chef, sanitation worker, artist, staff, visitor, or doctor).
 */
export function drawDetailedCharacter(ctx: CanvasRenderingContext2D, opts: CharacterOptions): void {
  const {
    x,
    y,
    scale = 1,
    time,
    facing = 'right',
    mood = 'happy',
    variant = 'boy',
    waveArm = false,
  } = opts;

  const dir = facing === 'right' ? 1 : -1;
  const blink = Math.sin(time * 2.1 + x * 0.01) > 0.965;
  const breathe = Math.sin(time * 3.2) * 1.6;
  const talkOpen = mood === 'speaking' ? Math.abs(Math.sin(time * 12)) * 4 + 1.5 : 0;

  ctx.save();
  ctx.translate(x, y + breathe);
  ctx.scale(scale * dir, scale);

  // Ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
  ctx.beginPath();
  ctx.ellipse(0, 68, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Colors per variant
  const skin = variant === 'foreigner' ? '#FAD7BE' : '#FCD8B8';
  const skinShadow = variant === 'foreigner' ? '#EAB998' : '#EBC09C';
  const hair =
    opts.hairColor ||
    (variant === 'foreigner'
      ? '#C68B3C'
      : variant === 'doctor' || variant === 'librarian'
        ? '#334155'
        : variant === 'girl' || variant === 'artist'
          ? '#27201C'
          : '#1E293B');
  const outfit =
    opts.shirtColor ||
    (variant === 'doctor' || variant === 'chef'
      ? '#FFFFFF'
      : variant === 'staff'
        ? '#1D4ED8'
        : variant === 'librarian'
          ? '#0F766E'
          : variant === 'sanitation'
            ? '#EA580C'
            : variant === 'artist'
              ? '#B45309'
              : variant === 'foreigner'
                ? '#0F766E'
                : variant === 'girl'
                  ? '#E11D48'
                  : '#0284C7');

  // Back hair for girl / librarian / artist
  if (variant === 'girl' || variant === 'artist') {
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(-14, -26, 13, 0, Math.PI * 2);
    ctx.arc(14, -26, 13, 0, Math.PI * 2);
    ctx.fill();
    if (variant === 'girl') {
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(-11, -33, 3.5, 0, Math.PI * 2);
      ctx.arc(11, -33, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'librarian') {
    // Neat bun behind head
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(-18, -36, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Legs
  fillRoundRect(ctx, -14, 34, 11, 30, 5, '#334155');
  fillRoundRect(ctx, 3, 34, 11, 30, 5, '#1E293B');
  // Shoes
  fillRoundRect(ctx, -16, 58, 16, 9, 4, '#FFFFFF', '#475569', 1.2);
  fillRoundRect(ctx, 2, 58, 16, 9, 4, '#FFFFFF', '#475569', 1.2);

  // Back arm
  ctx.save();
  ctx.translate(-18, 4);
  ctx.rotate(0.22);
  fillRoundRect(ctx, -5, 0, 10, 28, 5, outfit, '#0F172A22', 1);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, 29, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Torso / Coat
  if (variant === 'doctor') {
    // Inner blue scrub shirt
    fillRoundRect(ctx, -20, -4, 40, 44, 12, '#0EA5E9');
    // White doctor coat panels
    fillRoundRect(ctx, -22, -4, 44, 48, 11, '#FFFFFF', '#CBD5E1', 1.5);
    // V-neck opening
    ctx.fillStyle = '#0EA5E9';
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(0, 14);
    ctx.lineTo(8, -4);
    ctx.closePath();
    ctx.fill();
    // Coat lapels
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-11, -2);
    ctx.lineTo(-4, 16);
    ctx.moveTo(11, -2);
    ctx.lineTo(4, 16);
    ctx.stroke();
    // Stethoscope around neck
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 2, 13, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.fillStyle = '#64748B';
    ctx.beginPath();
    ctx.arc(10, 15, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.arc(10, 15, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Pocket & badge
    fillRoundRect(ctx, -16, 17, 10, 8, 2, '#F1F5F9', '#94A3B8', 1);
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(-13, 19.5, 4, 3);
  } else {
    fillRoundRect(ctx, -20, -3, 40, 42, 12, outfit, 'rgba(15,23,42,0.12)', 1.2);
    // White shirt collar
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-9, -4);
    ctx.lineTo(0, 6);
    ctx.lineTo(9, -4);
    ctx.closePath();
    ctx.fill();

    // Red pioneer scarf for Chinese Grade-5 students
    if (variant === 'boy' || variant === 'girl') {
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(-10, -2);
      ctx.lineTo(10, -2);
      ctx.lineTo(0, 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(-3, 7);
      ctx.lineTo(3, 7);
      ctx.lineTo(1, 21);
      ctx.lineTo(-4, 19);
      ctx.closePath();
      ctx.fill();
    } else if (variant === 'staff') {
      // Name badge + tie
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(-2, 4, 4, 16);
      fillRoundRect(ctx, 6, 8, 9, 6, 1.5, '#FEF3C7', '#D97706', 0.8);
    } else if (variant === 'foreigner') {
      // Striped scarf
      fillRoundRect(ctx, -12, -4, 24, 7, 3.5, '#F59E0B');
      fillRoundRect(ctx, 3, 2, 7, 15, 3, '#D97706');
    } else if (variant === 'librarian') {
      // Librarian lanyard + work card
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-7, -2);
      ctx.lineTo(0, 14);
      ctx.lineTo(7, -2);
      ctx.stroke();
      fillRoundRect(ctx, -5, 13, 10, 12, 2, '#FFFFFF', '#0F766E', 1);
    } else if (variant === 'chef') {
      // Double-breasted chef jacket buttons & red neckerchief
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(-9, -3);
      ctx.lineTo(9, -3);
      ctx.lineTo(0, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#475569';
      [-5, 5].forEach((bx) => {
        [12, 21, 30].forEach((by) => {
          ctx.beginPath();
          ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    } else if (variant === 'sanitation') {
      // High-visibility fluorescent safety vest stripes
      fillRoundRect(ctx, -20, 12, 40, 5, 1, '#FEF08A');
      fillRoundRect(ctx, -20, 24, 40, 5, 1, '#FEF08A');
      fillRoundRect(ctx, -10, -2, 4, 34, 1, '#FEF08A');
      fillRoundRect(ctx, 6, -2, 4, 34, 1, '#FEF08A');
    } else if (variant === 'artist') {
      // Cream painter apron with colorful paint dabs
      fillRoundRect(ctx, -14, 5, 28, 34, 5, '#FEFCE8', '#D6D3D1', 1.2);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(-5, 22, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(5, 18, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(1, 28, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Front gesturing / waving arm
  ctx.save();
  ctx.translate(18, 4);
  const armAngle = waveArm
    ? -1.15 + Math.sin(time * 9) * 0.25
    : mood === 'speaking'
      ? -0.45 + Math.sin(time * 6) * 0.14
      : -0.22;
  ctx.rotate(armAngle);
  fillRoundRect(ctx, -5, 0, 10, 28, 5, outfit, '#0F172A22', 1);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, 29, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Neck
  fillRoundRect(ctx, -6, -12, 12, 12, 4, skinShadow);

  // Ears
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(-22, -28, 5.5, 0, Math.PI * 2);
  ctx.arc(22, -28, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Head
  const headGrad = ctx.createRadialGradient(-4, -36, 4, 0, -28, 26);
  headGrad.addColorStop(0, skin);
  headGrad.addColorStop(1, skinShadow);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(0, -30, 23, 0, Math.PI * 2);
  ctx.fill();

  // Hair cap
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -34, 24, Math.PI * 1.04, Math.PI * 1.98);
  ctx.quadraticCurveTo(18, -40, 10, -44);
  ctx.quadraticCurveTo(0, -36, -10, -44);
  ctx.quadraticCurveTo(-20, -40, -23, -31);
  ctx.closePath();
  ctx.fill();

  if (variant === 'foreigner') {
    // Extra wavy lock
    ctx.beginPath();
    ctx.ellipse(-6, -54, 14, 7, -0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'chef') {
    // Crisp white chef toque hat
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-10, -56, 10, 0, Math.PI * 2);
    ctx.arc(0, -60, 12, 0, Math.PI * 2);
    ctx.arc(10, -56, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    fillRoundRect(ctx, -17, -54, 34, 11, 3, '#FFFFFF', '#94A3B8', 1.3);
  } else if (variant === 'artist') {
    // Painter beret tilted stylishly
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.ellipse(-3, -52, 23, 9, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7F1D1D';
    ctx.fillRect(-4, -63, 4, 6);
  } else if (variant === 'sanitation') {
    // Orange visor safety cap
    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.arc(0, -42, 22, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    fillRoundRect(ctx, -6, -46, 30, 6, 3, '#C2410C');
  }

  // Cheeks
  ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
  ctx.beginPath();
  ctx.ellipse(-11, -21, 5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(13, -21, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = hair;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  const browLift = mood === 'amazed' || mood === 'curious' ? -2.5 : 0;
  ctx.beginPath();
  ctx.moveTo(-12, -37 + browLift);
  ctx.quadraticCurveTo(-8, -39 + browLift, -4, -37 + browLift);
  ctx.moveTo(6, -37 + browLift);
  ctx.quadraticCurveTo(10, -39 + browLift, 14, -37 + browLift);
  ctx.stroke();

  // Eyes
  if (blink) {
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-11, -29);
    ctx.lineTo(-5, -29);
    ctx.moveTo(7, -29);
    ctx.lineTo(13, -29);
    ctx.stroke();
  } else {
    const irisColor = variant === 'foreigner' ? '#0284C7' : '#0F172A';
    // Left eye
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-8, -29, 4.2, 4.6, 0, 0, Math.PI * 2);
    ctx.ellipse(10, -29, 4.2, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = irisColor;
    ctx.beginPath();
    ctx.arc(-7.2, -29, 2.7, 0, Math.PI * 2);
    ctx.arc(10.8, -29, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // Eye catchlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-6.4, -30.2, 1.1, 0, Math.PI * 2);
    ctx.arc(11.6, -30.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Doctor & Librarian glasses
  if (variant === 'doctor' || variant === 'librarian') {
    ctx.strokeStyle = variant === 'doctor' ? '#475569' : '#B45309';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-14, -34, 11.5, 9.5);
    ctx.strokeRect(4.5, -34, 11.5, 9.5);
    ctx.beginPath();
    ctx.moveTo(-2.5, -29.5);
    ctx.lineTo(4.5, -29.5);
    ctx.stroke();
  }

  // Mouth
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = 2;
  if (mood === 'speaking') {
    ctx.fillStyle = '#BE123C';
    ctx.beginPath();
    ctx.ellipse(1, -17, 5, 2.5 + talkOpen * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (mood === 'amazed') {
    ctx.fillStyle = '#BE123C';
    ctx.beginPath();
    ctx.arc(1, -17, 4.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (mood === 'curious') {
    ctx.beginPath();
    ctx.moveTo(-3, -17);
    ctx.quadraticCurveTo(1, -19, 5, -17);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(1, -20, 6.5, 0.25, Math.PI - 0.25);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws a realistic top-down vehicle (car or Longgang study minibus).
 */
export function drawTopDownVehicle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  type: 'bus' | 'car',
  color: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const w = type === 'bus' ? 42 : 26;
  const h = type === 'bus' ? 20 : 14;

  // Drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
  roundRectPath(ctx, -w / 2 + 2, -h / 2 + 3, w, h, 5);
  ctx.fill();

  // Body
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 5, color, '#0F172A', 1.2);

  // Windshield & rear window
  fillRoundRect(ctx, w / 2 - 11, -h / 2 + 2.5, 7, h - 5, 2, '#BAE6FD');
  fillRoundRect(ctx, -w / 2 + 3, -h / 2 + 3, 5, h - 6, 1.5, '#7DD3FC');

  if (type === 'bus') {
    // Roof stripe & skylight
    fillRoundRect(ctx, -10, -h / 2 + 4, 15, h - 8, 2, '#FFFFFF');
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(-5, -2.5, 6, 5);
  }

  // Headlights
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(w / 2 - 2, -h / 2 + 2, 2.5, 3.5);
  ctx.fillRect(w / 2 - 2, h / 2 - 5.5, 2.5, 3.5);

  ctx.restore();
}

/**
 * Draws a realistic 4-rotor delivery or patrol drone with spinning rotors.
 */
export function drawQuadcopterDrone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  time: number,
  withCargo = true
): void {
  ctx.save();
  ctx.translate(x, y + Math.sin(time * 7) * 2.5);
  ctx.scale(scale, scale);

  // Arms
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -10);
  ctx.lineTo(28, -10);
  ctx.moveTo(-22, -10);
  ctx.lineTo(-14, 0);
  ctx.moveTo(22, -10);
  ctx.lineTo(14, 0);
  ctx.stroke();

  // Rotor mounts & spinning blades
  const rotorXs = [-28, -12, 12, 28];
  rotorXs.forEach((rx, idx) => {
    ctx.fillStyle = '#475569';
    ctx.fillRect(rx - 2, -16, 4, 7);
    const bladeW = 14 + Math.sin(time * 42 + idx * 1.4) * 5;
    ctx.fillStyle = 'rgba(14, 165, 233, 0.45)';
    ctx.beginPath();
    ctx.ellipse(rx, -17, Math.abs(bladeW), 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0369A1';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Central aerodynamic body
  fillRoundRect(ctx, -18, -8, 36, 14, 6, '#F8FAFC', '#334155', 1.5);
  // LED status lens
  ctx.fillStyle = '#0284C7';
  ctx.beginPath();
  ctx.arc(0, -1, 4, 0, Math.PI * 2);
  ctx.fill();

  // Landing skids
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, 6);
  ctx.lineTo(-15, 16);
  ctx.lineTo(-20, 16);
  ctx.moveTo(12, 6);
  ctx.lineTo(15, 16);
  ctx.lineTo(20, 16);
  ctx.stroke();

  // Delivery cargo box
  if (withCargo) {
    fillRoundRect(ctx, -12, 7, 24, 18, 3, '#F59E0B', '#B45309', 1.4);
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(-12, 13, 24, 5);
    ctx.fillStyle = '#92400E';
    ctx.font = `700 8px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('餐', 0, 15.5);
  }

  ctx.restore();
}

/**
 * Draws a lush layered 2D tree for Longgang parks and streets.
 */
export function drawLushTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  foliageColor = '#16A34A',
  highlightColor = '#4ADE80'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Trunk
  fillRoundRect(ctx, -4, 0, 8, 22, 3, '#78350F');
  // Shadow canopy
  ctx.fillStyle = foliageColor;
  ctx.beginPath();
  ctx.arc(0, -10, 17, 0, Math.PI * 2);
  ctx.arc(-11, -3, 12, 0, Math.PI * 2);
  ctx.arc(11, -3, 12, 0, Math.PI * 2);
  ctx.fill();
  // Highlight crown
  ctx.fillStyle = highlightColor;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.arc(-4, -14, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a soft daylight cloud for outdoor Longgang scenes.
 */
export function drawSoftCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  alpha = 0.85
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.arc(16, -4, 20, 0, Math.PI * 2);
  ctx.arc(34, 0, 15, 0, Math.PI * 2);
  ctx.arc(16, 7, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a realistic indoor potted plant for library, civic hall, or hospital scenes.
 */
export function drawPottedPlant(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Ceramic pot
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(14, 0);
  ctx.lineTo(10, 26);
  ctx.lineTo(-10, 26);
  ctx.closePath();
  ctx.fill();
  fillRoundRect(ctx, -16, -4, 32, 6, 2, '#F59E0B');

  // Layered leaves
  const leaves: Array<[number, number, number]> = [
    [-8, -14, -0.5],
    [8, -14, 0.5],
    [0, -22, 0],
    [-13, -7, -0.85],
    [13, -7, 0.85],
  ];
  leaves.forEach(([lx, ly, rot], idx) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = idx % 2 === 0 ? '#16A34A' : '#22C55E';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.5, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

/**
 * Draws an animated white wetland egret flying gracefully over water.
 */
export function drawFlyingBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  scale = 1
): void {
  const flap = Math.sin(time * 7 + x * 0.04) * 7;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, flap);
  ctx.quadraticCurveTo(-6, -6, 0, 0);
  ctx.quadraticCurveTo(6, -6, 14, flap);
  ctx.stroke();
  ctx.restore();
}

