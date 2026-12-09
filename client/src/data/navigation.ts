import { skills } from "@/data/skills";
import { projects } from "@/data/projects";

type NavigationLink = {
  id: string;
  label: string;
};

type NavigationGroup = NavigationLink & {
  children?: NavigationLink[];
};

export const navigation: NavigationGroup[] = [
  {
    id: "accueil",
    label: "Accueil",
  },
  {
    id: "skills",
    label: "Compétences",
    children: skills.map(skill => ({
      id: skill.id,
      label: skill.title,
    })),
  },
  {
    id: "projects",
    label: "Projets",
    children: [
      {
        id: "project-temporalis",
        label: "Temporalis Web V3",
      },
      {
        id: "project-temporalis-mobile",
        label: "Temporalis Mobile V1",
      },
      ...projects.map(project => ({
        id: project.id,
        label: project.title,
      })),
    ],
  },
  {
    id: "parcours",
    label: "Parcours",
    children: [
      {
        id: "experience",
        label: "Expérience professionnelle",
      },
      {
        id: "formations",
        label: "Formations",
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
  },
];
