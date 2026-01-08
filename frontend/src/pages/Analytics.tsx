import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';
import { fetchAnalytics } from '../api/client';
import { Skeleton } from '../components/Skeleton';
import { AnalyticsData } from '../types';

const CATEGORY_COLORS = ['#22c55e', '#38bdf8', '#f59e0b', '#ef4444', '#a855f7', '#10b981'];
const SEVERITY_COLORS: Record<string, string> = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#22c55e',
};

export default function Analytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetchAnalytics();
        setData(res.data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Insights</p>
        <h2 className="text-2xl font-bold text-white">
          Patterns across signals, categories, and severity
        </h2>
      </div>

      {error && (
        <div className="card-surface border border-danger/30 bg-danger/10 p-4 text-danger">
          {error}
        </div>
      )}

      {loading || !data ? (
        <Skeleton lines={6} />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="card-surface p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Counts per Category</h3>
              <span className="text-xs text-slate-300">Bar</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={data.categoryCounts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="category" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#22c55e" radius={6}>
                    {data.categoryCounts.map((entry, idx) => (
                      <Cell key={entry.category} fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-surface p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Signals over Time</h3>
              <span className="text-xs text-slate-300">Line</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={data.trends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" allowDecimals={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" stroke="#38bdf8" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-surface p-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Severity Distribution</h3>
              <span className="text-xs text-slate-300">Pie</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={data.severityCounts}
                    dataKey="count"
                    nameKey="severity"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                  >
                    {data.severityCounts.map((entry) => (
                      <Cell key={entry.severity} fill={SEVERITY_COLORS[entry.severity] || '#22c55e'} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

