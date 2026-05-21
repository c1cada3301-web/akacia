import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppConfig } from "@vkontakte/vkui";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppConfig appearance="light">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppConfig>
  </StrictMode>,
);
