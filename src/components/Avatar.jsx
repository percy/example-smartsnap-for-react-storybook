const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
};

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/**
 * Avatar — a circular user image, falling back to initials when no image is provided.
 */
export default function Avatar({ name = "Jane Doe", src, size = "md" }) {
  const sizeClass = SIZES[size] ?? SIZES.md;

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClass} rounded-full object-cover ring-2 ring-white`}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={`${sizeClass} inline-flex items-center justify-center rounded-full bg-indigo-500 font-semibold text-white`}
    >
      {initials(name)}
    </span>
  );
}
