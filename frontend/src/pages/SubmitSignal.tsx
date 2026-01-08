import { useState } from 'react';
import { createSignal } from '../api/client';
import SignalCard from '../components/SignalCard';
import { Signal } from '../types';

export default function SubmitSignal() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Signal | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please enter a signal description.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const res = await createSignal(text);
      setResult(res.data);
      setText('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
          Submit Signal
        </p>
        <h2 className="text-2xl font-bold text-white">
          Drop any operational text — we classify it instantly
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-2">
          <span className="text-sm text-slate-200">Raw input</span>
          <textarea
            className="input min-h-[180px] resize-none text-base"
            placeholder='e.g. "Motor overheating after 3 hours of continuous run"'
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <div className="flex items-center gap-3">
          <button className="btn-primary" disabled={loading} type="submit">
            {loading ? 'Processing…' : 'Submit Signal'}
          </button>
          {error && <span className="text-sm text-danger">{error}</span>}
        </div>
      </form>

      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
          Processed preview
        </p>
        {loading && (
          <div className="card-surface border border-accent/30 bg-accent/5 p-4 text-accent">
            Running heuristics…
          </div>
        )}
        {!loading && result && <SignalCard signal={result} />}
        {!loading && !result && (
          <div className="card-surface border border-white/5 p-6 text-slate-300">
            Submit a signal to view the auto-classification preview.
          </div>
        )}
      </div>
    </div>
  );
}

