
import { useEffect, useRef, useState } from "react";
import {
  Braces,
  Terminal,
  Copy,
  Check,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  chronologicalTimeline,
  currentTimelineIndex,
  signatures,
} from "@/data/chronologicalTimeline";
import { terminalHistory } from "@/data/terminalHistory";
import { useTerminalAnimation } from "@/hooks/useTerminalAnimation";

interface ChronologicalTerminalProps {
  activeIndex: number;
  onStepChange: (index: number) => void;
}

const TYPING_SPEED = 65;
const DELETING_SPEED = 35;
const MESSAGE_PAUSE = 2500;

/* Coloration syntaxique légère */

function highlightCode(code: string) {
  const tokens = code.split(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:const|let|interface|console|log|return|int|void|SELECT|FROM|WHERE|ORDER BY|echo)\b)/g
  );

  return tokens.map((token, index) => {
    let color = "text-gray-300";

    if (/^["']/.test(token)) {
      color = "text-emerald-300";
    } else if (
      /^(const|let|interface|int|void|return)$/.test(token)
    ) {
      color = "text-blue-300";
    } else if (
      /^(console|log|SELECT|FROM|WHERE|ORDER BY|echo)$/.test(
        token
      )
    ) {
      color = "text-sky-300";
    }

    return (
      <span key={index} className={color}>
        {token}
      </span>
    );
  });
}

