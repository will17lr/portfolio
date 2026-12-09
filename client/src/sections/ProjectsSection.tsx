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
          <p className="text-body text-gray-600 max-w-2xl leading-relaxed text-justify hyphens-auto">
            Découvrez mes réalisations, de l'intégration d'interfaces à la
            conception d'applications Full Stack complètes. Ces projets
            illustrent la mise en pratique de mes compétences techniques et ma
            capacité à transformer un besoin en solution fonctionnelle.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-20">
          <div className="space-y-12 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:p-8">
            <TemporalisShowcase />
            <TemporalisMobileShowcase />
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

          {projects.map(project => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
