
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const baseURL = "https://temporalis-server.tail10197c.ts.net/demo";
const outputDir = "client/public/images/temporalis-preview";

// Configuration des résolutions.
const profiles = [
  {
    name: "desktop",
    viewport: { width: 1440, height: 960 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  {
    name: "mobile",
    viewport: { width: 432, height: 768 },
    deviceScaleFactor: 2.5,
    isMobile: true,
    hasTouch: true,
  },
];

// Vues de Temporalis Web.
const captures = [
  {
    name: "dashboard",
    route: "",
  },
  {
    name: "tree",
    route: "?section=tree",
  },
  {
    name: "tree-full",
    route: "?section=tree",
    fullscreen: true,
  },
  {
    name: "timeline",
    route: "?section=timeline",
  },
  {
    name: "memories",
    route: "?section=memories",
  },
];

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
});

try {
    for (const profile of profiles.filter(
        (profile) => profile.name === "mobile"
      )) {
    const { name, ...options } = profile;

    console.log(`\n--- Captures ${name} ---`);

    const context = await browser.newContext({
      ...options,
      colorScheme: "light",
    });

    try {
      const page = await context.newPage();

      for (const capture of captures.filter(
        (capture) => capture.name === "tree"
      )) {
        console.log(`Préparation : ${capture.name}`);

        await page.goto(`${baseURL}${capture.route}`, {
          waitUntil: "load",
        });

        await page.evaluate(() => document.fonts.ready);

        // Attendre le chargement des données.
        await page.waitForTimeout(3000);

        // Ajuster le cadrage de l'arbre sur mobile.
        if (name === "mobile" && capture.name === "tree") {
        const zoomButton = page.getByRole("button", {
            name: "Zoomer l’arbre",
            exact: true,
        });

        for (let i = 0; i < 2; i++) {
            await zoomButton.click();
            await page.waitForTimeout(300);
        }

        await page.waitForTimeout(1000);
        }

        // Activer le plein écran de l'arbre.
        if (capture.fullscreen) {
          await page
            .getByRole("button", {
              name: "Plein écran",
              exact: true,
            })
            .click();

          await page
            .getByRole("button", {
              name: "Quitter le plein écran",
              exact: true,
            })
            .waitFor({ state: "visible" });

          await page.waitForTimeout(2000);
        }

        const file =
          `${outputDir}/${name}-${capture.name}.png`;

        await page.screenshot({
          path: file,
          type: "png",
          fullPage: false,
          scale: "device",
          animations: "disabled",
        });

        console.log(`Capture créée : ${file}`);
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log("\nLes dix captures Temporalis ont été générées.");