export default function ChronologicalTerminal({
  activeIndex,
  onStepChange,
}: ChronologicalTerminalProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const [signatureIndex, setSignatureIndex] =
    useState(0);

  const [typedText, setTypedText] = useState("");

  const [isDeleting, setIsDeleting] = useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [copyStatus, setCopyStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const copyTimeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const active = chronologicalTimeline[activeIndex];

  const isModern = active.id === "typescript";

  const isRetro =
    active.id === "amstrad" || active.id === "dos";

  const currentSignature = signatures[signatureIndex];
  const scenario = terminalHistory[active.id];

  const { text: animatedText } = useTerminalAnimation({
    scenario,
    enabled: !isModern,
    loop: !isPlaying,
    reducedMotion,
    onComplete: () => {
      if (isPlaying) {
        onStepChange(
          (activeIndex + 1) % chronologicalTimeline.length
        );
      }
    },
  });

  const progress =
    ((activeIndex + 1) /
      chronologicalTimeline.length) *
    100;

  /* Préférence de réduction des animations */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches);
    };

    updatePreference();

    mediaQuery.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

    /* Arrêt de la lecture lors du retour au portfolio */
  useEffect(() => {
    if (activeIndex === currentTimelineIndex) {
      setIsPlaying(false);
    }
  }, [activeIndex]);

  /* Animation machine à écrire */
  useEffect(() => {
    if (!isModern) return;

    if (reducedMotion) {
      setTypedText(currentSignature);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    if (
      !isDeleting &&
      typedText === currentSignature
    ) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, MESSAGE_PAUSE);
    } else if (
      isDeleting &&
      typedText.length === 0
    ) {
      setIsDeleting(false);

      setSignatureIndex(
        (previous) =>
          (previous + 1) % signatures.length
      );

      return;
    } else {
      timer = setTimeout(
        () => {
          setTypedText(
            isDeleting
              ? currentSignature.slice(
                  0,
                  typedText.length - 1
                )
              : currentSignature.slice(
                  0,
                  typedText.length + 1
                )
          );
        },
        isDeleting
          ? DELETING_SPEED
          : TYPING_SPEED
      );
    }

    return () => clearTimeout(timer);
  }, [
    typedText,
    isDeleting,
    currentSignature,
    isModern,
    reducedMotion,
  ]);

  /* Nettoyage du timer de copie */
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setCopyStatus("idle");

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
  }, [activeIndex]);

  /* Navigation manuelle */
  const selectStep = (index: number) => {
    setIsPlaying(false);
    onStepChange(index);
  };

  const previousStep = () => {
    selectStep(
      (activeIndex -
        1 +
        chronologicalTimeline.length) %
        chronologicalTimeline.length
    );
  };

  const nextStep = () => {
    selectStep(
      (activeIndex + 1) %
        chronologicalTimeline.length
    );
  };

  /* Lecture / Pause */
  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    onStepChange(0);
    setIsPlaying(true);
  };

  /* Copie du code */
  const copyCode = async () => {
    const codeToCopy = isModern
      ? `${active.code}\n\nconsole.log("${currentSignature}");`
      : active.code;

    try {
      await navigator.clipboard.writeText(codeToCopy);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }

    copyTimeoutRef.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 2000);
  };

  return (
    <div
      className="flex min-w-0 flex-col overflow-hidden
        rounded-xl border border-white/10
        bg-white/4"
    >
      {/* En-tête de l'éditeur */}

      <div
        className="flex items-center justify-between
          gap-2 px-4 pt-4 pb-3"
      >
        <div
          className="flex min-w-0 items-center gap-2
            text-xs font-semibold text-blue-200
            sm:text-sm"
        >
          {isModern ? (
            <Braces size={16} className="shrink-0" />
          ) : (
            <Terminal size={16} className="shrink-0" />
          )}

          <span className="truncate">
            {isModern
              ? "buildApplication()"
              : active.language}
          </span>
        </div>

        <span
          className="shrink-0 font-mono text-[10px]"
          style={{ color: active.color }}
        >
          {active.year}
        </span>
      </div>

      {/* Navigation chronologique */}

      <div
        aria-label="Navigation chronologique"
        className="flex flex-wrap gap-1.5 px-3 pb-3"
      >
        {chronologicalTimeline.map((step, index) => {
          const selected = index === activeIndex;

          return (
            <button
              key={step.id}
              type="button"
              title={step.language}
              aria-label={`${step.year} — ${step.language}`}
              aria-pressed={selected}
              onClick={() => selectStep(index)}
              style={
                selected
                  ? {
                      color: step.color,
                      borderColor: step.color,
                      backgroundColor: `${step.color}12`,
                    }
                  : undefined
              }
              className="flex-1 whitespace-nowrap rounded-md border
                border-white/10 bg-white/3
                px-2.5 py-1.5 font-mono
                text-[10px] text-gray-400
                transition-colors hover:bg-white/10
                focus-visible:outline-2
                focus-visible:outline-sky-400
                motion-reduce:transition-none"
            >
              {step.id === "typescript"
                ? "Now"
                : step.year}
            </button>
          );
        })}
      </div>

      {/* Barre de progression */}

      <div className="mx-3 h-0.5 bg-white/10">
        <div
          className="h-full transition-all duration-500
            motion-reduce:transition-none"
          style={{
            width: `${progress}%`,
            backgroundColor: active.color,
          }}
        />
      </div>

      {/* Écran du terminal */}

      <div
        className="mx-3 mt-3 min-w-0 flex-1
          overflow-hidden rounded-lg border
          border-white/5 transition-colors duration-500
          motion-reduce:transition-none"
        style={{
          backgroundColor: active.background,
        }}
      >
        {/* Commande */}

        <div
          className="px-3 pt-3 font-mono
            text-[10px] text-gray-400"
          style={
            isRetro
              ? { color: active.color }
              : undefined
          }
        >
          {active.command}
        </div>

        {/* Code */}

        <div
          className="h-80 overflow-hidden p-3
            font-mono text-xs leading-5 sm:text-sm"
        >
          {isModern ? (
            <>
              <pre className="whitespace-pre-wrap wrrap-break-word">
                <code>
                  <span className="text-blue-300">
                    const
                  </span>

                  <span className="text-gray-400">
                    {" developer = {\n"}
                  </span>

                  <span className="text-gray-300">
                    {"  focus: "}
                  </span>

                  <span className="text-amber-300">
                    {"'Full Stack'"}
                  </span>

                  {",\n"}

                  <span className="text-gray-300">
                    {"  method: "}
                  </span>

                  <span className="text-amber-300">
                    {"'rigueur + qualité'"}
                  </span>

                  {",\n"}

                  <span className="text-gray-300">
                    {"  output: "}
                  </span>

                  <span className="text-emerald-300">
                    {"'applications fiables'"}
                  </span>

                  <span className="text-gray-400">
                    {"\n};"}
                  </span>
                </code>
              </pre>

              {/* Signature animée */}

              <div
                className="mt-5 border-t
                  border-white/10 pt-4"
              >
                <div className="wrap-break-word">
                  <span className="text-blue-300">
                    console.log
                  </span>

                  <span className="text-gray-300">
                    ("
                  </span>

                  <span className="text-emerald-300">
                    {typedText}
                  </span>

                  {!reducedMotion && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block
                        h-3.5 w-0.5 animate-pulse
                        bg-orange-400 align-middle"
                    />
                  )}

                  <span className="text-gray-300">
                    ");
                  </span>
                </div>
              </div>
            </>
          ) : (
            <pre
              className="whitespace-pre-wrap wrap-break-word"
              style={{ color: active.color }}
              >   
              <code>
                {active.id === "javascript"
                  ? highlightCode(animatedText)
                  : animatedText}
              </code>

              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className={`ml-0.5 inline-block h-3.5
                    animate-pulse align-middle
                    motion-reduce:animate-none
                    ${isRetro ? "w-2" : "w-0.5"}`}
                  style={{
                    backgroundColor: active.color,
                  }}
                />
              )}
            </pre>
          )}
        </div>
      </div>

      {/* Commentaire historique */}

      <div
        className="h-14 px-4 py-3
        text-[11px] leading-relaxed text-gray-400"
      >
        <span
          className="mr-1 font-mono"
          style={{ color: active.color }}
        >
          //
        </span>

        {active.description}
      </div>

      {/* Contrôles */}

      <div
        className="flex flex-wrap items-center
          gap-1.5 border-t border-white/10
          px-3 py-3"
      >
        <button
          type="button"
          onClick={previousStep}
          title="Époque précédente"
          aria-label="Époque précédente"
          className="rounded-md border border-white/10
            p-2 text-gray-400
            hover:bg-white/10 hover:text-white
            focus-visible:outline-2
            focus-visible:outline-sky-400"
        >
          <ChevronLeft size={14} />
        </button>

        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={isPlaying}
          className="flex items-center gap-1.5
            rounded-md border px-2.5 py-2
            text-[10px] font-medium
            hover:bg-white/10
            focus-visible:outline-2
            focus-visible:outline-sky-400"
          style={{
            color: active.color,
            borderColor: `${active.color}40`,
          }}
        >
          {isPlaying ? (
            <Pause size={13} />
          ) : (
            <Play size={13} />
          )}

          {isPlaying ? "Pause" : "Lecture"}
        </button>

        <button
          type="button"
          onClick={nextStep}
          title="Époque suivante"
          aria-label="Époque suivante"
          className="rounded-md border border-white/10
            p-2 text-gray-400
            hover:bg-white/10 hover:text-white
            focus-visible:outline-2
            focus-visible:outline-sky-400"
        >
          <ChevronRight size={14} />
        </button>

        <button
          type="button"
          onClick={copyCode}
          className="ml-auto flex items-center gap-1.5
            rounded-md border border-white/10
            px-2.5 py-2 text-[10px] text-gray-400
            hover:bg-white/10 hover:text-white
            focus-visible:outline-2
            focus-visible:outline-sky-400"
        >
          {copyStatus === "success" ? (
            <Check
              size={13}
              className="text-emerald-400"
            />
          ) : (
            <Copy size={13} />
          )}

          <span aria-live="polite">
            {copyStatus === "success"
              ? "Copié !"
              : copyStatus === "error"
                ? "Échec"
                : "Copier"}
          </span>
        </button>
      </div>
    </div>
  );
}
