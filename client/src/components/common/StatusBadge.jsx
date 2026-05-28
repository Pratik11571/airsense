import { getStatusColor } from '@/utils/aqiHelpers';

/**
 * @param {{ status: string }} props
 */
export default function StatusBadge({ status }) {
  const bgColor = getStatusColor(status);

  return (
    <span
      className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold text-white"
      style={{ backgroundColor: bgColor }}
    >
      {status}
    </span>
  );
}
