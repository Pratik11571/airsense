import { useEffect, useState } from 'react';
import { useSensor } from '@/context/SensorContext';
import { fetchAnalytics } from '@/services/api';
import Topbar from '@/components/common/Topbar';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import AQITrendChart from '@/components/charts/AQITrendChart';
import TemperatureChart from '@/components/charts/TemperatureChart';
import HumidityChart from '@/components/charts/HumidityChart';
import CO2Chart from '@/components/charts/CO2Chart';
import PMComparisonChart from '@/components/charts/PMComparisonChart';

const LOCATIONS = [
  { key: 'classroom_101', label: 'Classroom 101' },
  { key: 'lab_202',       label: 'Lab 202' },
  { key: 'library',       label: 'Library' },
  { key: 'office',        label: 'Office' },
  { key: 'workshop',      label: 'Workshop' },
];

const RANGES = [
  { value: '1h',  label: 'Last 1 Hour' },
  { value: '6h',  label: 'Last 6 Hours' },
  { value: '24h', label: 'Last 24 Hours' },
  { value: '7d',  label: 'Last 7 Days' },
];

const SELECT_CLASS =
  'bg-bg border border-border text-text rounded px-3 py-1.5 text-sm focus:outline-none focus:border-accent';

function StatCard({ label, stat }) {
  if (!stat) return null;
  return (
    <div className="bg-bg rounded-lg p-3 border border-border">
      <p className="text-muted text-[10px] uppercase tracking-wide mb-1">{label}</p>
      <div className="flex justify-between text-xs font-mono">
        <span className="text-accent">{stat.min}</span>
        <span className="text-text font-semibold">{stat.avg}</span>
        <span className="text-danger">{stat.max}</span>
      </div>
      <div className="flex justify-between text-[9px] text-muted mt-0.5">
        <span>min</span><span>avg</span><span>max</span>
      </div>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-surface rounded-xl p-4 border border-border">
      <h3 className="text-muted text-xs uppercase tracking-widest mb-3">{title}</h3>
      {children}
    </div>
  );
}

export default function Analytics() {
  const { selectedLocation, setSelectedLocation } = useSensor();
  const [chartData, setChartData]     = useState([]);
  const [stats, setStats]             = useState(null);
  const [selectedRange, setSelectedRange] = useState('1h');
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchAnalytics(selectedLocation, selectedRange)
      .then((result) => {
        if (!cancelled) {
          setChartData(result.data ?? []);
          setStats(result.stats ?? null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedLocation, selectedRange]);

  const isEmpty = !loading && !error && chartData.length === 0;

  return (
    <div className="flex flex-col h-full">
      <Topbar locationName="Analytics" />

      {/* ── Filter bar ──────────────────────────────────────────────────── */}
      <div className="bg-surface border-b border-border px-6 py-3 flex flex-wrap gap-4 items-center shrink-0">
        <label className="flex items-center gap-2 text-muted text-sm">
          Location
          <select
            id="analytics-location-select"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className={SELECT_CLASS}
          >
            {LOCATIONS.map((l) => (
              <option key={l.key} value={l.key}>{l.label}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-muted text-sm">
          Range
          <select
            id="analytics-range-select"
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className={SELECT_CLASS}
          >
            {RANGES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </label>
      </div>

      {/* ── Stats summary bar ───────────────────────────────────────────── */}
      {stats && (
        <div className="px-6 py-3 grid grid-cols-3 lg:grid-cols-6 gap-3 shrink-0 border-b border-border">
          <StatCard label="AQI"         stat={stats.aqi} />
          <StatCard label="Temperature" stat={stats.temperature} />
          <StatCard label="Humidity"    stat={stats.humidity} />
          <StatCard label="CO₂"         stat={stats.co2} />
          <StatCard label="PM2.5"       stat={stats.pm25} />
          <StatCard label="PM10"        stat={stats.pm10} />
        </div>
      )}

      {/* ── Charts area ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 pt-4 relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg/60 z-10">
            <LoadingSpinner size="lg" />
          </div>
        )}

        {error && (
          <div className="bg-danger/10 border border-danger rounded-xl p-6 text-danger text-sm">
            <strong>Failed to load analytics:</strong> {error}
          </div>
        )}

        {isEmpty && (
          <div className="flex flex-col items-center justify-center h-64 text-muted text-sm gap-2">
            <span className="text-4xl">📭</span>
            <span>No data for this period</span>
          </div>
        )}

        {!error && !isEmpty && (
          <div className="grid gap-4">
            {/* AQI — full width */}
            <ChartCard title="AQI Trend">
              <AQITrendChart data={chartData} />
            </ChartCard>

            {/* Temperature + Humidity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ChartCard title="Temperature (°C)">
                <TemperatureChart data={chartData} />
              </ChartCard>
              <ChartCard title="Humidity (%)">
                <HumidityChart data={chartData} />
              </ChartCard>
            </div>

            {/* CO₂ + PM */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ChartCard title="CO₂ (ppm)">
                <CO2Chart data={chartData} />
              </ChartCard>
              <ChartCard title="Particulate Matter (µg/m³)">
                <PMComparisonChart data={chartData} />
              </ChartCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
