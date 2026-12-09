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

import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import type SkillCard from "@/components/SkillCard";
import { SKILL_NOTES } from "@/hooks/useSkillSound";

type Skill = Omit<ComponentProps<typeof SkillCard>, "icon" | "onPlay"> & {
  icon: LucideIcon;
  note: (typeof SKILL_NOTES)[keyof typeof SKILL_NOTES];
};

export const skills: Skill[] = [
  {
    icon: Code2,
    title: "Frontend",
    note: SKILL_NOTES.DO,
    description: "Développement d'interfaces modernes et interactives",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    icon: Server,
    title: "Backend",
    note: SKILL_NOTES.RE,
    description: "Architecture serveur et logique métier",
    skills: [
      "Node.js",
      "Express",
      "NestJS",
      "API REST",
      "Supabase",
      "Server Actions",
      "CRUD",
      "Validation des données",
    ],
  },
  {
    icon: Database,
    title: "Données & Sécurité",
    note: SKILL_NOTES.MI,
    color: "green",
    description: "Modélisation, gestion et protection des données",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL Server",
      "Migrations SQL",
      "RLS",
      "RPC",
      "Authentification",
      "Permissions",
    ],
  },
  {
    icon: Smartphone,
    title: "Web & Mobile",
    note: SKILL_NOTES.FA,
    description: "Développement d'applications multiplateformes",
    skills: [
      "Responsive Design",
      "Mobile First",
      "PWA",
      "Service Workers",
      "Web App Manifest",
      "Capacitor",
      "Android Studio",
      "ADB",
    ],
  },
  {
    icon: Container,
    title: "DevOps & Infrastructure",
    note: SKILL_NOTES.SOL,
    color: "cyan",
    description: "Déploiement et administration d'environnements serveur",
    skills: [
      "Docker",
      "Docker Compose",
      "Linux",
      "Ubuntu",
      "SSH",
      "Tailscale",
      "HTTPS",
      "Auto-hébergement",
    ],
  },
  {
    icon: Zap,
    title: "Outils & Méthodologie",
    note: SKILL_NOTES.LA,
    description: "Qualité logicielle et organisation du développement",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "VS Code",
      "Postman",
      "Tests automatisés",
      "Agile",
      "Jira",
      "Figma",
      "UX/UI",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Intelligence artificielle",
    note: SKILL_NOTES.SI,
    color: "violet",
    description:
      "Développement assisté par IA, agents et expérimentation de modèles locaux",
    skills: [
      "GPT / Codex",
      "Gemini / Gemini CLI",
      "Ollama",
      "IA locale",
      "Développement assisté par IA",
    ],
  },
  {
    icon: Users,
    title: "Compétences humaines",
    note: SKILL_NOTES.DO_HIGH,
    color: "orange",
    description:
      "Compétences professionnelles transférables acquises dans le soin et la distribution",
    skills: [
      "Rigueur",
      "Écoute active",
      "Adaptabilité",
      "Travail en équipe",
      "Autonomie",
      "Gestion des priorités",
      "Sens du service",
    ],
  },
];
