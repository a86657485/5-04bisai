import test from 'node:test';
import assert from 'node:assert/strict';
import { STATIONS } from '../data/stations';
import {
  clamp,
  computeCompletionStats,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  filterStationsByTrack,
  formatTimeSec,
  getActiveIpoStage,
  getActiveNarration,
  getActivePhase,
  getAdjacentStationId,
  getSpeakerMeta,
  mapPiecewiseTime,
  parsePopupQueryParams,
  resolveStationById,
  segmentProgress,
  splitHighlightText,
} from './timeline';

test('all 8 Longgang stations run 30s with contiguous narration, dual-character bubbles, and 4 synchronized phases', () => {
  assert.equal(STATIONS.length, 8);
  const morning = filterStationsByTrack(STATIONS, 'morning');
  const afternoon = filterStationsByTrack(STATIONS, 'afternoon');
  assert.equal(morning.length, 3);
  assert.equal(afternoon.length, 5);

  for (const station of STATIONS) {
    assert.equal(
      station.durationSec,
      30,
      `Station ${station.id} duration ${station.durationSec}s expected 30s`
    );
    assert.equal(station.phases.length, 4, `Station ${station.id} must have 4 phases`);
    assert.equal(station.phases[0].start, 0);
    assert.equal(station.phases[station.phases.length - 1].end, station.durationSec);

    assert.equal(station.narration[0].start, 0);
    assert.equal(station.narration[station.narration.length - 1].end, station.durationSec);
    assert.ok(station.algoName.trim().length >= 4, `Station ${station.id} missing algoName`);
    assert.ok(station.takeaway.trim().length >= 12, `Station ${station.id} missing takeaway`);
    assert.ok(
      station.textbookExtensions.length >= 3,
      `Station ${station.id} should have at least 3 textbookExtensions`
    );

    const speakers = new Set<string>();
    for (let i = 0; i < station.narration.length; i++) {
      const seg = station.narration[i];
      if (i > 0) {
        assert.equal(
          seg.start,
          station.narration[i - 1].end,
          `Station ${station.id} narration gap at index ${i}`
        );
      }
      assert.ok(seg.speaker === 'lin' || seg.speaker === 'suan');
      speakers.add(seg.speaker);
      assert.ok(seg.bubble.trim().length >= 6, `Station ${station.id} seg ${i} missing bubble`);
      assert.ok(seg.keywords.length > 0, `Station ${station.id} seg ${i} must have keywords`);
      for (const kw of seg.keywords) {
        assert.ok(
          seg.text.includes(kw),
          `Station ${station.id} seg ${i} keyword "${kw}" not found in "${seg.text}"`
        );
      }
    }
    assert.equal(speakers.size, 2, `Station ${station.id} should feature both 小林 and 龙小算`);
  }
});

test('math helpers and easing functions stay bounded and deterministic', () => {
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(segmentProgress(5, 0, 10), 0.5);
  assert.equal(segmentProgress(-2, 0, 10), 0);
  assert.equal(segmentProgress(12, 0, 10), 1);

  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeOutBack(0), 0);
  assert.equal(Math.round(easeOutBack(1) * 1000) / 1000, 1);
});

test('time formatting and active phase/narration lookup work across boundaries', () => {
  assert.equal(formatTimeSec(0), '00:00');
  assert.equal(formatTimeSec(24.9), '00:24');
  assert.equal(formatTimeSec(65), '01:05');

  const st5 = STATIONS[4];
  assert.equal(getActivePhase(st5, 1).id, 'p1');
  assert.equal(getActiveIpoStage(st5, 1), 'input');
  assert.equal(getActivePhase(st5, 10).id, 'p2');
  assert.equal(getActiveIpoStage(st5, 10), 'process');
  assert.equal(getActivePhase(st5, 29.5).id, 'p4');
  assert.equal(getActiveIpoStage(st5, 29.5), 'output');

  const seg = getActiveNarration(st5, 18);
  assert.ok(seg.text.includes('特征库'));
  assert.equal(seg.speaker, 'suan');
});

test('mapPiecewiseTime maps 30s playback stops cleanly onto canonical animation stops', () => {
  const src = [0, 7.5, 15, 22.5, 30];
  const dst = [0, 5.5, 11.5, 17.5, 23];
  assert.equal(mapPiecewiseTime(-1, src, dst), 0);
  assert.equal(mapPiecewiseTime(0, src, dst), 0);
  assert.equal(mapPiecewiseTime(7.5, src, dst), 5.5);
  assert.equal(mapPiecewiseTime(15, src, dst), 11.5);
  assert.equal(mapPiecewiseTime(22.5, src, dst), 17.5);
  assert.equal(mapPiecewiseTime(30, src, dst), 23);
  assert.equal(mapPiecewiseTime(35, src, dst), 23);
  assert.equal(mapPiecewiseTime(11.25, src, dst), 8.5);
});

