import { getAQIColor } from '@/utils/aqiHelpers';

const CX = 100;
const CY = 100;
const R  = 80;
const FULL_ARC = Math.PI * R; // semicircle circumference

/**
 * Pure SVG semicircle gauge — no external chart library.
 * @param {{ aqi?: number, status?: string }} props
 */
export default function AQIGauge({ aqi = 0, status = '' }) {
  const color = getAQIColor(aqi);

  // Cap AQI to 300 for display purposes
  const capped   = Math.min(Math.max(aqi, 0), 300);
  const arcLen   = (capped / 300) * FULL_ARC;
  const gapLen   = FULL_ARC - arcLen;

  // For a left-to-right semicircle with the open end at the bottom:
  // the arc starts at 180° (left) and sweeps clockwise to 0° (right).
  // We rotate the entire arc -180° around the center so it opens downward.
  const dashArray  = `${arcLen} ${gapLen}`;
  const dashOffset = 0;

  // Path for the background track (full semicircle)
  const trackD = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;

  // Same path reused for both track and value arc (dasharray controls length)
  const arcD = trackD;

  return (
    <div className="flex flex-col items-center w-full max-w-xs mx-auto transition-transform duration-300 hover:scale-[1.02]">
      <svg
        viewBox="0 0 200 120"
        className="w-full"
        aria-label={`AQI gauge: ${Math.round(aqi)}`}
        role="img"
      >
        <defs>
          <filter id="gauge-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor={color} floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Background track */}
        <path
          d={trackD}
          fill="none"
          stroke="#1e293b"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Value arc */}
        <path
          d={arcD}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={dashArray}
          strokeDashoffset={dashOffset}
          filter="url(#gauge-glow)"
          style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 0.4s ease' }}
        />

        {/* AQI number */}
        <text
          x="100"
          y="86"
          textAnchor="middle"
          fontSize="38"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="bold"
          fill={color}
          className="animate-pulse-soft"
          style={{ filter: `drop-shadow(0 0 6px ${color}33)` }}
        >
          {Math.round(aqi)}
        </text>

        {/* Status label */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#94a3b8"
          className="tracking-wider uppercase"
        >
          {status}
        </text>
      </svg>
    </div>
  );
}

