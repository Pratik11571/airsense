import { useEffect, useState } from 'react';
import { useSensor } from '@/context/SensorContext';
import { fetchHistory } from '@/services/api';
import Topbar from '@/components/common/Topbar';
import TableFilters from '@/components/history/TableFilters';
import HistoryTable from '@/components/history/HistoryTable';

const LIMIT = 20;

export default function History() {
  const { selectedLocation, setSelectedLocation } = useSensor();
  const [readings, setReadings] = useState([]);
  const [total,    setTotal]    = useState(0);
  const [page,     setPage]     = useState(1);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchHistory(selectedLocation, page, LIMIT)
      .then((res) => {
        if (!cancelled) {
          setReadings(res.data ?? []);
          setTotal(res.total ?? 0);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedLocation, page]);

  const handleLocationChange = (key) => {
    setSelectedLocation(key);
    setPage(1); // reset to first page on location change
  };

  const handleClear = () => {
    setPage(1);
  };

  const totalPages = Math.ceil(total / LIMIT) || 1;

  return (
    <div className="flex flex-col h-full">
      <Topbar locationName="History" />

      <TableFilters
        location={selectedLocation}
        onLocationChange={handleLocationChange}
        onClear={handleClear}
      />

      {error && (
        <div className="mx-6 mt-4 bg-danger/10 border border-danger rounded-xl p-4 text-danger text-sm shrink-0">
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="flex-1 min-h-0 overflow-hidden px-6 pt-4 pb-0">
        <HistoryTable
          readings={readings}
          loading={loading}
          page={page}
          totalPages={totalPages}
          total={total}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
