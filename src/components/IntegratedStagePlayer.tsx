import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { IpoStage, StationSpec } from '../data/stations';
import {
  formatTimeSec,
  getActiveIpoStage,
  getActiveNarration,
  getActivePhase,
  getSpeakerMeta,
  splitHighlightText,
} from '../engine/timeline';
import { speakZh, stopSpeech } from '../utils/speech';
import { AnimationCanvas } from './AnimationCanvas';
import { CharacterAvatar } from './CharacterAvatar';

type PrincipleTab = 'ipo' | 'concept' | 'extensions';

interface IntegratedStagePlayerProps {
  station: StationSpec;
  timeSec: number;
  isPlaying: boolean;
  speed: number;
  seekNonce: number;
  voiceEnabled: boolean;
  onTimeSync: (timeSec: number) => void;
  onComplete: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSeek: (timeSec: number) => void;
  onJumpPhase: (startSec: number) => void;
  onSpeedChange: (speed: number) => void;
  onToggleVoice?: () => void;
  onPrevStation?: () => void;
  onNextStation?: () => void;
  onOpenPopup?: () => void;
  canvasTestId?: string;
  compact?: boolean;
}

const IPO_STEPS: Array<{ key: IpoStage; step: string; label: string; en: string }> = [
  { key: 'input', step: '01', label: '输入', en: 'Input' },
  { key: 'process', step: '02', label: '处理', en: 'Process' },
  { key: 'output', step: '03', label: '输出', en: 'Output' },
];

