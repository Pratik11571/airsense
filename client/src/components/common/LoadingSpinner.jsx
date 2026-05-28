const SIZE_MAP = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

/**
 * @param {{ size?: 'sm'|'md'|'lg', className?: string }} props
 */
export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizeClass = SIZE_MAP[size] ?? SIZE_MAP.md;

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClass} animate-spin rounded-full border-4 border-accent border-t-transparent`}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
