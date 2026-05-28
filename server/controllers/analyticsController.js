const fs = require('fs');
const path = require('path');
const SensorReading = require('../models/SensorReading');

const LOCATION_NAMES = [
  'Classroom 101',
  'Lab 202',
  'Library',
  'Office',
  'Workshop',
];

const LOCATION_MAP = {
  classroom_101: 'Classroom 101',
  lab_202:       'Lab 202',
  library:       'Library',
  office:        'Office',
  workshop:      'Workshop',
};

const RANGE_HOURS = { '1h': 1, '6h': 6, '24h': 24, '7d': 168 };

const STAT_FIELDS = ['aqi', 'temperature', 'humidity', 'co2', 'pm25', 'pm10'];

/**
 * Read the generated snapshot data from flat-file as a fallback
 * when MongoDB is empty or offline.
 */
const readDataFileFallback = () => {
  try {
    const dataPath = path.resolve(
      process.env.DATA_FILE_PATH || './data/data.json'
    );
    if (fs.existsSync(dataPath)) {
      const raw = fs.readFileSync(dataPath, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error(`readDataFileFallback error: ${err.message}`);
  }
  return null;
};

/**
 * Compute min / max / avg for each metric field across an array of readings.
 * @param {Array} readings - Array of SensorReading documents
 * @returns {Object} stats keyed by field name
 */
const computeStats = (readings) => {
  const stats = {};

  for (const field of STAT_FIELDS) {
    const values = readings.map((r) => r[field]).filter((v) => v != null);

    if (values.length === 0) {
      stats[field] = { min: null, max: null, avg: null };
      continue;
    }

    const sum = values.reduce((acc, v) => acc + v, 0);
    stats[field] = {
      min: Math.min(...values),
      max: Math.max(...values),
      avg: parseFloat((sum / values.length).toFixed(1)),
    };
  }

  return stats;
};

/**
 * GET /api/analytics/:location?range=1h|6h|24h|7d
 * Returns readings for the time window plus computed stats.
 */
const getAnalytics = async (req, res, next) => {
  try {
    const range = req.query.range || '1h';
    const hours = RANGE_HOURS[range] || 1;
    const cutoff = new Date(Date.now() - hours * 3600 * 1000);

    const locationKey = req.params.location;
    const locName = LOCATION_MAP[locationKey] || locationKey;
    let readings = [];
    let isFallbackNeeded = false;

    try {
      readings = await SensorReading.find({
        location: locName,
        timestamp: { $gte: cutoff },
      }).sort({ timestamp: 1 });
      if (readings.length === 0) {
        isFallbackNeeded = true;
      }
    } catch (dbErr) {
      isFallbackNeeded = true;
    }

    if (isFallbackNeeded) {
      const store = readDataFileFallback();
      const key = Object.keys(LOCATION_MAP).find(k => LOCATION_MAP[k] === locName) || locationKey;
      const historyList = store?.locations[key]?.history || [];
      readings = historyList
        .filter(r => new Date(r.timestamp) >= cutoff)
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }

    const stats = computeStats(readings);

    res.json({ success: true, data: readings, stats });
  } catch (err) {
    next(new Error(`getAnalytics failed: ${err.message}`));
  }
};

/**
 * GET /api/analytics/summary
 * Returns the latest reading for each of the 5 monitored locations.
 */
const getSummary = async (req, res, next) => {
  try {
    let results = [];
    let isFallbackNeeded = false;

    try {
      results = await Promise.all(
        LOCATION_NAMES.map(async (name) => {
          const current = await SensorReading.findOne({
            location: name,
          }).sort({ timestamp: -1 });
          return { location: name, current: current || null };
        })
      );
      if (results.every(r => r.current === null)) {
        isFallbackNeeded = true;
      }
    } catch (dbErr) {
      isFallbackNeeded = true;
    }

    if (isFallbackNeeded) {
      const store = readDataFileFallback();
      if (store && store.locations) {
        results = Object.keys(LOCATION_MAP).map(key => {
          const name = LOCATION_MAP[key];
          return { location: name, current: store.locations[key]?.current || null };
        });
      }
    }

    res.json({ success: true, data: results });
  } catch (err) {
    next(new Error(`getSummary failed: ${err.message}`));
  }
};

module.exports = { getAnalytics, getSummary };

