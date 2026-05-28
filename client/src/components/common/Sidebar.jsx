import { NavLink } from 'react-router-dom';
import { Wind, BarChart2, History, Bell, Cpu } from 'lucide-react';
import { useAlertContext } from '@/context/AlertContext';

const NAV_ITEMS = [
  { to: '/',          label: 'Dashboard',  icon: Wind },
  { to: '/analytics', label: 'Analytics',  icon: BarChart2 },
  { to: '/history',   label: 'History',    icon: History },
  { to: '/alerts',    label: 'Alerts',     icon: Bell },
  { to: '/arduino',   label: 'Arduino',    icon: Cpu },
];

const activeClass =
  'bg-accent/10 text-accent border-l-4 border-accent shadow-[inset_0_0_12px_rgba(0,212,170,0.08)] font-semibold';
const inactiveClass =
  'text-muted hover:text-text hover:bg-white/[0.03] hover:translate-x-1 border-l-4 border-transparent';

/**
 * @param {{ isConnected?: boolean }} props
 */
export default function Sidebar({ isConnected = false }) {
  const { unreadCount } = useAlertContext();

  return (
    <aside className="w-56 flex flex-col h-screen bg-surface/85 backdrop-blur-md border-r border-border shrink-0 select-none shadow-[4px_0_24px_rgba(0,0,0,0.3)]">
      {/* Logo */}
      <div className="px-5 py-6 flex items-center gap-2">
        <span className="font-bold text-accent text-xl tracking-tight filter drop-shadow-[0_0_8px_rgba(0,212,170,0.3)]">
          🌬️ AirSense
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col flex-1 gap-1.5 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm rounded-r-xl transition-all duration-300 ${
                isActive ? activeClass : inactiveClass
              }`
            }
          >
            <Icon size={16} className="shrink-0 transition-transform duration-300" />
            <span className="flex-1 tracking-wide">{label}</span>

            {/* Unread badge — only on Alerts */}
            {label === 'Alerts' && unreadCount > 0 && (
              <span className="bg-danger text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none shadow-[0_0_8px_rgba(239,68,68,0.4)]">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>


      {/* Connection status footer */}
      <div className="mt-auto p-4 flex items-center gap-2 text-xs text-muted border-t border-border">
        <span
          className={`h-2 w-2 rounded-full shrink-0 ${
            isConnected ? 'bg-green-400 animate-pulse' : 'bg-danger'
          }`}
        />
        <span className={isConnected ? 'text-green-400' : 'text-danger'}>
          {isConnected ? 'LIVE' : 'OFFLINE'}
        </span>
      </div>
    </aside>
  );
}
