import type {
  AnimationPhase,
  IpoStage,
  NarrationSegment,
  SpeakerId,
  StationSpec,
  TrackType,
} from '../data/stations';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Normalized progress [0, 1] of currentTime within [start, end].
 */
export function segmentProgress(time: number, start: number, end: number): number {
  if (end <= start) return time >= end ? 1 : 0;
  return clamp((time - start) / (end - start), 0, 1);
}

/**
 * Piecewise-linearly maps playback time along sourceStops onto targetStops,
 * preserving exact synchronization at every phase boundary.
 */
export function mapPiecewiseTime(
  timeSec: number,
  sourceStops: readonly number[],
  targetStops: readonly number[]
): number {
  const n = Math.min(sourceStops.length, targetStops.length);
  if (n === 0) return timeSec;
  if (n === 1 || timeSec <= sourceStops[0]) return targetStops[0];
  if (timeSec >= sourceStops[n - 1]) return targetStops[n - 1];

  for (let i = 0; i < n - 1; i++) {
    const s0 = sourceStops[i];
    const s1 = sourceStops[i + 1];
    if (timeSec <= s1) {
      const ratio = s1 <= s0 ? 0 : (timeSec - s0) / (s1 - s0);
      return lerp(targetStops[i], targetStops[i + 1], clamp(ratio, 0, 1));
    }
  }
  return targetStops[n - 1];
}

export function easeOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutBack(t: number): number {
  const c = clamp(t, 0, 1);
  if (c === 0) return 0;
  if (c === 1) return 1;
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

export function formatTimeSec(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function getActiveNarration(station: StationSpec, timeSec: number): NarrationSegment {
  const clamped = clamp(timeSec, 0, station.durationSec);
  for (let i = 0; i < station.narration.length; i++) {
    const seg = station.narration[i];
    if (clamped >= seg.start && (clamped < seg.end || i === station.narration.length - 1)) {
      return seg;
    }
  }
  return station.narration[0];
}

export function getActivePhase(station: StationSpec, timeSec: number): AnimationPhase {
  const clamped = clamp(timeSec, 0, station.durationSec);
  for (let i = 0; i < station.phases.length; i++) {
    const phase = station.phases[i];
    if (clamped >= phase.start && (clamped < phase.end || i === station.phases.length - 1)) {
      return phase;
    }
  }
  return station.phases[0];
}

export function getActiveIpoStage(station: StationSpec, timeSec: number): IpoStage {
  return getActivePhase(station, timeSec).ipoStage;
}

export type TrackFilter = 'all' | TrackType;

export function filterStationsByTrack(stations: StationSpec[], filter: TrackFilter): StationSpec[] {
  if (filter === 'all') return stations;
  return stations.filter((s) => s.track === filter);
}

export function resolveStationById(
  stations: readonly StationSpec[],
  stationId: number
): StationSpec {
  return stations.find((s) => s.id === stationId) ?? stations[0];
}

export function getAdjacentStationId(
  stations: readonly StationSpec[],
  currentId: number,
  delta: -1 | 1
): number {
  if (stations.length === 0) return currentId;
  const idx = stations.findIndex((s) => s.id === currentId);
  if (idx === -1) return stations[0].id;
  const nextIdx = (idx + delta + stations.length) % stations.length;
  return stations[nextIdx].id;
}

export interface SpeakerMeta {
  id: SpeakerId;
  name: string;
  role: string;
}

export function getSpeakerMeta(speaker: SpeakerId): SpeakerMeta {
  if (speaker === 'lin') {
    return { id: 'lin', name: '小林', role: '五年级研学同学' };
  }
  return { id: 'suan', name: '龙小算', role: 'AI算法科普向导' };
}

export interface PopupQueryResult {
  stationId: number | null;
  openPopup: boolean;
}

/**
 * Parses URL query parameters like ?station=5&popup=1 so any of the 8 stations
 * can be deep-linked directly into standalone popup mode.
 */
export function parsePopupQueryParams(
  search: string,
  validStationIds: readonly number[]
): PopupQueryResult {
  if (!search) return { stationId: null, openPopup: false };
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const rawStation = params.get('station');
  const parsedNum = rawStation ? Number.parseInt(rawStation, 10) : Number.NaN;
  const stationId = validStationIds.includes(parsedNum) ? parsedNum : null;
  const popupParam = params.get('popup');
  const openPopup = popupParam === '1' || popupParam === 'true';
  return { stationId, openPopup };
}

export function computeCompletionStats(
  stations: StationSpec[],
  watchedIds: number[]
): { watchedCount: number; totalCount: number; percent: number } {
  const validSet = new Set(stations.map((s) => s.id));
  const uniqueWatched = new Set(watchedIds.filter((id) => validSet.has(id)));
  const totalCount = stations.length;
  const watchedCount = uniqueWatched.size;
  const percent = totalCount === 0 ? 0 : Math.round((watchedCount / totalCount) * 100);
  return { watchedCount, totalCount, percent };
}

/**
 * Splits a narration string into plain and keyword-highlighted runs.
 */
export interface HighlightPart {
  text: string;
  highlighted: boolean;
}

export function splitHighlightText(text: string, keywords: string[]): HighlightPart[] {
  if (!keywords.length) return [{ text, highlighted: false }];
  const escaped = keywords
    .filter((k) => k.trim().length > 0)
    .sort((a, b) => b.length - a.length)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!escaped.length) return [{ text, highlighted: false }];

  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const rawParts = text.split(regex).filter((p) => p.length > 0);
  const keywordSet = new Set(keywords);
  return rawParts.map((part) => ({
    text: part,
    highlighted: keywordSet.has(part),
  }));
}
