const Signal = require('../models/Signal');
const { classifySignal } = require('../utils/classifier');

function validateInput(rawText) {
  if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
    const err = new Error('rawText is required');
    err.status = 400;
    throw err;
  }
}

async function createSignal(req, res, next) {
  try {
    const { rawText } = req.body;
    validateInput(rawText);
    const derived = classifySignal(rawText);
    const doc = await Signal.create({
      rawText: rawText.trim(),
      ...derived,
    });
    res.status(201).json({ message: 'Signal recorded', data: doc });
  } catch (err) {
    next(err);
  }
}

async function getSignals(req, res, next) {
  try {
    const { category, severity } = req.query;
    const query = {};
    if (category) query.category = category;
    if (severity) query.severity = severity;
    const signals = await Signal.find(query).sort({ createdAt: -1 }).limit(100);
    res.json({ data: signals });
  } catch (err) {
    next(err);
  }
}

async function getAnalytics(_req, res, next) {
  try {
    const [categoryCounts, severityCounts, trends] = await Promise.all([
      Signal.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $project: { _id: 0, category: '$_id', count: 1 } },
      ]),
      Signal.aggregate([
        { $group: { _id: '$severity', count: { $sum: 1 } } },
        { $project: { _id: 0, severity: '$_id', count: 1 } },
      ]),
      Signal.aggregate([
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
        { $project: { _id: 0, date: '$_id', count: 1 } },
      ]),
    ]);

    res.json({
      data: {
        categoryCounts,
        severityCounts,
        trends,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createSignal,
  getSignals,
  getAnalytics,
};

