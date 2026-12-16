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

interface BookCell {
  row: number;
  col: number;
  title: string;
  line1: string;
  line2: string;
  tag: string;
  spineColor: string;
  matchRank: number; // 0 = no match, 1..3 = top 3 matches
  score: number;
  shelfCode: string;
}

const BOOK_GRID: BookCell[] = [
  { row: 0, col: 0, title: '自然百科', line1: '自然', line2: '百科', tag: '科普', spineColor: '#64748B', matchRank: 0, score: 12, shelfCode: 'A1-01' },
  { row: 0, col: 1, title: '唐诗三百首', line1: '唐诗', line2: '三百首', tag: '文学', spineColor: '#94A3B8', matchRank: 0, score: 8, shelfCode: 'A1-04' },
  { row: 0, col: 2, title: '五年级信息科技', line1: '五年级', line2: '信息科技', tag: '五年级·算法', spineColor: '#0284C7', matchRank: 1, score: 99, shelfCode: 'A3-02' },
  { row: 0, col: 3, title: '恐龙世界', line1: '恐龙', line2: '世界', tag: '生物', spineColor: '#64748B', matchRank: 0, score: 15, shelfCode: 'A1-09' },
  { row: 0, col: 4, title: '趣味折纸', line1: '趣味', line2: '折纸', tag: '手工', spineColor: '#78716C', matchRank: 0, score: 10, shelfCode: 'B1-02' },
  { row: 0, col: 5, title: '天文望远镜', line1: '天文', line2: '望远镜', tag: '宇宙', spineColor: '#475569', matchRank: 0, score: 18, shelfCode: 'B1-06' },

  { row: 1, col: 0, title: '安徒生童话', line1: '安徒生', line2: '童话', tag: '故事', spineColor: '#78716C', matchRank: 0, score: 5, shelfCode: 'B2-01' },
  { row: 1, col: 1, title: '小学生算法启蒙', line1: '小学生', line2: '算法启蒙', tag: '算法·思维', spineColor: '#0EA5E9', matchRank: 2, score: 95, shelfCode: 'A3-05' },
  { row: 1, col: 2, title: '中国地理图鉴', line1: '中国', line2: '地理', tag: '地理', spineColor: '#64748B', matchRank: 0, score: 11, shelfCode: 'B2-07' },
  { row: 1, col: 3, title: '海洋奇观', line1: '海洋', line2: '奇观', tag: '自然', spineColor: '#94A3B8', matchRank: 0, score: 9, shelfCode: 'C1-01' },
  { row: 1, col: 4, title: '创意绘画课', line1: '创意', line2: '绘画课', tag: '艺术', spineColor: '#64748B', matchRank: 0, score: 14, shelfCode: 'C1-04' },
  { row: 1, col: 5, title: '五年级趣味编程', line1: '五年级', line2: '趣味编程', tag: '五年级·算法', spineColor: '#0369A1', matchRank: 3, score: 91, shelfCode: 'A3-08' },

  { row: 2, col: 0, title: '十万个为什么', line1: '十万个', line2: '为什么', tag: '科普', spineColor: '#475569', matchRank: 0, score: 22, shelfCode: 'C2-02' },
  { row: 2, col: 1, title: '成语故事集', line1: '成语', line2: '故事集', tag: '语文', spineColor: '#94A3B8', matchRank: 0, score: 7, shelfCode: 'C2-04' },
  { row: 2, col: 2, title: '植物图谱', line1: '植物', line2: '图谱', tag: '生物', spineColor: '#64748B', matchRank: 0, score: 13, shelfCode: 'C2-09' },
  { row: 2, col: 3, title: '历史长河', line1: '历史', line2: '长河', tag: '历史', spineColor: '#78716C', matchRank: 0, score: 9, shelfCode: 'D1-01' },
  { row: 2, col: 4, title: '声光小实验', line1: '声光', line2: '小实验', tag: '物理', spineColor: '#475569', matchRank: 0, score: 19, shelfCode: 'D1-05' },
  { row: 2, col: 5, title: '音乐欣赏入门', line1: '音乐', line2: '欣赏', tag: '音乐', spineColor: '#94A3B8', matchRank: 0, score: 6, shelfCode: 'D1-08' },
];

