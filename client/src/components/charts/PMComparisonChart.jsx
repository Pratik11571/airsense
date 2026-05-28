import {
  ComposedChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, Legend, ResponsiveContainer,
} from 'recharts';
import { formatShortTime } from '@/utils/formatters';

const GRID_COLOR    = '#1e293b';
const TOOLTIP_STYLE = { background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', fontSize: 12 };
const TICK_STYLE    = { fill: '#94a3b8', fontSize: 11 };

/**
 * @param {{ data: object[] }} props
 */
export default function PMComparisonChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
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
          formatter={(val, name) => [`${Number(val).toFixed(1)} µg/m³`, name]}
        />
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        {/* PM2.5 warning */}
        <ReferenceLine y={35}  stroke="#f59e0b" strokeDasharray="3 2" />
        {/* PM2.5 danger */}
        <ReferenceLine y={55}  stroke="#ef4444" strokeDasharray="3 2" />
        {/* PM10 warning — slightly transparent to distinguish from PM2.5 lines */}
        <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 2" strokeOpacity={0.5} />
        <Line
          type="monotone"
          dataKey="pm25"
          stroke="#f97316"
          strokeWidth={2}
          dot={false}
          name="PM2.5"
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        />
        <Line
          type="monotone"
          dataKey="pm10"
          stroke="#ef4444"
          strokeWidth={2}
          dot={false}
          name="PM10"
          isAnimationActive={true}
          animationDuration={1200}
          animationEasing="ease-out"
        />

      </ComposedChart>
    </ResponsiveContainer>
  );
}
