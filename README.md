# Portfolio — Wilfried Vogler

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## Présentation

Portfolio professionnel de développeur Full Stack Web & Mobile.

Ce projet présente mes réalisations, mes compétences techniques,
mon parcours professionnel et mon approche du développement logiciel.

Il s'inscrit dans une démarche de conception d'applications
maintenables, évolutives et accessibles sur différents supports.

## Démonstration

[Découvrir mon portfolio](https://will17lr.github.io/portfolio/)

## Fonctionnalités

- Interface responsive : ordinateur, tablette et smartphone.
- Progressive Web App (PWA) installable sur les appareils compatibles.
- Présentation interactive des compétences techniques.
- Terminal animé retraçant l'évolution de l'informatique.
- Présentation des réalisations et des technologies utilisées.
- Parcours professionnel et formations.
- Contact professionnel et demande de CV.

## Projets présentés

- **Temporalis** : application de mémoire familiale et de généalogie.
- **Kine Site**
- **La Hora**
- **Renter Car**
- **Memory**

Temporalis comprend une application web responsive avec PWA
et une version mobile Android en cours de développement.

## Stack technique

| Domaine | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript |
| Interface | Tailwind CSS 4, Radix UI, Lucide React |
| Navigation | Wouter |
| Compilation | Vite 8, esbuild |
| Serveur statique | Node.js, Express |
| PWA | Web App Manifest, Service Worker, Cache API |
| Qualité du code | TypeScript, Prettier, Knip |
| Versionnement | Git, GitHub |
| Déploiement | GitHub Actions, GitHub Pages |

## Architecture

Le projet adopte une architecture modulaire fondée sur
la séparation des responsabilités et la réutilisation des composants.

```text
portfolio/
├── .github/
│   └── workflows/
├── client/
│   ├── public/
│   │   ├── images/
│   │   ├── manifest.webmanifest
│   │   └── sw.js
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── sections/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   └── index.html
├── server/
│   └── index.ts
├── knip.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

### Organisation du code

| Répertoire | Responsabilité |
| --- | --- |
| components | Composants réutilisables et interfaces interactives |
| sections | Sections indépendantes du portfolio |
| data | Données des projets, compétences et parcours |
| hooks | Logique React réutilisable |
| contexts | Gestion du contexte applicatif |
| lib | Fonctions utilitaires |
| pages | Assemblage des sections et gestion des pages |
| public | Ressources statiques et configuration PWA |
| server | Serveur statique Express |

## Installation locale

### Prérequis

- Node.js 24 recommandé.
- npm.
- Git.

```bash
git clone https://github.com/will17lr/portfolio.git
cd portfolio
npm ci
npm run dev
```

Adresse locale par défaut :

http://localhost:3000/portfolio/

## Commandes disponibles

| Commande | Description |
| --- | --- |
| npm run dev | Lancer le serveur de développement |
| npm run check | Vérifier le typage TypeScript |
| npm run build | Compiler le projet pour la production |
| npm run preview | Prévisualiser la version compilée |
| npm run format | Formater le code avec Prettier |
| npx knip | Détecter le code et les dépendances inutilisés |
| npm audit | Auditer les dépendances |

Les ressources statiques de production sont générées dans
le répertoire `dist/public/`.

## Qualité et maintenabilité

Le développement du portfolio privilégie :

- Une architecture modulaire.
- La séparation des responsabilités.
- La mutualisation des composants.
- La centralisation des données.
- Le typage statique.
- La réduction du code inutilisé.
- La maîtrise des dépendances.
- La reproductibilité des installations.

## Déploiement

Le portfolio est hébergé sur GitHub Pages.

Un workflow GitHub Actions assure la vérification TypeScript,
la compilation et la publication lors des mises à jour
de la branche `main`.

## Auteur

**Wilfried Vogler — Développeur Full Stack Web & Mobile**

- [Portfolio](https://will17lr.github.io/portfolio/)
- [GitHub](https://github.com/will17lr)
- [LinkedIn](https://www.linkedin.com/in/vogler-wilfried23/)