export function renderStation1Search(ctx: CanvasRenderingContext2D, t: number): void {
  // Warm library daylight backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#F1F5F9');
  bg.addColorStop(0.65, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Subtle architectural library wall wood paneling lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1;
  for (let x = 60; x < STAGE_W; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 70);
    ctx.lineTo(x, STAGE_H - 40);
    ctx.stroke();
  }

  // Sunlit arched library window on left wall + warm daylight beam
  ctx.save();
  fillRoundRect(ctx, 40, 82, 138, 128, 12, '#E0F2FE', '#CBD5E1', 2);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(109, 82);
  ctx.lineTo(109, 210);
  ctx.moveTo(40, 146);
  ctx.lineTo(178, 146);
  ctx.stroke();
  // Diagonal soft sunbeam
  const sunGrad = ctx.createLinearGradient(50, 90, 260, 420);
  sunGrad.addColorStop(0, 'rgba(254, 249, 195, 0.28)');
  sunGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.moveTo(42, 208);
  ctx.lineTo(176, 208);
  ctx.lineTo(315, 456);
  ctx.lineTo(115, 456);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Library floor
  fillRoundRect(ctx, 0, 456, STAGE_W, 84, 0, '#E7DEC8');
  ctx.strokeStyle = '#D6C7A9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 456);
  ctx.lineTo(STAGE_W, 456);
  ctx.stroke();

  // Potted library plant on floor left
  drawPottedPlant(ctx, 36, 434, 0.9);

  // Phase calculation
  const p1 = segmentProgress(t, 0, 5.5);
  const p2 = segmentProgress(t, 5.5, 11.5);
  const p3 = segmentProgress(t, 11.5, 17);
  const p4 = segmentProgress(t, 17, 22);

  const phaseLabel =
    t < 5.5
      ? '① 输入关键词：五年级 算法'
      : t < 11.5
        ? '② 蓝色扫描波高速匹配馆藏数据库'
        : t < 17
          ? '③ 计算相关度并按星级排序'
          : '④ 精准呈现列表并点亮书架指引灯';
  const ipoStage = t < 5.5 ? 'input' : t < 17 ? 'process' : 'output';

  drawSceneHeader(ctx, '第1站 · 龙岗区图书馆吉华街道分馆（搜索引擎）', phaseLabel, ipoStage, '#0284C7');

  // Left: Student explorer at library search terminal
  drawDetailedCharacter(ctx, {
    x: 92,
    y: 392,
    scale: 1.02,
    time: t,
    facing: 'right',
    mood: t < 5 ? 'curious' : t < 17 ? 'speaking' : 'amazed',
    variant: 'boy',
    waveArm: t > 18,
  });

  // Library wooden kiosk stand & search terminal
  drawSoftShadowCard(ctx, 148, 250, 178, 212, 12, '#FFFFFF', '#CBD5E1');
  fillRoundRect(ctx, 158, 260, 158, 96, 8, '#0F172A', '#334155', 1.5);
  // Screen UI header
  ctx.fillStyle = '#38BDF8';
  ctx.font = `700 11px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('吉华图书馆 · 智能检索机', 168, 278);

  // Search box inside screen
  fillRoundRect(ctx, 166, 290, 142, 28, 6, '#FFFFFF');
  const queryFull = '五年级 算法';
  const typedLen = Math.floor(easeOutCubic(segmentProgress(t, 0.7, 3.6)) * queryFull.length);
  const typedText = queryFull.slice(0, typedLen);
  ctx.fillStyle = '#0F172A';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.fillText(typedText + (t < 4.2 && Math.floor(t * 3) % 2 === 0 ? '|' : ''), 174, 308);

  // Search button
  const btnPulse = t >= 3.8 && t <= 5.5 ? 1 : 0;
  fillRoundRect(ctx, 268, 293, 36, 22, 4, btnPulse ? '#0369A1' : '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 10px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('搜索', 286, 307);

  // Status text inside terminal
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 10.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  if (t < 5.5) {
    ctx.fillText('馆藏总量：128,400 册', 168, 338);
  } else if (t < 17) {
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('索引匹配中... 0.012秒', 168, 338);
  } else {
    ctx.fillStyle = '#4ADE80';
    ctx.fillText('已精准定位 3 本高相关图书', 168, 338);
  }

  // Kiosk base label
  fillRoundRect(ctx, 166, 372, 142, 74, 8, '#F8FAFC', '#E2E8F0', 1);
  ctx.fillStyle = '#475569';
  ctx.font = `600 11.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.fillText('输入 (Input)', 237, 392);
  ctx.fillStyle = '#0369A1';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.fillText(typedLen > 0 ? `关键词：“${typedText}”` : '准备输入关键词...', 237, 415);
  ctx.fillStyle = '#64748B';
  ctx.font = `500 10.5px ${FONT_FAMILY}`;
  ctx.fillText('无需人工一本本翻找', 237, 434);

  // Friendly Librarian character greeting from above-right of kiosk
  drawDetailedCharacter(ctx, {
    x: 288,
    y: 194,
    scale: 0.74,
    time: t,
    facing: 'left',
    mood: t >= 17 ? 'happy' : 'speaking',
    variant: 'librarian',
    waveArm: t >= 17,
  });
  fillRoundRect(ctx, 250, 236, 76, 18, 4, '#0F766E');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 9.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('图书管理员', 288, 245);

  // Speech bubble in phase 1 or phase 4
  if (t < 5.3) {
    const bubbleAlpha = 1 - segmentProgress(t, 4.6, 5.3);
    ctx.save();
    ctx.globalAlpha = bubbleAlpha;
    drawSpeechBubble(
      ctx,
      32,
      194,
      160,
      54,
      '藏书这么多，\n一本本翻找太慢啦！',
      'bottom',
      '#FFFFFF',
      '#0284C7',
      '#0F172A'
    );
    ctx.restore();
  } else if (t >= 17.2) {
    const bPop = easeOutBack(segmentProgress(t, 17.2, 18.2));
    ctx.save();
    ctx.translate(104, 218);
    ctx.scale(bPop, bPop);
    drawSpeechBubble(
      ctx,
      -76,
      -26,
      152,
      52,
      'A3书架亮绿灯了，\n一下就找到啦！',
      'bottom',
      '#ECFDF5',
      '#059669',
      '#065F46'
    );
    ctx.restore();
  }

  // Center-Right: Realistic Wooden Bookshelf Digital Matrix (6x3)
  const shelfX = 356;
  const shelfY = 82;
  const shelfW = 356;
  const shelfH = 382;

  // Wooden frame
  drawSoftShadowCard(ctx, shelfX, shelfY, shelfW, shelfH, 12, '#FEFCE8', '#B45309');
  // Top shelf header
  fillRoundRect(ctx, shelfX + 6, shelfY + 6, shelfW - 12, 34, 8, '#92400E');
  ctx.fillStyle = '#FEF3C7';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('海量图书数字索引库 · 书架矩阵', shelfX + shelfW / 2, shelfY + 23);

  // Draw 3 wooden shelves and 18 realistic books
  const cellW = 54;
  const cellH = 92;
  const startX = shelfX + 16;
  const startY = shelfY + 52;
  const scanX = lerp(startX - 18, startX + 6 * cellW + 18, easeInOutCubic(segmentProgress(t, 5.6, 11.2)));

  for (let row = 0; row < 3; row++) {
    const plankY = startY + row * 108 + cellH;
    // Wooden plank
    fillRoundRect(ctx, shelfX + 10, plankY, shelfW - 20, 10, 3, '#B45309', '#78350F', 1);

    // Physical aisle indicator lamp on row 0 & 1 when phase 4 activates
    if (p4 > 0 && (row === 0 || row === 1)) {
      const lampGlow = easeOutCubic(p4);
      ctx.save();
      ctx.fillStyle = `rgba(34, 197, 94, ${0.28 * lampGlow})`;
      ctx.beginPath();
      ctx.arc(shelfX + shelfW - 16, plankY - 82, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.arc(shelfX + shelfW - 16, plankY - 82, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  BOOK_GRID.forEach((book) => {
    const bx = startX + book.col * cellW;
    const by = startY + book.row * 108;
    const bookCenterX = bx + 22;

    const scanned = t >= 6.0 && scanX >= bookCenterX;
    const isMatched = book.matchRank > 0 && scanned;
    const popOffset = isMatched ? easeOutBack(segmentProgress(t, 7.2 + book.matchRank * 0.4, 8.8 + book.matchRank * 0.4)) * 8 : 0;

    ctx.save();
    ctx.translate(bx, by - popOffset);

    // Book shadow
    ctx.fillStyle = isMatched ? 'rgba(2, 132, 199, 0.28)' : 'rgba(15, 23, 42, 0.12)';
    fillRoundRect(ctx, 4, 4, 44, 86, 4, ctx.fillStyle);

    // Book body (3D spine look)
    const bodyFill = isMatched
      ? book.matchRank === 1
        ? '#0284C7'
        : book.matchRank === 2
          ? '#0EA5E9'
          : '#0369A1'
      : book.spineColor;
    const borderCol = isMatched ? '#FACC15' : '#334155';
    fillRoundRect(ctx, 2, 2, 44, 86, 4, bodyFill, borderCol, isMatched ? 2.4 : 1);

    // Page edges top strip
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(5, 4, 38, 4);

    // Call number band
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fillRect(4, 70, 40, 14);
    ctx.fillStyle = '#0F172A';
    ctx.font = `600 8.5px ${MONO_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(book.shelfCode, 24, 77);

    // Vertical/wrapped short title on spine
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 9.5px ${FONT_FAMILY}`;
    ctx.fillText(book.line1, 24, 28);
    ctx.fillText(book.line2, 24, 42);

    // Tag pill inside book
    ctx.fillStyle = isMatched ? '#FEF08A' : 'rgba(255,255,255,0.72)';
    ctx.font = `600 8px ${FONT_FAMILY}`;
    ctx.fillText(book.tag.slice(0, 5), 24, 58);

    // Match glowing badge
    if (isMatched) {
      fillRoundRect(ctx, 26, -7, 22, 16, 4, '#F59E0B', '#FFFFFF', 1.2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 9px ${MONO_FAMILY}`;
      ctx.fillText(`#${book.matchRank}`, 37, 1);
    }

    ctx.restore();
  });

  // Phase 2: Flying magnifying glass + sweeping blue scan wave (5.2s - 11.6s)
  if (t >= 4.8 && t <= 11.7) {
    const waveAlpha = t < 5.6 ? segmentProgress(t, 4.8, 5.6) : 1 - segmentProgress(t, 11.0, 11.7);
    ctx.save();
    ctx.globalAlpha = waveAlpha;

    // Vertical scanning light beam
    if (t >= 5.6) {
      const scanGrad = ctx.createLinearGradient(scanX - 48, 0, scanX + 12, 0);
      scanGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
      scanGrad.addColorStop(0.75, 'rgba(14, 165, 233, 0.28)');
      scanGrad.addColorStop(1, 'rgba(2, 132, 199, 0.78)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(Math.max(shelfX + 8, scanX - 48), shelfY + 46, 56, shelfH - 56);
    }

    // Realistic magnifying glass gliding from terminal to shelf matrix
    const mgX = t < 5.6 ? lerp(286, startX, easeOutCubic(segmentProgress(t, 4.8, 5.6))) : scanX;
    const mgY = t < 5.6 ? lerp(304, 240, easeOutCubic(segmentProgress(t, 4.8, 5.6))) : 240 + Math.sin(t * 4.2) * 75;

    ctx.save();
    ctx.translate(mgX, mgY);
    // Handle
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(16, 16);
    ctx.lineTo(34, 34);
    ctx.stroke();
    // Lens glass
    ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    // Metallic rim
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 5;
    ctx.stroke();
    // Keyword inside lens
    ctx.fillStyle = '#0369A1';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('算法', 0, 0);
    ctx.restore();
    ctx.restore();
  }

  // Flow arrow from terminal to bookshelf
  drawFlowArrow(ctx, 326, 304, 354, 304, '#0284C7', easeOutCubic(segmentProgress(t, 4.5, 5.5)), true, t);

  // Right Panel: Ranked Search Results + Aisle Light Guidance
  const resX = 736;
  const resY = 82;
  const resW = 200;
  const resH = 382;
  drawSoftShadowCard(ctx, resX, resY, resW, resH, 12, '#FFFFFF', '#CBD5E1');
  fillRoundRect(ctx, resX + 6, resY + 6, resW - 12, 34, 8, '#0284C7');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('相关度排序结果', resX + resW / 2, resY + 23);

  // Flow arrow from shelf to results
  drawFlowArrow(ctx, 712, 260, 734, 260, '#0284C7', easeOutCubic(segmentProgress(t, 11.2, 12.2)), true, t);

  const matchedBooks = BOOK_GRID.filter((b) => b.matchRank > 0).sort((a, b) => a.matchRank - b.matchRank);

  if (t < 11.6) {
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 12.5px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(t < 5.5 ? '等待输入关键词...' : '正在扫描比对标签...', resX + resW / 2, resY + 190);
  } else {
    matchedBooks.forEach((book, idx) => {
      const cardProg = easeOutBack(segmentProgress(t, 11.8 + idx * 1.1, 13.4 + idx * 1.1));
      if (cardProg <= 0) return;

      const cy = resY + 52 + idx * 96;
      ctx.save();
      ctx.globalAlpha = Math.min(1, cardProg * 1.2);
      ctx.translate(resX + 12, cy + (1 - cardProg) * 18);

      const highlightBorder = p4 > 0 ? '#059669' : '#0284C7';
      fillRoundRect(ctx, 0, 0, resW - 24, 84, 8, '#F8FAFC', highlightBorder, 1.5);

      // Rank & title
      ctx.fillStyle = '#0369A1';
      ctx.font = `700 12.5px ${FONT_FAMILY}`;
      ctx.textAlign = 'left';
      ctx.fillText(`第${book.matchRank}名  ${book.title}`, 10, 20);

      // Relevance bar
      const barW = (resW - 44) * (book.score / 100) * easeOutCubic(segmentProgress(t, 12.4 + idx * 1.1, 14.5 + idx * 1.1));
      fillRoundRect(ctx, 10, 34, resW - 44, 10, 5, '#E2E8F0');
      fillRoundRect(ctx, 10, 34, Math.max(8, barW), 10, 5, '#0284C7');

      // Score & Stars
      ctx.fillStyle = '#475569';
      ctx.font = `600 11px ${MONO_FAMILY}`;
      ctx.fillText(`相关度 ${book.score}%`, 10, 58);
      ctx.fillStyle = '#F59E0B';
      ctx.textAlign = 'right';
      ctx.fillText('★★★★★'.slice(0, 6 - idx), resW - 34, 58);

      // Physical shelf indicator badge (Phase 4)
      if (p4 > 0) {
        ctx.fillStyle = '#047857';
        ctx.font = `700 10.5px ${FONT_FAMILY}`;
        ctx.textAlign = 'left';
        ctx.fillText(`书架亮灯：${book.shelfCode}`, 10, 74);
      }

      ctx.restore();
    });

    // Bottom takeaway strip inside results card
    if (p4 > 0.25) {
      fillRoundRect(ctx, resX + 12, resY + 340, resW - 24, 30, 6, '#DCFCE7', '#059669', 1);
      ctx.fillStyle = '#047857';
      ctx.font = `700 11.5px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.fillText('快速 · 准确 · 定位书架', resX + resW / 2, resY + 355);
    }
  }

  // Bottom scientific formula ribbon
  fillRoundRect(ctx, 24, 480, 912, 44, 10, 'rgba(255,255,255,0.94)', '#CBD5E1', 1);
  ctx.fillStyle = '#334155';
  ctx.font = `600 13px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    '搜索引擎原理：输入关键词  →  与海量图书索引库高速匹配  →  按相关度打分排序  →  精准呈现结果与书架位置',
    STAGE_W / 2,
    502
  );
}
