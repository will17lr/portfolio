import ProjectCard from "@/components/ProjectCard";
import TemporalisShowcase from "@/components/TemporalisShowcase";
import TemporalisMobileShowcase from "@/components/TemporalisMobileShowcase";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container">
        <div className="mb-16" data-reveal>
          <h2 className="text-heading-lg text-gray-900">Projets</h2>

          <div className="section-title-line mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />
          <p className="section-description text-body leading-relaxed text-gray-600">
            Découvrez mes réalisations, de l'intégration d'interfaces à la
            conception d'applications Full Stack complètes. Ces projets
            illustrent la mise en pratique de mes compétences techniques et ma
            capacité à transformer un besoin en solution fonctionnelle.
          </p>
        </div>

        <nav
          aria-label="Accès rapide aux projets"
          className="mb-10 flex flex-wrap gap-2"
        >
          {[
            { id: "project-temporalis", title: "Temporalis Web V3" },
            { id: "project-temporalis-mobile", title: "Temporalis Mobile V1" },
            ...projects,
          ].map(project => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              {project.title}
            </a>
          ))}
        </nav>

        <div className="space-y-16 lg:space-y-20">
          <div
            id="project-temporalis"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:p-8"
          >
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-blue-700">
                Projet phare
              </p>
              <TemporalisShowcase />
            </div>
          </div>

          <div>
            <h3 className="text-heading-md text-gray-900">
              Autres réalisations
            </h3>

            <div className="section-title-line mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />

            <p className="text-body text-gray-600">
              Mes projets de développement et d'intégration web.
            </p>
          </div>

          <div id="project-temporalis-mobile">
            <TemporalisMobileShowcase />
          </div>

          {projects.map(({ id, ...project }) => (
            <div key={id} id={id}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
