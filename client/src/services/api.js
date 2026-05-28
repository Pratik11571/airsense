import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Normalize all error responses to a plain message string
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Unknown API error';
    return Promise.reject(new Error(message));
  }
);

export const fetchCurrentReading = async (location) => {
  const response = await api.get(`/sensor/current/${encodeURIComponent(location)}`);
  return response.data;
};

export const fetchAllCurrentReadings = async () => {
  const response = await api.get('/sensor/all');
  return response.data;
};

export const fetchHistory = async (location, page = 1, limit = 20) => {
  const response = await api.get(`/sensor/history/${encodeURIComponent(location)}`, {
    params: { page, limit },
  });
  return response.data;
};

export const fetchAnalytics = async (location, range = '1h') => {
  const response = await api.get(`/analytics/${encodeURIComponent(location)}`, {
    params: { range },
  });
  return response.data;
};

export const fetchAnalyticsSummary = async () => {
  const response = await api.get('/analytics/summary');
  return response.data;
};

export const fetchAlerts = async (status = 'all') => {
  const response = await api.get('/alerts', { params: { status } });
  return response.data;
};

export const acknowledgeAlert = async (id) => {
  const response = await api.put(`/alerts/${id}/acknowledge`);
  return response.data;
};

export const fetchLocations = async () => {
  const response = await api.get('/locations');
  return response.data;
};
