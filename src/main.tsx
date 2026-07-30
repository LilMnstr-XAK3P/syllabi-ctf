import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "./app/App";
import { ErrorBoundary } from "./app/error-boundary";
import { PilotProvider } from "./app/pilot-context";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <PilotProvider>
          <App />
        </PilotProvider>
      </HashRouter>
    </ErrorBoundary>
  </StrictMode>,
);
