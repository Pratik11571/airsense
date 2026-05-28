import { useEffect, useState } from 'react';
import { fetchCurrentReading } from '@/services/api';
import useSocket from './useSocket';

/**
 * Fetches the latest sensor reading for a location and keeps it live via
 * Socket.io sensor_update events.
 *
 * @param {string} locationKey - Location room key (e.g. "classroom_101")
 * @returns {{ data: object|null, loading: boolean, error: string|null }}
 */
const useSensorData = (locationKey) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { socket } = useSocket(locationKey);

  // Initial HTTP fetch whenever the target location changes
  useEffect(() => {
    if (!locationKey) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchCurrentReading(locationKey)
      .then((res) => {
        if (!cancelled) {
          setData(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [locationKey]);

  // Live updates via WebSocket
  useEffect(() => {
    if (!socket) return;

    const handleSensorUpdate = (event) => {
      if (event.location === locationKey) {
        setData(event.readings);
      }
    };

    socket.on('sensor_update', handleSensorUpdate);

    return () => {
      socket.off('sensor_update', handleSensorUpdate);
    };
  }, [socket, locationKey]);

  return { data, loading, error };
};

export default useSensorData;
