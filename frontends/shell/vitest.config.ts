// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// The notice test files that start cargo run one after another (a project with fileParallelism off, one
// worker), so they do not wait on cargo's package-cache lock for each other; every other file runs as before.
// Form: the-notice-tests-ask-cargo-once-and-run-one-after-another.
const cargoNoticeTests = [
  "src/notices/duckdbAmalgamation.test.ts",
  "src/notices/noticeByteIdentity.test.ts",
  "src/notices/noticeDeterminism.test.ts",
  "src/notices/portedNotices.test.ts",
  "src/notices/spdxTokenisation.test.ts",
];

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    projects: [
      {
        extends: true,
        test: {
          name: "notices-cargo",
          include: cargoNoticeTests,
          fileParallelism: false,
        },
      },
      {
        extends: true,
        test: {
          name: "rest",
          include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
          exclude: [...cargoNoticeTests, "**/node_modules/**"],
        },
      },
    ],
  },
});
