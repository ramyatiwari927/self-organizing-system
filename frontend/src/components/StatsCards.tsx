interface Stat {
  label: string;
  value: number | string;
  hint?: string;
  tone?: 'accent' | 'warn' | 'danger';
}

const toneMap: Record<NonNullable<Stat['tone']>, string> = {
  accent: 'from-accent/80 to-emerald-400/80 text-slate',
  warn: 'from-warn/80 to-amber-300/80 text-slate-900',
  danger: 'from-danger/80 to-rose-400/80 text-white',
};

export default function StatsCards({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`card-surface relative overflow-hidden p-4 shadow-lg ${
            stat.tone ? '' : 'bg-white/5'
          }`}
        >
          <div
            className={`absolute inset-0 -z-10 bg-gradient-to-br ${
              stat.tone ? toneMap[stat.tone] : 'from-white/5 to-transparent'
            }`}
          />
          <p className="text-sm text-slate-200">{stat.label}</p>
          <p className="mt-1 text-3xl font-bold">{stat.value}</p>
          {stat.hint && <p className="text-xs text-slate-300">{stat.hint}</p>}
        </div>
      ))}
    </div>
  );
}

