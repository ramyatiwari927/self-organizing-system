const stopwords = new Set([
  'the',
  'and',
  'from',
  'with',
  'after',
  'node',
  'then',
  'this',
  'that',
  'have',
  'has',
  'was',
  'were',
  'into',
  'onto',
  'for',
  'about',
]);

const categoryKeywords = {
  Issue: ['overheat', 'slow', 'degraded', 'unstable'],
  Incident: ['fail', 'outage', 'crash', 'down', 'panic'],
  Log: ['log', 'trace', 'warning', 'error', 'debug'],
  Vendor: ['vendor', 'shipment', 'supply', 'procure', 'delivery'],
  Quality: ['qa', 'quality', 'test', 'inspection', 'defect'],
  System: ['voltage', 'node', 'sensor', 'firmware', 'config'],
};

const severityKeywords = {
  High: ['critical', 'panic', 'overheat', 'fail', 'failed', 'outage', 'fire', 'urgent'],
  Medium: ['delay', 'warning', 'unstable', 'drop', 'degraded'],
  Low: ['notice', 'info', 'log', 'heads-up', 'minor'],
};

const sourceKeywords = {
  Vendor: ['vendor', 'supplier', 'shipment', 'delivery'],
  Machine: ['sensor', 'device', 'machine', 'robot', 'system'],
  Human: ['reported', 'observed', 'i ', 'we '],
};

function extractTags(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 3 && !stopwords.has(word))
    .slice(0, 8);
}

function pickCategory(text) {
  const lower = text.toLowerCase();
  let best = 'Incident';
  let hits = 0;
  Object.entries(categoryKeywords).forEach(([category, words]) => {
    const count = words.reduce((acc, w) => (lower.includes(w) ? acc + 1 : acc), 0);
    if (count > hits) {
      hits = count;
      best = category;
    }
  });
  return { category: best, matches: hits };
}

function pickSeverity(text) {
  const lower = text.toLowerCase();
  const score = (level) =>
    severityKeywords[level].some((word) => lower.includes(word));

  if (score('High')) return 'High';
  if (score('Medium')) return 'Medium';
  return 'Low';
}

function pickSource(text) {
  const lower = text.toLowerCase();
  for (const [source, words] of Object.entries(sourceKeywords)) {
    if (words.some((word) => lower.includes(word))) return source;
  }
  return 'Unknown';
}

function computeConfidence(categoryHits, tags) {
  const base = 0.4;
  const confidence = Math.min(1, base + categoryHits * 0.15 + tags.length * 0.03);
  return Number(confidence.toFixed(2));
}

function classifySignal(text) {
  const tags = extractTags(text);
  const { category, matches } = pickCategory(text);
  const severity = pickSeverity(text);
  const source = pickSource(text);
  const confidence = computeConfidence(matches, tags);

  return {
    category,
    tags,
    severity,
    source,
    confidence,
  };
}

module.exports = { classifySignal };

