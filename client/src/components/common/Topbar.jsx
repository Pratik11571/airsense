import { useEffect, useState } from 'react';
import { Bell, BellDot } from 'lucide-react';
import { useAlertContext } from '@/context/AlertContext';

/**
 * @param {{ locationName?: string }} props
 */
export default function Topbar({ locationName }) {
  const { unreadCount } = useAlertContext();
  const [clock, setClock] = useState('');

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const tick = () => {
      // Intl formats as "Thu, 28 May 2026, 10:30:05" — replace comma before time
      const parts = fmt.format(new Date()).split(', ');
      // parts: ["Thu", "28 May 2026", "10:30:05"]
      setClock(`${parts[0]}, ${parts[1]} · ${parts[2]}`);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="h-16 bg-surface/85 backdrop-blur-md border-b border-border px-6 flex items-center justify-between shrink-0 select-none shadow-sm z-10">
      {/* Left — branding */}
      <span className="font-bold text-accent text-lg tracking-tight filter drop-shadow-[0_0_8px_rgba(0,212,170,0.2)] md:invisible md:w-0">
        🌬️ AirSense
      </span>

      {/* Center — active location */}
      {locationName && (
        <div className="flex items-center gap-2 bg-white/[0.02] border border-border/60 rounded-full px-4 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
          <span className="text-text/90 text-xs font-semibold tracking-wide uppercase">{locationName}</span>
        </div>
      )}

      {/* Right — clock + bell */}
      <div className="flex items-center gap-5">
        <span className="text-muted/80 text-xs font-mono tabular-nums hidden sm:block bg-white/[0.02] border border-border/40 rounded-lg px-2.5 py-1">
          {clock}
        </span>

        <button
          aria-label={`Alerts — ${unreadCount} unread`}
          className="relative p-1.5 text-muted hover:text-accent rounded-full hover:bg-white/[0.03] transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_transparent] hover:shadow-[0_0_12px_rgba(0,212,170,0.15)]"
        >
          {unreadCount > 0 ? (
            <BellDot size={18} className="text-warning animate-bounce" />
          ) : (
            <Bell size={18} />
          )}
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 bg-danger text-white text-[9px] font-extrabold rounded-full min-w-[15px] h-3.5 flex items-center justify-center px-0.5 leading-none shadow-[0_0_8px_rgba(239,68,68,0.4)]">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

