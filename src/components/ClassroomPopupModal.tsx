import { CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { StationSpec } from '../data/stations';
import { getAdjacentStationId } from '../engine/timeline';
import { stopSpeech } from '../utils/speech';
import { IntegratedStagePlayer } from './IntegratedStagePlayer';

interface ClassroomPopupModalProps {
  stations: readonly StationSpec[];
  station: StationSpec;
  isOpen: boolean;
  voiceEnabled: boolean;
  watchedIds: readonly number[];
  onToggleVoice: () => void;
  onSelectStation: (stationId: number) => void;
  onClose: () => void;
  onFinishExperience: (stationId: number) => void;
}

export function ClassroomPopupModal({
  stations,
  station,
  isOpen,
  voiceEnabled,
  watchedIds,
  onToggleVoice,
  onSelectStation,
  onClose,
  onFinishExperience,
}: ClassroomPopupModalProps) {
  const [timeSec, setTimeSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [seekNonce, setSeekNonce] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      stopSpeech();
      return;
    }
    setTimeSec(0);
    setIsPlaying(true);
    setUnlocked(watchedIds.includes(station.id));
    setSeekNonce((n) => n + 1);
  }, [isOpen, station.id, watchedIds]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopSpeech();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progressPct = Math.min(100, Math.round((timeSec / station.durationSec) * 100));

  const handleReplay = () => {
    setTimeSec(0);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
  };

  const handleSeek = (val: number) => {
    setTimeSec(val);
    setSeekNonce((n) => n + 1);
    if (val >= station.durationSec - 0.1) {
      setUnlocked(true);
    }
  };

  const handleJumpPhase = (startSec: number) => {
    setTimeSec(startSec + 0.05);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
  };

  const handleSwitchStation = (nextId: number) => {
    stopSpeech();
    onSelectStation(nextId);
  };

  const prevId = getAdjacentStationId(stations, station.id, -1);
  const nextId = getAdjacentStationId(stations, station.id, 1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-station-title"
      data-testid="station-popup-modal"
      data-popup-station-id={station.id}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          stopSpeech();
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-3 sm:p-5"
    >
      <div className="w-full max-w-6xl max-h-[94vh] flex flex-col rounded-2xl bg-[#F6F8FB] border border-slate-200 shadow-2xl overflow-hidden">
        {/* Modal Header with Quick 8-Station Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-white border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0369A1]">独立动画微课弹窗</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">第{station.code}站</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{station.landmark}</span>
            </div>
            <h2
              id="popup-station-title"
              className="text-base sm:text-lg font-bold text-slate-900 truncate mt-0.5"
            >
              {station.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact 1-8 Station Quick Jump Bar */}
            <div
              className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-slate-100"
              role="group"
              aria-label="弹窗内快速切换8站动画"
            >
              {stations.map((st) => {
                const isActive = st.id === station.id;
                const isDone = watchedIds.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSwitchStation(st.id)}
                    aria-label={`切换到第${st.code}站：${st.domain}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-7 min-w-7 px-2 rounded-md text-xs font-mono-num font-bold transition-colors ${
                      isActive
                        ? 'bg-[#0284C7] text-white shadow-sm'
                        : isDone
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {st.code}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              aria-label="关闭独立动画弹窗"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Integrated Stage + Fused Principle Analysis */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4">
          <IntegratedStagePlayer
            station={station}
            timeSec={timeSec}
            isPlaying={isPlaying}
            speed={speed}
            seekNonce={seekNonce}
            voiceEnabled={voiceEnabled}
            onTimeSync={setTimeSec}
            onComplete={() => {
              setIsPlaying(false);
              setUnlocked(true);
            }}
            onTogglePlay={() => {
              if (!isPlaying && timeSec >= station.durationSec - 0.1) {
                handleReplay();
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            onReplay={handleReplay}
            onSeek={handleSeek}
            onJumpPhase={handleJumpPhase}
            onSpeedChange={setSpeed}
            onToggleVoice={onToggleVoice}
            canvasTestId="popup-animation-canvas"
            compact
          />
        </div>

        {/* Modal Footer: Station Switchers + Completion Unlock */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-white border-t border-slate-200 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSwitchStation(prevId)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>上一站</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchStation(nextId)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <span>下一站</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!unlocked && (
              <button
                type="button"
                onClick={() => {
                  setUnlocked(true);
                  onFinishExperience(station.id);
                }}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                教师快速打卡
              </button>
            )}

            <button
              type="button"
              disabled={!unlocked}
              onClick={() => onFinishExperience(station.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                unlocked
                  ? 'bg-[#059669] text-white hover:bg-[#047857]'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{unlocked ? '完成本站并关闭' : `观看导学中 (${progressPct}%)`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
