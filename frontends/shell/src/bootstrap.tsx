// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import OriginMismatchState from "./OriginMismatchState";
import { wireOriginSelfCheck } from "./diagnostics/originSelfCheck";
import "./look.css";
import "./styles.css";

/**
 * Loaded only via `main.tsx`'s dynamic `import()`, after the global error handlers and watchdog
 * are already installed (ADR-010 rule 7). Nothing here may be imported statically from `main.tsx`.
 */
export function mount(): void {
  const root = document.getElementById("root");
  if (!root) {
    throw new Error("no #root element to mount into");
  }
  // ADR-020 Amendment 1 (rewritten): wired here, alongside `<App />`, rather than inside `App`
  // itself -- the origin self-check's mismatch state is prior to, and independent of, any dataset
  // admission `App` owns (`originSelfCheck.ts`'s own doc comment).
  void wireOriginSelfCheck();
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <OriginMismatchState />
      <App />
    </React.StrictMode>
  );
}
