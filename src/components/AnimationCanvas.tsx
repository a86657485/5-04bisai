import { useEffect, useRef } from 'react';
import { renderStationFrame } from '../animations';
import { STAGE_H, STAGE_W } from '../animations/drawHelpers';

interface AnimationCanvasProps {
  stationId: number;
  durationSec: number;
  isPlaying: boolean;
  speed: number;
  externalTime: number;
  seekNonce: number;
  onTimeSync: (timeSec: number) => void;
  onComplete: () => void;
  testId?: string;
}

export function AnimationCanvas({
  stationId,
  durationSec,
  isPlaying,
  speed,
  externalTime,
  seekNonce,
  onTimeSync,
  onComplete,
  testId = 'animation-canvas',
}: AnimationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef<number>(externalTime);
  const completedRef = useRef<boolean>(false);

  const propsRef = useRef({
    stationId,
    durationSec,
    isPlaying,
    speed,
    onTimeSync,
    onComplete,
  });
  propsRef.current = { stationId, durationSec, isPlaying, speed, onTimeSync, onComplete };

  const drawFrame = (stId: number, tSec: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(STAGE_W * dpr);
    const targetH = Math.round(STAGE_H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderStationFrame(stId, ctx, tSec);
  };

  // Synchronize explicit seeks or station changes into internal time ref and redraw once immediately
  useEffect(() => {
    timeRef.current = externalTime;
    completedRef.current = externalTime >= durationSec - 0.02;
    drawFrame(stationId, timeRef.current);
  }, [stationId, seekNonce, durationSec, externalTime]);

  // Run 60fps requestAnimationFrame loop ONLY while actively playing (zero idle CPU load when paused or behind modal)
  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTimestamp = performance.now();
    let lastUiSync = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      const { stationId: stId, speed: spd, durationSec: dur } = propsRef.current;

      if (!completedRef.current) {
        const nextTime = timeRef.current + dt * spd;
        if (nextTime >= dur) {
          timeRef.current = dur;
          completedRef.current = true;
          drawFrame(stId, dur);
          propsRef.current.onTimeSync(dur);
          propsRef.current.onComplete();
          return;
        }
        timeRef.current = nextTime;
        drawFrame(stId, nextTime);
        if (now - lastUiSync >= 95) {
          lastUiSync = now;
          propsRef.current.onTimeSync(nextTime);
        }
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, stationId, seekNonce]);

  return (
    <div className="relative w-full aspect-video bg-[#F8FAFC] overflow-hidden rounded-xl border border-slate-200">
      <canvas
        ref={canvasRef}
        data-testid={testId}
        data-station-id={stationId}
        data-time={externalTime.toFixed(1)}
        aria-label={`第${stationId}站2D教学动画画布`}
        className="block w-full h-full"
      />
    </div>
  );
}
