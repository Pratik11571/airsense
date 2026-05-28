import { Thermometer, Droplets, Wind, Circle, CircleDot, BarChart2 } from 'lucide-react';
import MetricCard from '@/components/common/MetricCard';
import SparklineChart from './SparklineChart';
import { getAQIColor } from '@/utils/aqiHelpers';
import {
  formatTemp, formatHumidity, formatCO2, formatPM, formatAQI,
} from '@/utils/formatters';
import { getParameterStatus } from '@/utils/thresholds';

/** Skeleton placeholder card shown while data is loading */
function SkeletonCard() {
  return (
    <div className="bg-surface rounded-xl p-4 border border-border animate-pulse">
      <div className="h-3 w-20 bg-border rounded mb-3" />
      <div className="h-7 w-16 bg-border rounded mb-2" />
      <div className="h-8 w-full bg-border rounded" />
    </div>
  );
}

/**
 * @param {{
 *   reading: object|null,
 *   history: object[]
 * }} props
 */
export default function MetricGrid({ reading, history = [] }) {
  if (!reading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  const aqiValue = reading.aqi ?? 0;
  const aqiStatus =
    aqiValue > 150 ? 'danger' : aqiValue > 100 ? 'warning' : 'normal';

  const metrics = [
    {
      icon: Thermometer,
      label: 'Temperature',
      value: formatTemp(reading.temperature),
      unit: '',
      status: getParameterStatus('temperature', reading.temperature),
      sparkData: history.map((h) => h.temperature),
      color: '#f97316',
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: formatHumidity(reading.humidity),
      unit: '',
      status: getParameterStatus('humidity', reading.humidity),
      sparkData: history.map((h) => h.humidity),
      color: '#378bda',
    },
    {
      icon: Wind,
      label: 'CO₂',
      value: formatCO2(reading.co2),
      unit: '',
      status: getParameterStatus('co2', reading.co2),
      sparkData: history.map((h) => h.co2),
      color: '#a78bfa',
    },
    {
      icon: Circle,
      label: 'PM2.5',
      value: formatPM(reading.pm25),
      unit: '',
      status: getParameterStatus('pm25', reading.pm25),
      sparkData: history.map((h) => h.pm25),
      color: '#f97316',
    },
    {
      icon: CircleDot,
      label: 'PM10',
      value: formatPM(reading.pm10),
      unit: '',
      status: getParameterStatus('pm10', reading.pm10),
      sparkData: history.map((h) => h.pm10),
      color: '#ef4444',
    },
    {
      icon: BarChart2,
      label: 'AQI',
      value: formatAQI(aqiValue),
      unit: 'AQI',
      status: aqiStatus,
      sparkData: history.map((h) => h.aqi),
      color: getAQIColor(aqiValue),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map(({ icon, label, value, unit, status, sparkData, color }) => (
        <div key={label} className="flex flex-col gap-1">
          <MetricCard
            icon={icon}
            label={label}
            value={value}
            unit={unit}
            status={status}
          />
          <SparklineChart data={sparkData} color={color} height={40} />
        </div>
      ))}
    </div>
  );
}
