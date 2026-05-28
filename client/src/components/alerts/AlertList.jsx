import { useState } from 'react';
import AlertCard from './AlertCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const TABS = [
  { key: 'all',          label: 'All' },
  { key: 'active',       label: 'Active' },
  { key: 'acknowledged', label: 'Acknowledged' },
];

const EMPTY_MESSAGES = {
  all:          'No alerts',
  active:       'No active alerts',
  acknowledged: 'No acknowledged alerts',
};

/**
 * @param {{
 *   alerts: object[],
 *   onAcknowledge: (id: string) => void,
 *   loading: boolean
 * }} props
 */
export default function AlertList({ alerts, onAcknowledge, loading }) {
  const [activeTab, setActiveTab] = useState('all');

  const activeCount = alerts.filter((a) => !a.acknowledged).length;

  const filtered = alerts.filter((a) => {
    if (activeTab === 'active')       return !a.acknowledged;
    if (activeTab === 'acknowledged') return a.acknowledged;
    return true;
  });

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* ── Tab bar ───────────────────────────────────────────────────── */}
      <div className="flex gap-0 border-b border-border px-6 shrink-0">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              id={`alert-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`relative flex items-center gap-1.5 px-4 py-3 text-sm transition-colors ${
                isActive
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-muted hover:text-text border-b-2 border-transparent'
              }`}
            >
              {tab.label}
              {tab.key === 'active' && activeCount > 0 && (
                <span className="bg-danger text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1 leading-none">
                  {activeCount > 99 ? '99+' : activeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── List ─────────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <LoadingSpinner size="lg" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-muted text-sm gap-2">
            <span className="text-3xl">🔔</span>
            <span>{EMPTY_MESSAGES[activeTab]}</span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((alert) => (
              <AlertCard
                key={alert._id}
                alert={alert}
                onAcknowledge={onAcknowledge}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
