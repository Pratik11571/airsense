const mongoose = require('mongoose');

const sensorReadingSchema = new mongoose.Schema({
  location: { type: String, required: true },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  aqi: { type: Number, required: true },
  co2: { type: Number, required: true },
  pm25: { type: Number, required: true },
  pm10: { type: Number, required: true },
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

sensorReadingSchema.index({ location: 1, timestamp: -1 });

module.exports = mongoose.model('SensorReading', sensorReadingSchema);
