
import { useState } from "react";
import {
  Monitor,
  Smartphone,
  LayoutDashboard,
  GitBranch,
  CalendarDays,
  Images,
  Maximize2,
  Terminal,
  Github,
  ExternalLink,
  X,
} from "lucide-react";

const imagePath = `${import.meta.env.BASE_URL}images/temporalis/`;

const views = [
  {
    id: "dashboard",
    label: "Accueil",
    icon: LayoutDashboard,
    web: "temporalis-dashboard.png",
    mobile: "temporalis-mobile-dashboard.png",
  },
  {
    id: "tree",
    label: "Arbre",
    icon: GitBranch,
    web: "temporalis-tree.png",
    mobile: "temporalis-mobile-tree.png",
  },
  {
    id: "tree-full",
    label: "Arbre complet",
    icon: Maximize2,
    web: "temporalis-tree-full.png",
    mobile: "temporalis-mobile-tree-full.png",
  },
  {
    id: "timeline",
    label: "Chronologie",
    icon: CalendarDays,
    web: "temporalis-timeline.png",
    mobile: "temporalis-mobile-timeline.png",
  },
  {
    id: "memories",
    label: "Souvenirs",
    icon: Images,
    web: "temporalis-memories.png",
    mobile: "temporalis-mobile-memories.png",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "PWA",
  "Docker",
  "Linux",
  "Git/GitHub",
];

const highlights = [
  "Arbre généalogique dynamique et interactif",
  "Gestion des personnes et des relations familiales",
  "Espaces familiaux collaboratifs",
  "Chronologie, souvenirs et médias",
  "Authentification et gestion des permissions (RLS)",
  "Application Web responsive et installable en PWA",
  "Tests automatisés et déploiement auto-hébergé",
];

export default function TemporalisShowcase() {
  const [activeView, setActiveView] = useState("tree");
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const currentView =
    views.find((view) => view.id === activeView) ?? views[0];

  return (
    <article className="space-y-8">
      {/* Présentation du projet */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-orange-500 text-sm font-semibold uppercase tracking-wider">
            Application Full Stack Web • Responsive • PWA
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-bold">
          Temporalis Web V3
        </h3>

        <p className="text-muted-foreground leading-relaxed">
          Temporalis est une application collaborative de gestion du
          patrimoine familial permettant de construire un arbre
          généalogique interactif, de préserver les souvenirs et de
          partager l'histoire familiale au sein d'espaces sécurisés.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          Développé de bout en bout, ce projet associe une architecture
          Full Stack, une interface responsive installable en PWA,
          la modélisation de données relationnelles, la sécurité,
          les tests automatisés et une infrastructure auto-hébergée.
        </p>
      </div>

      {/* Navigation entre les fonctionnalités */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Fonctionnalités de Temporalis"
      >
        {views.map((view) => {
          const Icon = view.icon;

          return (
            <button
              key={view.id}
              type="button"
              aria-pressed={activeView === view.id}
              onClick={() => setActiveView(view.id)}
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-all ${
                activeView === view.id
                  ? "border-orange-500 bg-orange-500/15 text-orange-400"
                  : "border-border bg-card hover:border-orange-500/50"
              }`}
            >
              <Icon size={16} />
              {view.label}
            </button>
          );
        })}
      </div>

      {/* Galerie Web et Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] items-start gap-6">

        {/* Version Web */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <Monitor size={18} />
            Version Web

            <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              En ligne
            </span>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-950 shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)]">

          <div className="flex h-11 items-center justify-between border-b border-white/10 bg-[#1f2937] px-4">

             <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-gray-200">
               <Terminal size={15} className="flex-none" />

               <span className="truncate">
                  Temporalis — {currentView.label}
                </span>
             </div>

              <div className="flex h-full flex-none">
                <span className="flex h-full w-10 items-center justify-center text-gray-400 transition-colors hover:bg-white/10">
                  -
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedImage(imagePath + currentView.web)
                  }
                  aria-label="Agrandir la capture"
                  className="flex h-full w-10 items-center justify-center text-gray-400 transition-colors hover:bg-white/10"
                >
                  □
                </button>

                <span className="flex h-full w-10 items-center justify-center bg-red-500/90 text-white transition-colors hover:bg-red-500">
                  ×
                </span>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() =>
                setExpandedImage(imagePath + currentView.web)
              }
              className="group relative block w-full cursor-zoom-in"
              aria-label="Agrandir la capture Web"
            >
              <img
                src={imagePath + currentView.web}
                alt={`Temporalis Web - ${currentView.label}`}
                className="w-full object-contain"
                loading="lazy"
              />

              <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 p-2 text-white">
                <Maximize2 size={18} />
              </span>
            </button>
          </div>
        </div>

        {/* Version Web responsive */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
              <Smartphone size={18} />
              Version responsive

              <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                PWA
              </span>
            </div>

          <div className="mx-auto max-w-60 rounded-4xl border-4 border-slate-700 bg-slate-900 p-2 shadow-xl">
            <button
              type="button"
              onClick={() =>
                setExpandedImage(imagePath + currentView.mobile)
              }
              className="relative block w-full cursor-zoom-in overflow-hidden rounded-[1.4rem]"
              aria-label="Agrandir la capture mobile"
            >
              <img
                src={imagePath + currentView.mobile}
                alt={`Temporalis Web responsive - ${currentView.label}`}
                className="w-full object-contain"
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Fonctionnalités */}
      <div className="space-y-4">
        <h4 className="text-xl font-semibold">
          Fonctionnalités principales
        </h4>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-muted-foreground"
            >
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Accès au projet */}
        <div className="flex flex-wrap gap-4">
          <a
            href="https://temporalis-server.tail10197c.ts.net/app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white transition-all hover:bg-blue-800 hover:shadow-lg"
          >
            <ExternalLink size={18} />
            Découvrir l'application
          </a>

          <a
            href="https://github.com/will17lr/temporalis-supabase-v3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Github size={18} />
            Code source
          </a>
        </div>

      {/* Agrandissement des captures */}
      {expandedImage && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Capture agrandie"
          onClick={() => setExpandedImage(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setExpandedImage(null);
          }}
        >
          <button
            type="button"
            autoFocus
            onClick={() => setExpandedImage(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Fermer"
          >
            <X size={24} />
          </button>

          <img
            src={expandedImage}
            alt="Capture agrandie de Temporalis"
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </article>
  );
}
