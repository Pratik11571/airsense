const LOCATIONS = [
  { key: 'classroom_101', label: 'Classroom 101' },
  { key: 'lab_202',       label: 'Lab 202' },
  { key: 'library',       label: 'Library' },
  { key: 'office',        label: 'Office' },
  { key: 'workshop',      label: 'Workshop' },
];

const SELECT_CLASS =
  'bg-bg border border-border text-text rounded px-3 py-1.5 text-sm focus:outline-none focus:border-accent';

/**
 * @param {{
 *   location: string,
 *   onLocationChange: (key: string) => void,
 *   onClear: () => void
 * }} props
 */
export default function TableFilters({ location, onLocationChange, onClear }) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-3 bg-surface border-b border-border shrink-0">
      <label className="flex items-center gap-2 text-muted text-sm">
        Location
        <select
          id="history-location-select"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          className={SELECT_CLASS}
        >
          {LOCATIONS.map((l) => (
            <option key={l.key} value={l.key}>{l.label}</option>
          ))}
        </select>
      </label>

      <button
        id="history-clear-btn"
        onClick={onClear}
        className="bg-bg border border-border text-text rounded px-3 py-1.5 text-sm hover:border-accent hover:text-accent transition-colors"
      >
        Clear
      </button>
    </div>
  );
}
