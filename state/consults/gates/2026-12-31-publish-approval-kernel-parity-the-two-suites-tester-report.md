PULL REQUEST 530, THE TWO SUITES at e8ce69bc7: publish.mjs passed; colour.mjs passed; one run each; window stayed yes twice.

REPORT PATH: state/consults/gates/2026-12-31-publish-approval-kernel-parity-the-two-suites-tester-report.md

**First attempt**
The first build stopped at the type check because the installed packages were older than the lockfile (`fast-check` missing). The custodian then installed them from the lockfile. No suite had run before these runs.

**Head and tree**
e8ce69bc7dd019e1fe0aaa14cada72e767ec7df0, clean before and after each hold.

**Build**
- Both `npm run build` and `cargo build` succeeded.
- The bundled database was not compiled again (no `Compiling libduckdb-sys` line, no new compiler line). Its build output was not rewritten during the suites either.
- The shell exe is dated 13:34:06Z after the suites, so publish's launch built it again. app.log is empty, so that rebuild's output was not seen.

**Holds** (UTC; machine and projects files as on record; floors held; both releases exit 0)
- Build: 13:22:41 to 13:30:06, exit 0.
- Suites: 13:30:21 to 13:35:39, exit 0.

**publish.mjs**
13:30:23 to 13:34:30, exit 0. Step lines:
```
[OPEN] PASS (1031ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
[APPROVED'] PASS (4189ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/twin3-1224/target/e2e-publish-out/approved-1798724061714-618285/bundle", no credential needle)
[TAKEN'] PASS (49ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
[CHANGED'] PASS (378ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\twin3-1224\target\e2e-publish-out\changed-1798724065952-193333; audit pair intent+outcome refused, ApprovalRefused, shell-picker
[FILTERED'] PASS (3967ms): filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
```

**colour.mjs**
13:34:36 to 13:35:30, exit 0. Step lines:
```
[PB-E1] PASS (29710ms): coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
[PB-E5] PASS (73ms): the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
[PB-E2] PASS (4359ms): bundle D:\wt-data\pk-build-1227\final\tmp\spatial-colour-bundle-gwl6RB\bundle; (i) the summary names zone; (ii) the section shows the summary's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
[PB-E3] PASS (2273ms): fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
[PB-E4] PASS (3971ms): 9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
```

**The published columns line**
The suite did not print it, and it is not in the console ledger. PB-E2 (i) passed. By the source, (i) asserts that the summary's `published_columns` equals `Columns published: id, the geometry, and zone.`

**Fixture, logs and windows**
- Fixture sha256 `92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46`, the same before and after (the "before" value was read ahead of the first build).
- app.log was 0 bytes after both suites, so nothing can be said of panic lines.
- Neither output has a "closed" error. After publish the app still ran and port 9223 answered 200. colour ended its own app in PB-E4, as designed.

**Left running**
- After publish: the app and 18 other processes of my launch (cmd, node, cargo, conhost, WebView2, esbuild). devlaunch.ps1 counted 4 dev launch processes. I stopped the tree by the id of the suite node's child (57244), and the app was then free.
- After colour: nothing; no shell process, no port answer, 0 dev launch processes.
- Now: nothing of mine runs.

**Kept**
- Copies are in D:/wt-data/pk-build-1227/final/logs/publish and .../logs/colour: outputs, app.log, verify reports, the publish bundle listing, and the colour console ledger.
- colour removed its own bundle and store folders, so there is no listing of its bundle.
- publish's bundles remain in D:/wt/twin3-1224/target/e2e-publish-out (ignored by git), and its store remains in final/tmp.

**Departures**
- In the first attempt, a setup command of mine ran `sha256sum` on an unset variable and waited on standard input. `kill` did not end it, so I ended it with `taskkill` by its own id, after checking that id was `sha256sum.exe`.
- No other departure.

**Report additions**
- Model observed: claude-sonnet-5-6. No model override. No context handoff.
- Interface: the suites drive the real app. The export goes through the dev-only destination seam, so the native Save picker is not exercised.
- Result claims: they point to the copied logs above. I wrote no results file and made no measurement.
- Assertions: every listed step reached its own and printed PASS.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
