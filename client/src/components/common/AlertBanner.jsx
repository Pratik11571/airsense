import { AlertTriangle, X } from 'lucide-react';

/**
 * @param {{
 *   alerts: Array<{ severity: string, message: string }>,
 *   onDismiss?: () => void
 * }} props
 */
export default function AlertBanner({ alerts, onDismiss }) {
  if (!alerts || alerts.length === 0) return null;

  const hasDanger = alerts.some((a) => a.severity === 'danger');
  const mostSevere = alerts.find((a) => a.severity === 'danger') ?? alerts[0];

  const bgClass = hasDanger
    ? 'bg-danger/90'
    : 'bg-warning/90';

  return (
    <div
      className={`${bgClass} text-white px-4 py-2 flex items-center justify-between gap-4`}
      role="alert"
    >
      {/* Left — icon + summary */}
      <div className="flex items-center gap-2 min-w-0">
        <AlertTriangle size={16} className="shrink-0" />
        <span className="text-sm font-medium truncate">
          <span className="font-bold mr-1">{alerts.length} active alert{alerts.length !== 1 ? 's' : ''}:</span>
          {mostSevere.message}
        </span>
      </div>

      {/* Right — dismiss button */}
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss alert banner"
          className="shrink-0 p-0.5 rounded hover:bg-white/20 transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
