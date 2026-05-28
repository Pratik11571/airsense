import { format, parseISO } from 'date-fns';

/**
 * Full human-readable timestamp.
 * @param {string} iso - ISO 8601 date string
 * @returns {string} e.g. "May 28, 2026 10:30:00"
 */
export const formatTimestamp = (iso) =>
  format(parseISO(iso), 'MMM dd, yyyy HH:mm:ss');

/**
 * Short time only — used in live sensor tiles.
 * @param {string} iso
 * @returns {string} e.g. "10:30:00"
 */
export const formatShortTime = (iso) =>
  format(parseISO(iso), 'HH:mm:ss');

/**
 * Generic number formatter.
 * @param {number} num
 * @param {number} [decimals=1]
 * @returns {string}
 */
export const formatNumber = (num, decimals = 1) =>
  Number(num).toFixed(decimals);

/**
 * Temperature with °C suffix.
 * @param {number} t
 * @returns {string} e.g. "29.0°C"
 */
export const formatTemp = (t) => `${Number(t).toFixed(1)}°C`;

/**
 * Relative humidity with % suffix.
 * @param {number} h
 * @returns {string} e.g. "64.0%"
 */
export const formatHumidity = (h) => `${Number(h).toFixed(1)}%`;

/**
 * CO₂ concentration in ppm.
 * @param {number} co2
 * @returns {string} e.g. "720 ppm"
 */
export const formatCO2 = (co2) => `${Math.round(co2)} ppm`;

/**
 * Particulate matter concentration with SI unit.
 * @param {number} val
 * @returns {string} e.g. "58.0 µg/m³"
 */
export const formatPM = (val) => `${Number(val).toFixed(1)} µg/m³`;

/**
 * AQI as a rounded integer string (no unit suffix — AQI is dimensionless).
 * @param {number} aqi
 * @returns {string} e.g. "135"
 */
export const formatAQI = (aqi) => `${Math.round(aqi)}`;
