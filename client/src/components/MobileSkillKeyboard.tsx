
import {
  Code2,
  Server,
  Database,
  Smartphone,
  Container,
  Zap,
  BrainCircuit,
  Users,
} from "lucide-react";

import { SKILL_NOTES } from "@/hooks/useSkillSound";
import { colorStyles, type SkillColor } from "@/components/SkillCard";

interface MobileSkillKeyboardProps {
  onPlay: (frequency: number) => void;
}

const keys = [
  {
    icon: Code2,
    title: "Frontend",
    color: "blue",
    frequency: SKILL_NOTES.DO,
  },
  {
    icon: Server,
    title: "Backend",
    color: "blue",
    frequency: SKILL_NOTES.RE,
  },
  {
    icon: Database,
    title: "Données & Sécurité",
    color: "green",
    frequency: SKILL_NOTES.MI,
  },
  {
    icon: Smartphone,
    title: "Web & Mobile",
    color: "blue",
    frequency: SKILL_NOTES.FA,
  },
  {
    icon: Container,
    title: "DevOps & Infrastructure",
    color: "cyan",
    frequency: SKILL_NOTES.SOL,
  },
  {
    icon: Zap,
    title: "Outils & Méthodologie",
    color: "blue",
    frequency: SKILL_NOTES.LA,
  },
  {
    icon: BrainCircuit,
    title: "Intelligence artificielle",
    color: "violet",
    frequency: SKILL_NOTES.SI,
  },
  {
    icon: Users,
    title: "Compétences humaines",
    color: "orange",
    frequency: SKILL_NOTES.DO_HIGH,
  },
] satisfies {
  icon: typeof Code2;
  title: string;
  color: SkillColor;
  frequency: number;
}[];

export default function MobileSkillKeyboard({
  onPlay,
}: MobileSkillKeyboardProps) {
  return (
    <div
      role="group"
      aria-label="Interactions sonores des compétences"
      className="
        mx-auto
        grid
        w-full
        max-w-sm
        grid-cols-4
        justify-items-center
        gap-4
        lg:hidden
      "
    >
      {keys.map(({ icon: Icon, title, color, frequency }) => (
        <button
          key={title}
          type="button"
          aria-label={`${title} — Jouer une note`}
          onClick={() => onPlay(frequency)}
          className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            shadow-inner
            select-none
            touch-manipulation
            transition-all
            duration-150
            active:scale-90
            active:brightness-90
            focus-visible:outline-2
            focus-visible:outline-blue-500
            motion-reduce:transition-none
            ${colorStyles[color]}
          `}
        >
          <Icon size={24} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
