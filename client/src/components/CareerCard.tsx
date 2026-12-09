import DateBadge from "@/components/DateBadge";
import type { CareerEntry } from "@/data/career";

interface CareerCardProps {
  entry: CareerEntry;
  variant: "experience" | "education";
}

export default function CareerCard({ entry, variant }: CareerCardProps) {
  return (
    <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
      <span
        className={`absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white shadow ${
          entry.featured ? "bg-orange-500" : "bg-blue-700"
        }`}
      />

      <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="wrap-break-word text-heading-md text-gray-900">
            {entry.title}
          </h3>

          <p className="text-body font-medium text-blue-700">
            {entry.organization}
          </p>
        </div>

        <DateBadge start={entry.start} end={entry.end} />
      </div>

      {entry.description && (
        <p className="mb-3 text-body text-gray-600">{entry.description}</p>
      )}

      <ul
        className={`space-y-2 text-gray-600 ${
          variant === "education" ? "text-small" : "text-body"
        }`}
      >
        {entry.highlights.map(highlight => (
          <li key={highlight}>• {highlight}</li>
        ))}
      </ul>
    </div>
  );
}
