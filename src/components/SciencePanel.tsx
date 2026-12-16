import type { IpoStage, StationSpec } from '../data/stations';

interface SciencePanelProps {
  station: StationSpec;
  activeIpo: IpoStage;
}

export function SciencePanel({ station, activeIpo }: SciencePanelProps) {
  const ipoRows: Array<{ key: IpoStage; label: string; en: string; content: string }> = [
    { key: 'input', label: '输入', en: 'Input', content: station.ipo.input },
    { key: 'process', label: '处理', en: 'Process', content: station.ipo.process },
    { key: 'output', label: '输出', en: 'Output', content: station.ipo.output },
  ];

  return (
    <section
      aria-label="科学原理与教材知识卡"
      className="rounded-xl bg-white border border-slate-200 p-5 space-y-5"
    >
      {/* Header */}
      <div>
        <div className="text-xs font-medium text-slate-500">{station.textbookRef}</div>
        <h3 className="text-base font-bold text-slate-900 mt-1">算法原理透视（IPO流程）</h3>
      </div>

      {/* Synchronized IPO Breakdown */}
      <div className="space-y-2.5">
        {ipoRows.map((row) => {
          const isCurrent = activeIpo === row.key;
          return (
            <div
              key={row.key}
              className={`rounded-lg border px-3.5 py-2.5 transition-colors ${
                isCurrent
                  ? 'bg-[#F0F9FF] border-[#0284C7]'
                  : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className={`font-bold ${isCurrent ? 'text-[#0369A1]' : 'text-slate-700'}`}>
                  {row.label} · {row.en}
                </span>
                {isCurrent && (
                  <span className="font-semibold text-[#0284C7]">当前画面阶段</span>
                )}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{row.content}</p>
            </div>
          );
        })}
      </div>

      {/* Core Textbook Science Points */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-900 mb-2.5">科学原理要点（易懂版）</h4>
        <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
          {station.sciencePoints.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono-num text-xs font-bold text-[#0284C7] mt-1 shrink-0">
                0{idx + 1}.
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Myth-Buster */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-900 mb-2">科学小辟谣</h4>
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-sm">
          <p className="text-slate-600">
            <span className="font-semibold text-rose-700">常见误区：</span>
            {station.mythBuster.myth}
          </p>
          <p className="text-slate-800">
            <span className="font-semibold text-emerald-700">科学真相：</span>
            {station.mythBuster.truth}
          </p>
        </div>
      </div>
    </section>
  );
}
