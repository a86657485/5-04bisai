import { Check, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CharacterAvatar } from './components/CharacterAvatar';
import { ClassroomPopupModal } from './components/ClassroomPopupModal';
import { IntegratedStagePlayer } from './components/IntegratedStagePlayer';
import { STATIONS } from './data/stations';
import {
  computeCompletionStats,
  filterStationsByTrack,
  getAdjacentStationId,
  parsePopupQueryParams,
  resolveStationById,
  type TrackFilter,
} from './engine/timeline';
import { stopSpeech } from './utils/speech';

const STORAGE_KEY = 'longgang_algo_watched_v1';

declare global {
  interface Window {
    openStationAnimation?: (stationId: number) => void;
  }
}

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
  const initialQuery = useMemo(() => {
    if (typeof window === 'undefined') return { stationId: null, openPopup: false };
    return parsePopupQueryParams(
      window.location.search,
      STATIONS.map((s) => s.id)
    );
  }, []);

  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [activeStationId, setActiveStationId] = useState<number>(initialQuery.stationId ?? 1);
  const [timeSec, setTimeSec] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!initialQuery.openPopup);
  const [speed, setSpeed] = useState<number>(1);
  const [seekNonce, setSeekNonce] = useState<number>(0);
  const [autoAdvanceAll, setAutoAdvanceAll] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [popupStationId, setPopupStationId] = useState<number | null>(
    initialQuery.openPopup ? (initialQuery.stationId ?? 1) : null
  );
  const [watchedIds, setWatchedIds] = useState<number[]>(() => loadWatchedIds());

  const popupOpen = popupStationId !== null;

  const filteredStations = useMemo(
    () => filterStationsByTrack(STATIONS, trackFilter),
    [trackFilter]
  );

  const activeStation = useMemo(
    () => resolveStationById(STATIONS, activeStationId),
    [activeStationId]
  );

  const popupStation = useMemo(
    () => resolveStationById(STATIONS, popupStationId ?? activeStationId),
    [popupStationId, activeStationId]
  );

  const completion = useMemo(
    () => computeCompletionStats(STATIONS, watchedIds),
    [watchedIds]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [watchedIds]);

  const markWatched = useCallback((stationId: number) => {
    setWatchedIds((prev) => (prev.includes(stationId) ? prev : [...prev, stationId]));
  }, []);

  const selectStation = useCallback((stationId: number, autoPlay = true) => {
    stopSpeech();
    setActiveStationId(stationId);
    setTimeSec(0);
    setIsPlaying(autoPlay);
    setSeekNonce((n) => n + 1);
  }, []);

  const openStationPopup = useCallback((stationId: number) => {
    stopSpeech();
    setIsPlaying(false);
    setAutoAdvanceAll(false);
    setActiveStationId(stationId);
    setPopupStationId(stationId);
  }, []);

  // Expose global hook so any of the 8 animations can be opened standalone externally
  useEffect(() => {
    window.openStationAnimation = (stationId: number) => {
      const target = resolveStationById(STATIONS, Number(stationId));
      openStationPopup(target.id);
    };
    return () => {
      delete window.openStationAnimation;
    };
  }, [openStationPopup]);

  const handleTrackChange = (nextFilter: TrackFilter) => {
    setTrackFilter(nextFilter);
    const list = filterStationsByTrack(STATIONS, nextFilter);
    if (list.length > 0 && !list.some((s) => s.id === activeStationId)) {
      selectStation(list[0].id, true);
    }
  };

  const handleReplay = () => {
    stopSpeech();
    setTimeSec(0);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
  };

  const handleSeek = (nextTime: number) => {
    setTimeSec(nextTime);
    setSeekNonce((n) => n + 1);
  };

  const handleJumpPhase = (startSec: number) => {
    setTimeSec(startSec + 0.05);
    setIsPlaying(true);
    setSeekNonce((n) => n + 1);
  };

  const handlePrevNext = (delta: -1 | 1) => {
    const nextId = getAdjacentStationId(filteredStations, activeStation.id, delta);
    selectStation(nextId, true);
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

  const handleToggleVoice = () => {
    setVoiceEnabled((prev) => {
      if (prev) stopSpeech();
      return !prev;
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]"
      data-active-station={activeStation.id}
      data-playing={isPlaying ? 'true' : 'false'}
      data-popup-open={popupOpen ? 'true' : 'false'}
    >
      {/* Top Bar: Strict 3-Zone Contract (Brand | 4 single-line nav links | voice toggle + primary CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-6">
          <a
            href="#stage"
            onClick={(e) => {
              e.preventDefault();
              handleTrackChange('all');
            }}
            className="inline-flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0"
          >
            <CharacterAvatar speaker="suan" size="sm" className="ring-1 ring-sky-300" />
            <span className="text-base sm:text-lg font-bold tracking-tight">算法应用在龙岗</span>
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
              活动1 · 生活线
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
              活动2 · 领域线
            </button>
            <button
              type="button"
              onClick={() => openStationPopup(activeStation.id)}
              className="py-1 border-b-2 border-transparent text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              弹窗播放本站
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleVoice}
              aria-pressed={voiceEnabled}
              aria-label={voiceEnabled ? '关闭中文语音旁白' : '开启中文语音旁白'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                voiceEnabled
                  ? 'bg-[#F0F9FF] border-[#0284C7] text-[#0369A1]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{voiceEnabled ? '旁白已开' : '旁白已关'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleAutoAdvance}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                autoAdvanceAll
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
              }`}
            >
              {autoAdvanceAll ? '停止连播' : '连播全部8站'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Above-the-Fold Educational Studio */}
      <main
        id="stage"
        className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3.5"
      >
        {/* Mobile Track Switcher */}
        <div className="flex md:hidden items-center gap-1 p-1 bg-slate-200/75 rounded-lg overflow-x-auto">
          {(
            [
              ['all', '全部8站'],
              ['morning', '活动1·生活线'],
              ['afternoon', '活动2·领域线'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleTrackChange(val)}
              className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                trackFilter === val ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ====================================================================
            TOP 8-STATION SELECTOR GRID (All 8 visible at once + Per-station Popup!)
           ==================================================================== */}
        <section aria-label="龙岗八站研学动画目录与独立弹窗入口" className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-600">
              <span className="font-bold text-slate-900">五年级第4课《算法应用在身边》8站研学微课</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>01–03 活动1生活线</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>04–08 活动2领域线</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                ·
              </span>
              <span className="hidden sm:inline text-slate-500">小林＆龙小算双角色伴学（教材P25–28）</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-[#0284C7] transition-all duration-300"
                  style={{ width: `${completion.percent}%` }}
                />
              </div>
              <span className="font-mono-num font-semibold text-slate-700">
                已学 {completion.watchedCount}/{completion.totalCount} 站
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {filteredStations.map((st) => {
              const isSelected = st.id === activeStation.id;
              const isWatched = watchedIds.includes(st.id);
              return (
                <div
                  key={st.id}
                  data-station-item={st.id}
                  className={`rounded-xl border transition-colors flex items-center gap-1.5 px-2.5 py-2 ${
                    isSelected
                      ? 'bg-[#F0F9FF] border-[#0284C7] shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectStation(st.id, true)}
                    aria-current={isSelected ? 'true' : undefined}
                    className="flex-1 min-w-0 text-left rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <span
                        className={`font-mono-num font-bold ${
                          isSelected ? 'text-[#0284C7]' : 'text-slate-700'
                        }`}
                      >
                        {st.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate font-medium text-slate-600">{st.domain}</span>
                      {isWatched && (
                        <span
                          aria-label="已学习完成"
                          className="inline-flex items-center gap-0.5 font-semibold text-emerald-700 ml-auto shrink-0"
                        >
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-[13px] font-semibold truncate mt-0.5 ${
                        isSelected ? 'text-[#0369A1]' : 'text-slate-900'
                      }`}
                    >
                      {st.title}
                    </div>
                  </button>

                  {/* Dedicated Individual Popup Button for EACH of the 8 stations */}
                  <button
                    type="button"
                    onClick={() => openStationPopup(st.id)}
                    aria-label={`弹窗打开第${st.code}站：${st.title}`}
                    title={`独立弹窗播放第${st.code}站`}
                    className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white border-[#0284C7] text-[#0369A1] hover:bg-sky-50'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white hover:border-[#0284C7] hover:text-[#0369A1]'
                    }`}
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>弹窗</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            UNIFIED ANIMATION + FUSED SIDE-DOCKED PRINCIPLE ANALYSIS STAGE
           ==================================================================== */}
        <IntegratedStagePlayer
          station={activeStation}
          timeSec={timeSec}
          isPlaying={isPlaying && !popupOpen}
          speed={speed}
          seekNonce={seekNonce}
          voiceEnabled={voiceEnabled && !popupOpen}
          onTimeSync={setTimeSec}
          onComplete={handleAnimationComplete}
          onTogglePlay={() => {
            if (!isPlaying && timeSec >= activeStation.durationSec - 0.1) {
              handleReplay();
            } else {
              setIsPlaying((p) => !p);
            }
          }}
          onReplay={handleReplay}
          onSeek={handleSeek}
          onJumpPhase={handleJumpPhase}
          onSpeedChange={setSpeed}
          onPrevStation={() => handlePrevNext(-1)}
          onNextStation={() => handlePrevNext(1)}
          onOpenPopup={() => openStationPopup(activeStation.id)}
          canvasTestId="animation-canvas"
        />
      </main>

      {/* Standalone Popup Modal supporting ALL 8 station animations individually */}
      <ClassroomPopupModal
        stations={STATIONS}
        station={popupStation}
        isOpen={popupOpen}
        voiceEnabled={voiceEnabled}
        watchedIds={watchedIds}
        onToggleVoice={handleToggleVoice}
        onSelectStation={(nextId) => {
          setActiveStationId(nextId);
          setPopupStationId(nextId);
        }}
        onClose={() => {
          stopSpeech();
          setPopupStationId(null);
        }}
        onFinishExperience={(id) => {
          markWatched(id);
          stopSpeech();
          setPopupStationId(null);
        }}
      />
    </div>
  );
}
