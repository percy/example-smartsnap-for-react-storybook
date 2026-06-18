/**
 * Card — a content container with an optional title and body.
 */
export default function Card({ title, children }) {
  return (
    <div className="max-w-sm overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      {title && (
        <div className="border-b border-gray-100 px-4 py-3">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        </div>
      )}
      <div className="px-4 py-3 text-sm text-gray-600">{children}</div>
    </div>
  );
}
