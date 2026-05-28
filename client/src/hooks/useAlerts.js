import { useEffect, useState } from 'react';
import {
  fetchAlerts,
  acknowledgeAlert as acknowledgeAlertApi,
} from '@/services/api';
import useSocket from './useSocket';

/**
 * Loads active alerts on mount and keeps the list live via Socket.io new_alert events.
 *
 * @returns {{
 *   alerts: object[],
 *   loading: boolean,
 *   unreadCount: number,
 *   acknowledgeAlert: (id: string) => Promise<void>
 * }}
 */
const useAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { socket } = useSocket(null);

  // Initial load of active alerts
  useEffect(() => {
    let cancelled = false;

    fetchAlerts('active')
      .then((res) => {
        if (!cancelled) {
          setAlerts(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error(`useAlerts fetch error: ${err.message}`);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Prepend incoming real-time alerts
  useEffect(() => {
    if (!socket) return;

    const handleNewAlert = (event) => {
      setAlerts((prev) => [event.alert, ...prev]);
    };

    socket.on('new_alert', handleNewAlert);

    return () => {
      socket.off('new_alert', handleNewAlert);
    };
  }, [socket]);

  /**
   * Acknowledges an alert via the API then updates local state optimistically.
   * @param {string} id
   */
  const acknowledgeAlert = async (id) => {
    try {
      await acknowledgeAlertApi(id);
      setAlerts((prev) =>
        prev.map((a) => (a._id === id ? { ...a, acknowledged: true } : a))
      );
    } catch (err) {
      console.error(`acknowledgeAlert error (${id}): ${err.message}`);
    }
  };

  const unreadCount = alerts.filter((a) => !a.acknowledged).length;

  return { alerts, loading, unreadCount, acknowledgeAlert };
};

export default useAlerts;
