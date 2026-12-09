
export interface TimelineStep {
  id: string;
  year: string;
  language: string;
  filename: string;
  color: string;
  background: string;
  command: string;
  code: string;
  description: string;
}

export const signatures = [
  "From DOS to Docker.",
  "From BASIC to TypeScript.",
  "From CPC to Full Stack.",
  "From GOTO to Git.",
  "From WIN to Web.",
  "New tech. Same passion.",
  "Old roots. New code.",
  "Never stop coding.",
  "From idea to reality.",
  "Let's build together.",
];

export const chronologicalTimeline: TimelineStep[] = [
  {
    id: "cobol",
    year: "1959",
    language: "COBOL",
    filename: "hello.cob",
    color: "#60A5FA",
    background: "#090e18",
    command: "$ cat hello.cob",
    code: `IDENTIFICATION DIVISION.
PROGRAM-ID. HELLO.

PROCEDURE DIVISION.
    DISPLAY "WELCOME!".
    STOP RUN.`,
    description:
      "Les fondations de la programmation de gestion.",
  },

  {
    id: "amstrad",
    year: "1984",
    language: "Amstrad CPC",
    filename: "portfolio.bas",
    color: "#FACC15",
    background: "#080b59",
    command: "Locomotive BASIC",
    code: `Amstrad 64K Microcomputer
BASIC 1.0

Ready

10 PRINT "HELLO WORLD"
20 PRINT "KEEP LEARNING"
30 PRINT "LET'S BUILD"

RUN

HELLO WORLD
KEEP LEARNING
LET'S BUILD

Ready`,
    description:
      "Les débuts de la micro-informatique personnelle avec le Locomotive BASIC.",
  },

  {
    id: "c",
    year: "1989",
    language: "Langage C",
    filename: "hello.c",
    color: "#38BDF8",
    background: "#090e18",
    command: "$ cat hello.c",
    code: `#include <stdio.h>

int main(void) {
    printf("hello, world\\n");
    return 0;
}`,
    description:
      "La normalisation ANSI du C et la programmation structurée.",
  },

  {
    id: "dos",
    year: "1992",
    language: "MS-DOS / Win 3.1",
    filename: "CONFIG.SYS",
    color: "#34D399",
    background: "#000000",
    command: "Microsoft(R) MS-DOS",
    code: `DEVICE=C:\\DOS\\HIMEM.SYS
DOS=HIGH,UMB

C:\\> DIR

WINDOWS    <DIR>
DOS        <DIR>

C:\\> ECHO Ready to build.

Ready to build.

C:\\> WIN`,
    description:
      "De la ligne de commande MS-DOS à l'interface graphique de Windows 3.1.",
  },

  {
    id: "sql",
    year: "1995",
    language: "SQL",
    filename: "developer.sql",
    color: "#22D3EE",
    background: "#090e18",
    command: "$ cat developer.sql",
    code: `SELECT name, skills
FROM developers
WHERE passion = 'coding'
ORDER BY name;`,
    description:
      "Les données relationnelles au cœur des applications.",
  },

  {
    id: "php",
    year: "2000–2009",
    language: "PHP",
    filename: "index.php",
    color: "#A78BFA",
    background: "#090e18",
    command: "$ cat index.php",
    code: `<?php

$developer = "Will";
$passion = "Web";

echo "Hello, World!";
echo "Let's build!";

?>`,
    description:
      "L'avènement du Web dynamique et des applications côté serveur.",
  },

  {
    id: "javascript",
    year: "2010–2015",
    language: "JavaScript",
    filename: "app.js",
    color: "#FBBF24",
    background: "#090e18",
    command: "$ cat app.js",
    code: `const developer = {
    focus: "Full Stack",
    passion: "Coding"
};

console.log(
    "From GOTO to Git."
);`,
    description:
      "Le navigateur devient un véritable environnement applicatif.",
  },

  {
    id: "typescript",
    year: "Aujourd'hui",
    language: "TypeScript",
    filename: "portfolio.tsx",
    color: "#60A5FA",
    background: "#10151f",
    command: "// portfolio.tsx",
    code: `const developer = {
    focus: 'Full Stack',
    method: 'rigueur + qualité',
    output: 'applications fiables'
};`,
    description:
      "Des racines rétro, une architecture moderne. New tech. Same passion.",
  },
];

export const currentTimelineIndex =
  chronologicalTimeline.length - 1;
