import { useState } from 'react';
import ComingSoonModal from './ComingSoonModal';

const FEATURES = [
  'Connect via USB Serial',
  'Auto-detect sensor board',
  'Map sensor pins to metrics',
  'Live feed from physical hardware',
];

function ArduinoBoardSVG() {
  return (
    <svg
      width="120"
      height="80"
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Arduino board illustration"
      className="transition-transform duration-300 hover:scale-105 filter drop-shadow-[0_0_12px_rgba(0,212,170,0.15)]"
    >
      {/* PCB outline with USB notch */}
      <rect x="2" y="12" width="116" height="58" rx="6" stroke="#00d4aa" strokeWidth="2" />
      {/* USB port notch */}
      <rect x="2" y="22" width="12" height="18" rx="2" stroke="#00d4aa" strokeWidth="2" fill="#0a0f1e" />
      {/* Component circles */}
      <circle cx="40" cy="34" r="7" stroke="#00d4aa" strokeWidth="1.5" />
      <circle cx="40" cy="34" r="3" stroke="#00d4aa" strokeWidth="1.5" />
      <circle cx="60" cy="34" r="7" stroke="#00d4aa" strokeWidth="1.5" />
      <circle cx="60" cy="34" r="3" stroke="#00d4aa" strokeWidth="1.5" />
      {/* Pin header dots (top) */}
      {[80, 88, 96, 104].map((x) => (
        <rect key={x} x={x} y="14" width="4" height="6" rx="1" fill="#00d4aa" opacity="0.6" />
      ))}
      {/* Pin header dots (bottom) */}
      {[80, 88, 96, 104].map((x) => (
        <rect key={x} x={x} y="60" width="4" height="6" rx="1" fill="#00d4aa" opacity="0.6" />
      ))}
      {/* Reset button */}
      <rect x="30" y="52" width="18" height="10" rx="2" stroke="#00d4aa" strokeWidth="1.5" />
      {/* LED dot */}
      <circle cx="80" cy="55" r="3" fill="#00d4aa" className="animate-pulse" style={{ filter: 'drop-shadow(0 0 4px #00d4aa)' }} />
    </svg>
  );
}

export default function ArduinoConnect() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail]         = useState('');

  return (
    <div className="flex flex-col items-center text-center gap-7 py-8 w-full max-w-lg animate-fade-in-up">
      {/* Board illustration */}
      <ArduinoBoardSVG />

      {/* Heading */}
      <h1 className="text-2xl font-bold text-text tracking-tight">Connect a Sensor Device</h1>

      {/* Notice card */}
      <div className="glass-panel rounded-2xl p-5 max-w-sm w-full shadow-lg">
        <p className="font-bold text-accent text-sm mb-1 uppercase tracking-wide">
          Arduino Integration — Coming Soon
        </p>
        <p className="text-muted/90 text-xs leading-relaxed">
          Hardware sensor support is in active development. Be the first to know when it goes live.
        </p>
      </div>

      {/* Feature list */}
      <ul className="flex flex-col gap-3 max-w-sm w-full text-left bg-white/[0.01] border border-border/40 rounded-xl p-4">
        {FEATURES.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-xs text-muted/80 font-medium">
            <span className="h-2 w-2 rounded-full bg-accent/70 shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      {/* Email notify */}
      <div className="flex flex-col gap-2 max-w-sm w-full select-none">
        <label className="text-xs font-semibold text-muted text-left uppercase tracking-wide">Notify me when available</label>
        <div className="flex gap-2">
          <input
            id="arduino-email-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 bg-surface/50 border border-border/70 text-text rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-accent/80 focus:ring-1 focus:ring-accent/20 transition-all duration-300 shadow-inner"
          />
          <button
            id="arduino-notify-btn"
            className="px-5 py-2.5 text-xs font-bold rounded-xl border border-accent/80 text-accent bg-accent/5 hover:bg-accent hover:text-bg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-sm hover:shadow-[0_0_12px_rgba(0,212,170,0.3)]"
          >
            Notify Me
          </button>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col gap-3 max-w-sm w-full select-none">
        <button
          disabled
          title="Feature in development"
          className="w-full bg-accent/10 border border-accent/20 text-muted/40 cursor-not-allowed rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-sm opacity-60"
        >
          Connect Arduino
        </button>
        <button
          id="arduino-learn-more-btn"
          onClick={() => setShowModal(true)}
          className="text-xs font-semibold text-accent hover:text-accent/80 transition-colors uppercase tracking-wider hover:underline"
        >
          Learn More
        </button>
      </div>


      <ComingSoonModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
