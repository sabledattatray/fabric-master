import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initializeClientI18n } from "./i18n-client";
import { parseLocalizedPath } from "./lib/localization";

// React owns metadata after mounting; retain prerendered metadata when JS is disabled.
async function startApplication() {
  const language = parseLocalizedPath(window.location.pathname).language;
  const translationInstance = await initializeClientI18n(language);
  document
    .querySelectorAll("[data-app-seo]")
    .forEach((element) => element.remove());
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App translationInstance={translationInstance} />
    </StrictMode>,
  );
}

void startApplication();
