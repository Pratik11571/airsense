import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { formatShortTime } from '@/utils/formatters';

const GRID_COLOR    = '#1e293b';
const TOOLTIP_STYLE = { background: '#111827', border: '1px solid #1e293b', borderRadius: '8px', fontSize: 12 };
const TICK_STYLE    = { fill: '#94a3b8', fontSize: 11 };

/**
 * @param {{ data: object[] }} props
 */
export default function HumidityChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#38bdf8" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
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
        <YAxis
          domain={[0, 100]}
          tick={TICK_STYLE}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelFormatter={formatShortTime}
          formatter={(val) => [`${Number(val).toFixed(1)}%`, 'Humidity']}
        />
        {/* Low-humidity warning */}
        <ReferenceLine y={25} stroke="#f59e0b" strokeDasharray="3 2" />
        {/* High-humidity warning */}
        <ReferenceLine y={80} stroke="#f59e0b" strokeDasharray="3 2" />
        <Area
          type="monotone"
          dataKey="humidity"
          stroke="#38bdf8"
          strokeWidth={2}
          fill="url(#humidityGradient)"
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
