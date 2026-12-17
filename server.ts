import express from "express";
import path from "path";
import { existsSync } from "node:fs";
import { access } from "node:fs/promises";
import { calculateCapacity } from "./src/lib/calculator";
import { BUILD_INFO } from "./src/lib/buildInfo";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self' https://prices.azure.com;"
    );
    next();
  });
  app.use(express.json({ limit: "64kb" }));

  // Keep old language-prefixed URLs working, but serve the English site only.
  app.get(/^\/(?:en|es|ja|pt|zh|ru|fr|ko|de)(?:\/|$)/, (req, res) => {
    const target = req.originalUrl.replace(/^\/(?:en|es|ja|pt|zh|ru|fr|ko|de)(?=\/|$)/, "") || "/";
    res.redirect(308, target.startsWith("/") ? target : `/${target}`);
  });

  app.get("/api/v1/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "fabric-master",
      version: BUILD_INFO.appVersion,
      engineVersion: BUILD_INFO.calculationEngineVersion,
    });
  });

  // API Route: Calculate Capacity
  app.post("/api/v1/capacity-evaluation", (req, res) => {
    const result = calculateCapacity(req.body);
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = existsSync(path.join(process.cwd(), 'dist'))
      ? path.join(process.cwd(), 'dist')
      : path.resolve(__dirname, path.basename(__dirname) === 'dist' ? '.' : 'dist');

    app.use(express.static(distPath, {
      redirect: false,
      maxAge: '1y',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html') || filePath.endsWith('.xml') || filePath.endsWith('.txt')) {
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        }
      }
    }));

    app.get('*', async (req, res) => {
      const page = path.resolve(distPath, '.' + req.path, 'index.html');
      if (page.startsWith(distPath + path.sep)) {
        try {
          await access(page);
          res.sendFile(page);
          return;
        } catch { /* Unknown routes use the SPA fallback. */ }
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
