import { ResponsiveContainer, LineChart, Line } from 'recharts';

/**
 * Minimal sparkline — no axes, no grid, no tooltip.
 * @param {{
 *   data: number[],
 *   color: string,
 *   height?: number
 * }} props
 */
export default function SparklineChart({ data, color, height = 40 }) {
  if (!data || data.length === 0) return null;

  const chartData = data.map((v, i) => ({ value: v, index: i }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          dot={false}
          strokeWidth={2}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
