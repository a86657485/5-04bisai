import {
  Check,
  ChevronLeft,
  ChevronRight,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimationCanvas } from './components/AnimationCanvas';
import { ClassroomPopupModal } from './components/ClassroomPopupModal';
import { SciencePanel } from './components/SciencePanel';
import { STATIONS } from './data/stations';
import {
  computeCompletionStats,
  filterStationsByTrack,
  formatTimeSec,
  getActiveIpoStage,
  getActiveNarration,
  getActivePhase,
  splitHighlightText,
  type TrackFilter,
} from './engine/timeline';

const STORAGE_KEY = 'longgang_algo_watched_v1';

function loadWatchedIds(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'number') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [activeStationId, setActiveStationId] = useState<number>(1);
  const [timeSec, setTimeSec] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [seekNonce, setSeekNonce] = useState<number>(0);
  const [autoAdvanceAll, setAutoAdvanceAll] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const [watchedIds, setWatchedIds] = useState<number[]>(() => loadWatchedIds());

  const lastSpokenKeyRef = useRef<string>('');

  const filteredStations = useMemo(
    () => filterStationsByTrack(STATIONS, trackFilter),
    [trackFilter]
  );

  const activeStation = useMemo(
    () => STATIONS.find((s) => s.id === activeStationId) ?? STATIONS[0],
    [activeStationId]
  );

  const activeNarration = useMemo(
    () => getActiveNarration(activeStation, timeSec),
    [activeStation, timeSec]
  );

  const activePhase = useMemo(
    () => getActivePhase(activeStation, timeSec),
    [activeStation, timeSec]
  );

  const activeIpo = useMemo(
    () => getActiveIpoStage(activeStation, timeSec),
    [activeStation, timeSec]
  );

  const captionParts = useMemo(
    () => splitHighlightText(activeNarration.text, activeNarration.keywords),
    [activeNarration]
  );

  const completion = useMemo(
    () => computeCompletionStats(STATIONS, watchedIds),
    [watchedIds]
  );

  // Persist watched stations
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [watchedIds]);

  // Optional Chinese Web Speech API narration (only when user enables voiceover)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!voiceEnabled || !isPlaying || popupOpen) {
      window.speechSynthesis.cancel();
      return;
    }

    const speakKey = `${activeStation.id}-${activeNarration.start}`;
    if (lastSpokenKeyRef.current === speakKey) return;
    lastSpokenKeyRef.current = speakKey;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(activeNarration.text);
      utter.lang = 'zh-CN';
      utter.rate = Math.min(1.3, Math.max(0.8, speed * 1.05));
      window.speechSynthesis.speak(utter);
    } catch {
      // Gracefully ignore speech synthesis failures in unsupported browsers
    }
  }, [voiceEnabled, isPlaying, popupOpen, activeStation.id, activeNarration, speed]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const markWatched = useCallback((stationId: number) => {
    setWatchedIds((prev) => (prev.includes(stationId) ? prev : [...prev, stationId]));
  }, []);

  const selectStation = useCallback((stationId: number, autoPlay = true) => {
    setActiveStationId(stationId);
    setTimeSec(0);
    setIsPlaying(autoPlay);
    setSeekNonce((n) => n + 1);
    lastSpokenKeyRef.current = '';
  }, []);

  const handleTrackChange = (nextFilter: TrackFilter) => {
    setTrackFilter(nextFilter);
    const list = filterStationsByTrack(STATIONS, nextFilter);
    if (list.length > 0 && !list.some((s) => s.id === activeStationId)) {
      selectStation(list[0].id, true);
    }
  };

  const handleReplay = () => {
    setTimeSec(0);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
    lastSpokenKeyRef.current = '';
  };

  const handleSeek = (nextTime: number) => {
    setTimeSec(nextTime);
    setSeekNonce((n) => n + 1);
    lastSpokenKeyRef.current = '';
  };

  const handleJumpPhase = (startSec: number) => {
    setTimeSec(startSec + 0.05);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
    lastSpokenKeyRef.current = '';
  };

  const handlePrevNext = (delta: -1 | 1) => {
    const idx = filteredStations.findIndex((s) => s.id === activeStation.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + filteredStations.length) % filteredStations.length;
    selectStation(filteredStations[nextIdx].id, true);
  };

  const handleAnimationComplete = useCallback(() => {
    markWatched(activeStation.id);
    if (autoAdvanceAll) {
      const idx = STATIONS.findIndex((s) => s.id === activeStation.id);
      if (idx >= 0 && idx < STATIONS.length - 1) {
        selectStation(STATIONS[idx + 1].id, true);
      } else {
        setAutoAdvanceAll(false);
        setIsPlaying(false);
      }
    } else {
      setIsPlaying(false);
    }
  }, [activeStation.id, autoAdvanceAll, markWatched, selectStation]);

  const handleToggleAutoAdvance = () => {
    if (autoAdvanceAll) {
      setAutoAdvanceAll(false);
    } else {
      setTrackFilter('all');
      setAutoAdvanceAll(true);
      if (timeSec >= activeStation.durationSec - 0.1) {
        selectStation(activeStation.id, true);
      } else {
        setIsPlaying(true);
      }
    }
  };

  const progressPct = Math.min(100, (timeSec / activeStation.durationSec) * 100);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]"
      data-active-station={activeStation.id}
      data-playing={isPlaying ? 'true' : 'false'}
    >
      {/* Top Bar: Strict 3-Zone Contract (Brand | 4 single-line nav links | 1 primary CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#stage"
            onClick={(e) => {
              e.preventDefault();
              handleTrackChange('all');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            算法应用在龙岗
          </a>

          <nav aria-label="研学路线导航" className="hidden md:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleTrackChange('all')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                trackFilter === 'all'
                  ? 'border-[#0284C7] text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              全部8站
            </button>
            <button
              type="button"
              onClick={() => handleTrackChange('morning')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                trackFilter === 'morning'
                  ? 'border-[#0284C7] text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              上午生活线
            </button>
            <button
              type="button"
              onClick={() => handleTrackChange('afternoon')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                trackFilter === 'afternoon'
                  ? 'border-[#0284C7] text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              下午领域线
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPopupOpen(true);
              }}
              className="py-1 border-b-2 border-transparent text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              课堂弹窗模式
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleToggleAutoAdvance}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                autoAdvanceAll
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
              }`}
            >
              {autoAdvanceAll ? '停止全线连播' : '连播全部8站'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Zone Educational Sandbox */}
      <main
        id="stage"
        className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-5"
      >
        {/* Mobile Track Switcher (only shown on small viewports where top nav hides) */}
        <div className="flex md:hidden items-center gap-1 p-1 mb-4 bg-slate-200/75 rounded-lg overflow-x-auto">
          {(
            [
              ['all', '全部8站'],
              ['morning', '上午生活线'],
              ['afternoon', '下午领域线'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleTrackChange(val)}
              className={`flex-1 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                trackFilter === val ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPopupOpen(true);
            }}
            className="px-3 py-2 text-xs font-semibold rounded-md text-[#0369A1] whitespace-nowrap shrink-0"
          >
            课堂弹窗
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT / MAIN INTERACTIVE ANIMATION STAGE (8 cols on desktop ~66%) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Station Heading & Unboxed Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="font-mono-num text-slate-700 font-semibold">第{activeStation.code}站</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{activeStation.time}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStation.landmark}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStation.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{activeStation.durationSec}秒</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-0.5 text-balance">
                  {activeStation.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setPopupOpen(true);
                }}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                <MonitorPlay className="h-4 w-4 text-[#0284C7]" />
                <span>站前弹窗预览</span>
              </button>
            </div>

            {/* Single-Elevation Stage Container */}
            <div className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 space-y-3">
              {/* 16:9 High-DPI Code-Driven 2D Animation */}
              <AnimationCanvas
                stationId={activeStation.id}
                durationSec={activeStation.durationSec}
                isPlaying={isPlaying && !popupOpen}
                speed={speed}
                externalTime={timeSec}
                seekNonce={seekNonce}
                onTimeSync={setTimeSec}
                onComplete={handleAnimationComplete}
              />

              {/* Live Highlighted Narration Bar */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                  <span className="font-semibold text-slate-700">{activePhase.label}</span>
                  <button
                    type="button"
                    onClick={() => setVoiceEnabled((v) => !v)}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0"
                  >
                    {voiceEnabled ? (
                      <Volume2 className="h-4 w-4 text-[#0284C7]" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-slate-400" />
                    )}
                    <span>{voiceEnabled ? '中文语音朗读：开启' : '开启中文语音朗读'}</span>
                  </button>
                </div>
                <p
                  data-testid="live-caption"
                  className="text-[14.5px] leading-relaxed text-slate-800"
                >
                  {captionParts.map((part, idx) =>
                    part.highlighted ? (
                      <strong
                        key={idx}
                        className="font-bold text-[#0369A1] bg-[#E0F2FE] px-1 py-0.5 rounded"
                      >
                        {part.text}
                      </strong>
                    ) : (
                      <span key={idx}>{part.text}</span>
                    )
                  )}
                </p>
              </div>

              {/* Timeline Scrubber */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono-num">
                  <span>{formatTimeSec(timeSec)}</span>
                  <span>
                    进度 {Math.round(progressPct)}% · 总时长 {formatTimeSec(activeStation.durationSec)}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="动画时间轴"
                  min={0}
                  max={activeStation.durationSec}
                  step={0.1}
                  value={timeSec}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="timeline-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #0284C7 ${progressPct}%, #E2E8F0 ${progressPct}%)`,
                  }}
                />

                {/* 4 Clickable Phase Step Jump Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5">
                  {activeStation.phases.map((phase) => {
                    const isCurrent = activePhase.id === phase.id;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        onClick={() => handleJumpPhase(phase.start)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-left border transition-colors truncate ${
                          isCurrent
                            ? 'bg-[#F0F9FF] border-[#0284C7] text-[#0369A1]'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                        }`}
                      >
                        {phase.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Transport Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isPlaying && timeSec >= activeStation.durationSec - 0.1) {
                        handleReplay();
                      } else {
                        setIsPlaying((p) => !p);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{isPlaying ? '暂停' : '播放'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>重播</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePrevNext(-1)}
                    aria-label="上一站动画"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePrevNext(1)}
                    aria-label="下一站动画"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Speed Segmented Control */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="播放倍速">
                  {[0.75, 1, 1.25].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setSpeed(spd)}
                      className={`px-2.5 py-1 text-xs font-semibold font-mono-num rounded-md transition-colors whitespace-nowrap shrink-0 ${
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

            {/* Visual Script Overview (clean unboxed section below stage) */}
            <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <h2 className="text-sm font-bold text-slate-900">本站动画脚本说明</h2>
                <span className="text-xs text-slate-500">{activeStation.trackLabel}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{activeStation.visualScript}</p>
            </div>
          </div>

          {/* RIGHT CONTROL & SCIENTIFIC KNOWLEDGE DECK (4 cols on desktop ~34%) */}
          <aside className="lg:col-span-4 space-y-5">
            {/* 8-Station Selector List */}
            <section
              aria-label="龙岗八站研学动画列表"
              className="rounded-xl bg-white border border-slate-200 p-4"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">龙岗一日研学 · 8站导学目录</h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-mono-num">
                    已完成 {completion.watchedCount}/{completion.totalCount} 站 · {completion.percent}%
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                {filteredStations.map((st) => {
                  const isSelected = st.id === activeStation.id;
                  const isWatched = watchedIds.includes(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => selectStation(st.id, true)}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#F0F9FF] border-[#0284C7]'
                          : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <span
                            className={`font-mono-num font-bold ${
                              isSelected ? 'text-[#0284C7]' : 'text-slate-700'
                            }`}
                          >
                            {st.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{st.time}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{st.domain}</span>
                        </div>
                        <div
                          className={`text-sm font-semibold truncate mt-0.5 ${
                            isSelected ? 'text-[#0369A1]' : 'text-slate-900'
                          }`}
                        >
                          {st.title}
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">{st.landmark}</div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                        <span className="text-xs font-mono-num text-slate-400">{st.durationSec}s</span>
                        {isWatched && (
                          <span
                            aria-label="已观看完成"
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>已学</span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Comprehensive Textbook Scientific Principles Panel */}
            <SciencePanel station={activeStation} activeIpo={activeIpo} />
          </aside>
        </div>
      </main>

      {/* Classroom Pre-Station Guided Popup Preview */}
      <ClassroomPopupModal
        station={activeStation}
        isOpen={popupOpen}
        voiceEnabled={voiceEnabled}
        onToggleVoice={() => setVoiceEnabled((v) => !v)}
        onClose={() => setPopupOpen(false)}
        onFinishExperience={(id) => {
          markWatched(id);
          setPopupOpen(false);
        }}
      />
    </div>
  );
}
