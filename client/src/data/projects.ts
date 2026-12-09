import type { ComponentProps } from "react";
import type ProjectCard from "@/components/ProjectCard";

export const projects: (ComponentProps<typeof ProjectCard> & { id: string })[] =
  [
    {
      id: "project-kine-site",
      title: "Kine Site",
      category: "Site vitrine fictif",
      description:
        "Un site vitrine fictif pour un cabinet de kinésithérapie à Lagord. Ce projet m'a permis de reprendre une structure professionnelle complète : pages de présentation, informations pratiques, tarifs, contact, responsive design et optimisation SEO.",
      highlights: [
        "Projet de mise en situation",
        "Pages HTML structurées",
        "SEO et responsive design",
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "SEO"],
      link: "https://will17lr.github.io/kine-site/",
      github: "https://github.com/will17lr/kine-site",
      image: `${import.meta.env.BASE_URL}images/kine-project.png`,
    },
    {
      id: "project-la-hora",
      title: "La Hora",
      category: "Application fullstack",
      description:
        "Application web complète pour un bar à La Rochelle : site vitrine, carte interactive matin/soir, réservation client, formulaire de contact et interface d'administration sécurisée.",
      highlights: [
        "Carte dynamique matin/soir",
        "Réservations et messages clients",
        "Dashboard admin avec CRUD produits",
      ],
      technologies: [
        "Node.js",
        "Express",
        "EJS",
        "MongoDB",
        "Tailwind CSS",
        "Nodemailer",
        "Netlify Functions",
      ],
      link: "https://la-hora.netlify.app/",
      github: "https://github.com/will17lr/La_Hora",
      image: `${import.meta.env.BASE_URL}images/la-hora-project.png`,
      reverse: true,
    },
    {
      id: "project-renter-car",
      title: "Renter Car",
      category: "Frontend",
      description:
        "Intégration responsive d’une interface de location de véhicules à partir d’une maquette. Le projet affiche dynamiquement les véhicules depuis des données JSON, avec tri, pages dédiées et adaptation mobile/tablette.",
      highlights: [
        "Affichage depuis données JSON",
        "Tri dynamique des véhicules",
        "Cartes générées côté client",
      ],
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bootstrap",
        "Fetch API",
        "JSON",
      ],
      link: "https://will17lr.github.io/Renter-car/",
      github: "https://github.com/will17lr/Renter-car",
      image: `${import.meta.env.BASE_URL}images/renter-car-project.png`,
    },
    {
      id: "project-memory",
      title: "Memory - Mini Jeu",
      category: "Jeu web",
      description:
        "Un mini-jeu Memory interactif développé avec React et TypeScript. Ce jeu démontre ma capacité à créer des composants dynamiques, gérer la logique de jeu et proposer une expérience utilisateur engageante. Testez votre mémoire avec ce jeu classique revisité !",
      highlights: [
        "Composants React typés",
        "Gestion de la logique de jeu",
        "Interface responsive avec Vite",
      ],
      technologies: ["React", "TypeScript", "Vite", "CSS3", "Logique de Jeu"],
      link: "https://will17lr.github.io/memory/",
      github: "https://github.com/will17lr/memory",
      image: `${import.meta.env.BASE_URL}images/memory-project.png`,
      reverse: true,
    },
  ];

// Temporalis Web et Mobile constituent un seul projet.
const featuredProjectCount = 1;

export const projectCount = projects.length + featuredProjectCount;
