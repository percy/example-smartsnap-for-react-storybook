const SIZES = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-4",
};

/**
 * Spinner — a pure-CSS loading indicator.
 */
export default function Spinner({ size = "md", label = "Loading" }) {
  const sizeClass = SIZES[size] ?? SIZES.md;
  return (
    <span
      role="status"
      aria-label={label}
      className={`${sizeClass} inline-block animate-spin rounded-full border-gray-300 border-t-blue-600`}
    />
  );
}
