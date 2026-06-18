/**
 * IconButton — a compact, circular button that renders an icon only (no text label).
 * Distinct from PrimaryButton: different shape, square footprint, icon-centric markup.
 */
export default function IconButton({ icon = "★", ariaLabel = "icon button", onClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-lg text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
