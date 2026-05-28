import StatusBadge from '@/components/common/StatusBadge';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import {
  formatTimestamp, formatTemp, formatHumidity,
  formatCO2, formatPM, formatAQI,
} from '@/utils/formatters';

const ROW_BG = {
  'Good':                           '',
  'Moderate':                       'bg-yellow-500/5',
  'Unhealthy for Sensitive Groups':  'bg-orange-500/5',
  'Unhealthy':                      'bg-red-500/10',
  'Very Unhealthy':                 'bg-red-500/10',
  'Hazardous':                      'bg-red-500/10',
};

const TH = 'px-3 py-2 text-left text-xs font-semibold text-muted uppercase tracking-wide whitespace-nowrap';
const TD = 'px-3 py-2 text-xs text-text whitespace-nowrap font-mono';

const LIMIT = 20;

/**
 * @param {{
 *   readings: object[],
 *   loading: boolean,
 *   page: number,
 *   totalPages: number,
 *   total: number,
 *   onPageChange: (page: number) => void
 * }} props
 */
export default function HistoryTable({ readings, loading, page, totalPages, total, onPageChange }) {
  const startEntry = (page - 1) * LIMIT + 1;
  const endEntry   = Math.min(page * LIMIT, total);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* ── Table ─────────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <LoadingSpinner size="lg" />
          </div>
        ) : readings.length === 0 ? (
          <div className="flex items-center justify-center h-48 text-muted text-sm">
            No readings found
          </div>
        ) : (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-surface/90 backdrop-blur-md border-b border-border/80 sticky top-0 z-10 shadow-sm">
              <tr>
                {['Timestamp','Location','AQI','Status','Temp','Humidity','CO₂','PM2.5','PM10'].map((h) => (
                  <th key={h} className={`${TH} py-3 font-semibold text-[11px] tracking-wider text-muted/90`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr
                  key={r._id ?? r.timestamp}
                  className={`border-b border-border/40 hover:bg-white/[0.02] hover:translate-x-0.5 transition-all duration-200 ${ROW_BG[r.status] ?? ''}`}
                >
                  <td className={TD}>{formatTimestamp(r.timestamp)}</td>
                  <td className={TD}>{r.location}</td>
                  <td className={TD}>{formatAQI(r.aqi)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className={TD}>{formatTemp(r.temperature)}</td>
                  <td className={TD}>{formatHumidity(r.humidity)}</td>
                  <td className={TD}>{formatCO2(r.co2)}</td>
                  <td className={TD}>{formatPM(r.pm25)}</td>
                  <td className={TD}>{formatPM(r.pm10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Pagination footer ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-border/60 shrink-0 gap-4 flex-wrap bg-surface/30">
        <span className="text-xs font-medium text-muted/95 font-mono">
          {total > 0 ? `Showing ${startEntry}–${endEntry} of ${total} readings` : 'No readings'}
        </span>

        <div className="flex items-center gap-3 select-none">
          <button
            id="history-prev-btn"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
            className="px-4 py-1.5 text-xs font-semibold rounded-xl border border-border text-muted disabled:opacity-30 hover:border-accent hover:text-accent disabled:hover:border-border disabled:hover:text-muted transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer disabled:cursor-not-allowed shadow-sm"
          >
            ← Prev
          </button>
          <span className="text-xs font-medium text-muted/90 font-mono">
            Page {page} of {Math.max(totalPages, 1)}
          </span>
          <button
            id="history-next-btn"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="px-4 py-1.5 text-xs font-semibold rounded-xl border border-border text-muted disabled:opacity-30 hover:border-accent hover:text-accent disabled:hover:border-border disabled:hover:text-muted transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer disabled:cursor-not-allowed shadow-sm"
          >
            Next →
          </button>
        </div>

        <button
          disabled
          className="px-4 py-1.5 text-xs font-medium rounded-xl border border-border/40 text-muted/40 cursor-not-allowed opacity-40 bg-surface/20"
          title="Coming soon"
        >
          Export CSV — Coming Soon
        </button>

      </div>
    </div>
  );
}
