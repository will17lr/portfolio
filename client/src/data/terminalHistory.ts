export type TerminalAction =
  | { type: "clear" }
  | { type: "print"; text: string }
  | { type: "type"; text: string; speed?: number }
  | { type: "wait"; duration: number };

export interface TerminalScenario {
  actions: TerminalAction[];
  loopDelay: number;
}

export const terminalHistory: Record<string, TerminalScenario> = {
  // 1959 — COBOL
  cobol: {
    loopDelay: 3000,
    actions: [
      { type: "clear" },
      { type: "print", text: "COBOL BATCH PROCESSING\n" },
      { type: "wait", duration: 800 },
      { type: "print", text: "LOADING PROGRAM...\n\n" },
      { type: "wait", duration: 600 },
      {
        type: "type",
        text: 'IDENTIFICATION DIVISION.\nPROGRAM-ID. HELLO.\n\nPROCEDURE DIVISION.\n    DISPLAY "WELCOME!".\n    STOP RUN.\n',
        speed: 30,
      },
      { type: "wait", duration: 700 },
      { type: "print", text: "\nCOMPILING...\n" },
      { type: "wait", duration: 900 },
      { type: "print", text: "WELCOME!\nEND OF JOB." },
    ],
  },

  // 1984 — Amstrad CPC
  amstrad: {
    loopDelay: 3500,
    actions: [
      { type: "clear" },
      {
        type: "print",
        text: "Amstrad 64K Microcomputer\nBASIC 1.0\n\nReady\n",
      },
      { type: "wait", duration: 1200 },
      {
        type: "type",
        text: '10 PRINT "HELLO WORLD"\n',
        speed: 65,
      },
      { type: "wait", duration: 400 },
      {
        type: "type",
        text: '20 PRINT "KEEP LEARNING"\n',
        speed: 65,
      },
      { type: "wait", duration: 400 },
      {
        type: "type",
        text: '30 PRINT "LET\'S BUILD"\n',
        speed: 65,
      },
      { type: "wait", duration: 700 },
      { type: "type", text: "RUN\n", speed: 120 },
      { type: "wait", duration: 400 },
      { type: "print", text: "HELLO WORLD\n" },
      { type: "wait", duration: 250 },
      { type: "print", text: "KEEP LEARNING\n" },
      { type: "wait", duration: 250 },
      { type: "print", text: "LET'S BUILD\n\nReady\n" },
    ],
  },

  // 1989 — Langage C
  c: {
    loopDelay: 3000,
    actions: [
      { type: "clear" },
      { type: "print", text: "C SOURCE EDITOR\n\n" },
      { type: "wait", duration: 700 },
      {
        type: "type",
        text: '#include <stdio.h>\n\nint main(void) {\n    printf("hello, world\\n");\n    return 0;\n}\n',
        speed: 35,
      },
      { type: "wait", duration: 700 },
      { type: "print", text: "\nCompiling hello.c...\n" },
      { type: "wait", duration: 1000 },
      { type: "print", text: "Compilation successful.\n" },
      { type: "wait", duration: 500 },
      { type: "print", text: "hello, world\n" },
    ],
  },

  // 1992 — MS-DOS / Windows 3.1
  dos: {
    loopDelay: 3500,
    actions: [
      { type: "clear" },
      {
        type: "print",
        text: "Microsoft(R) MS-DOS\n\nC:\\>",
      },
      { type: "wait", duration: 1000 },
      { type: "type", text: "DIR\n", speed: 120 },
      { type: "wait", duration: 400 },
      {
        type: "print",
        text: "\nWINDOWS    <DIR>\nDOS        <DIR>\n\nC:\\>",
      },
      { type: "wait", duration: 700 },
      {
        type: "type",
        text: "ECHO Ready to build.\n",
        speed: 65,
      },
      { type: "print", text: "Ready to build.\n\nC:\\>" },
      { type: "wait", duration: 1000 },
      { type: "type", text: "WIN\n", speed: 150 },
      { type: "wait", duration: 800 },
      { type: "clear" },
      {
        type: "print",
        text: "Microsoft Windows 3.1\n\nStarting Windows...\n",
      },
      { type: "wait", duration: 1200 },
      { type: "print", text: "\nProgram Manager\n\nWindows is ready." },
    ],
  },

  // 1995 — SQL
  sql: {
    loopDelay: 3000,
    actions: [
      { type: "clear" },
      { type: "print", text: "SQL Database Console\n" },
      { type: "wait", duration: 700 },
      { type: "print", text: "Connected.\n\nSQL> " },
      {
        type: "type",
        text: "SELECT name, skills\nFROM developers\nWHERE passion = 'coding'\nORDER BY name;\n",
        speed: 40,
      },
      { type: "wait", duration: 900 },
      {
        type: "print",
        text: "\nNAME     SKILLS\n-------  -----------\nWill     Full Stack\n\n1 row selected.\n\nSQL> ",
      },
    ],
  },

  // 2000–2009 — PHP
  php: {
    loopDelay: 3000,
    actions: [
      { type: "clear" },
      { type: "print", text: "PHP Script Editor\n\n" },
      {
        type: "type",
        text: '<?php\n\n$developer = "Will";\n$passion = "Web";\n\necho "Hello, World!";\necho "Let\'s build!";\n?>\n',
        speed: 35,
      },
      { type: "wait", duration: 800 },
      { type: "print", text: "\nExecuting index.php...\n" },
      { type: "wait", duration: 700 },
      { type: "print", text: "Hello, World!Let's build!\n" },
    ],
  },

  // 2010–2015 — JavaScript
  javascript: {
    loopDelay: 3000,
    actions: [
      { type: "clear" },
      { type: "print", text: "JavaScript Console\n\n" },
      {
        type: "type",
        text: 'const developer = {\n    focus: "Full Stack",\n    passion: "Coding"\n};\n\n',
        speed: 35,
      },
      { type: "wait", duration: 500 },
      {
        type: "type",
        text: 'console.log("From GOTO to Git.");\n',
        speed: 55,
      },
      { type: "wait", duration: 500 },
      { type: "print", text: "\nFrom GOTO to Git.\n" },
    ],
  },
};