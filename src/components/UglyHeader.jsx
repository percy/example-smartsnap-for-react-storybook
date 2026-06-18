/**
 * UglyHeader — an intentionally garish navigation bar used to demo visual diffs.
 * Clashing colors, mismatched fonts, and uneven spacing on purpose.
 */
export default function UglyHeader({ brand = "Acme", links = ["Home", "Docs", "Pricing"] }) {
  return (
    <header className="flex items-center justify-between bg-lime-400 px-6 py-3 font-serif">
      <span className="text-2xl font-black uppercase italic tracking-widest text-fuchsia-700">
        {brand}
      </span>
      <nav className="flex gap-1">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="rounded bg-red-600 px-2 py-0.5 text-sm text-yellow-300 underline hover:bg-orange-500"
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
