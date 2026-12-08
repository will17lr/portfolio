
import { useState } from "react";
import {
  Terminal,
  Rocket,
  Minus,
  Square,
  X,
  GitBranch,
} from "lucide-react";

import ChronologicalTerminal from "@/components/ChronologicalTerminal";

import {
  chronologicalTimeline,
  currentTimelineIndex,
} from "@/data/chronologicalTimeline";

interface PortfolioTerminalProps {
  projectCount?: number;
}

const technicalSkills = [
  {
    title: "Frontend",
    stack: "React / Next.js",
  },
  {
    title: "Backend",
    stack: "Node.js / Supabase",
  },
  {
    title: "Sécurité",
    stack: "PostgreSQL / RLS",
  },
  {
    title: "DevOps",
    stack: "Docker / Linux",
  },
];

export default function PortfolioTerminal({
  projectCount = 5,
}: PortfolioTerminalProps) {
  const [activeIndex, setActiveIndex] = useState(
    currentTimelineIndex
  );

  // Permet de réinitialiser la lecture lors
  // d'un changement d'onglet.

  const [terminalVersion, setTerminalVersion] =
    useState(0);

  const active = chronologicalTimeline[activeIndex];

  const isPortfolio =
    activeIndex === currentTimelineIndex;

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setTerminalVersion((previous) => previous + 1);
  };

  return (
    <div
      className="w-full min-w-0 overflow-hidden
        rounded-xl border border-gray-700/60
        bg-gray-950 text-white
        shadow-2xl shadow-black/30"
    >
      {/* Barre de titre VS Code */}

      <div
        className="flex h-11 items-center
          justify-between bg-gray-800"
      >
        <div
          className="flex items-center gap-2
            px-4 text-sm font-semibold
            text-gray-200"
        >
          <Terminal size={16} />
          VS Code
        </div>

        {/* Contrôles décoratifs de la fenêtre */}

        <div
          aria-hidden="true"
          className="flex h-full items-center"
        >
          <span
            className="flex h-full w-10
              items-center justify-center
              text-gray-300"
          >
            <Minus size={13} />
          </span>

          <span
            className="flex h-full w-10
              items-center justify-center
              text-gray-300"
          >
            <Square size={10} />
          </span>

          <span
            className="flex h-full w-11
              items-center justify-center
              bg-red-600 text-white"
          >
            <X size={15} />
          </span>
        </div>
      </div>

      {/* Onglets */}

      <div
        aria-label="Fichiers du portfolio"
        className="flex items-end gap-1
          overflow-x-auto border-b border-white/10
          bg-gray-900 px-4 pt-2"
      >
        <button
          type="button"
          aria-pressed={isPortfolio}
          onClick={() =>
            selectTab(currentTimelineIndex)
          }
          className={`shrink-0 border-t-2
            px-4 py-3 text-xs font-semibold
            transition-colors sm:text-sm
            focus-visible:outline-2
            focus-visible:outline-sky-400
            motion-reduce:transition-none
            ${
              isPortfolio
                ? "border-blue-500 bg-gray-950 text-white"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
        >
          portfolio.tsx
        </button>

        <button
          type="button"
          aria-pressed={!isPortfolio}
          onClick={() => selectTab(0)}
          className={`shrink-0 border-t-2
            px-4 py-3 text-xs font-semibold
            transition-colors sm:text-sm
            focus-visible:outline-2
            focus-visible:outline-sky-400
            motion-reduce:transition-none
            ${
              !isPortfolio
                ? "border-blue-500 bg-gray-950 text-white"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
        >
          history.log
        </button>
      </div>

      {/* Contenu principal */}

      <div className="p-3 sm:p-5">
      <div className="flex min-w-0 flex-col gap-4">
          {/* Terminal chronologique */}

          <ChronologicalTerminal
            key={terminalVersion}
            activeIndex={activeIndex}
            onStepChange={setActiveIndex}
          />

          {/* Informations professionnelles */}

          <div className="grid min-w-0 grid-cols-2 gap-3">
            {/* Nombre de projets */}

            <div
              className="rounded-xl border
                border-blue-400/30 bg-blue-600
                p-3 shadow-lg shadow-blue-600/10
                sm:p-4"
            >
              <div
                className="flex items-center
                  justify-between gap-2"
              >
                <Rocket
                  size={21}
                  className="text-white"
                />

                <span
                  className="rounded-full bg-white/20
                    px-2 py-0.5 text-[10px]
                    font-medium text-blue-100"
                >
                  live
                </span>
              </div>

              <div
                className="mt-4 text-3xl
                  font-bold text-white sm:text-4xl"
              >
                {projectCount}
              </div>

              <p
                className="mt-1 text-xs
                  font-medium text-blue-100
                  sm:text-sm"
              >
                {projectCount === 1
                  ? "projet réalisé"
                  : "projets réalisés"}
              </p>
            </div>

            {/* Objectif professionnel */}

            <div
              className="rounded-xl border
                border-amber-300/20
                bg-amber-500/[0.08]
                p-3 sm:p-4"
            >
              <h3
                className="mb-2 text-xs
                  font-semibold text-amber-200
                  sm:text-sm"
              >
                Objectif
              </h3>

              <p
                className="text-xs leading-relaxed
                  text-gray-200 sm:text-sm"
              >
                Concevoir des applications utiles,
                sécurisées et évolutives.
              </p>
            </div>
          </div>
        </div>

        {/* Compétences techniques */}

        <div
          className="mt-4 grid grid-cols-2 gap-3"
        >
          {technicalSkills.map((skill) => (
            <div
              key={skill.title}
              className="min-w-0 rounded-lg border
                border-white/10 bg-white/[0.04]
                p-3 transition-colors
                hover:border-white/20
                hover:bg-white/[0.07]
                motion-reduce:transition-none"
            >
              <h3
                className="mb-1 text-xs
                  font-semibold text-amber-200"
              >
                {skill.title}
              </h3>

              <p
                className="break-words text-xs
                  text-gray-300"
              >
                {skill.stack}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Barre de statut VS Code */}

      <div
        className="flex items-center
          justify-between gap-2
          border-t border-white/10 bg-gray-900
          px-4 py-2 font-mono text-[10px]
          text-gray-400"
      >
        <div className="flex items-center gap-1.5">
          <GitBranch size={12} />
          <span>main</span>
        </div>

        <div
          className="flex min-w-0 items-center gap-2"
        >
          <span
            className="h-1.5 w-1.5 shrink-0
              rounded-full"
            style={{
              backgroundColor: active.color,
            }}
          />

          <span
            className="truncate"
            style={{ color: active.color }}
          >
            {active.language}
          </span>
        </div>

        <span className="shrink-0">UTF-8</span>
      </div>
    </div>
  );
}
