const fs = require('fs');
const path = require('path');

// ─── Location profiles ────────────────────────────────────────────────────────
const LOCATION_PROFILES = {
  classroom_101: {
    name: 'Classroom 101',
    temp: [24, 32], humidity: [55, 75],
    aqi: [80, 160], co2: [600, 1100], pm25: [30, 80], pm10: [60, 140],
  },
  lab_202: {
    name: 'Lab 202',
    temp: [20, 27], humidity: [40, 60],
    aqi: [100, 180], co2: [700, 1400], pm25: [40, 100], pm10: [80, 160],
  },
  library: {
    name: 'Library',
    temp: [20, 25], humidity: [45, 65],
    aqi: [30, 90], co2: [400, 700], pm25: [10, 40], pm10: [20, 70],
  },
  office: {
    name: 'Office',
    temp: [22, 28], humidity: [45, 70],
    aqi: [50, 120], co2: [500, 900], pm25: [20, 60], pm10: [40, 100],
  },
  workshop: {
    name: 'Workshop',
    temp: [26, 38], humidity: [35, 65],
    aqi: [130, 250], co2: [800, 1800], pm25: [60, 150], pm10: [100, 200],
  },
};

// ─── AQI thresholds ───────────────────────────────────────────────────────────
const AQI_THRESHOLDS = [
  { max: 50,  status: 'Good' },
  { max: 100, status: 'Moderate' },
  { max: 150, status: 'Unhealthy for Sensitive Groups' },
  { max: 200, status: 'Unhealthy' },
  { max: 300, status: 'Very Unhealthy' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const rand = (min, max) =>
  Math.round((Math.random() * (max - min) + min) * 10) / 10;

const randInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// ─── getAQIStatus ─────────────────────────────────────────────────────────────
const getAQIStatus = (aqi) => {
  for (const band of AQI_THRESHOLDS) {
    if (aqi <= band.max) return band.status;
  }
  return 'Hazardous';
};

// ─── generateReading ─────────────────────────────────────────────────────────
const generateReading = (locationKey) => {
  const profile = LOCATION_PROFILES[locationKey];
  const aqi = randInt(...profile.aqi);
  return {
    location: profile.name,
    temperature: rand(...profile.temp),
    humidity: randInt(...profile.humidity),
    aqi,
    co2: randInt(...profile.co2),
    pm25: rand(...profile.pm25),
    pm10: randInt(...profile.pm10),
    status: getAQIStatus(aqi),
    timestamp: new Date().toISOString(),
  };
};

// ─── checkThresholds ─────────────────────────────────────────────────────────
const checkThresholds = (reading) => {
  const alerts = [];

  const emit = (parameterType, parameterValue, threshold, severity, label) => {
    alerts.push({
      location: reading.location,
      parameterType,
      parameterValue,
      threshold,
      severity,
      message: `${reading.location}: ${label} is ${parameterValue} (threshold ${threshold})`,
      acknowledged: false,
      timestamp: new Date().toISOString(),
    });
  };

  // AQI — danger first
  if (reading.aqi > 150) {
    emit('AQI', reading.aqi, 150, 'danger', 'AQI');
  } else if (reading.aqi > 100) {
    emit('AQI', reading.aqi, 100, 'warning', 'AQI');
  }

  // CO2 — danger first
  if (reading.co2 > 1000) {
    emit('CO2', reading.co2, 1000, 'danger', 'CO₂');
  } else if (reading.co2 > 800) {
    emit('CO2', reading.co2, 800, 'warning', 'CO₂');
  }

  // PM2.5 — danger only (> 55)
  if (reading.pm25 > 55) {
    emit('PM2.5', reading.pm25, 55, 'danger', 'PM2.5');
  }

  // PM10 — danger first
  if (reading.pm10 > 150) {
    emit('PM10', reading.pm10, 150, 'danger', 'PM10');
  } else if (reading.pm10 > 100) {
    emit('PM10', reading.pm10, 100, 'warning', 'PM10');
  }

  // Temperature — danger first
  if (reading.temperature > 40) {
    emit('Temperature', reading.temperature, 40, 'danger', 'Temperature');
  } else if (reading.temperature > 35) {
    emit('Temperature', reading.temperature, 35, 'warning', 'Temperature');
  }

  // Humidity — out-of-range warning (< 25 OR > 80)
  if (reading.humidity < 25) {
    emit('Humidity', reading.humidity, 25, 'warning', 'Humidity (too low)');
  } else if (reading.humidity > 80) {
    emit('Humidity', reading.humidity, 80, 'warning', 'Humidity (too high)');
  }

  return alerts;
};

// ─── updateDataFile ───────────────────────────────────────────────────────────
const updateDataFile = (locationKey, reading) => {
  const DATA_PATH = path.resolve(
    process.env.DATA_FILE_PATH || './data/data.json'
  );
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    const store = JSON.parse(raw);

    store.locations[locationKey].current = reading;
    store.locations[locationKey].history.unshift(reading);

    // Keep max 100 history entries
    if (store.locations[locationKey].history.length > 100) {
      store.locations[locationKey].history =
        store.locations[locationKey].history.slice(0, 100);
    }

    store.lastUpdated = new Date().toISOString();
    fs.writeFileSync(DATA_PATH, JSON.stringify(store, null, 2));
  } catch (err) {
    console.error(`updateDataFile error for ${locationKey}: ${err.message}`);
  }
};

// ─── simulateTick ────────────────────────────────────────────────────────────
const simulateTick = () => {
  const readings = {};
  const alerts = [];

  for (const locationKey of Object.keys(LOCATION_PROFILES)) {
    const reading = generateReading(locationKey);
    const locationAlerts = checkThresholds(reading);

    updateDataFile(locationKey, reading);

    readings[locationKey] = reading;
    alerts.push(...locationAlerts);
  }

  return { readings, alerts };
};

// ─── Exports ──────────────────────────────────────────────────────────────────
module.exports = {
  simulateTick,
  generateReading,
  getAQIStatus,
  checkThresholds,
  updateDataFile,
};
