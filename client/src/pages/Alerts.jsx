import { useEffect, useState } from 'react';
import {
  fetchAlerts,
  acknowledgeAlert as acknowledgeAlertApi,
} from '@/services/api';
import Topbar from '@/components/common/Topbar';
import AlertList from '@/components/alerts/AlertList';

export default function Alerts() {
  const [alerts,  setAlerts]  = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchAlerts('all')
      .then((res) => {
        if (!cancelled) setAlerts(res.data ?? []);
      })
      .catch((err) => {
        if (!cancelled) console.error(`Alerts page fetch error: ${err.message}`);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  const handleAcknowledge = async (id) => {
    try {
      await acknowledgeAlertApi(id);
      setAlerts((prev) =>
        prev.map((a) => (a._id === id ? { ...a, acknowledged: true } : a))
      );
    } catch (err) {
      console.error(`acknowledgeAlert error (${id}): ${err.message}`);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Topbar locationName="Alerts" />
      <AlertList
        alerts={alerts}
        onAcknowledge={handleAcknowledge}
        loading={loading}
      />
    </div>
  );
}
