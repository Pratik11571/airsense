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
 * GET /api/sensor/current/:location
 * Returns the single most-recent reading for the given location name.
 */
const getCurrentReading = async (req, res, next) => {
  try {
    const locationKey = req.params.location;
    const locName = LOCATION_MAP[locationKey] || locationKey;
    let reading = null;

    try {
      reading = await SensorReading.findOne({
        location: locName,
      }).sort({ timestamp: -1 });
    } catch (dbErr) {
      console.warn(`[WARN] MongoDB query failed, using data.json fallback: ${dbErr.message}`);
    }

    // Fallback if Mongoose returned nothing or failed
    if (!reading) {
      const store = readDataFileFallback();
      const key = Object.keys(LOCATION_MAP).find(k => LOCATION_MAP[k] === locName) || locationKey;
      reading = store?.locations[key]?.current || null;
    }

    if (!reading) {
      return res.status(404).json({
        success: false,
        message: `No readings found for location: ${req.params.location}`,
      });
    }

    res.json({ success: true, data: reading });
  } catch (err) {
    next(new Error(`getCurrentReading failed: ${err.message}`));
  }
};

/**
 * GET /api/sensor/all
 * Returns the most-recent reading for each of the 5 monitored locations.
 * Array entries are null when no data exists yet for that location.
 */
const getAllCurrent = async (req, res, next) => {
  try {
    let readings = [];
    let isFallbackNeeded = false;

    try {
      readings = await Promise.all(
        LOCATION_NAMES.map((name) =>
          SensorReading.findOne({ location: name }).sort({ timestamp: -1 })
        )
      );
      if (readings.every(r => r === null)) {
        isFallbackNeeded = true;
      }
    } catch (dbErr) {
      isFallbackNeeded = true;
    }

    if (isFallbackNeeded) {
      const store = readDataFileFallback();
      if (store && store.locations) {
        readings = Object.keys(LOCATION_MAP).map(key => {
          return store.locations[key]?.current || null;
        });
      }
    }

    res.json({ success: true, data: readings });
  } catch (err) {
    next(new Error(`getAllCurrent failed: ${err.message}`));
  }
};

/**
 * GET /api/sensor/history/:location?page=1&limit=20
 * Returns paginated historical readings for a single location.
 */
const getHistory = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const locationKey = req.params.location;
    const locName = LOCATION_MAP[locationKey] || locationKey;
    let readings = [];
    let total = 0;
    let isFallbackNeeded = false;

    try {
      [readings, total] = await Promise.all([
        SensorReading.find({ location: locName })
          .sort({ timestamp: -1 })
          .skip(skip)
          .limit(limit),
        SensorReading.countDocuments({ location: locName }),
      ]);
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
      total = historyList.length;
      readings = historyList.slice(skip, skip + limit);
    }

    res.json({ success: true, data: readings, total, page, limit });
  } catch (err) {
    next(new Error(`getHistory failed: ${err.message}`));
  }
};

/**
 * POST /api/sensor/reading
 * Persists a new sensor reading document.
 */
const addReading = async (req, res, next) => {
  try {
    const reading = new SensorReading(req.body);
    const saved = await reading.save();
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(new Error(`addReading failed: ${err.message}`));
  }
};

module.exports = { getCurrentReading, getAllCurrent, getHistory, addReading };

