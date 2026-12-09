import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  const staticPath = path.resolve(__dirname, "public");
  const basePath = "/portfolio";

  // Redirection vers le portfolio
  app.get("/", (_req, res) => {
    res.redirect(`${basePath}/`);
  });

  // Ressources statiques
  app.use(basePath, express.static(staticPath));

  // Navigation côté client
  app.get(`${basePath}/*`, (req, res) => {
    if (path.extname(req.path)) {
      res.sendStatus(404);
      return;
    }

    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = Number(process.env.PORT || 3000);

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}${basePath}/`);
  });
}

startServer().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
