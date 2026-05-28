const AQI_BANDS = [
  { max: 50,  status: 'Good',                           color: '#22c55e' },
  { max: 100, status: 'Moderate',                       color: '#eab308' },
  { max: 150, status: 'Unhealthy for Sensitive Groups', color: '#f97316' },
  { max: 200, status: 'Unhealthy',                      color: '#ef4444' },
  { max: 300, status: 'Very Unhealthy',                 color: '#a855f7' },
];

const STATUS_COLOR_MAP = {
  'Good':                           '#22c55e',
  'Moderate':                       '#eab308',
  'Unhealthy for Sensitive Groups': '#f97316',
  'Unhealthy':                      '#ef4444',
  'Very Unhealthy':                 '#a855f7',
  'Hazardous':                      '#991b1b',
};

/**
 * Returns the AQI status string for a numeric AQI value.
 * @param {number} aqi
 * @returns {string}
 */
export const getAQIStatus = (aqi) => {
  for (const band of AQI_BANDS) {
    if (aqi <= band.max) return band.status;
  }
  return 'Hazardous';
};

/**
 * Returns the hex colour associated with a numeric AQI value.
 * @param {number} aqi
 * @returns {string}
 */
export const getAQIColor = (aqi) => {
  const status = getAQIStatus(aqi);
  return STATUS_COLOR_MAP[status] ?? '#991b1b';
};

/**
 * Returns the hex colour for a given AQI status string.
 * @param {string} status
 * @returns {string}
 */
export const getStatusColor = (status) =>
  STATUS_COLOR_MAP[status] ?? '#94a3b8';

/**
 * Returns the hex colour for an alert severity level.
 * @param {'warning'|'danger'} severity
 * @returns {string}
 */
export const getSeverityColor = (severity) => {
  if (severity === 'warning') return '#f59e0b';
  if (severity === 'danger')  return '#ef4444';
  return '#94a3b8';
};
