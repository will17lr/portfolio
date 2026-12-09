export interface CareerEntry {
  id: string;
  title: string;
  organization: string;
  start: string;
  end: string;
  description?: string;
  highlights: string[];
  featured?: boolean;
}

export const experiences: CareerEntry[] = [
  {
    id: "citopia",
    title: "Développeur Web Full Stack junior",
    organization: "Citopia",
    start: "Sept. 2025",
    end: "Déc. 2025",
    featured: true,
    highlights: [
      "Front-end : React, TypeScript, CSS",
      "Back-end : Node.js, Express",
      "Conception et intégration d'interfaces web",
      "Travail en méthode Agile avec Jira au sein d'une équipe de 5 personnes",
    ],
  },
  {
    id: "tibco",
    title: "Technicien de Base de Données",
    organization: "Tibco",
    start: "Fév. 2003",
    end: "Mai 2003",
    highlights: [
      "Application SQL Server 2000",
      "Analyses DATA",
      "Création DTS",
      "Automatisation de requêtes",
    ],
  },
];

export const education: CareerEntry[] = [
  {
    id: "dwwm",
    title: "Formation DWWM",
    organization: "Afec La Rochelle",
    start: "Mars 2025",
    end: "Déc. 2025",
    description: "Développeur Web et Web Mobile",
    featured: true,
    highlights: [
      "HTML5 / CSS3 / JavaScript",
      "Responsive design mobile-first",
      "Bootstrap, Git & GitHub",
      "Notions : API REST, Node.js, MySQL",
    ],
  },
  {
    id: "tsig",
    title: "TSIG",
    organization: "Afpa Marseille",
    start: "Juin 2002",
    end: "Mai 2003",
    highlights: [
      "Développement COBOL IBM",
      "PowerBuilder",
      "Analyse et traitement de données",
    ],
  },
];
