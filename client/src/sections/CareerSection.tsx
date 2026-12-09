import ExperienceSection from "@/sections/ExperienceSection";
import EducationSection from "@/sections/EducationSection";

export default function CareerSection() {
  return (
    <section id="parcours" className="bg-gray-50 py-20">
      <div className="container" data-reveal>
        <h2 className="text-heading-lg text-gray-900">Parcours</h2>

        <div className="mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />

        <p className="section-description text-body leading-relaxed text-gray-600">
          Mon expérience professionnelle et mes formations illustrent
          l'évolution de mes compétences et de mon parcours vers le
          développement web et mobile.
        </p>

        <nav
          aria-label="Accès rapide au parcours"
          className="mt-6 flex flex-wrap gap-3"
        >
          <a
            href="#experience"
            className="rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            Expérience professionnelle
          </a>
          <a
            href="#formations"
            className="rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            Formations
          </a>
        </nav>
      </div>

      <ExperienceSection />
      <EducationSection />
    </section>
  );
}
