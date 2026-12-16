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
  segmentProgress,
  splitHighlightText,
} from './timeline';

test('all 8 Longgang stations conform to lesson plan durations (20-25s) and contiguous narration', () => {
  assert.equal(STATIONS.length, 8);
  const morning = filterStationsByTrack(STATIONS, 'morning');
  const afternoon = filterStationsByTrack(STATIONS, 'afternoon');
  assert.equal(morning.length, 3);
  assert.equal(afternoon.length, 5);

  for (const station of STATIONS) {
    assert.ok(
      station.durationSec >= 20 && station.durationSec <= 25,
      `Station ${station.id} duration ${station.durationSec}s out of 20-25s lesson plan window`
    );
    assert.equal(station.phases.length, 4, `Station ${station.id} must have 4 phases`);
    assert.equal(station.phases[0].start, 0);
    assert.equal(station.phases[station.phases.length - 1].end, station.durationSec);

    assert.equal(station.narration[0].start, 0);
    assert.equal(station.narration[station.narration.length - 1].end, station.durationSec);

    for (let i = 0; i < station.narration.length; i++) {
      const seg = station.narration[i];
      if (i > 0) {
        assert.equal(
          seg.start,
          station.narration[i - 1].end,
          `Station ${station.id} narration gap at index ${i}`
        );
      }
      assert.ok(seg.keywords.length > 0, `Station ${station.id} seg ${i} must have keywords`);
      for (const kw of seg.keywords) {
        assert.ok(
          seg.text.includes(kw),
          `Station ${station.id} seg ${i} keyword "${kw}" not found in "${seg.text}"`
        );
      }
    }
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

  const st5 = STATIONS[4]; // Station 5: Face recognition + sports
  assert.equal(getActivePhase(st5, 1).id, 'p1');
  assert.equal(getActiveIpoStage(st5, 1), 'input');
  assert.equal(getActivePhase(st5, 10).id, 'p2');
  assert.equal(getActiveIpoStage(st5, 10), 'process');
  assert.equal(getActivePhase(st5, 24.5).id, 'p4');
  assert.equal(getActiveIpoStage(st5, 24.5), 'output');

  const seg = getActiveNarration(st5, 15);
  assert.ok(seg.text.includes('特征库'));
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
