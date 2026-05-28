const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  location: { type: String, required: true },
  parameterType: { type: String, required: true },
  parameterValue: { type: Number, required: true },
  threshold: { type: Number, required: true },
  severity: {
    type: String,
    enum: ['warning', 'danger'],
    required: true,
  },
  message: { type: String, required: true },
  acknowledged: { type: Boolean, default: false },
  acknowledgedAt: { type: Date, default: null },
  timestamp: { type: Date, default: Date.now },
});

alertSchema.index({ acknowledged: 1, timestamp: -1 });

module.exports = mongoose.model('Alert', alertSchema);
