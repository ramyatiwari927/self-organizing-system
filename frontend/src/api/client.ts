import { AnalyticsData, Signal } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const message = (await res.json().catch(() => ({}))).message || res.statusText;
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export async function createSignal(rawText: string) {
  return apiFetch<{ message: string; data: Signal }>('/api/signals', {
    method: 'POST',
    body: JSON.stringify({ rawText }),
  });
}

export async function fetchSignals(params?: { category?: string; severity?: string }) {
  const query = new URLSearchParams();
  if (params?.category) query.append('category', params.category);
  if (params?.severity) query.append('severity', params.severity);
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return apiFetch<{ data: Signal[] }>(`/api/signals${suffix}`);
}

export async function fetchAnalytics() {
  return apiFetch<{ data: AnalyticsData }>('/api/signals/analytics');
}

