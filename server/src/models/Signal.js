const mongoose = require('mongoose');

const SignalSchema = new mongoose.Schema(
  {
    rawText: { type: String, required: true, trim: true },
    category: { type: String, default: 'Unknown' },
    tags: { type: [String], default: [] },
    severity: { type: String, default: 'Low' },
    source: { type: String, default: 'Unknown' },
    confidence: { type: Number, default: 0.4, min: 0, max: 1 },
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

module.exports = mongoose.model('Signal', SignalSchema);

