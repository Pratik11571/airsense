import { TrendingUp, TrendingDown } from 'lucide-react';

const STATUS_TEXT = {
  normal:  'text-accent',
  warning: 'text-warning',
  danger:  'text-danger',
};

const GLOW_CLASSES = {
  normal:  'glow-normal-hover',
  warning: 'glow-warning-hover',
  danger:  'glow-danger-hover',
};

/**
 * @param {{
 *   icon: React.ComponentType<{ size: number, className: string }>,
 *   label: string,
 *   value: string|number,
 *   unit: string,
 *   status?: 'normal'|'warning'|'danger',
 *   trend?: number
 * }} props
 */
export default function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  status = 'normal',
  trend,
}) {
  const colorClass = STATUS_TEXT[status] ?? STATUS_TEXT.normal;
  const glowClass  = GLOW_CLASSES[status] ?? GLOW_CLASSES.normal;

  return (
    <div className={`bg-gradient-to-br from-surface to-surface/40 rounded-2xl p-5 border border-border/80 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 ${glowClass} shadow-md`}>

      {/* Top row — icon + label */}
      <div className="flex items-center gap-2">
        <Icon size={16} className={colorClass} />
        <span className="text-muted text-xs uppercase tracking-wide">{label}</span>
      </div>

      {/* Value row */}
      <div className="flex items-baseline gap-1">
        <span className={`font-mono text-2xl font-bold ${colorClass}`}>
          {value}
        </span>
        {unit && (
          <span className="text-sm text-muted">{unit}</span>
        )}
      </div>

      {/* Trend row — only rendered when the prop is provided */}
      {trend !== undefined && trend !== null && (
        <div className="flex items-center gap-1">
          {trend >= 0 ? (
            <TrendingUp size={12} className="text-danger" />
          ) : (
            <TrendingDown size={12} className="text-accent" />
          )}
          <span className="text-xs text-muted">
            {trend >= 0 ? '+' : ''}{Number(trend).toFixed(1)} from last reading
          </span>
        </div>
      )}
    </div>
  );
}
