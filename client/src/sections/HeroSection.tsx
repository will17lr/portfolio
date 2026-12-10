import { projectCount } from "@/data/projects";
import { Github, Linkedin, FileText, Sparkles, Mail } from "lucide-react";

import PortfolioTerminal from "@/components/PortfolioTerminal";

import { linkedInUrl, githubUrl, cvRequestLink } from "@/data/profile";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-orange-100/30 blur-3xl"></div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[3fr_5fr] lg:items-center lg:gap-10 xl:gap-12">
          <div className="animate-fade-in-up flex min-w-0 w-full flex-col lg:justify-between lg:self-stretch lg:py-12">
            <div>
              <div className="mb-5 inline-flex w-fit max-w-full self-start items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-small font-semibold text-orange-700">
                <Sparkles size={16} />
                Portfolio • Développement Web & Mobile
              </div>

              <h1 className="mb-3 text-display text-gray-900">
                Wilfried <span className="text-blue-700">VOGLER</span>
              </h1>

              <p className="mb-6 text-lg font-semibold text-blue-700">
                Développeur Full Stack Web & Mobile
              </p>
            </div>

            <div className="mb-6 w-full min-w-0 space-y-4 text-body text-gray-600 leading-relaxed lg:space-y-6">
              <p>
                Diplômé en développement web et web mobile, je conçois des{" "}
                <strong className="font-semibold text-gray-900">
                  applications Full Stack
                </strong>
                , de l'interface utilisateur à l'architecture serveur, en
                intégrant la gestion des données, la sécurité, les tests et le
                déploiement.
              </p>

              <p>
                Mon parcours professionnel dans le soin et la distribution
                m'apporte une{" "}
                <strong className="font-semibold text-gray-900">
                  maturité professionnelle, une rigueur et un sens du service
                </strong>{" "}
                que je mets aujourd'hui au service du développement
                informatique.
              </p>
            </div>

            {/* Actions principales */}
            <div className="mx-auto grid w-full max-w-sm grid-cols-1 gap-3 lg:gap-4">
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-6 py-3 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg"
              >
              <Mail
                size={20}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              Me contacter
              </a>

              <a
                href={cvRequestLink}
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-orange-200 px-6 py-3 font-medium text-orange-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50"
              >
                <FileText
                  size={20}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                />
                Demander mon CV
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50"
              >
                <Github
                  size={20}
                  className="transition-transform duration-200 group-hover:rotate-6"
                />
                GitHub
              </a>

              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-blue-200 px-6 py-3 font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50"
              >
                <Linkedin
                  size={20}
                  className="transition-transform duration-200 group-hover:scale-110"
                />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="block min-w-0 w-full" data-reveal>
            <PortfolioTerminal projectCount={projectCount} />
          </div>
        </div>
      </div>
    </section>
  );
}
