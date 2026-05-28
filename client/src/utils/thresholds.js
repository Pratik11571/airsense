/**
 * Client-side threshold constants.
 * Rule 15: never hardcode these numbers inline in any component or hook —
 * always import THRESHOLDS or getParameterStatus from this file.
 */
export const THRESHOLDS = {
  AQI:      { warning: 100,  danger: 150 },
  CO2:      { warning: 800,  danger: 1000 },
  PM25:     { warning: 35,   danger: 55 },
  PM10:     { warning: 100,  danger: 150 },
  TEMP:     { warning: 35,   danger: 40 },
  HUMIDITY: { low: 25,       high: 80 },
};

/** Maps the lowercase field name used in SensorReading to its THRESHOLDS key */
const PARAM_KEY_MAP = {
  aqi:         'AQI',
  co2:         'CO2',
  pm25:        'PM25',
  pm10:        'PM10',
  temperature: 'TEMP',
  humidity:    'HUMIDITY',
};

/**
 * Evaluate whether a sensor value is in a normal, warning, or danger state.
 *
 * @param {'aqi'|'co2'|'pm25'|'pm10'|'temperature'|'humidity'} param
 * @param {number} value
 * @returns {'danger'|'warning'|'normal'}
 */
export const getParameterStatus = (param, value) => {
  const key = PARAM_KEY_MAP[param];
  if (!key) return 'normal';

  const limits = THRESHOLDS[key];

  if (param === 'humidity') {
    if (value < limits.low || value > limits.high) return 'warning';
    return 'normal';
  }

  if (value > limits.danger)  return 'danger';
  if (value > limits.warning) return 'warning';
  return 'normal';
};
