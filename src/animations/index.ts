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

export function renderStationFrame(
  stationId: number,
  ctx: CanvasRenderingContext2D,
  timeSec: number
): void {
  const renderer = STATION_RENDERERS[stationId] ?? renderStation1Search;
  ctx.save();
  renderer(ctx, timeSec);
  ctx.restore();
}
