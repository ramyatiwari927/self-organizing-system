import { Signal } from '../types';

const severityStyles: Record<string, string> = {
  High: 'bg-danger/20 text-danger border-danger/30',
  Medium: 'bg-warn/20 text-warn border-warn/30',
  Low: 'bg-accent/20 text-accent border-accent/30',
};

const categoryIcons: Record<string, string> = {
  Issue: '⚙️',
  Incident: '🚨',
  Log: '📜',
  Vendor: '🏭',
  Quality: '🧪',
  System: '🛰️',
  Unknown: '❔',
};

export default function SignalCard({ signal }: { signal: Signal }) {
  const sevStyle = severityStyles[signal.severity] || severityStyles.Low;
  const icon = categoryIcons[signal.category] || categoryIcons.Unknown;
  const created = new Date(signal.createdAt).toLocaleString();

  return (
    <div className="card-surface border-white/5 p-4 shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-300">
              {signal.category}
            </p>
            <p className="text-sm text-slate-400">{created}</p>
          </div>
        </div>
        <span className={`pill border ${sevStyle}`}>{signal.severity}</span>
      </div>
      <p className="mt-3 text-base text-white">{signal.rawText}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
        {signal.tags.map((tag) => (
          <span key={tag} className="pill border border-white/10 bg-white/5">
            #{tag}
          </span>
        ))}
        <span className="pill border border-white/10 bg-white/5">
          Source: {signal.source}
        </span>
        <span className="pill border border-white/10 bg-white/5">
          Confidence: {(signal.confidence * 100).toFixed(0)}%
        </span>
      </div>
    </div>
  );
}

