import { X } from 'lucide-react';

const FEATURES = [
  'Connect via USB Serial',
  'Auto-detect sensor board',
  'Map sensor pins to metrics',
  'Live feed from physical hardware',
];

/**
 * @param {{ isOpen: boolean, onClose: () => void }} props
 */
export default function ComingSoonModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Content card */}
      <div className="relative bg-surface rounded-2xl p-8 max-w-md w-full mx-4 border border-border z-10">
        {/* Close button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-muted hover:text-text transition-colors"
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="text-6xl text-center mb-4 select-none">🔌</div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-text text-center mb-2">
          Arduino Integration — Coming Soon
        </h2>

        {/* Description */}
        <p className="text-muted text-sm text-center mb-6 leading-relaxed">
          Connect physical sensors directly to AirSense and stream real-time
          readings from your hardware setup.
        </p>

        {/* Feature checklist */}
        <ul className="flex flex-col gap-2 mb-8 opacity-50">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-muted">
              <span className="h-4 w-4 rounded border border-border shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Got it button */}
        <button
          id="modal-got-it-btn"
          onClick={onClose}
          className="w-full bg-accent text-bg font-semibold rounded-lg py-2.5 text-sm hover:bg-accent/90 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
