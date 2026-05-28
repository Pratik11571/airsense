import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { formatShortTime } from '@/utils/formatters';

const GRID_COLOR    = '#1e293b';
const TOOLTIP_STYLE = { background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', fontSize: 12 };
const TICK_STYLE    = { fill: '#94a3b8', fontSize: 11 };

/**
 * @param {{ data: object[] }} props
 */
export default function TemperatureChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#f97316" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={GRID_COLOR} strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickFormatter={formatShortTime}
          tick={TICK_STYLE}
          axisLine={false}
          tickLine={false}
          minTickGap={40}
        />
        <YAxis tick={TICK_STYLE} axisLine={false} tickLine={false} width={36} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelFormatter={formatShortTime}
          formatter={(val) => [`${Number(val).toFixed(1)}°C`, 'Temperature']}
        />
        <Area
          type="monotone"
          dataKey="temperature"
          stroke="#f97316"
          strokeWidth={2}
          fill="url(#tempGradient)"
          fillOpacity={0.15}
          dot={false}
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        />

      </AreaChart>
    </ResponsiveContainer>
  );
}
