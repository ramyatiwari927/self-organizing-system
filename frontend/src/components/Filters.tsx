const categories = ['All', 'Issue', 'Incident', 'Log', 'Vendor', 'Quality', 'System'];
const severities = ['All', 'High', 'Medium', 'Low'];

interface FiltersProps {
  category: string;
  severity: string;
  onChange: (next: { category?: string; severity?: string }) => void;
}

export default function Filters({ category, severity, onChange }: FiltersProps) {
  return (
    <div className="card-surface flex flex-wrap items-center gap-3 border-white/10 p-4 text-sm">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-slate-300">Category</p>
        <div className="flex gap-2">
          {categories.map((c) => (
            <button
              key={c}
              className={`rounded-full px-3 py-1 ${
                category === c || (c === 'All' && category === '')
                  ? 'bg-white text-slate shadow'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
              onClick={() => onChange({ category: c === 'All' ? '' : c })}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-slate-300">Severity</p>
        <div className="flex gap-2">
          {severities.map((s) => (
            <button
              key={s}
              className={`rounded-full px-3 py-1 ${
                severity === s || (s === 'All' && severity === '')
                  ? 'bg-white text-slate shadow'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
              onClick={() => onChange({ severity: s === 'All' ? '' : s })}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

