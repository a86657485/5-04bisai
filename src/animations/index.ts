import { mapPiecewiseTime } from '../engine/timeline';
import { renderStation1Search } from './station1Search';
import { renderStation2Traffic } from './station2Traffic';
import { renderStation3Shopping } from './station3Shopping';
import { renderStation4Translation } from './station4Translation';
import { renderStation5SportsFace } from './station5SportsFace';
import { renderStation6ImageRec } from './station6ImageRec';
import { renderStation7Medical } from './station7Medical';
import { renderStation8Art } from './station8Art';

export type StationRenderer = (ctx: CanvasRenderingContext2D, timeSec: number) => void;

export const STATION_RENDERERS: Record<number, StationRenderer> = {
  1: renderStation1Search,
  2: renderStation2Traffic,
  3: renderStation3Shopping,
  4: renderStation4Translation,
  5: renderStation5SportsFace,
  6: renderStation6ImageRec,
  7: renderStation7Medical,
  8: renderStation8Art,
};

const PLAYBACK_STOPS_30S = [0, 7.5, 15, 22.5, 30] as const;

export const STATION_CANONICAL_STOPS: Record<number, readonly number[]> = {
  1: [0, 5.5, 11.5, 17, 22],
  2: [0, 5.5, 11.5, 17, 22],
  3: [0, 6, 11.5, 17.5, 24],
  4: [0, 5.5, 11, 17, 22],
  5: [0, 6.5, 13, 19, 25],
  6: [0, 5.5, 11.5, 17, 23],
  7: [0, 5.5, 11.5, 17.5, 23],
  8: [0, 6, 12, 18.5, 24],
};

export function renderStationFrame(
  stationId: number,
  ctx: CanvasRenderingContext2D,
  timeSec: number
): void {
  const renderer = STATION_RENDERERS[stationId] ?? renderStation1Search;
  const canonicalStops = STATION_CANONICAL_STOPS[stationId] ?? STATION_CANONICAL_STOPS[1];
  const mappedTime = mapPiecewiseTime(timeSec, PLAYBACK_STOPS_30S, canonicalStops);
  ctx.save();
  renderer(ctx, mappedTime);
  ctx.restore();
}
