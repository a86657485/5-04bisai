import { CheckCircle2, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { StationSpec } from '../data/stations';
import {
  formatTimeSec,
  getActiveNarration,
  getActivePhase,
  splitHighlightText,
} from '../engine/timeline';
import { AnimationCanvas } from './AnimationCanvas';

interface ClassroomPopupModalProps {
  station: StationSpec;
  isOpen: boolean;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  onClose: () => void;
  onFinishExperience: (stationId: number) => void;
}

export function ClassroomPopupModal({
  station,
  isOpen,
  voiceEnabled,
  onToggleVoice,
  onClose,
  onFinishExperience,
}: ClassroomPopupModalProps) {
  const [timeSec, setTimeSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [seekNonce, setSeekNonce] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setTimeSec(0);
    setIsPlaying(true);
    setUnlocked(false);
    setSeekNonce((n) => n + 1);
  }, [isOpen, station.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeNarration = getActiveNarration(station, timeSec);
  const activePhase = getActivePhase(station, timeSec);
  const captionParts = splitHighlightText(activeNarration.text, activeNarration.keywords);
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-station-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-4xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>站前算法动画导学弹窗</span>
              <span aria-hidden="true">·</span>
              <span>第{station.code}站</span>
              <span aria-hidden="true">·</span>
              <span>{station.landmark}</span>
            </div>
            <h2 id="popup-station-title" className="text-lg font-bold text-slate-900 truncate mt-0.5">
              {station.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭站前导学弹窗"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Animation Stage */}
        <div className="p-6 space-y-4">
          <AnimationCanvas
            stationId={station.id}
            durationSec={station.durationSec}
            isPlaying={isPlaying}
            speed={1}
            externalTime={timeSec}
            seekNonce={seekNonce}
            onTimeSync={setTimeSec}
            onComplete={() => {
              setIsPlaying(false);
              setUnlocked(true);
            }}
            testId="popup-animation-canvas"
          />

          {/* Synchronized Highlighted Narration */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
            <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">{activePhase.label}</span>
              <span className="font-mono-num">
                {formatTimeSec(timeSec)} / {formatTimeSec(station.durationSec)} ({progressPct}%)
              </span>
            </div>
            <p className="text-[15px] leading-relaxed text-slate-800">
              {captionParts.map((part, idx) =>
                part.highlighted ? (
                  <strong
                    key={idx}
                    className="font-bold text-[#0369A1] bg-[#E0F2FE] px-1 rounded"
                  >
                    {part.text}
                  </strong>
                ) : (
                  <span key={idx}>{part.text}</span>
                )
              )}
            </p>
          </div>

          {/* Scrubber & Controls */}
          <div className="space-y-3">
            <input
              type="range"
              aria-label="导学弹窗播放进度"
              min={0}
              max={station.durationSec}
              step={0.1}
              value={timeSec}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="timeline-slider w-full"
              style={{
                background: `linear-gradient(to right, #0284C7 ${progressPct}%, #E2E8F0 ${progressPct}%)`,
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? '暂停' : '继续播放'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>重播导学</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleVoice}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4 text-[#0284C7]" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
                  <span>{voiceEnabled ? '配音开' : '配音关'}</span>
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
                    className="rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    教师快速跳过
                  </button>
                )}

                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onFinishExperience(station.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    unlocked
                      ? 'bg-[#059669] text-white hover:bg-[#047857]'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{unlocked ? '开始体验本站' : `看完导学解锁 (${progressPct}%)`}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
