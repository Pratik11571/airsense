/**
 * @param {{
 *   locations: Array<{ key: string, label: string }>,
 *   selected: string,
 *   onSelect: (key: string) => void
 * }} props
 */
export default function LocationTabs({ locations, selected, onSelect }) {
  return (
    <div className="flex overflow-x-auto gap-2.5 px-6 py-4 scrollbar-none shrink-0 bg-bg/50 border-b border-border/40 select-none">
      {locations.map((tab) => {
        const isActive = tab.key === selected;
        return (
          <button
            key={tab.key}
            id={`tab-${tab.key}`}
            onClick={() => onSelect(tab.key)}
            className={
              isActive
                ? 'bg-gradient-to-r from-accent to-emerald-400 text-bg font-bold rounded-xl px-5 py-2.5 text-xs uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-300 scale-100 shadow-[0_4px_20px_rgba(0,212,170,0.35)] hover:shadow-[0_6px_24px_rgba(0,212,170,0.45)] cursor-pointer hover:scale-105 active:scale-95'
                : 'text-muted hover:text-text bg-surface/50 border border-border/70 rounded-xl px-5 py-2.5 text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0 transition-all duration-300 hover:bg-surface hover:scale-105 active:scale-95 hover:border-accent/40 shadow-sm'
            }
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

