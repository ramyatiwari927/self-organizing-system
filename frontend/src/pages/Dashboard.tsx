import { useEffect, useState } from 'react';
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Cell,
  Legend,
  Tooltip,
} from 'recharts';
import { fetchAnalytics, fetchSignals } from '../api/client';
import StatsCards from '../components/StatsCards';
import Filters from '../components/Filters';
import SignalCard from '../components/SignalCard';
import { Skeleton } from '../components/Skeleton';
import { AnalyticsData, Signal } from '../types';

const COLORS = ['#22c55e', '#38bdf8', '#f59e0b', '#ef4444', '#a855f7', '#10b981'];

export default function Dashboard() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [category, setCategory] = useState('');
  const [severity, setSeverity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [signalRes, analyticsRes] = await Promise.all([
          fetchSignals({ category, severity }),
          fetchAnalytics(),
        ]);
        setSignals(signalRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [category, severity]);

  const total = signals.length;
  const highSeverity = signals.filter((s) => s.severity === 'High').length;
  const vendor = signals.filter((s) => s.category === 'Vendor').length;
  const system = signals.filter((s) => s.category === 'System').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Dashboard</p>
          <h2 className="text-2xl font-bold text-white">
            Operational Signals Overview
          </h2>
        </div>
      </div>

      {error && (
        <div className="card-surface border border-danger/30 bg-danger/10 p-4 text-danger">
          {error}
        </div>
      )}

      <StatsCards
        stats={[
          { label: 'Total Signals', value: total, hint: 'Last 100 entries', tone: 'accent' },
          { label: 'High Severity', value: highSeverity, tone: 'danger' },
          { label: 'Vendor Related', value: vendor, tone: 'warn' },
          { label: 'System Related', value: system },
        ]}
      />

      <Filters
        category={category}
        severity={severity}
        onChange={(next) => {
          if (next.category !== undefined) setCategory(next.category);
          if (next.severity !== undefined) setSeverity(next.severity);
        }}
      />

      <div className="page-grid">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Recent Signals</h3>
            <p className="text-sm text-slate-300">
              Showing newest first{category || severity ? ' (filtered)' : ''}
            </p>
          </div>
          {loading ? (
            <Skeleton lines={6} />
          ) : signals.length === 0 ? (
            <div className="card-surface border border-white/5 p-6 text-center text-slate-300">
              No signals yet. Submit one to see intelligence populate.
            </div>
          ) : (
            <div className="space-y-3">
              {signals.map((signal) => (
                <SignalCard key={signal._id} signal={signal} />
              ))}
            </div>
          )}
        </div>

        <div className="card-surface space-y-3 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Category Distribution</h3>
            <span className="text-xs text-slate-300">Last 100</span>
          </div>
          {loading || !analytics ? (
            <Skeleton lines={4} />
          ) : (
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={analytics.categoryCounts}
                    dataKey="count"
                    nameKey="category"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {analytics.categoryCounts.map((entry, index) => (
                      <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