export function IntegratedStagePlayer({
  station,
  timeSec,
  isPlaying,
  speed,
  seekNonce,
  voiceEnabled,
  onTimeSync,
  onComplete,
  onTogglePlay,
  onReplay,
  onSeek,
  onJumpPhase,
  onSpeedChange,
  onToggleVoice,
  onPrevStation,
  onNextStation,
  onOpenPopup,
  canvasTestId = 'animation-canvas',
  compact = false,
}: IntegratedStagePlayerProps) {
  const [principleTab, setPrincipleTab] = useState<PrincipleTab>('ipo');

  const activeNarration = useMemo(
    () => getActiveNarration(station, timeSec),
    [station, timeSec]
  );
  const activePhase = useMemo(
    () => getActivePhase(station, timeSec),
    [station, timeSec]
  );
  const activeIpo = useMemo(
    () => getActiveIpoStage(station, timeSec),
    [station, timeSec]
  );
  const speakerMeta = useMemo(
    () => getSpeakerMeta(activeNarration.speaker),
    [activeNarration.speaker]
  );
  const captionParts = useMemo(
    () => splitHighlightText(activeNarration.text, activeNarration.keywords),
    [activeNarration]
  );

  const progressPct = Math.min(100, (timeSec / station.durationSec) * 100);

  // Trigger Chinese voiceover cleanly when phase/station changes while playing & enabled
  const lastSpokenKeyRef = useRef<string>('');
  useEffect(() => {
    if (!voiceEnabled || !isPlaying) {
      stopSpeech();
      lastSpokenKeyRef.current = '';
      return;
    }
    const segKey = `${station.id}-${activePhase.id}`;
    if (lastSpokenKeyRef.current !== segKey) {
      lastSpokenKeyRef.current = segKey;
      speakZh(activeNarration.text, speed >= 1.2 ? 1.15 : speed <= 0.8 ? 0.92 : 1.04);
    }
  }, [voiceEnabled, isPlaying, station.id, activePhase.id, activeNarration.text, speed]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const currentPhaseIdx = station.phases.findIndex((p) => p.id === activePhase.id);

  const handleStepDelta = (delta: -1 | 1) => {
    const targetIdx = Math.max(0, Math.min(station.phases.length - 1, currentPhaseIdx + delta));
    onJumpPhase(station.phases[targetIdx].start);
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
      {/* Unified Stage Header Ribbon (Single Clean Row) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200">
        <div className="min-w-0 flex items-center gap-2.5 flex-wrap">
          <span className="font-mono-num text-xs font-bold text-[#0369A1] shrink-0">
            第{station.code}站
          </span>
          {!compact ? (
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 truncate">
              {station.title}
            </h1>
          ) : (
            <span className="text-sm font-bold text-slate-900 truncate">{station.algoName}</span>
          )}
          <span aria-hidden="true" className="hidden sm:inline text-slate-300">
            ·
          </span>
          <span className="hidden sm:inline text-xs text-slate-600 truncate">
            {station.landmark}
          </span>
          {!compact && (
            <>
              <span aria-hidden="true" className="hidden xl:inline text-slate-300">
                ·
              </span>
              <span className="hidden xl:inline text-xs text-slate-500">{station.algoName}</span>
            </>
          )}
        </div>

        {/* Live 3-Step IPO Sync Tracker + Action */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            aria-label="当前动画IPO阶段"
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-slate-500"
          >
            {IPO_STEPS.map((item, idx) => {
              const isCurrent = activeIpo === item.key;
              return (
                <span key={item.key} className="inline-flex items-center gap-1">
                  <span
                    className={`px-2 py-0.5 rounded-md transition-colors ${
                      isCurrent
                        ? item.key === 'output'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0284C7] text-white'
                        : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                  {idx < IPO_STEPS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">
                      →
                    </span>
                  )}
                </span>
              );
            })}
          </div>

          {onToggleVoice && (
            <button
              type="button"
              onClick={onToggleVoice}
              aria-pressed={voiceEnabled}
              aria-label={voiceEnabled ? '关闭弹窗语音旁白' : '开启弹窗语音旁白'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                voiceEnabled
                  ? 'bg-[#F0F9FF] border-[#0284C7] text-[#0369A1]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{voiceEnabled ? '旁白已开' : '旁白已关'}</span>
            </button>
          )}

          {onOpenPopup && (
            <button
              type="button"
              onClick={onOpenPopup}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>独立弹窗</span>
            </button>
          )}
        </div>
      </div>

      {/* ====================================================================
          UNIFIED STAGE BODY: Left (16:9 Canvas + Companion + Controls)
          + Right (Fused Live "原理透析" Side-by-Side Inside the Stage!)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN (8 cols): 16:9 Canvas + Companion Dialogue + Timeline & Transport */}
        <div className="lg:col-span-8 p-3.5 sm:p-4 space-y-3">
          {/* 16:9 High-DPI Code-Driven 2D Animation */}
          <AnimationCanvas
            stationId={station.id}
            durationSec={station.durationSec}
            isPlaying={isPlaying}
            speed={speed}
            externalTime={timeSec}
            seekNonce={seekNonce}
            onTimeSync={onTimeSync}
            onComplete={onComplete}
            testId={canvasTestId}
          />

          {/* Compact Dual-Character Companion Dialogue & Highlighted Narration */}
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 flex items-start gap-3">
            <CharacterAvatar
              speaker={activeNarration.speaker}
              size="md"
              className={
                activeNarration.speaker === 'suan'
                  ? 'ring-2 ring-sky-300 mt-0.5'
                  : 'ring-2 ring-amber-300 mt-0.5'
              }
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-0.5">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span
                    className={`font-bold ${
                      activeNarration.speaker === 'suan' ? 'text-[#0369A1]' : 'text-amber-800'
                    }`}
                  >
                    {speakerMeta.name}
                  </span>
                  <span className="text-slate-500">{speakerMeta.role}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-semibold text-[#0369A1]">“{activeNarration.bubble}”</span>
                </div>
                <span className="font-medium text-slate-500 font-mono-num shrink-0">
                  {formatTimeSec(timeSec)} / {formatTimeSec(station.durationSec)}
                </span>
              </div>

              <p
                data-testid={compact ? 'popup-live-caption' : 'live-caption'}
                className="text-[13.5px] leading-relaxed text-slate-800"
              >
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
          </div>

          {/* Scrubber + 4 Phase Jump Buttons */}
          <div className="space-y-1.5">
            <input
              type="range"
              aria-label={compact ? '弹窗动画时间轴' : '动画时间轴'}
              min={0}
              max={station.durationSec}
              step={0.1}
              value={timeSec}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="timeline-slider w-full"
              style={{
                background: `linear-gradient(to right, #0284C7 ${progressPct}%, #E2E8F0 ${progressPct}%)`,
              }}
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {station.phases.map((phase, idx) => {
                const isCurrent = activePhase.id === phase.id;
                const isDone = idx < currentPhaseIdx;
                const ipoLabel =
                  phase.ipoStage === 'input'
                    ? '输入'
                    : phase.ipoStage === 'process'
                      ? '处理'
                      : '输出';
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => onJumpPhase(phase.start)}
                    className={`px-2.5 py-1.5 rounded-lg text-left border transition-colors ${
                      isCurrent
                        ? 'bg-[#F0F9FF] border-[#0284C7] text-[#0369A1]'
                        : isDone
                          ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px] opacity-80">
                      <span className="font-mono-num">0{idx + 1}</span>
                      <span>{ipoLabel}</span>
                    </div>
                    <div className="text-xs font-semibold truncate">{phase.shortLabel}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0284C7] text-white text-xs sm:text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? '暂停' : '播放'}</span>
              </button>

              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重播</span>
              </button>

              <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleStepDelta(-1)}
                  disabled={currentPhaseIdx <= 0}
                  aria-label="上一步动画阶段"
                  className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>上一步</span>
                </button>
                <span className="w-px h-4 bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => handleStepDelta(1)}
                  disabled={currentPhaseIdx >= station.phases.length - 1}
                  aria-label="下一步动画阶段"
                  className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <span>下一步</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {onPrevStation && onNextStation && (
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onPrevStation}
                    aria-label="上一站动画"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNextStation}
                    aria-label="下一站动画"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Speed Segmented Control */}
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg" role="group" aria-label="播放倍速">
              {[0.75, 1, 1.25].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onSpeedChange(spd)}
                  className={`px-2 py-1 text-xs font-semibold font-mono-num rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    speed === spd
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (4 cols, INSIDE THE SAME STAGE CARD): Fused Live "原理透析" Panel */}
        <aside
          aria-label="融合式算法原理透析"
          className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#F8FAFC] flex flex-col"
        >
          {/* Fused Principle Tab Bar */}
          <div className="px-3.5 py-2.5 bg-white border-b border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">实时原理透析</span>
              <span className="text-[11px] text-slate-500 truncate">{station.activityTag}</span>
            </div>
            <div
              className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100"
              role="tablist"
              aria-label="原理透析维度切换"
            >
              <button
                type="button"
                role="tab"
                aria-selected={principleTab === 'ipo'}
                onClick={() => setPrincipleTab('ipo')}
                className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  principleTab === 'ipo'
                    ? 'bg-white text-[#0369A1] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>IPO透视</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={principleTab === 'concept'}
                onClick={() => setPrincipleTab('concept')}
                className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  principleTab === 'concept'
                    ? 'bg-white text-[#0369A1] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>概念辟谣</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={principleTab === 'extensions'}
                onClick={() => setPrincipleTab('extensions')}
                className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  principleTab === 'extensions'
                    ? 'bg-white text-[#0369A1] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>教材拓展</span>
              </button>
            </div>
          </div>

          {/* Synchronized Principle Body */}
          <div className="p-3.5 flex-1 flex flex-col gap-2.5">
            {principleTab === 'ipo' && (
              <>
                <div className="space-y-2">
                  {IPO_STEPS.map((item) => {
                    const isCurrent = activeIpo === item.key;
                    const content = station.ipo[item.key];
                    return (
                      <div
                        key={item.key}
                        data-ipo-card={item.key}
                        data-active={isCurrent ? 'true' : 'false'}
                        className={`rounded-xl border px-3 py-2.5 transition-colors ${
                          isCurrent
                            ? item.key === 'output'
                              ? 'bg-emerald-50/90 border-emerald-500'
                              : 'bg-[#F0F9FF] border-[#0284C7]'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs mb-1">
                          <span
                            className={`font-bold ${
                              isCurrent
                                ? item.key === 'output'
                                  ? 'text-emerald-800'
                                  : 'text-[#0369A1]'
                                : 'text-slate-700'
                            }`}
                          >
                            {item.step} · {item.label} {item.en}
                          </span>
                          {isCurrent && (
                            <span
                              className={`text-[11px] font-semibold ${
                                item.key === 'output' ? 'text-emerald-700' : 'text-[#0284C7]'
                              }`}
                            >
                              当前画面
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                          {content}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Key Concept & Station Core Takeaway */}
                <div className="space-y-2 pt-2 border-t border-slate-200/80">
                  <div className="rounded-xl bg-white border border-sky-200/80 px-3 py-2.5">
                    <div className="text-[11px] font-semibold text-slate-500">核心概念</div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#0369A1] mt-0.5">
                      {station.keyTerm.term}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {station.keyTerm.explanation}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 px-3 py-2 text-xs text-amber-950 leading-relaxed">
                    <span className="font-bold">本站要点：</span>
                    {station.takeaway}
                  </div>
                </div>
              </>
            )}

            {principleTab === 'concept' && (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                  <div className="text-xs font-bold text-slate-900">科学原理要点（教材易懂版）</div>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {station.sciencePoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono-num text-[11px] font-bold text-[#0284C7] mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                  <div className="text-xs font-bold text-slate-900">科学小辟谣</div>
                  <div className="rounded-lg bg-rose-50/75 border border-rose-200/80 px-2.5 py-2 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-rose-700">常见误区：</span>
                    {station.mythBuster.myth}
                  </div>
                  <div className="rounded-lg bg-emerald-50/75 border border-emerald-200/80 px-2.5 py-2 text-xs text-slate-800 leading-relaxed">
                    <span className="font-bold text-emerald-700">科学真相：</span>
                    {station.mythBuster.truth}
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">教材核心作用：</span>
                  {station.coreRole}
                </div>
              </div>
            )}

            {principleTab === 'extensions' && (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                  <div className="text-xs font-bold text-slate-900">
                    教材拓展 · 身边的同类算法应用
                  </div>
                  <div className="space-y-1.5">
                    {station.textbookExtensions.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-800 leading-snug flex items-start gap-2"
                      >
                        <span className="font-mono-num text-[11px] font-bold text-emerald-700 mt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-1.5">
                  <div className="text-xs font-bold text-slate-900">本站动画脚本导读</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{station.visualScript}</p>
                  <div className="text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
                    {station.textbookRef}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