test('keyword highlighter splits narration accurately without losing characters', () => {
  const text = '搜索引擎立刻将关键词与海量数据库匹配！';
  const parts = splitHighlightText(text, ['搜索引擎', '关键词', '匹配']);
  assert.equal(parts.map((p) => p.text).join(''), text);
  const highlighted = parts.filter((p) => p.highlighted).map((p) => p.text);
  assert.deepEqual(highlighted, ['搜索引擎', '关键词', '匹配']);
});

test('completion stats deduplicate watched station IDs and ignore invalid IDs', () => {
  const stats = computeCompletionStats(STATIONS, [1, 1, 2, 5, 999]);
  assert.equal(stats.watchedCount, 3);
  assert.equal(stats.totalCount, 8);
  assert.equal(stats.percent, 38);
});

test('station resolution, adjacent wrapping, speaker metadata, and popup query params work deterministically', () => {
  assert.equal(resolveStationById(STATIONS, 6).id, 6);
  assert.equal(resolveStationById(STATIONS, 999).id, 1);

  assert.equal(getAdjacentStationId(STATIONS, 1, -1), 8);
  assert.equal(getAdjacentStationId(STATIONS, 8, 1), 1);
  assert.equal(getAdjacentStationId(STATIONS, 4, 1), 5);

  assert.equal(getSpeakerMeta('lin').name, '小林');
  assert.equal(getSpeakerMeta('suan').name, '龙小算');

  const validIds = STATIONS.map((s) => s.id);
  assert.deepEqual(parsePopupQueryParams('?station=5&popup=1', validIds), {
    stationId: 5,
    openPopup: true,
  });
  assert.deepEqual(parsePopupQueryParams('?station=99&popup=true', validIds), {
    stationId: null,
    openPopup: true,
  });
  assert.deepEqual(parsePopupQueryParams('', validIds), {
    stationId: null,
    openPopup: false,
  });
});

test('all 8 stations provide comprehensive textbook coreRole, keyTerm glossary, and aligned phase-narration boundaries', () => {
  for (const station of STATIONS) {
    assert.ok(station.coreRole.trim().length >= 8, `Station ${station.id} missing textbook coreRole`);
    assert.ok(station.keyTerm.term.trim().length >= 2, `Station ${station.id} missing keyTerm.term`);
    assert.ok(
      station.keyTerm.explanation.trim().length >= 12,
      `Station ${station.id} missing clear keyTerm.explanation`
    );
    assert.ok(station.sciencePoints.length >= 3, `Station ${station.id} should have at least 3 sciencePoints`);
    assert.equal(
      station.phases.length,
      station.narration.length,
      `Station ${station.id} phases and narration count mismatch`
    );
    for (let i = 0; i < station.phases.length; i++) {
      assert.equal(
        station.phases[i].start,
        station.narration[i].start,
        `Station ${station.id} phase ${i} start does not align with narration start`
      );
      assert.equal(
        station.phases[i].end,
        station.narration[i].end,
        `Station ${station.id} phase ${i} end does not align with narration end`
      );
    }
  }
});

test('all 8 stations stay within Grade 5 reading-speed conciseness budgets', () => {
  for (const station of STATIONS) {
    assert.ok(
      station.takeaway.length <= 26,
      `Station ${station.id} takeaway too long (${station.takeaway.length})`
    );
    assert.ok(
      station.ipo.input.length <= 24 &&
        station.ipo.process.length <= 24 &&
        station.ipo.output.length <= 24,
      `Station ${station.id} IPO text too long`
    );
    assert.ok(
      station.mythBuster.myth.length <= 24 && station.mythBuster.truth.length <= 26,
      `Station ${station.id} mythBuster too long`
    );
    for (const pt of station.sciencePoints) {
      assert.ok(pt.length <= 28, `Station ${station.id} sciencePoint too long: ${pt}`);
    }
    for (const ext of station.textbookExtensions) {
      assert.ok(ext.length <= 15, `Station ${station.id} extension too long: ${ext}`);
    }
    for (const seg of station.narration) {
      assert.ok(seg.bubble.length <= 12, `Station ${station.id} bubble too long: ${seg.bubble}`);
      assert.ok(seg.text.length <= 28, `Station ${station.id} narration too long: ${seg.text}`);
    }
  }
});

