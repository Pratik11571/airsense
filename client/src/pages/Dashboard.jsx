// Dashboard page — live sensor overview for the selected location
import { useState } from 'react';
import { useSensor } from '@/context/SensorContext';
import { useAlertContext } from '@/context/AlertContext';
import useSensorData from '@/hooks/useSensorData';
import LocationTabs from '@/components/dashboard/LocationTabs';
import AQIGauge from '@/components/dashboard/AQIGauge';
import MetricGrid from '@/components/dashboard/MetricGrid';
import AlertBanner from '@/components/common/AlertBanner';
import Topbar from '@/components/common/Topbar';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import StatusBadge from '@/components/common/StatusBadge';
import { formatTimestamp } from '@/utils/formatters';

const LOCATIONS = [
  { key: 'classroom_101', label: 'Classroom 101' },
  { key: 'lab_202',       label: 'Lab 202' },
  { key: 'library',       label: 'Library' },
  { key: 'office',        label: 'Office' },
  { key: 'workshop',      label: 'Workshop' },
];

export default function Dashboard() {
  const { selectedLocation, setSelectedLocation } = useSensor();
  const { alerts } = useAlertContext();
  const { data, loading, error } = useSensorData(selectedLocation);
  const [dismissed, setDismissed] = useState(false);

  const activeAlerts = alerts.filter((a) => !a.acknowledged);

  const locationName =
    LOCATIONS.find((l) => l.key === selectedLocation)?.label ?? selectedLocation;

  return (
    <div className="flex flex-col h-full">
      {/* ── Topbar ──────────────────────────────────────────────────────── */}
      <Topbar locationName={locationName} />

      {/* ── Alert banner ────────────────────────────────────────────────── */}
      {!dismissed && activeAlerts.length > 0 && (
        <AlertBanner
          alerts={activeAlerts}
          onDismiss={() => setDismissed(true)}
        />
      )}

      {/* ── Location tabs ───────────────────────────────────────────────── */}
      <LocationTabs
        locations={LOCATIONS}
        selected={selectedLocation}
        onSelect={(key) => {
          setSelectedLocation(key);
          setDismissed(false);
        }}
      />

      {/* ── Main content ────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading && (
          <div className="flex items-center justify-center h-64">
            <LoadingSpinner size="lg" />
          </div>
        )}

        {!loading && error && (
          <div className="bg-danger/10 border border-danger rounded-xl p-6 text-danger text-sm">
            <strong>Failed to load sensor data:</strong> {error}
          </div>
        )}

        {!loading && !error && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left — AQI gauge + status */}
            <div className="flex flex-col items-center gap-4 lg:w-64 shrink-0">
              <div className="bg-surface rounded-2xl border border-border p-6 w-full flex flex-col items-center gap-3">
                <h2 className="text-muted text-xs uppercase tracking-widest">
                  Air Quality Index
                </h2>
                <AQIGauge aqi={data?.aqi ?? 0} status={data?.status ?? ''} />
                {data?.status && <StatusBadge status={data.status} />}
              </div>

              {/* Location name card */}
              <div className="bg-surface rounded-xl border border-border p-4 w-full text-center">
                <p className="text-muted text-xs mb-1">Monitoring</p>
                <p className="text-text font-semibold text-sm">{locationName}</p>
              </div>
            </div>

            {/* Right — metric grid */}
            <div className="flex-1 min-w-0">
              <MetricGrid reading={data} history={[]} />
            </div>
          </div>
        )}
      </div>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <div className="shrink-0 flex items-center gap-2 px-6 py-2 border-t border-border text-muted text-xs">
        {data?.timestamp ? (
          <>
            <span>Last updated: {formatTimestamp(data.timestamp)}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
              LIVE
            </span>
          </>
        ) : (
          <span>Waiting for data…</span>
        )}
      </div>
    </div>
  );
}
