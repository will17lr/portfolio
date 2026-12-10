import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const baseURL = "http://localhost:3000/portfolio/";
const outputDir = "client/public/images/screenshots";

const profiles = [
  {
    name: "mobile",
    viewport: { width: 432, height: 768 },
    deviceScaleFactor: 2.5,
    isMobile: true,
    hasTouch: true,
  },
  {
    name: "desktop",
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
];

const captures = [
  { name: "home", selector: null },
  { name: "skills", selector: "#skills" },
  { name: "projects", selector: "#project-temporalis" },
];

// Décalages spécifiques aux captures mobiles.
const mobileOffsets = {
  home: 0,
  skills: 180,
  projects: 550,
};

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
});

try {
  // Régénérer uniquement les captures mobiles.
  for (const profile of profiles.filter(
    (profile) => profile.name === "mobile"
  )) {
    const { name, ...options } = profile;

    const context = await browser.newContext({
      ...options,
      colorScheme: "light",
    });

    const page = await context.newPage();

    await page.goto(baseURL, {
      waitUntil: "load",
    });

    await page.evaluate(() => document.fonts.ready);

    // Attendre la fin de l'animation d'introduction.
    await page.waitForTimeout(5000);

    for (const capture of captures) {
      if (capture.selector) {
        const section = page.locator(capture.selector);

        await section.waitFor({ state: "visible" });

        await section.evaluate((element) => {
          element.scrollIntoView({
            behavior: "instant",
            block: "start",
          });
        });
      } else {
        await page.evaluate(() => {
          window.scrollTo({
            top: 0,
            behavior: "instant",
          });
        });
      }

      // Ajuster le cadrage mobile.
      if (name === "mobile") {
        await page.evaluate((offset) => {
          window.scrollBy({
            top: offset,
            behavior: "instant",
          });
        }, mobileOffsets[capture.name] ?? 0);
      }

      // Attendre les animations de révélation.
      await page.waitForTimeout(2000);

      const file = `${outputDir}/${name}-${capture.name}.jpg`;

      await page.screenshot({
        path: file,
        type: "jpeg",
        quality: 95,
        fullPage: false,
        scale: "device",
        animations: "disabled",
      });

      console.log(`Capture créée : ${file}`);
    }

    await context.close();
  }
} finally {
  await browser.close();
}

console.log("Les trois captures mobiles PWA ont été générées.");