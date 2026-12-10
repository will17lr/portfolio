import { useEffect, useRef, useState } from "react";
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
  UserPlus,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const imagePath = `${import.meta.env.BASE_URL}images/temporalis-preview/`;

const views = [
  {
    id: "dashboard",
    label: "Accueil",
    icon: LayoutDashboard,
    web: "desktop-dashboard.png",
    mobile: "mobile-dashboard.png",
  },
  {
    id: "tree",
    label: "Arbre",
    icon: GitBranch,
    web: "desktop-tree.png",
    mobile: "mobile-tree.png",
  },
  {
    id: "tree-full",
    label: "Arbre complet",
    icon: Maximize2,
    web: "desktop-tree-full.png",
    mobile: "mobile-tree-full.png",
  },
  {
    id: "timeline",
    label: "Chronologie",
    icon: CalendarDays,
    web: "desktop-timeline.png",
    mobile: "mobile-timeline.png",
  },
  {
    id: "memories",
    label: "Souvenirs",
    icon: Images,
    web: "desktop-memories.png",
    mobile: "mobile-memories.png",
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
  const [expandedDevice, setExpandedDevice] = useState<"web" | "mobile" | null>(
    null
  );

  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);

  const currentView = views.find(view => view.id === activeView) ?? views[0];
  const currentIndex = views.findIndex(view => view.id === currentView.id);

  const changeView = (direction: number) => {
    setActiveView(previous => {
      const index = views.findIndex(view => view.id === previous);
      const next = (index + direction + views.length) % views.length;

      return views[next].id;
    });
  };

  useEffect(() => {
    if (!expandedDevice) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [expandedDevice]);

  const renderCarouselControls = () => (
    <div className="mt-4 flex select-none items-center justify-center gap-4">
      <button
        type="button"
        onClick={() => changeView(-1)}
        aria-label="Capture précédente"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 transition-colors hover:bg-blue-50 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="min-w-24 text-center" aria-live="polite">
        <p className="text-small font-semibold text-gray-900">
          {currentView.label}
        </p>

        <p className="text-xs text-gray-500">
          {currentIndex + 1} / {views.length}
        </p>
      </div>

      <button
        type="button"
        onClick={() => changeView(1)}
        aria-label="Capture suivante"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 transition-colors hover:bg-blue-50 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );

  return (
    <article className="space-y-8">
      {/* Présentation du projet */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-orange-700 text-sm font-semibold uppercase tracking-wider">
            Application Full Stack Web • Responsive • PWA
          </span>
        </div>

        <h3 className="text-project-title text-gray-900">Temporalis Web V3</h3>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="min-w-0 space-y-2">
            <h4 className="font-semibold text-gray-900">Présentation</h4>
            <p className="text-body text-gray-600">
              Temporalis est une application collaborative de gestion du
              patrimoine familial permettant de construire un arbre généalogique
              interactif, de préserver les souvenirs et de partager l'histoire
              familiale au sein d'espaces sécurisés.
            </p>
          </div>
          <div className="min-w-0 space-y-2">
            <h4 className="font-semibold text-gray-900">
              Architecture et déploiement
            </h4>
            <p className="text-body text-gray-600">
              Développé de bout en bout, ce projet associe une architecture Full
              Stack, une interface responsive installable en PWA, la
              modélisation de données relationnelles, la sécurité, les tests
              automatisés et une infrastructure auto-hébergée.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation entre les fonctionnalités */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Fonctionnalités de Temporalis"
      >
        {views.map(view => {
          const Icon = view.icon;

          return (
            <button
              key={view.id}
              type="button"
              aria-pressed={activeView === view.id}
              onClick={() => setActiveView(view.id)}
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-all ${
                activeView === view.id
                  ? "border-orange-500 bg-orange-500/15 text-orange-700"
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
        <div className="order-1 space-y-3">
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
                  onClick={() => setExpandedDevice("web")}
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
              onClick={() => setExpandedDevice("web")}
              className="group relative block aspect-3/2 w-full cursor-zoom-in overflow-hidden"
              aria-label="Agrandir la capture Web"
            >
              <img
                src={imagePath + currentView.web}
                alt={`Temporalis Web - ${currentView.label}`}
                className="h-full w-full select-none object-contain"
                draggable={false}
                loading="lazy"
              />

              <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 p-2 text-white">
                <Maximize2 size={18} />
              </span>
            </button>
          </div>
        </div>

        {/* Version Web responsive */}
        <div className="order-3 space-y-3 md:order-2">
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
              onClick={() => setExpandedDevice("mobile")}
              className="relative block aspect-9/16 w-full cursor-zoom-in overflow-hidden rounded-[1.4rem]"
              aria-label="Agrandir la capture mobile"
            >
              <img
                src={imagePath + currentView.mobile}
                alt={`Temporalis Web responsive - ${currentView.label}`}
                className="h-full w-full select-none object-contain"
                draggable={false}
                loading="lazy"
              />
            </button>
        </div>
      </div>

      {/* Navigation rapide des captures */}
      <div className="order-2 flex select-none flex-wrap items-center justify-center gap-4 md:order-3 md:col-span-2">
        <button
          type="button"
          onClick={() => changeView(-1)}
          aria-label="Capture précédente"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 transition-colors hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="min-w-32 text-center" aria-live="polite">
          <p className="text-sm font-semibold text-gray-900">
            {currentView.label}
          </p>
          <p className="text-xs text-gray-500">
            {currentIndex + 1} / {views.length}
          </p>
        </div>

        <button
          type="button"
          onClick={() => changeView(1)}
          aria-label="Capture suivante"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 transition-colors hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>

      {/* Fonctionnalités */}
      <div className="space-y-4">
        <h4 className="text-xl font-semibold">Fonctionnalités principales</h4>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {highlights.map(highlight => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-small text-gray-600"
            >
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {technologies.map(technology => (
          <span
            key={technology}
            className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-700"
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Accès au projet */}
      <div className="mx-auto grid max-w-[95%] grid-cols-2 gap-3 lg:mx-0 lg:flex lg:max-w-none lg:flex-wrap lg:gap-4">
        <a
          href="https://temporalis-server.tail10197c.ts.net/demo?section=tree"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-blue-700 px-2 py-2 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 active:scale-[0.98] lg:w-auto lg:gap-2 lg:px-5 lg:py-3 lg:text-base"
        >
          <ExternalLink
            className="size-4 shrink-0 lg:size-18px"
            aria-hidden="true"
          />
          Tester la démo
        </a>

        <a
          href="https://temporalis-server.tail10197c.ts.net/inscription"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-border px-2 py-2 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-muted active:scale-[0.98] lg:w-auto lg:gap-2 lg:px-5 lg:py-3 lg:text-base"
        >
          <UserPlus
            className="size-4 shrink-0 lg:size-18px"
            aria-hidden="true"
          />
          Créer un compte
        </a>
      </div>

      {/* Carrousel des captures agrandies */}
      {expandedDevice && (
        <dialog
          ref={dialogRef}
          aria-label="Galerie Temporalis Web V3"
          onClose={() => setExpandedDevice(null)}
          onCancel={() => setExpandedDevice(null)}
          onClick={event => {
            if (event.target === event.currentTarget) {
              setExpandedDevice(null);
            }
          }}
          onKeyDown={event => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              changeView(-1);
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              changeView(1);
            }
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none select-none overflow-hidden bg-black/95 p-3 text-white backdrop:bg-black sm:p-6"
        >
          <div className="pointer-events-none flex h-full min-h-0 flex-col items-center gap-3">
            {/* En-tete */}
            <div className="pointer-events-auto flex w-full items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold sm:text-lg">
                  Temporalis Web V3
                </h3>
                <p className="text-xs text-gray-400 sm:text-sm">
                  {expandedDevice === "web"
                    ? "Version Web"
                    : "Version responsive"}
                </p>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setExpandedDevice(null)}
                aria-label="Fermer la galerie"
                className="rounded-full bg-white/10 p-3 transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Image et fleches */}
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
              <img
                src={imagePath + currentView[expandedDevice]}
                alt={`Temporalis - ${currentView.label}`}
                draggable={false}
                onTouchStart={event => {
                  touchStart.current = event.touches[0].clientX;
                }}
                onTouchEnd={event => {
                  if (touchStart.current === null) return;

                  const distance =
                    touchStart.current - event.changedTouches[0].clientX;

                  if (Math.abs(distance) > 50) {
                    changeView(distance > 0 ? 1 : -1);
                  }

                  touchStart.current = null;
                }}
                onTouchCancel={() => {
                  touchStart.current = null;
                }}
                className="pointer-events-auto max-h-full max-w-full touch-pan-y select-none rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={() => changeView(-1)}
                aria-label="Capture précédente"
                className="pointer-events-auto absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-3 text-white shadow-lg transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-white sm:left-4"
              >
                <ChevronLeft size={26} />
              </button>

              <button
                type="button"
                onClick={() => changeView(1)}
                aria-label="Capture suivante"
                className="pointer-events-auto absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-3 text-white shadow-lg transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-white sm:right-4"
              >
                <ChevronRight size={26} />
              </button>
            </div>

            {/* Indicateurs et compteur */}
            <div className="pointer-events-auto flex flex-col items-center gap-2 pb-2">
              <div className="flex items-center justify-center">
                {views.map((view, index) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveView(view.id)}
                    aria-label={`${index + 1} : ${view.label}`}
                    aria-pressed={activeView === view.id}
                    className="flex h-8 w-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        activeView === view.id
                          ? "bg-blue-400"
                          : "bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <p aria-live="polite" className="text-center text-sm font-medium">
                {currentIndex + 1} / {views.length} — {currentView.label}
              </p>

              <p className="text-center text-xs text-gray-400">
                Utilisez les flèches ou faites glisser la capture
              </p>
            </div>
          </div>
        </dialog>
      )}
    </article>
  );
}
