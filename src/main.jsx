import React from "react";
import { createRoot } from "react-dom/client";
// Global styles must load BEFORE components so component CSS can override them.
import "./styles/tokens.css";
import "./styles/base.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
