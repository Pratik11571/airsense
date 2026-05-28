import { getSeverityColor } from '@/utils/aqiHelpers';
import { formatTimestamp } from '@/utils/formatters';

/**
 * @param {{
 *   alert: object,
 *   onAcknowledge: (id: string) => void
 * }} props
 */
export default function AlertCard({ alert, onAcknowledge }) {
  const severityColor = getSeverityColor(alert.severity);

  // Set up hover shadow colors depending on severity
  const glowColors = {
    danger:  'rgba(239, 68, 68, 0.15)',
    warning: 'rgba(245, 158, 11, 0.15)',
    normal:  'rgba(0, 212, 170, 0.15)',
  };
  const glowColor = glowColors[alert.severity] ?? glowColors.normal;

  return (
    <div
      className="bg-gradient-to-br from-surface to-surface/50 rounded-2xl p-5 border border-border/80 transition-all duration-300 hover:-translate-y-1 shadow-md hover:border-border"
      style={{
        borderLeftColor: severityColor,
        borderLeftWidth: '4px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 30px -5px ${glowColor}, 0 8px 16px -8px ${glowColor}`;
        e.currentTarget.style.borderColor = `${severityColor}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = '';
      }}
    >
      {/* ── Top row ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 mb-2 select-none">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wider capitalize shadow-sm"
          style={{ backgroundColor: severityColor }}
        >
          {alert.severity}
        </span>
        <span className="text-xs font-mono font-semibold text-muted/90">{alert.parameterType}</span>
        <span className="text-xs font-mono font-bold text-muted ml-auto bg-bg/40 border border-border/40 rounded px-2 py-0.5">
          {alert.parameterValue} / {alert.threshold}
        </span>
      </div>

      {/* ── Message ───────────────────────────────────────────────────── */}
      <p className="text-sm text-text/95 mb-4 leading-relaxed tracking-wide">{alert.message}</p>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3 text-xs text-muted/80">
          <span className="bg-bg border border-border/60 rounded px-2.5 py-0.5 font-semibold font-mono">
            {alert.location}
          </span>
          <span className="font-medium font-mono">{formatTimestamp(alert.timestamp)}</span>
        </div>

        {/* Acknowledge action */}
        {alert.acknowledged ? (
          <span className="text-xs font-semibold text-accent/80 opacity-80 flex items-center gap-1 select-none">
            ✓ Acknowledged
          </span>
        ) : (
          <button
            id={`ack-btn-${alert._id}`}
            onClick={() => onAcknowledge(alert._id)}
            className="text-xs font-bold px-4 py-1.5 rounded-xl border border-accent bg-accent/5 text-accent hover:bg-accent hover:text-bg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-sm hover:shadow-[0_0_12px_rgba(0,212,170,0.3)]"
          >
            Acknowledge
          </button>
        )}
      </div>


      {/* Acknowledged timestamp */}
      {alert.acknowledged && alert.acknowledgedAt && (
        <p className="text-xs text-muted mt-1 opacity-60">
          Acknowledged at: {formatTimestamp(alert.acknowledgedAt)}
        </p>
      )}
    </div>
  );
}
