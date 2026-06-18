/**
 * Header — a top navigation bar with a brand and simple nav links.
 */
export default function Header({ brand = "Acme", links = ["Home", "Docs", "Pricing"] }) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
      <span className="text-lg font-bold text-gray-900">{brand}</span>
      <nav className="flex gap-6">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
