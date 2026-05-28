import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { formatShortTime } from '@/utils/formatters';

const GRID_COLOR    = '#1e293b';
const TOOLTIP_STYLE = { background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', fontSize: 12 };
const TICK_STYLE    = { fill: '#94a3b8', fontSize: 11 };

/**
 * @param {{ data: object[] }} props
 */
export default function CO2Chart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={GRID_COLOR} strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickFormatter={formatShortTime}
          tick={TICK_STYLE}
          axisLine={false}
          tickLine={false}
          minTickGap={40}
        />
        <YAxis tick={TICK_STYLE} axisLine={false} tickLine={false} width={42} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelFormatter={formatShortTime}
          formatter={(val) => [`${Math.round(val)} ppm`, 'CO₂']}
        />
        {/* Warning threshold */}
        <ReferenceLine y={800}  stroke="#f59e0b" strokeDasharray="3 2" />
        {/* Danger threshold */}
        <ReferenceLine y={1000} stroke="#ef4444" strokeDasharray="3 2" />
        <Bar
          dataKey="co2"
          fill="#a78bfa"
          radius={[2, 2, 0, 0]}
          maxBarSize={12}
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        />

      </BarChart>
    </ResponsiveContainer>
  );
}
