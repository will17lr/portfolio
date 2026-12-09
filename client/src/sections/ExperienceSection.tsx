import DateBadge from "@/components/DateBadge";

export default function ExperienceSection() {
  return (
    <section
      id="parcours"
      className="scroll-mt-16 overflow-x-hidden bg-gray-50 py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <h2 className="mb-12 text-heading-lg text-gray-900">Expérience</h2>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {/* Current Experience */}
          <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
            <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-orange-500 shadow"></span>

            <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="wrap-break-word text-heading-md text-gray-900">
                  Développeur Web Full Stack junior
                </h3>

                <p className="text-body font-medium text-blue-700">Citopia</p>
              </div>

              <DateBadge start="Sept. 2025" end="Déc. 2025" />
            </div>

            <ul className="space-y-2 text-body text-gray-600">
              <li>• Front-end : React, TypeScript, CSS</li>
              <li>• Back-end : Node.js, Express</li>
              <li>• Conception et intégration d'interfaces web</li>
              <li>
                • Travail en méthode Agile avec Jira au sein d'une équipe de 5
                personnes
              </li>
            </ul>
          </div>

          {/* Past Experience */}
          <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
            <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-blue-700 shadow"></span>

            <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="wrap-break-word text-heading-md text-gray-900">
                  Technicien de Base de Données
                </h3>

                <p className="text-body font-medium text-blue-700">Tibco</p>
              </div>

              <DateBadge start="Fév. 2003" end="Mai 2003" />
            </div>

            <ul className="space-y-2 text-body text-gray-600">
              <li>• Application SQL Server 2000</li>
              <li>• Analyses DATA</li>
              <li>• Création DTS</li>
              <li>• Automatisation de requêtes</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
