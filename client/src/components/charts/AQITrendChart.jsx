import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { formatShortTime } from '@/utils/formatters';

const GRID_COLOR    = '#1e293b';
const TOOLTIP_STYLE = { background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', fontSize: 12 };
const TICK_STYLE    = { fill: '#94a3b8', fontSize: 11 };

/**
 * @param {{ data: object[] }} props
 */
export default function AQITrendChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={GRID_COLOR} strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickFormatter={formatShortTime}
          tick={TICK_STYLE}
          axisLine={false}
          tickLine={false}
          minTickGap={40}
        />
        <YAxis
          domain={[0, 'auto']}
          tick={TICK_STYLE}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelFormatter={formatShortTime}
          formatter={(val) => [Math.round(val), 'AQI']}
        />
        <ReferenceLine
          y={100}
          stroke="#f59e0b"
          strokeDasharray="4 2"
          label={{ value: 'Warning', fill: '#f59e0b', fontSize: 10, position: 'insideTopRight' }}
        />
        <ReferenceLine
          y={150}
          stroke="#ef4444"
          strokeDasharray="4 2"
          label={{ value: 'Danger', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }}
        />
        <Line
          type="monotone"
          dataKey="aqi"
          stroke="#00d4aa"
          strokeWidth={2}
          dot={false}
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        />

      </LineChart>
    </ResponsiveContainer>
  );
}
