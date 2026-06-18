/**
 * Footer — a page footer with copyright and simple links.
 */
export default function Footer({ company = "Acme Inc.", year = 2026, links = ["Privacy", "Terms"] }) {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 border-t border-gray-200 bg-gray-50 px-6 py-4 text-sm text-gray-500 sm:flex-row">
      <span>
        © {year} {company}. All rights reserved.
      </span>
      <nav className="flex gap-4">
        {links.map((link) => (
          <a key={link} href="#" className="hover:text-gray-700">
            {link}
          </a>
        ))}
      </nav>
    </footer>
  );
}
