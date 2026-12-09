import DateBadge from "@/components/DateBadge";

export default function EducationSection() {
  return (
    <section className="overflow-x-hidden py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-heading-lg text-gray-900" data-reveal>
          Formation
        </h2>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {/* Current Formation */}
          <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
            <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-orange-500 shadow"></span>

            <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="wrap-break-word text-heading-md text-gray-900">
                  Formation DWWM
                </h3>

                <p className="text-body font-medium text-blue-700">
                  Afec La Rochelle
                </p>
              </div>

              <DateBadge start="Mars 2025" end="Déc. 2025" />
            </div>

            <p className="mb-3 text-body text-gray-600">
              Développeur Web et Web Mobile
            </p>

            <ul className="space-y-2 text-small text-gray-600">
              <li>• HTML5 / CSS3 / JavaScript</li>
              <li>• Responsive design mobile-first</li>
              <li>• Bootstrap, Git & GitHub</li>
              <li>• Notions : API REST, Node.js, MySQL</li>
            </ul>
          </div>

          {/* Past Formation */}
          <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
            <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-blue-700 shadow"></span>

            <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="wrap-break-word text-heading-md text-gray-900">
                  TSIG
                </h3>

                <p className="text-body font-medium text-blue-700">
                  Afpa Marseille
                </p>
              </div>

              <DateBadge start="Juin 2002" end="Mai 2003" />
            </div>

            <ul className="space-y-2 text-small text-gray-600">
              <li>• Développement COBOL IBM</li>
              <li>• PowerBuilder</li>
              <li>• Analyse et traitement de données</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
