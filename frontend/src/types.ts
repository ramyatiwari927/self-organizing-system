export type Severity = 'Low' | 'Medium' | 'High';

export interface Signal {
  _id: string;
  rawText: string;
  category: string;
  tags: string[];
  severity: Severity;
  source: string;
  confidence: number;
  createdAt: string;
}

export interface AnalyticsData {
  categoryCounts: { category: string; count: number }[];
  severityCounts: { severity: string; count: number }[];
  trends: { date: string; count: number }[];
}

