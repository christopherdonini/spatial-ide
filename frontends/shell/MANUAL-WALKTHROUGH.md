# Manual operator walkthrough — `frontends/shell` cut 1

Covers exactly the two items on `NEXT-CUT.md`'s acceptance list that need an actual click-through
of the running desktop app: the happy path (picker → admission → canvas → pan/zoom/hover) and a
refusing file's typed refusal (no CRS; missing identity). Every other acceptance-list item is
verified programmatically — see the tester's report folded into this cut's design-note commit.

**Evidence class: operator-verified against this scripted walkthrough** — a human performing these
exact numbered steps by hand and recording the result, **not automated by this document itself**
(see the 2026-08-12 update below: most of the same ground is now *separately* automated by
`e2e/regression.mjs`, a distinct **E2E-verified** evidence class, not a replacement for this one). A
run of this document is recorded as: date, who ran it, pass/fail per numbered step, and any
deviation verbatim. That is a different, weaker evidence class than an assertion in a test suite,
and this file exists so the gap between the two is a named, comparable thing rather than an
unstated one.

## Why this is a script, not automation

Standing up desktop UI automation for this app (`tauri-driver` + a WebDriver client, the standard
approach for a Tauri app) is **deferred**, not attempted:

- **The file picker cannot be automated this way regardless.** `binding_pick_file`
  (`frontends/shell/src-tauri/src/commands.rs`) opens a native OS common dialog outside the
  WebView2 DOM entirely. WebDriver only reaches page content; it cannot click a button in that
  dialog. Reaching the picker step at all would need OS-level UI automation (Win32 UI Automation,
  or similar), a materially larger and more fragile undertaking than `tauri-driver` itself, and a
  different automation surface from the one that would cover the canvas/admission/pan/zoom/hover
  steps.
- **It is a new dependency and a download** (`tauri-driver`, plus a WebView2-matched
  `msedgedriver.exe`), unscoped in `NEXT-CUT.md`.
- **It earns its cost once shell E2E regressions are a real, recurring risk** — i.e. once the
  shell has enough surface and enough churn that a human re-running this script every cut is the
  more expensive path. That is not true yet: this is the shell's first cut.

When that changes, the WebDriver half (canvas, admission, pan/zoom, hover — everything inside the
DOM) is worth building; the native-picker half stays a structural limitation no Tauri e2e setup
resolves, and the picker step here would still need either a manual click or an OS-level automation
tool.

**2026-08-12 update: this deferral is superseded, not retracted.** A human-approved
`playwright-core`-over-CDP harness now exists (`frontends/shell/e2e/README.md`) — it drives the
app's own dev-mode WebView2 through the Chrome DevTools Protocol, not `tauri-driver`/WebDriver, and
was scoped and approved on those terms rather than the WebDriver path this section argued against.
Every DOM- and canvas-assertable step below is now **also** encoded as `e2e/regression.mjs`, the
**E2E-verified** class (`e2e/README.md`'s own evidence-class paragraph): driven through real IPC
and a real render loop, via the same `window.__SPATIAL_E2E__.openPath` in-page hook this document's
own reasoning above already named as the one structural gap (no driver reaches the native dialog).
What stays **operator-verified only**, unchanged by this: the native file-picker step (A2 — no CDP
driver reaches WebView2's own dialog chrome, the same limitation this section describes) and every
look-and-feel judgment call in Part A (smoothness, no visible jump/tearing/ghosting/jitter in
A4–A9; A10's exit-without-crash claim). The operator walkthrough below remains the acceptance
instrument for those; the table after the intro maps exactly which numbered steps below the script
covers and what it deliberately leaves for a human to still judge.

## What `e2e/regression.mjs` covers

Short-form cross-reference, not a duplicate of either document: each automated step ID is the exact
one `e2e/regression.mjs`'s own summary table prints. "Does not cover" only lists what that same
numbered walkthrough step *claims* that the script cannot assert — not everything a script could
never know.

**Status as of 2026-08-13: GREEN** — confirmed by a real run of the exact committed tree
(`e2e/out/regression-render-trace-1786583532688.json`, 2026-08-13: all 12 steps PASS). The
2026-08-12 RED status this replaces was diagnosed, not merely observed: `DECISIONS-PENDING.md`
entry 0 found the *fixture itself* — not the shell — carrying a true ring-vertex total over the
declared `MAX_RESIDENT_VERTICES` ceiling by construction: the `avg_vertices: 24` spec the happy-path
fixture originally carried has a true total of **2,508,699 vertices, 25.4% over the 2,000,000
ceiling** (client-decoded and writer-side counts agree bit-identically — there is no separate metric
to reconcile), so the happy path tripped a designed ceiling refusal on every first load instead of
demonstrating a clean one. (A different, smaller number — 2,012,436 — was misread at the time as
this fixture's true total; the run ledger cited above resolved it as a truncated partial sum a
since-cancelled stream carried at the shell's own refusal moment, 1,961,249 already resident +
51,187 attempted, never a file total.) Resolved 2026-08-13 by the human's option (a), entry 0: the
happy-path fixture is regenerated under the ceiling (`avg_vertices: 18`, true total 1,885,130 —
114,870 vertices / 5.7% of headroom below the ceiling, not the ~25% a casual reading of the old
`avg_vertices: 24` spec's shortfall might suggest — still the same `features: 100_000` figure
docs/07 and this suite both name, no change to any `A3'` assertion), and the ceiling refusal itself
gets its own deliberate acceptance step (`OVERCEIL'`, Part D below) against a new, purpose-built
over-ceiling fixture (true total 2,508,699, the same spec the happy path used to carry; its own
refusal lands at 78,191 of 100,000 features, 78.19%), instead of the happy path accidentally
exercising it. "Covers" below names what each step *asserts when it passes*.

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `A1'` | A1 | DOM: window title/header read "Spatial IDE"; "Open GeoParquet…" button present | that a window actually opens (this asserts page content, not window chrome) |
| `A3'` | A3 | `openPath` admits; `DescribeSummary` DOM contains these five expected substrings (CRS identifier, geometry encoding, identity source, row count, license fallback) — not a full-text verbatim match of the whole summary; no refusal panel present afterward | the transient "Opening…" button label; the picker itself (A2, not attempted — see above); any summary text outside the five asserted substrings |
| `A4'` | A4 | canvas non-blank (overall + 3×3 grid-cell sampling) after settle; "Zoom to layer" button present | whether the render *looks* like "a field of parcels" — any visual/aesthetic judgment |
| `A5'`/`A6'` | A5, A6 | after one pan and one zoom-in-then-out: no `.canvas-refusal`, no `ErrorBanner`, a fresh `[render-trace]` view-state/viewport_query entry, pixels still non-blank | smoothness; absence of visible jump, tearing, ghosting, or coordinate jitter (A5/A6's own qualitative claims); A6 itself asks for zooming "several times... including at least one large jump" — the script does exactly one zoom-in-then-out, not a repeated or large-jump gesture |
| `A7'` | A7 | pan far, click "Zoom to layer", pixels non-blank again after the re-fit settles | that the resulting fit is *the same fit A4 produced* — only non-blank pixels are asserted, not that the two fits match |
| `A8'` | A8 | a rapid ≥15-gesture burst produces no `.canvas-refusal`/`ErrorBanner` and no `too_many_pending_streams` text anywhere in the run | "never freezes or becomes unresponsive" — a responsiveness/latency claim, not measured here |
| `A9'` | A9 | a `.hover-readout` matching `id <number>` appears over a feature (located from real pixel data, not a guessed coordinate) and disappears over empty space | the `@ (x.xxx, y.xxx)` coordinate suffix's formatting; that the id changes between two specific, different polygons |
| `B2'`/`B3'` | B2, B3 | `openPath` refuses with `engine.crs_undeclared`; the panel shows that code and the verbatim message, no button inside the refusal block, `.crs-assertion-form` is present, and `.describe-summary` is absent from the Layers region (the "no new summary" half of B2's own claim, re-aimed by milestone 1: the previous dataset's summary stands in the Inspector's Source section). **Fact that changed (re-aim, `engine/ADMISSION-PREREGISTRATION.md` §4):** `no-crs-refused.parquet` now writes an explicit `"crs": null` (F-3, §2b R-C3, unchanged refusal) rather than an absent `crs` key — since Brief A's P1/P2 an absent key admits under GeoParquet's own OGC:CRS84 default and, in this fixture's metre-domain coordinates, would instead refuse `engine.format_default_contradicted` (F-2), not this code; see `ABSENTCRS'` below for that file | "no canvas change" (B2's other half) — that a canvas already showing a previously-admitted dataset is left pixel-for-pixel untouched by this refusal is not asserted |
| `ABSENTCRS'` | — (no Part B step; the absent-key refusal's own operator row is queued, not sequenced by this piece — rule 11, operator rows are the human's to sequence) | `openPath` refuses `absent-crs-contradicted.parquet` (F-2, §4) with `engine.format_default_contradicted` and its verbatim message; the panel shows that code and message, no button inside the refusal block, and `.describe-summary` is absent from the Layers region; `.crs-assertion-form` is present and `.identity-declaration-form` is absent; then, by DOM clicks on the real form, the catalog entry labelled `EPSG:2056` is picked and `button[type=submit]` is clicked, the refusal panel and the form are gone, the summary's `CRS` row begins `EPSG:2056 — caller-asserted by ` and its `CRS provenance` row equals `crs:asserted, axis:declared`; then the step waits for the map to settle and reports the result as `settled=`, without asserting it | the form's look and wording, and the full-definition view, which Part X (X1 to X3) carries; that an asserted northing-first CRS opens (it is refused as `engine.axis_order_unsupported`, `KNOWN-LIMITATIONS.md` item 2); that the assertion persists after a reopen (Part X, X3); that the map settles after the admission (reported, not asserted) |
| `C2'`/`C3'` | C2, C3 | (a) `no-id-column.parquet` opens on the session tier: no refusal panel; the summary's **Identity** line and its **Session identity** row (the engine's statement) read as C2 says; (b) `string-id-refused.parquet` refuses `engine.identity_unusable` with the type message, the identity declaration form present and `parcel_key` among its candidates (the refusal I4 walks) | C3's own judgment: that the Session identity row reads as a clear statement |
| `OVERCEIL'` | D1, D2, D3 | `openPath` admits the over-ceiling fixture (`{kind:"admitted"}`, not a refusal — D1); after settle, both `.canvas-refusal` and `.residency-status` are present, the latter matching the exact `<N> of 100000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)` pattern, and pixels are non-blank (D2); clicking the banner's Dismiss removes `.canvas-refusal` but leaves `.residency-status` present with unchanged text (D3, rider 1's core claim) | that "most parcels render" is actually ~97.5% or any other specific proportion — only "pixels non-blank, >2%" and the status line's own reported count are checked, not a match against a human-observed percentage; look-and-feel (does the red banner *look* alarming, does the status line read as legible/persistent to a human) |
| `REOPEN'` | the "works from any state" claim in this doc's own prose (not a numbered step); also D4's re-render/status-clear half | reopening the happy-path fixture (run immediately after `OVERCEIL'`, so from an *already-admitted*, ceiling-degraded state, not a refused one) admits, `.residency-status` is absent immediately (a dataset change clears it — D4, entry 0 rider 1, asserted before `.canvas-refusal` is even checked), no stale refusal banner is present, and the canvas is non-blank after settle | reopening from *idle* (never having admitted anything) or immediately after a *refused* state (B2'/C2' leave AdmissionPanel refused, but `OVERCEIL'` now runs — and re-admits — in between) — the other two states the prose claims but this step's current position in the run does not exercise directly |
| `NET'` | — (informational, not a walkthrough claim) | whether any `>=400` HTTP response was observed during the run | — this row exists only because `regression.mjs`'s own summary table prints a `NET'` row; it names no walkthrough step and asserts nothing that fails the run |

**Dated note, 2026-11-05 — this table and the script.** The rows above are kept as written. `e2e/regression.mjs` now also runs `K6`, `K7`, `CURSOR'`, `FIND'`, `MP'`, `PT'` and `LN'`, which have no row here; and `OVERCEIL'` and `REOPEN'` no longer run in it — they run in `e2e/refusal-contract-baseline.mjs` (`npm run e2e:refusal-contract-baseline`), which pins the baseline arm before them.

A10 (close the window; no crash, no hang) has no automated counterpart at all — a CDP-attached
session has no way to assert "the window closed cleanly" about the very connection it is using to
assert anything else.

## What `e2e/filter-panel.mjs` covers

A separate suite (`npm run e2e:filter-panel`, `frontends/shell/e2e/filter-panel.mjs`, filter-panel
cut P5) drives Part E's own filter-panel DOM directly — a sibling to `regression.mjs` above, not
folded into it. Same cross-reference convention: "Does not cover" lists only what the numbered Part
E step *claims* that the script cannot assert.

**Status as of the 2026-08-15 Part E E5 design-revision fresh run: GREEN** — `6/6 PASS (OPEN, PANEL',
PANELREFUSE', CLEAR', SLOW'/CANCEL', FIND')`, ledger
`frontends/shell/e2e/out/filter-panel-render-trace-1786808100036.json`. `SLOW'`/`CANCEL'` is one
combined automated step (`runStep("SLOW'/CANCEL'", ...)` in the script itself) covering both the
liveness/Cancel-appears half and the Cancel-actually-stops half in a single pass over the same
issued stream handle — not two independently run steps. `FIND'` (added this pass) is the operator's
own E5 finding permanently encoded: on a fresh open, applying the same late-matching predicate and
letting the scan run to genuine completion lands the camera on the matches (`99` rows, `1.41%`
non-background pixels observed, floor set at `0.5%`) rather than a blank canvas.

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `PANEL'` | E2 | typing `zone = 'residential'` into the real `input.filter-predicate` and clicking the real `button.filter-apply`; the filtered non-background pixel fraction is measurably lower than the unfiltered fraction (a pixel-fraction margin, not a visual read); `.filter-active` shows the applied predicate verbatim | whether the resulting scatter of polygons *looks* like a plausible "about a fifth of the shapes, not a patch removed" to a human — a look-and-feel judgment E2 itself asks for |
| `PANELREFUSE'` | E3 | typing the unknown-column predicate and clicking Apply surfaces `.filter-refusal` with the exact code `skp.filter_unknown_column` and the exact verbatim message; the canvas fraction after the refusal stays within 2 percentage points of `PANEL'`'s own filtered fraction (confirms the typo-blanks-canvas recovery re-issue actually happened, not just that *some* fraction rendered) | refusal readability in the height-capped, scrolling `.filter-refusal` region (`max-height: 12rem; overflow-y: auto`, should-fix 4) — a look-and-feel judgment only the operator makes, in a short/cramped window |
| `CLEAR'` | E4 | clicking the real `button.filter-clear` restores the unfiltered pixel fraction to within margin of the original and removes `.filter-refusal`/`.filter-active` from the DOM | nothing beyond the pixel-fraction/DOM-presence checks — no look-and-feel gap named for this step |
| `SLOW'`/`CANCEL'` | E5, E6, E7 | the OVERCEIL' pattern's `.residency-status` text on the slow fixture's own unfiltered first look, matched by regex (not a fixed `<N>`); that `button.filter-cancel` and the literal `.scan-liveness` text `"Filtering — scanning, no matching rows yet"` both appear while GENUINELY ZERO `[render-trace] batch` lines exist yet for the issued stream handle — the acceptance condition itself, asserted literally; that clicking Cancel produces `.scan-incomplete` reading `"Filtered view incomplete — scan cancelled at 0 rows"` with zero further batch lines for that handle across a bounded settle window | whether the liveness indicator *reads as* "working, not hung" to a human (E5's own qualitative claim); whether Cancel *feels* responsive/immediate (E6 — ADR-018 forbids the script from making any timing claim here, so there is nothing in that direction for it to assert); the legibility of the persistent `.scan-incomplete` text to a human eye over continued observation (E7's own look-and-feel half, beyond the exact-string match the script already performs) |
| `FIND'` | E5's point (3) | the operator's exact 2026-08-15 Part E, E5 finding, permanently encoded, on a FRESH open (not chained off `SLOW'/CANCEL'`'s own cancelled-scan state): applying the SAME late-matching predicate via the real panel DOM, letting the scan run to genuine completion (liveness/Cancel both gone, no `.scan-incomplete`), then asserting the canvas is NOT blank — non-background pixels clearly above a calibrated floor, i.e. that the camera actually landed on the matching features rather than staying wherever the unfiltered look left it | whether the camera visually looks "centered/well-framed" on the matches to a human eye (a look-and-feel judgment only an operator makes); `Zoom to layer` re-fitting to the filtered results specifically (E5 point (3)'s second half) — no automated step clicks it while a filter is active |

**Dated note, 2026-11-05.** The status paragraph above is the record of the 2026-08-15 run, and the rows are kept as written. `e2e/filter-panel.mjs` now runs `OPEN`, `PANEL'`, `PANELREFUSE'`, `CLEAR'` and `FIND'`; `SLOW'`/`CANCEL'` runs in `e2e/refusal-contract-baseline.mjs` (`npm run e2e:refusal-contract-baseline`), on the baseline arm it pins first.

## Prerequisites

- Build/run from `frontends/shell`: `npm run tauri dev` (runs the Vite dev server via
  `beforeDevCommand`, compiles `src-tauri`, and opens the app window). The dev server binds
  `localhost:5180`, not Tauri's default 1420 — 1420 falls inside this machine's Windows
  excluded-port range (1335-1434), the same finding the ADR-003 spike recorded. Nothing to do
  here; named in case a bind failure ever needs explaining.
- A row that opens over a filter or a style that is not saved in a project meets the app's question and answers **Open anyway** (AC6, AC7 and M7 at least).
- The four fixture files below, generated by `kernel/tests/manual_walkthrough_fixtures.rs`
  (`cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture`
  regenerates them from the committed generator if they are missing — nothing about the fixture
  *files* is committed, only the code that writes them, matching every other fixture in this repo).

| Fixture | Path | Purpose |
|---|---|---|
| 100k happy path | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet` | Part A — the ordinary admitted case, no refusal anywhere; regenerated 2026-08-13 (`avg_vertices: 18`, entry 0 option (a)) to stay under `MAX_RESIDENT_VERTICES` — same `features: 100_000` |
| No CRS | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\no-crs-refused.parquet` | Part B — `engine.crs_undeclared` |
| No id column | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\no-id-column.parquet` | Part C — opens on the session tier (R-I3); formerly `missing-identity-refused.parquet`, bytes unchanged |
| Over-ceiling (deliberate) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\over-ceiling-refused.parquet` | Part D — a valid, admitting file whose true vertex total is deliberately kept over `MAX_RESIDENT_VERTICES` (entry 0 option (a), rider 1): the same `features: 100_000, avg_vertices: 24` spec the happy path used to carry, regenerated by `generate_the_over_ceiling_refusing_fixture` (same regeneration command as the row above) |

All four open the same running app instance in sequence — no relaunch needed between parts;
clicking **Open GeoParquet…** again works from any state (idle, refused, or already admitted).

---

## Part A — happy path (100k fixture)

| # | Step | Expected outcome |
|---|---|---|
| A1 | Launch the app (`npm run tauri dev`). | A window titled "Spatial IDE" opens with an "Open GeoParquet…" button in the Layers region and no dataset on the map yet. |
| A2 | Click **Open GeoParquet…**. | The native file-open dialog appears, filtered to `*.parquet` (filter label "GeoParquet"). |
| A3 | Select `100k-happy-path.parquet` and confirm. | The button briefly reads "Opening…", then a summary list appears in the Inspector's Source section (Layer tab): **CRS** `EPSG:2056 — file, axis order easting,northing`; **[P6 placeholder] Geometry (encoding chosen by the engine)** `geometry (geoarrow.polygon)`; **[P6 placeholder] Geometry types declared by the file** (the file's own declaration); **Identity** `file:id — verified-at-open-full-file`; **Row count** `100000 (identity-uniqueness-scan-full-file)`; **Extent** the static "not established at open…" text; **Schema** column count; **License** "not declared"; **CRS provenance**. No refusal panel appears. |
| A4 | Observe the map region. | A canvas fills the map region. Within a few seconds, translucent blue-ish polygons (a cadastral-parcel-like field of irregular shapes, some with holes) render, and the view **fits itself to the extent of the arriving data** — a field of parcels filling a good portion of the canvas, not a single speck at a fixed zoom. A **"Zoom to layer"** button appears on the dataset's row in the Layers region. You should not have to hunt for the data. |
| A5 | Click-and-drag on the canvas. | The view pans smoothly; polygons track the drag with no visible jump, tearing, or stale ghosting. |
| A6 | Scroll to zoom in and out several times, including at least one large jump (e.g. scroll far in, then far back out). | The view zooms smoothly around the cursor. Polygons stay sharp — no visible coordinate jitter or drift at high zoom (this is `OffsetFrame`'s recentering; you should not be able to see it happen, only that precision holds). |
| A7 | Pan far away from the data (drag until the canvas is empty), then click **Zoom to layer**. | The camera jumps back to fit the layer's known extent: the union of everything the map has held since the open (KNOWN-LIMITATIONS item 61). That includes the tiles the open's own fill loaded and anything loaded while you panned, so it can frame more than A4's fit. |
| A7a | Scroll out until the field of parcels is about a tenth of the canvas wide. Drag left by about a third of the canvas width, 5 times; then drag right 5 times by about the same amount. | The parcels come back to about where they started, give or take the difference between your drags. They do not stay away, and Zoom to layer is not needed to find them. |
| A8 | Pan/zoom repeatedly and rapidly for several seconds (simulating impatient use). | No error banner appears (see `ErrorBanner`/global handlers — a red banner fixed to the top would mean an unhandled error or rejection fired; in particular, no `skp.too_many_pending_streams` refusal). The app keeps responding to input throughout — never freezes or becomes unresponsive. Fresh data for wherever you land may take a brief moment (well under a second) to arrive after motion stops — pan/zoom queries are now debounced to settle rather than issued continuously mid-drag, so this pause is expected, not a hang. |
| A9 | Hover the mouse over a rendered polygon, then over empty space, then over another polygon. | A small dark readout box appears at the bottom-left reading `id <number>` (and often `@ (x.xxx, y.xxx)`) while over a feature, and disappears over empty space. The id changes when you move to a different polygon. |
| A10 | Close the app window. | No crash dialog, no hang on exit. |

**If anything deviates** (an error banner appears, the canvas never renders, pan/zoom is inert,
hover never populates, the app hangs or crashes): stop, record the exact step and what you saw
(screenshot if practical), and report it — do not continue to Parts B/C assuming it was unrelated.

## Part B — refusing file: no CRS

| # | Step | Expected outcome |
|---|---|---|
| B1 | Click **Open GeoParquet…** again (canvas from Part A may still be visible; that's fine). | File dialog appears. |
| B2 | Select `no-crs-refused.parquet` and confirm. | No new summary, no canvas change (a dataset already on the map keeps its summary in the Inspector's Source section). A red-bordered refusal panel appears instead in the Layers region, showing the code `engine.crs_undeclared` and the message **"refused: the file declares no CRS and none was asserted by the caller (no \`geo\` metadata CRS on the primary geometry column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)"** (verbatim). **Fact that changed (re-aim):** this fixture's `geo` metadata now carries an explicit `"crs": null` — GeoParquet's own "no CRS" declaration (`engine/ADMISSION-PREREGISTRATION.md` §4 row F-3) — rather than an absent `crs` key; since Brief A's P1/P2 an absent key is no longer refused this way: it admits under GeoParquet's own OGC:CRS84 format default, and only refuses (`engine.format_default_contradicted`, §4 row F-2) if the file's own coordinates contradict that default. The absent-key operator row for that shape is queued — not sequenced by this piece (rule 11); see `ABSENTCRS'` in the `e2e/regression.mjs` coverage table above, which exercises it E2E-only for now. |
| B3 | Read the panel fully. | No remediation note appears below the message; the CRS assertion form appears below the refusal panel instead (Part I's I1 describes it). The refusal block itself has no button and no dismiss control — it is replaced, not closed, the next time you pick a file. |

## Part C — file with no id column: opens on the session tier

| # | Step | Expected outcome |
|---|---|---|
| C1 | Click **Open GeoParquet…**. | File dialog appears. |
| C2 | Select `no-id-column.parquet` and confirm. | No refusal panel. The summary appears in the Inspector's Source section, and the features draw. Its **Identity** line reads `session-ordinal:file_row_number — by-construction-within-generation`. Below it, a **Session identity** row reads, verbatim: *"this dataset has no admissible identity column, so features are identified for this session only, by their position in the file. The identity does not survive this open, a reopen, or a change to the source, and it is never saved or published. Declare an identity column to get an identity that does."* **Fact that changed:** this file, formerly `missing-identity-refused.parquet`, was refused before the session tier (ADR-016 Amendment 1, R-I3). |
| C3 | Read the summary fully. | No identity declaration form appears: the app does not yet offer a way to declare an identity column for a file that opened this way (`KNOWN-LIMITATIONS.md` item 3). **Judge:** does the Session identity row read as a clear statement that these features are identified for this session only? |

## Part D — deliberate ceiling refusal (over-ceiling fixture)

Entry 0's rider 1 (`DECISIONS-PENDING.md`, the human's 2026-08-13 option-(a) decision): the declared
`MAX_RESIDENT_VERTICES` ceiling is designed behavior (`limits.ts`: refuse, never silently evict or
tile), and deserves its own deliberate acceptance step — this fixture's true vertex total is kept
over the ceiling on purpose, unlike the happy-path fixture above.

**[CORRECTED 2026-09-07 — RELEASE-0.1 item 7, DECISIONS-PENDING entry 52 = (a): the default
residency arm flipped to `"candidate"`.** Under candidate, an over-ceiling view is never an
error-shaped refusal at all — no red banner, no Dismiss button; `WorkingCanvas.tsx`'s own doc comment
(`pushTileBatch`) states "the candidate arm never refuses a batch (item B)". This Part's own subject —
the ceiling-refusal banner and rider 1's "Dismiss hides the banner, never the status indicator"
acceptance point — is now a **baseline-arm-only** mechanic, reachable only through the dev-only arm
switch, the same DevTools `window.__SPATIAL_E2E__.setResidencyArm(...)` pattern Part K's own "Honest
note — reaching the candidate arm has no shipped UI control" already documents in the OTHER direction
(Part K sets `"candidate"`; the step below sets `"baseline"` instead — that note now
reads backwards: reaching the ORDINARY, shipped experience needs no console action any more; reaching
THIS Part's baseline banner does). The steps below are corrected in place, each prerequisite of a
console action stated before its own row's original text, kept unchanged beneath it. An ordinary
operator, with no DevTools, no longer sees any of this Part on this fixture at all — see Part K
(K1–K3) for what the shipped default now shows on an over-budget view, and this piece's own
`RELEASE-0.1.md` for the KNOWN-LIMITATIONS text naming the declared partial view as the v0.1
limitation.]**

| # | Step | Expected outcome |
|---|---|---|
| D0 (new) | **[CORRECTED 2026-09-07.] Before D1: open DevTools (WebView2) and run `await window.__SPATIAL_E2E__.setResidencyArm("baseline")`; confirm it resolves `{ok:true}`.** | This is the only step this Part adds; D1–D4 below are otherwise the original script, unedited, now describing the baseline arm's own reachable-only-in-dev behavior. |
| D1 | Click **Open GeoParquet…** and select `over-ceiling-refused.parquet`. | The button briefly reads "Opening…", then a summary appears exactly as A3 does — this file is valid and admits normally, including row count `100000 (...)`. No refusal panel appears at this stage: the refusal below is render-side, not admission-side. |
| D2 | Observe the map region, the attention strip above it and the status bar. | Most parcels render (delivery streams in and renders for a while before the ceiling trips partway through). A red-bordered refusal banner appears in the attention strip, naming the stream that carried the ceiling-breaching batch, cancelled — **and** a persistent status line also appears in the status bar, reading `<N> of 100000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)`, where `<N>` is however many features were actually resident at the moment of refusal. |
| D3 | Click **Dismiss** on the red banner in the attention strip. | The banner disappears. **The status line in the status bar remains, unchanged.** This is the acceptance point rider 1 exists for: an incomplete-render state must stay visible for as long as it actually holds, independent of whether the operator has acknowledged the one-time banner event — dismissing the banner is not the same act as the render becoming complete. |
| D4 | Click **Open GeoParquet…** again and select `100k-happy-path.parquet`. | The canvas re-renders fully (this fixture is under the ceiling by construction, entry 0 option (a)) and the status line disappears — a dataset change clears it unconditionally (`nextResidencyStatus`'s `"dataset-changed"` transition), the same as any other reopen. **[CORRECTED 2026-09-07 — a fresh reload (Ctrl+R) before continuing to a later Part is recommended, not required: the baseline pin from D0 otherwise carries forward into whatever dataset is opened next, the same "refused while a dataset is open" constraint named in `residencyArm.ts`'s own doc comment (a plain reopen, as this step does, does not by itself clear the pin — only a full window reload re-initializes it to the shipped `"candidate"` default). Part K's own K2 already instructs a reload before its own arm work for the same reason.]** |

**If anything deviates:** stop, record the exact step, and report it, same as Parts A–C.

---

## Part E — the filter panel (filter-panel cut)

ADR-021's binding acceptance condition: before any user-facing filter UI ships, the panel must
present liveness and a working cancel affordance during zero-batch filtered scans. This part is
that acceptance instrument's operator half — `e2e/filter-panel.mjs` above covers the DOM-assertable
half of the same ground; the coverage table names exactly where the two halves overlap and where
this operator pass is the only evidence.

Two new fixtures, opened in the same running app instance as Parts A–D — no relaunch needed:

| Fixture | Path | Purpose |
|---|---|---|
| Filter-zoned | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\filter-zoned.parquet` | E1–E4, E8 — 2,000 features, a nullable `zone` text column with four declared values plus NULL, scattered by a per-feature hash (not clustered in one region); `zone = 'residential'` admits some rows and excludes others, by construction. Regenerate: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture` |
| Slow filter scan | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\slow-filter-scan.parquet` | E5–E7 — 4,000,000 features, one single Parquet row group (`id` ascending with physical row order, unprunable by DuckDB's own row-group statistics), true vertex total deliberately kept over `MAX_RESIDENT_VERTICES` on its own unfiltered first look (same OVERCEIL' pattern as Part D's fixture), so that a late-matching predicate (`id > 3999900`) genuinely takes long enough, wall-clock, for zero-batch liveness/cancel to be observed rather than simulated. Regenerate: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_slow_filter_fixture -- --ignored --nocapture` |

| # | Step | Expected outcome |
|---|---|---|
| E1 | Click **Open GeoParquet…** (canvas from Part D may still be visible; that's fine) and select `filter-zoned.parquet`. | The button briefly reads "Opening…", then a summary appears exactly as A3 does (2000 features this time). No refusal panel. In the Inspector's Filter section (Layer tab), a new **filter panel** appears: an empty text input (placeholder `e.g. zone = 'residential'`), an **Apply** button, and a **Clear** button — no Cancel button, no liveness line, no refusal region yet. The canvas fits and renders `filter-zoned.parquet`'s own field of polygons (2,000 features — visibly sparser than the 100k happy-path fixture). |
| E2 | Type `zone = 'residential'` into the filter input and click **Apply** (or press Enter). | A line reading `Applied: zone = 'residential'` appears below the controls. The canvas visibly redraws to noticeably fewer polygons than E1 — the matching subset is scattered across the same extent (each feature's zone is assigned by a per-feature hash, not clustered in one region), so this should read as *the same field with roughly a fifth of the shapes*, not a patch removed from one corner. No refusal region, no liveness/Cancel (this fixture is small enough to resolve well within the anti-flicker delay). |
| E3 | Clear the input, type the typo `bogus_column_xyz = 1`, and click **Apply**. | A red-outlined refusal region appears below the controls, showing the code `skp.filter_unknown_column` and the message **"refused: `bogus_column_xyz` is not a column this dataset carries"** (verbatim). **Read it in a short window right after it appears** — this region is height-capped (`max-height: 12rem`, scrolls internally) rather than growing the panel, so judge whether the code, the message, and any field list stay reachable/readable in that capped space, not whether the panel can grow arbitrarily tall. The canvas is UNCHANGED from E2 — it still shows the `zone = 'residential'` filtered view, not blank and not reverted to unfiltered (the typo-blanks-canvas recovery re-issue). |
| E4 | Click **Clear**. | The input empties, the refusal region and the `Applied: …` line both disappear, and the canvas returns to the full unfiltered view — the same density as E1. |
| E4.5 (new) | **[CORRECTED 2026-09-07 — RELEASE-0.1 item 7, MUST-FIX 6 (reviewer gate): E5's own item (1) below quotes the baseline-arm-only ceiling-refusal banner as an expected, non-defect outcome. The default residency arm is now `"candidate"`, under which an over-ceiling view is never that error-shaped refusal at all (`WorkingCanvas.tsx`'s own doc comment: "the candidate arm never refuses a batch (item B)") — reaching E5's own item (1) as written needs an explicit baseline pin, added here as its own step, the same D0-style row Part D got.] Reload the app window (Ctrl+R) to return to idle (E4 left `filter-zoned.parquet` open, and `setResidencyArm` is refused while a dataset is open — the same "close it first" contract `residencyArm.ts` names). Open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("baseline")`; confirm it resolves `{ok:true}`.** | This is the only step this insertion adds; E5 below is otherwise the original script, unedited, now describing the baseline arm's own reachable-only-in-dev behavior for its own item (1). |
| E5 | Click **Open GeoParquet…** and select `slow-filter-scan.parquet`. Wait for the first (unfiltered) look to settle, then type `id > 3999900` into the filter input and click **Apply**. | Two things, in order, both expected and stated openly — neither is a defect to report: **(1)** the unfiltered first look overflows the declared ceiling **by construction** (this fixture's true vertex total is kept far over `MAX_RESIDENT_VERTICES` on purpose, the same as Part D's fixture) — expect the same red-bordered ceiling banner (in the attention strip) plus a persistent status line (in the status bar) reading `<N> of 4000000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)` (the automated suite's own runs against this exact fixture consistently read `163440 of 4000000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)`; your own `<N>` may land elsewhere, but the surrounding text must match exactly) **[CORRECTED 2026-09-07 — this item (1) is now reachable only because E4.5 pinned baseline immediately above; on an ordinary launch with no console action, the shipped candidate default shows the declared partial view instead (Part K's own K2), never this banner]**. **(2)** After Apply: a **Cancel** button appears immediately next to Apply/Clear, and shortly after, a liveness line reads the literal text **"Filtering — scanning, no matching rows yet"** — no percentage, no ETA, no "N of M" figure. The canvas itself does not change (the predicate matches only the last 100 of 4,000,000 physically-ascending ids, so nothing has matched yet). **Judge:** does this read as *working*, not *hung*? **(3)** Design note, not part of this script's own click-path (E6 below cancels the scan before it finishes): Apply now behaves exactly like opening a dataset — it issues an unrestricted look and resets the canvas's fit anchor for the new filter generation (2026-08-15 walkthrough Part E, E5 finding: the matches used to be unfindable, off the viewport the unfiltered look happened to leave the camera at, and Zoom to layer was inert for the same reason). So *if* a filtered scan is left to run to completion rather than cancelled, the camera automatically lands on the matching features once they arrive — the same one-shot fit a fresh dataset-open performs — and **Zoom to layer**, clicked while that filter is still active, re-fits to the filtered results specifically, not the whole dataset. `e2e/filter-panel.mjs`'s `FIND'` step encodes exactly this scenario end to end (fresh open, Apply, let the scan finish, assert the canvas is not blank) — note: `FIND'` itself runs on the shipped default now (RELEASE-0.1 item 7); it is `SLOW'/CANCEL'` (moved to `e2e/refusal-contract-baseline.mjs`) that owns item (1)'s own baseline-only assertion. |
| E6 | Click **Cancel**. | The canvas stops changing — no further polygons appear after the click. Judge only *that* it stopped, from your own observation; **do not** describe how fast or immediate the stop felt, and do not attach any duration or figure to it (ADR-018 — the shell itself cannot even measure the producer's own clock, so no such claim is available to make). If operating remotely (e.g. RustDesk), record the same degraded-channel caveat the 2026-08-14 Part A entry used for its own motion-quality judgments. |
| E7 | Read the status line that remains in the status bar after clicking Cancel. | A persistent status line reads the literal text **"Filtered view incomplete — scan cancelled at 0 rows"** (0 rows — the late predicate never matched anything before the cancel). It has no dismiss control and does not disappear on its own; judge whether it stays legible over a few seconds of continued observation. The Cancel button and the liveness line are both gone — the scan is no longer in flight. |
| E8 | Click **Open GeoParquet…** again and select `filter-zoned.parquet`. | The filter panel remounts for the new dataset: the predicate input is empty again, and the refusal region, the `Applied: …` line, and the `Filtered view incomplete…` status are all gone — none of it carries over from the slow fixture. The canvas shows `filter-zoned.parquet`'s own unfiltered view, the same as E1. |

**If anything deviates:** stop, record the exact step, and report it, same as Parts A–D.

---

## Part F — the style panel, and the hero round-trip (style-panel cut)

NEXT-CUT.md's own binding note 8: "the hero round-trip is: style in shell → copy the visible
document → `publish-bundle --style` → bundle viewer." Every earlier part shows the shell rendering
what it already knows; this part is the whole point of the cut — a style edited live in the shell,
carried to a bundle through Part G's rows (F7), and checked against a completely separate consumer
(`renderer/bundle-viewer`, the same TS resolver `renderer/style-ts/src/style.ts` powers on both
sides) that never talked to the shell at all.

Reuses `filter-zoned.parquet` (already listed in Part E's own fixtures table above — style v0 has
no filter/attribute dependency of its own, so no new fixture is needed).

| # | Step | Expected outcome |
|---|---|---|
| F1 | Click **Open GeoParquet…** (canvas from Part E may still be visible; that's fine) and select `filter-zoned.parquet`. In the Inspector, open the Style tab and click the collapsed **▸ Style** disclosure. | The summary/canvas admit exactly as Part E's E1 describes. The style disclosure expands (**▾ Style**) to reveal, in the Inspector's Style tab: a **Fill colour** colour swatch, a **Fill opacity** slider, an **Outline colour** swatch, an **Outline width** slider, a **"Reset to default"** button, and a read-only, monospace text block showing the current style document. Below those controls, outside the disclosure (so whether it is expanded or not), the Style tab also holds **Colour by** (a column chooser with an **Apply** button), a **One colour** button, a line of text and a legend (Part AC's AC3 to AC5). |
| F2 | Pick a distinctive **Fill colour** (something visually unlike the current blue-ish fill) and drag **Fill opacity** all the way to its maximum (1.0). | The canvas updates live — no admission dialog, no query, nothing round-trips through the kernel (a style edit is a re-render of already-resident data only). Judge: does the colour change land promptly with no flicker worth reporting? (Renders are rAF-coalesced — at most one GPU frame per animation tick — so an isolated repaint, not a visible flash or double-draw, is the expected result.) |
| F3 | Drag the **Fill opacity** slider continuously from one end to the other, watching the canvas the whole time. | The fill's transparency tracks the drag smoothly — judge only whether it *looks* smooth to you, in the moment; do not attach a duration, frame rate, or any other figure to what you saw (ADR-018 — the shell cannot measure its own paint timing here, so no such claim is available). If operating remotely (e.g. RustDesk), record the same degraded-channel caveat earlier motion-quality judgments in this document used. |
| F4 | Pick a distinctive **Outline colour**, then drag **Outline width** up from 0; once outlines are visibly present, drag it back down to exactly 0. | Once width is above 0, outlines appear around every polygon in that colour. Once width is back down at exactly 0, outlines disappear entirely — not merely thin, genuinely absent (`buildLayers.ts` never draws the outline layer at `outlineWidth === 0`). |
| F5 | Read the text block under **Reset to default**, above **Colour by**. | It is valid JSON: `{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#rrggbb"},"fill_opacity":{"literal":<0..1>},"outline_color":{"literal":"#rrggbb"},"outline_width":{"literal":<0..64>}}}`. Judge: does `fill_color.literal` match the swatch you picked in F2 (as a lowercase `#rrggbb`), does `fill_opacity.literal` read `1` (from F2), and do `outline_color.literal`/`outline_width.literal` match F4's own last-set values (width `0`, since F4 ends by dragging it back down)? This text IS the model — everything the four controls above it set is in this block, and so is a Colour by once it is applied. |
| F6 | Click **"Reset to default"**. | The controls and the canvas return to exactly today's original rendering (`fill_color` `#4285f4`, `fill_opacity` `0.7058823529411765` i.e. `180/255`, `outline_color` `#000000`, `outline_width` `0` — visible in the text block). This is a **fresh edit**, not an undo: there is no history to step back through, no "redo" available afterward, and nothing about the earlier F2–F4 edits is retained anywhere — clicking Reset a second time in a row simply re-applies the identical default state. |
| F7 | **The hero round-trip, through the shell.** Part G makes it: G1 sets a style as F2/F4 do, G2 to G5 publish it through **Export interactive map…** and the native Save picker, and G7 serves the bundle and compares it with that style. Run it there; this row has no command of its own. The command line cannot make this round-trip with the reference viewer's own build: a `publish-bundle.exe` publish with `--viewer` set to `renderer\bundle-viewer\dist` is refused by the redaction gate. That build's `NOTICE.txt` holds a credential match and a path match in its licence texts, and the command line takes no viewer build record, so the gate does not skip that file. The refusal names `viewer/NOTICE.txt`, unless a top-level bundle file (`build-info.json`, `manifest.json`, `style.json`) holds a match first; the module doc of `kernel/src/bin/publish-bundle.rs` says the same. | No outcome of its own: G7's expected outcome is this round-trip's, the same judgment — the polygons' fill colour, fill opacity and outline in the separately loaded bundle viewer visibly match the style set on the shell's canvas. |
| F8 | Return to the shell. | Nothing about the shell changed: the style panel still shows whatever F6's reset, or an edit after it, left it at. Publishing is Part G's **Export interactive map…** (F7). |

**Dated pointer, 2026-11-15 — F2 and F6.** The rows above are the record of runs and stay exactly as run. Since milestone 4's PR B, a Fill colour pick is not only a re-render: it also ends any Colour by (the style returns to one colour, `fillMatch` null in `handleFillColor` in `frontends/shell/src/style/StylePanel.tsx`), and each committed style edit records a step in the session history, so F2's "nothing round-trips through the kernel" no longer holds, as the 2026-11-05 pointer says of H5 (Part J's J3). F6's Reset to default also ends a Colour by (`DEFAULT_STYLE_STATE` in `frontends/shell/src/style/document.ts` has no `fillMatch`), so the legend goes with the colours; and F6's "nothing about the earlier F2–F4 edits is retained anywhere" no longer holds, because the session history keeps each committed edit (J3). Part AC's AC3 to AC5 are the rows for Colour by.

**If anything deviates:** stop, record the exact step, and report it, same as Parts A–E. In
particular, if `publish-bundle.exe` is not yet built, run `cargo build -p spatial-kernel --bin
publish-bundle` first (from `C:\dev\spatial-ide`); if `renderer/bundle-viewer/dist`, or the
`viewer-asset-hashes.json` beside it, does not exist, run `npm run build` from
`renderer/bundle-viewer` first (the shell's build copies that record for its publish, and stops
without it).

## What `e2e/style.mjs` covers

A separate suite (`npm run e2e:style`, `frontends/shell/e2e/style.mjs`, style-panel cut P6) drives
Part F's own style-panel DOM directly — a sibling to `regression.mjs`/`filter-panel.mjs` above, not
folded into either. Same cross-reference convention as Parts A–E's own tables: "Does not cover"
lists only what the numbered Part F step *claims* that the script cannot assert.

**Status as of the reviewer-gate P7-fixes tree (`f0c3b7a`): GREEN** — `6/6 PASS (OPEN, STYLE',
OPACITY', OUTLINE', DOC', RESET')`, ledger
`frontends/shell/e2e/out/style-render-trace-1786819236324.json` (CUT-STATE.md, style-panel cut
reviewer-gate-fixes section).

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `OPEN` | F1 | `filter-zoned.parquet` admits; `.style-disclosure`'s `aria-expanded` is `"false"` (collapsed by default) on a freshly admitted dataset | that the panel visually renders below the canvas rather than above it (a DOM-order fact, not asserted by this step directly — though `App.tsx`'s own JSX structure is what S4 fixed) |
| `STYLE'` | F2 | setting fill colour + opacity 1.0 through the real `input.style-fill-color`/`input.style-fill-opacity` controls changes the canvas's dominant non-background pixel bin to an EXACT match for the set colour (opacity 1.0 blends over nothing, so this is the one case asserted bit-for-bit) | whether the change "lands promptly with no flicker worth reporting" — a look-and-feel judgment only F2 itself asks for |
| `OPACITY'` | F3 (indirectly) | lowering `fill_opacity` changes the dominant pixel bin (asserted as a CHANGE, never a literal — the buffer blends over transparent black) | smoothness of a continuous drag — F3's own qualitative claim; this step sets one discrete value, it does not drag |
| `OUTLINE'` | F4 | setting outline colour + width > 0 makes that exact colour family appear in the canvas's pixel data; setting width back to 0 makes it disappear entirely | nothing beyond the pixel-presence/absence checks — no look-and-feel gap named for this step |
| `DOC'` | F5 | `pre.style-document`'s parsed JSON matches the current controls field-by-field (`fill_color.literal`, `fill_opacity.literal`, `outline_color.literal`, `outline_width.literal`) | nothing — this step's own claim is exactly F5's claim, machine-checked |
| `RESET'` | F6 | clicking `button.style-reset` returns the document to `DEFAULT_STYLE_STATE` exactly, and the dominant pixel bin returns to the baseline colour family (a 3-per-channel tolerance, not bit-for-bit) | that no undo/redo affordance exists anywhere in the DOM — not asserted directly, only that Reset itself produces the same default state whether it is the first or a later click |
| — | F7 | — | **the entire round-trip.** No automated suite touches `publish-bundle`, the bundle viewer's serve step, or a pixel-level comparison between the shell's canvas and the viewer's rendered page — this is Part F's own reason to exist as an operator-verified step. (`renderer/tests/style_shell_agreement.rs`, a Rust test, separately proves a shell-emitted document is *accepted* by the publish-side grammar and *resolves* to the same draw parameters — but it asserts none of what F7 asks a human to look at.) |
| — | F8 | — | nothing beyond `OPEN`'s own admission — F8 makes no new claim of its own |

---

## Part G — publish (publish cut)

`NEXT-CUT.md`'s own framing, verbatim and binding: *"This cut builds and evidences the first
exposure surface for a class-3 publish, against machinery that ALREADY EXISTS... **It does not
discharge ADR-017's acceptance condition.** The condition's discharge is the human's decision at
the end, on the evidence and the surface itself."* Every step below through G9 is that evidence —
including the one click no CDP driver can reach (the native Save picker, G3 and G5, whose accept is the approval) and two
judgment calls only an operator can make (G2, G6). **G10, at the end, is the decision itself** — not
a table row, a question addressed to the human alone.

Reuses `filter-zoned.parquet` (already listed in Part E's own fixtures table above — publish v0
needs no fixture of its own; any admitted, styleable dataset works, and reusing this one keeps the
row-count/zone-filter facts Parts E/F already established available for G8's own filter-active
step).

| # | Step | Expected outcome |
|---|---|---|
| G1 | Click **Open GeoParquet…** and select `filter-zoned.parquet` (canvas from Part F may still be visible; that's fine). In the Inspector, open the Style tab, expand **▸ Style** and set a distinctive style (Part F's F2/F4 — an unusual fill colour and a visible, distinct outline) so the published bundle is visually identifiable later. Then go back to the Layer tab and expand the collapsed **▸ Export** disclosure, in its Export section below Filter. | The summary/canvas admit and the style panel behave exactly as Parts E/F describe. The Export disclosure expands (**▾ Export**) to reveal a **Row scope** fieldset with two radio options — **Whole dataset** and **Current view** (checked by default) — and, below them, one **Export interactive map…** button, under a purpose line (*"[P6 placeholder] Writes a folder containing an interactive map of this layer."*) and with the selection sentence (*"[P6 placeholder] The selection is not used. The export covers the row scope chosen above."*) above the button. The host composes a summary when the section opens and shows it between the options and the button (G2 reads it); the button stays disabled until that summary is shown. With the file's data drawn on the map, **Current view** is enabled, no reason paragraph appears and the summary shows. While **Current view** is the choice and is disabled, no summary is shown and the button stays disabled; choosing **Whole dataset** gets one. After an open it is disabled only until the map draws the file's first data, or until a pan or zoom if one comes first. While it is disabled, a reason paragraph below the two options reads, verbatim, *"The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words, given at the sitting's row Y4). No filter-scope sentence appears yet (none is active — that is G8), and no refusal block is present. |
| G2 | Before clicking anything, read the summary in the Export section, in full. | The summary the host composed stands between the options and the button (`compose_summary` in `frontends/shell/src-tauri/src/publish.rs`; drawn by `PublishControls` in `frontends/shell/src/publish/PublishPanel.tsx`), in this order: a **row-scope** sentence — *"row scope: the whole file — every row the dataset contains"* for Whole dataset, or, for Current view, a marked sentence beginning *"[P6 placeholder] row scope: the map's extent when this export's summary was taken"* and giving xmin, ymin, xmax and ymax; no filter-scope sentence (none is active yet — G8 is where it appears); **the columns line** — with G1's literal style it reads **"Columns published: id and the geometry only."** (`compose_published_columns`); **the outcome sentence** — *"[P6 placeholder] This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest."*; **the class words** — *"[P6 placeholder] This writes a new folder. The app cannot undo that. You can delete the folder yourself, but that does not take back copies made of it. Nothing that exists is replaced, and nothing is sent anywhere."*; then a closed disclosure, **[P6 placeholder] Details**, which opens to the raw line **`publish-static-bundle — class 3 — irreversible`**, **Style hash** (`sha256:…` — the style you set in G1, named by this hash alone), **Grantor** (`os-user <your Windows account name>`, no countdown) and **Source content hash**, which is left out while the dataset has not been pinned. No destination is named and no dialog or typed phrase exists: the folder's name is picked in the Save picker (G5). **JUDGE:** do you know, before any picker opens, what will be written, from which source and with what style, and that it cannot be undone? |
| G3 | Click **Export interactive map…**. When the native Save picker opens, read its title and its prefilled name, then dismiss it with its own **Cancel**. | **The one step no automation in this document's own suites can reach**: a native OS **Save** picker appears — no CDP driver reaches WebView2's dialog chrome, and the e2e suites stand in for it with a dev-only seam that only supplies a destination (`e2e/publish.mjs`'s own top comment, which says that only this walkthrough proves the picker). Its title reads *"Name the new folder for the export"* (`EXPORT_PICKER_TITLE` in `frontends/shell/src-tauri/src/publish.rs`) and its name box holds the dataset's name. While it is open the button reads "Preparing…". After you cancel it the panel goes back to idle with no notice and no refusal; no folder exists, and the audit file gains no line (`picker-cancelled` is a silent return, `nextStateFromExportOutcome`). **There is no approval dialog, no typed phrase and no Publish button anywhere in this flow: accepting the picker, in G5, is the approval.** |
| G4 | Make a file `C:\dev\spatial-ide\target\manual-walkthrough-publish\taken.txt` (any content; create the folder if it is absent). Click **Export interactive map…** and, in the picker, choose exactly that file name. If Windows asks whether to replace it, note the prompt (G12 records it) and answer **Yes**. | The export is refused before anything is minted or written: the Export section shows, as an alert, *"[P6 placeholder] A file or folder with that name already exists. Nothing was written and nothing was replaced. To export, choose Export interactive map… again and pick a new name."* (`NAME_TAKEN_NOTICE`, `PublishPanel.tsx`). `taken.txt` is unchanged and no folder was made. The audit file gains no line for this attempt: the name check runs before any grant or audit record (`NameTaken`), so there is nothing to find for it in G6. A new attempt means clicking **Export interactive map…** again, picker included. |
| G5 | Click **Export interactive map…** again, choose a fresh name under `C:\dev\spatial-ide\target\` (e.g. `C:\dev\spatial-ide\target\manual-walkthrough-publish\my-parcels`) and accept the picker. | Accepting is the approval: nothing else is asked. A status block shows the run's phase text, which updates through the real phases (`verifying-source`, `querying`, `query-running`, `writing-partitions`, `writing-style`, `writing-viewer`, `writing-manifest`, `finalizing` — `kernel/src/publish/mod.rs::PublishPhase::as_str`; not every phase is guaranteed to be seen on a fast, small run, `query-running` in particular per its own doc comment; no duration or percentage anywhere, ADR-018). The button reads "[P6 placeholder] Exporting…" once the write phases begin, and a **[P6 placeholder] Cancel export** control shows from the first progress event on. Judge only that the phase text is present and changing, never its speed. Then a quiet summary renders: **"Exported."**, a definition list with **Rows** and **Partitions**, and **[P6 placeholder] Details** opened, which now carries **Folder** (the bundle path) and **Audit record** (the audit file's path) as well as the style hash, the grantor and the source content hash. No duration or `build_millis` figure anywhere (the UI publish path stays UNMEASURED). Nothing auto-opens — no browser tab, no file-explorer window. |
| G6 | Open a text viewer (Notepad is fine) on `%LOCALAPPDATA%\spatial-ide\audit\publish.jsonl`. | One JSON object per line — this file accumulates across every publish attempt ever made on this machine (every earlier automated `publish.mjs` run included), so scroll to the **last few lines**: your G5 attempt's own pair (an `intent` line, then an `outcome` line reading `"outcome":"success"`) — and no pair at all for G3's dismissed picker or G4's taken name. The outcome line reads `"approval_route":"shell-picker"`. The intent line's `"destination"` field is forward-slash-normalized and does not contain `C:\Users\<you>` or `C:/Users/<you>` — a `target\` destination like this walkthrough's own is outside the audit machinery's recognized user-profile roots, so it is reported plainly, as itself, with `"residual_classes":["local-filesystem-path"]` on the intent line **naming** that fact rather than hiding it (`kernel/PERMISSION-BOUNDARY.md`'s own declared behavior for this class — only a `credential`-class residual is fatal). **JUDGE:** is this the audit record you asked for — would it satisfy you, reading it in six months?<br><br>**Reading the audit log** (ADR-017's Exposure review, 2026-08-17, condition 2 — the human's own G6 finding, verbatim: *"honestly can't tell what's going on"*): rather than reading the raw JSONL above by eye, from `C:\dev\spatial-ide` run `cargo run -p spatial-kernel --bin publish-bundle -- --audit-show` (add a path argument, or set `SPATIAL_IDE_AUDIT_LOG`, to point at a log other than the default `%LOCALAPPDATA%\spatial-ide\audit\publish.jsonl`). It prints one plain sentence per intent/outcome pair — your own G5 attempt should read something like `2026-08-17 08:44 — publish to C:/dev/spatial-ide/target/manual-walkthrough-publish/my-parcels — APPROVED via the app's Save picker and SUCCEEDED (2000 rows, 1 partition)`, and a refused picker approval (G17) reads `... — REFUSED: the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)`; an interrupted attempt (an intent with no outcome) reads `... — intent recorded, no outcome (interrupted?)`, and any line that fails to parse is reported as its own `CORRUPT` line rather than silently dropped. Read-only — this command never writes to the log. |
| G7 | From `C:\dev\spatial-ide\renderer\bundle-viewer`, run `node scripts/serve-bundle.mjs "<G5's own destination>" 8732` (on a fresh port, so it does not collide with any other `serve-bundle.mjs` session still running). Open the printed URL (`http://127.0.0.1:8732/viewer/index.html`). | The bundle viewer loads (a status line reads something like "1/1 partitions verified · 2000 features drawn, ..."), and the polygons' fill colour, fill opacity, and outline in this separately-loaded static page visibly match the style you set in G1 — the look-and-feel comparison Part F's F7 points to, reached by clicking **Export interactive map…** in the shell. The bundle is real: nothing about G5's success summary was a simulation. |
| G8 | Apply a filter if not already active (Part E's panel — e.g. `zone = 'residential'`), then choose **Current view**, read the summary, click **Export interactive map…** and dismiss the picker with its own **Cancel**. Then choose **Whole dataset**, keep the same filter on, read the summary and do the same once more. | With **Current view** chosen and a filter on, the summary carries a filter sentence below its row-scope sentence: the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* (`publish.rs::FILTER_SCOPE_SENTENCE`; your own words, with no mark). With **Whole dataset** chosen and the same filter on, the summary carries another sentence in the same place, *"[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too"* (`publish.rs::WHOLE_FILE_FILTER_SENTENCE`), and its row-scope sentence reads *"row scope: the whole file — every row the dataset contains"*. **Cancel without publishing** — dismiss the native picker instead of accepting it (G3's own step). No bundle is written either way. (Optionally, if curious: reopen the audit log — no new line appears for either cancellation. This follows from the code and was not run live for this flow: `summary` in `frontends/shell/src-tauri/src/publish.rs` takes no `GrantSet`, no pin and no audit log and writes no file, and a dismissed picker is answered `picker-cancelled` by `run_export` before anything is minted or recorded.) |
| G9 | Close the app window. | No crash dialog, no hang on exit — the same claim A10 makes. |
| G11 (added 2026-09-14 by rule 11 — entry 86's own preregistration queues the row into **this** Part, verbatim: *"one walkthrough row queued for the next sitting bundle (**Part G**), written as "zoom anchored at a window size that is not 1280×900""* (`renderer/bundle-viewer/ZOOM-ANCHOR-PREREGISTRATION.md:55`). Numbered **after G9 and not before G10**, because G10 is the decision block below, not a table row — nothing is renumbered. **Needs a bundle published by a build that carries entry 86's fix (PR #53):** a bundle published earlier keeps its own frozen copy of the viewer, verbatim — *"it is absent only from bundles published by a build that carries this fix"* (`:47`) — so re-publish through G1–G5 on a current build rather than reusing an older bundle.) | Serve that bundle with G7's own command (`node scripts/serve-bundle.mjs "<the destination you just published to>" <a fresh port>`) and open the printed URL. **Resize the browser window so the viewer's canvas is clearly NOT its native 1280×900** — do the whole step once at a window much LARGER than that and once much SMALLER. In each size: put the pointer well **off-centre**, over a polygon corner or another feature you can name to yourself, hold the mouse completely still, and wheel-zoom IN two or three notches, then back OUT the same number. | The preregistration's binding rule, verbatim (`renderer/bundle-viewer/ZOOM-ANCHOR-PREREGISTRATION.md:14`): **"The pointer and the view share ONE pixel space, and the conversion into it happens in exactly one function."** What to look at (this row's own paraphrase of that rule, not a quote): **the point under the pointer stays under the pointer** — the picture grows and shrinks about that point at both window sizes, and the corner you named does not walk off toward a window edge. Coming back out the same number of notches puts the view back where it started (verbatim, `:10`: *"Not cumulative: in-then-out returns exactly."*). **PASS/FAIL per the preregistration** — §3's post-fix discriminator, verbatim (`:30`): *"all three sizes read no displacement beyond the declared tolerance, in and out, and the solved anchor equals the pointer's world point."* **FAIL** is the pre-fix shape §3 records, verbatim (`:29`): *"large window → NW on zoom-in, SE on zoom-out; small window → reversed; CSS box forced to exactly 1280×900 → none."* — in the operator's terms (paraphrase): the named point sliding away from under the pointer one way going in and the other way coming out, at either non-native window size. **No speed, smoothness, sharpness or quality judgment is asked for here, and none may be recorded** (that preregistration's own block-on-sight list, `:51`). |
| G12 (added 2026-12-10 by piece `g3-export-of-a-new-local-folder`; gap D-1) | Repeat G4 with `taken.txt`, and this time answer **No** (or Cancel) if Windows asks whether to replace it. Then click **Export interactive map…** again and, in the picker, choose the name of an existing *folder* (e.g. `C:\dev\spatial-ide\target\manual-walkthrough-publish`) and accept. | No test can reach the picker, so this row only records what it did: **whatever Windows does, written down** — whether it asked to replace, its exact words, and what each answer returned. Nothing the app does depends on it: a **Yes** is then refused by the app (G4), and a name the picker does not return starts no export. If the picker moved into the folder instead of returning it, record that; if it returned the folder's path, the notice of G4 shows with nothing written or replaced. **JUDGE:** did the picker at any point hand a name to the app that you had not accepted yourself? |
| G13 (added 2026-12-10; ADV-2026-12-10-10) | Straight after G5's success, before G6, read the **[P6 placeholder] Details** block of the success summary. Using only what it shows, find the audit record of that export on this machine and open it in a text viewer. If you ran G6 first, say so in the log: the place is then already known to you. | Details, open after a success, lists the raw class line, the style hash, the grantor and the source content hash, then **[P6 placeholder] Folder** (the bundle's path) and **[P6 placeholder] Audit record** (the audit file's path) (the `succeeded` block of `PublishControls`; `FOLDER_LABEL` and `AUDIT_RECORD_LABEL` in `frontends/shell/src/publish/PublishPanel.tsx`). Both paths come from the host without the `\\?\` prefix (`display_path` in `frontends/shell/src-tauri/src/publish.rs`). In the file Details name, the last pair of lines is this export: an intent line, then an outcome line reading `"outcome":"success"`. **JUDGE:** did Details tell you where the audit record is, clearly enough that you found it without being told? |
| G14 (added 2026-12-10; ADV-2026-12-10-10) | Before exporting, with a summary showing (G1, G2), open **[P6 placeholder] Details** in the summary and read the **Grantor** line. Click nothing else. | Details shows the raw class line **`publish-static-bundle — class 3 — irreversible`**, **Style hash**, **Grantor** and, only if the dataset has been pinned, **Source content hash**. **Grantor** reads `os-user ` and a name: the first of the variables `USERNAME`, `USER` and `LOGNAME` that the app finds set and not blank, or `(unknown)` if none is (`Principal::from_environment` in `kernel/src/permission/grant.rs`, called by `compose_summary`). Nothing has been approved yet: the summary takes no grant and writes no audit line. **JUDGE:** does the Grantor line, read before you click, tell you who the audit record will name as the one who approved this export? |
| G15 (added 2026-12-10; ADV-2026-12-10-10) | Part H's 5 GB file, opened afresh: **Open GeoParquet…** and select `parcels-5gb.parquet`, with no export made from that open (the source is hashed once per open dataset, `ensure_pinned_with_progress`). Choose **Current view** and size it as H6 says (about an eighth of the layer's width and of its height). Wait for the summary, click **Export interactive map…** and accept the picker with a new name under `target\`. Then watch the Export section while it prepares. Write down, in order, what it showed. Click **[P6 placeholder] Cancel export** once its count shows, or let it run on. | The accept is the approval, and the preparation runs after it: the source is hashed before any grant, audit record or write (`export_with_progress`), so no folder exists at the picked name and no audit line is added while it runs. The button reads "Preparing…". The status block shows the phase `pinning-source` (`PIN_PHASE_LABEL`), a count `<done> / <total> bytes hashed` (`formatBytesHashed`) and, from the first progress event on, **[P6 placeholder] Cancel export**. The summary stays on the screen, and the section names no destination. A cancel here ends with *"Preparing stopped — nothing was written."* No duration or percentage is shown; none is asked for and none may be recorded. **JUDGE:** while it prepared, was it clear to you what you had approved? |
| G16 (added 2026-12-10) | **Strings for sight (P6).** Over the run of G1 to G19, read each marked string where it shows, and note where you saw it. In the Export section: the purpose line and the selection sentence (G1); the Current view row-scope sentence, the outcome sentence, the class words and **[P6 placeholder] Details** (G2); the notice of a taken name (G4); **[P6 placeholder] Exporting…** and **[P6 placeholder] Cancel export** (G5, G15); **[P6 placeholder] Folder** and **[P6 placeholder] Audit record** (G5, G13); the filter sentence under Whole dataset (G8; the one under Current view is your own words and carries no mark); the notice of a name with a space (G17); the changed-scope message (see the right-hand cell). Three strings carry their mark in a code comment alone, so nothing on the screen calls them placeholders: the Save picker's title (`EXPORT_PICKER_TITLE`, read on the picker in G3), and the two lines of the command-line reader, **APPROVED via the app's Save picker and SUCCEEDED** (G6) and the reason for a refused pair (G18). The Console's effect texts of the publish commands carry no mark, by the registry's own form: read them in the Console's class B entries (**Ctrl+J**, the Console tab; Part J's J4 reads the same entries): the text of `binding_publish_summary` (when the section opened), of `binding_publish_export` (once a click opens the picker) and of `binding_publish_cancel` (after a click on **[P6 placeholder] Cancel export**, G15). `binding_publish_export_e2e_destination` is called only by the test suites, in a debug build, so nothing is asked of its text. | Record, for each, the wording you approve or the wording you replace it with. Two notices cannot be seen in this walkthrough, by the code: the summary-changed notice (`SUMMARY_CHANGED_NOTICE`; a click sends the inputs the shown summary was asked with, so the host's digests agree, and only the test seam sends others) and the export-running notice (`EXPORT_RUNNING_NOTICE`; the button is disabled while a run is under way, so no second start is sent). Record both as not seen. The changed-scope message (`scopeChangedMessage`) can be made, as read from the code and as the page's test RB7 makes it with the host mocked; it has not yet been made in the real app: with **Whole dataset** chosen and a filter on, wait for the summary, **Apply** a different predicate, then click **Export interactive map…**. No picker opens, and a refusal block reads *"[P6 placeholder] The export was not run, because the filter changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again."* |
| G17 (added 2026-12-10; gap D-6) | Click **Export interactive map…**, type a new name that ends with a space (e.g. `my-spaced ` under `C:\dev\spatial-ide\target\manual-walkthrough-publish\`) and accept. | Whether the picker returns a name with the space is not known (gap D-2): record which it did. If it did, the export is refused after the pick and the Export section shows, as an alert, *"[P6 placeholder] Not exported: the folder's name begins or ends with a space, and an export to such a name cannot be approved. No folder was written. Choose Export interactive map… again and pick a name without one."* (`NAME_REFUSED_NOTICE`); nothing is written at the destination, and the audit file gains a pair whose outcome reads refused, `ApprovalRefused`, `"approval_route":"shell-picker"`. If the picker removed the space, the export ran as G5 did: say so. |
| G18 (added 2026-12-10) | If G17 made a refused pair, run G6's `--audit-show` command again. | The refused attempt reads `... — REFUSED: the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)`, and G5's reads `... — APPROVED via the app's Save picker and SUCCEEDED (…)`. These words are placeholders the CLI prints without a mark; the marks sit in a code comment of `kernel/src/permission/audit/reader.rs`. **JUDGE:** does the refused sentence say what happened in G17? |
| G19 (added 2026-12-10) | With Current view chosen and the summary showing, pan or zoom the map a little, and watch the Export section while the map settles. | The summary and the enabled button are withdrawn at once and come back with the new xmin, ymin, xmax and ymax in the row-scope sentence once the map has settled (`PublishControls` shows an answer only while it is the one for the current inputs, `answerIsCurrent`). While no summary is shown, **Export interactive map…** is disabled. No duration is asked for. |
| G20 (added 2026-12-11; the human's message of 2026-12-11, item 4) | Click **Export interactive map…**. While the Save picker is open, click on the app's window behind it (on the map, then on a control of the Export section) and press a key. Then dismiss the picker with its own **Cancel**. | The app's window takes no input while the picker is open: nothing on the map or in the panel reacts, and the picker stays in front. This rests on a reading of the code (the picker is given the app's window as its parent); no run of this project has shown it. Record what the window did. |

**If anything deviates:** stop, record the exact step, and report it, same as Parts A–F. (Except
G4 and G8's refusals/cancellations themselves — those ARE the expected outcome, not a deviation.)

### G10 — the decision

Addressed to the human, not to whoever is running this script. Nothing below is a checkbox.

**ADR-017's Status block, verbatim:** *"Acceptance condition attached by the human: before publish
is exposed through SKP, any shipped CLI/UI, MCP, plugin, notebook or AI surface — and **no later
than Prototype exit** — the kernel must enforce a **scoped publish grant, explicit approval, and a
redacted audit record** (the §15/§18 obligations). Until then `publish-bundle` remains
developer/test tooling only."*

**The 2026-08-07 clarification to that condition, verbatim:** *"...exposure through SKP, any
shipped CLI/UI, MCP, plugin, notebook or AI surface additionally requires that **the exposure
surface itself pass review**, and that review must verify one rule in particular: **the requester
must never mint the grant** (F-5). Until such a surface exists and passes, `publish-bundle` remains
developer/test tooling."*

**What this cut built and evidenced, briefly:** a binding-local, two-command host seam
(`binding_publish_prepare`/`binding_publish_execute`, never SKP); a grant minted host-side from the
native picker's own answer and the dataset's own `ContentPin`, never from anything JS asserts (F-5,
exercised by every automated and manual attempt above); a DOM approval surface whose one comparison
stays in Rust (no JS ever sees or checks an expected phrase); per-attempt audit logging (F-9); a
reviewer gate over the whole cut (B1/B2 fixed as blocking, S1/S2/S5 fixed, S3/S4 named as debt, not
silently dropped); an automated suite (`e2e/publish.mjs`: `OPEN`/`APPROVED'`/`REFUSED'`/`FILTERED'`
green, `EXPIRED'` unit-tested instead of run); and this walkthrough, G1–G9, as the operator's own
click-through of exactly what none of that automation can reach.

**The question only you answer:** does this surface satisfy the clarified condition — has the
exposure surface itself passed review, with F-5 verified live (the requester never mints the
grant)? Is publish now permitted to be a product feature **on this surface** — the shell's UI, this
exact two-command seam, this exact DOM dialog — and on this surface *alone*? (SKP, MCP, any
plugin/notebook/AI surface stay fenced regardless of this ruling; ADR-017's condition is per-surface,
and none of those have been built or reviewed by this cut.)

Your ruling goes in this Part's own result log below, in your own words. **Nothing else in this
tree — no ADR, no `CUT-STATE.md` section, no docs page — may claim the condition discharged until
it is written there.**

**Dated note, 2026-12-10 — G10's block above is not edited.** It was written for the flow that stood on 2026-08-17: a native destination picker, then an approval dialog with a typed phrase and a Publish button. Piece `g3-export-of-a-new-local-folder` replaced that flow with a host-composed summary shown before any picker and one native Save picker whose accept is the approval; there is no dialog, typed phrase or Publish button now (G2 to G5 above). This note makes no claim about whether the ruling above carries over to that surface: that is the human's, at the sitting, in this Part's result log. Rows G1 to G6, G8 and G12 to G19 are the exposure review of the new surface; the human rules on it at a sitting; and until it has passed, this surface is in no release (ADV-2026-12-06-41).

## What `e2e/publish.mjs` covers

A separate suite (`npm run e2e:publish`, `frontends/shell/e2e/publish.mjs`, publish cut P4) drives
the SAME `publishSummary` and export path (`export_with_progress`) Part G's own Export button drives — through a
dev-only destination-supplying seam (`publishExportWithDestination`) rather than the real Save
picker, since the native picker itself has no CDP-reachable path at all (this file's own top
comment). Same cross-reference convention as every earlier coverage table: "Does not cover" lists
only what the numbered Part G step *claims* that the script cannot assert.

**Status:** the suite's steps are `OPEN`, `APPROVED'`, `TAKEN'`, `CHANGED'` and `FILTERED'` (`frontends/shell/e2e/publish.mjs`). At 1b9f03c98f543c156b047b97f5d0198ed5e341d8 the tester's run of `npm run e2e:publish` recorded exit code 0 and 5 of 5 steps, on 2026-12-10; this table claims no later run.

**History, not the state of today:** the status this table carried until 2026-12-10, written for the tree `21bb90b` (committed 2026-08-16) and for the flow this piece replaced (its `REFUSED'` and `EXPIRED'` steps no longer exist). It stands here byte for byte:

**Status as of the publish-cut reviewer-gate tree (`21bb90b`): GREEN** — `OPEN`/`APPROVED'`/
`REFUSED'`/`FILTERED'` all PASS, `EXPIRED'` SKIPPED with a stated reason (`CUT-STATE.md`'s
`P5-fixes` section: exit code 0, checked directly).

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `OPEN` | G1 (the summary half) | `filter-zoned.parquet` admits; `publishSummary` and `publishExportWithDestination` register (dataset-scoped); with the Export section opened, the summary block (`.publish-export-summary`) is on the page | the Style panel edit, the radio buttons and the disabled reason text — `OPEN` only calls `openPath` and opens the section |
| `APPROVED'` | G2, G5, G6 (everything past the picker) | the host's summary (`source_content_hash` null or `sha256:…`, a non-empty `style_hash`, an outcome sentence naming a folder, data partitions, the viewer and a manifest with no row or partition count, a whole-file `row_scope`, `filter_scope` `null`, `published_columns` `Columns published: id and the geometry only.`); the export through the seam with the summary's digest succeeds, and its hashes follow the summary's; the manifest the kernel wrote has a `schema` of exactly two entries, the first named `id`; the real bundle is verified by `kernel/examples/verify-bundle.rs` (ADR-017 §14's conforming reader); the audit pair (`approval_route:"shell-picker"`, a normalized destination, no credential-looking substring) | **the native Save picker itself** (G3 to G5's accept — no CDP path reaches it); the operator's own reading of the summary (G2's JUDGE call); serving and visually comparing the bundle (G7's JUDGE call — this script decodes bytes, not pixels); reading the audit file by eye (G6's JUDGE call) |
| `TAKEN'` | G4 | the export into a destination folder that already exists answers `name-taken`; no audit line is added and none for that destination's tag; what stood there is unchanged, byte for byte | that the notice **renders** in the DOM (the hook returns the outcome; this script never reads `.publish-notice`); the OS replace prompt (G12); a taken name that is a file rather than a folder |
| `CHANGED'` | — (the case no operator step can make) | after a summary is taken, the style is changed through the page's own controls and the export is sent with the kept digest: it answers `summary-changed`, no destination and no `.staging-*` folder is left, and the audit pair reads refused, `ApprovalRefused`, `shell-picker` | that the notice renders; that the page takes the summary again afterwards |
| `FILTERED'` | G8 (the sentence-and-manifest half only) | the summary's `filter_scope` equals `publish.rs::WHOLE_FILE_FILTER_SENTENCE`, which the suite reads from the source at its start, under the whole-file scope with a filter active; the published manifest's own `operation.filter` reads `whole-file` and the bundle's row count equals the FULL dataset, both by the manifest's own claim and by the conforming reader's independent decode — the active filter never leaks into the published rows | **G8's own filter sentence under Current view** (the suite never summarises that case) and **G8's dismissed picker**: `FILTERED'` always exports to a real success and never dismisses anything |
| — | G3, G12 to G19 | — | **entirely.** The picker, the OS replace prompt, where the audit record is, the grantor before the click, a long preparation after the picker's accept, the sight of every marked string, a name with a space, the audit reader's words after a refused approval and the summary following the map need a person at the picker (gaps D-1, D-2 and D-6 of the piece's form) |
| — | G9 | — | nothing beyond `OPEN`'s own admission — no automated step closes the app window, the same gap A10/F8 already name |
| — | G10 | — | **entirely.** No automated suite, and nothing in this repository, can make the human's own ruling — that is G10's whole reason to be a distinct block rather than a table row |

---

## Part H — the hero slice at 5 GB (at-scale cut)

`NEXT-CUT.md`'s own framing, binding — architect design consult 2026-08-17, the human's own "pass
to the next cut" approval, including its three premise corrections (sub-second open; NO
publish-side whole-file refusal, the reader refuses only after an irreversible write; the fixture
has NO attribute column and 403 prunable row groups). This Part runs the `docs/07` hero slice — open
a 5 GB GeoParquet → filter in SQL → style it → publish a static interactive bundle — at the scale
`docs/07` actually names, for the first time. **Steps H1–H9 below are cited throughout to
`kernel/RESULTS.md`'s own recorded figures; none of those figures is this operator run's own
number. H10, at the end, is the human's own exit judgment, not a table row** — the same shape G10
already established.

### The observation-vs-claim rule (binding, inline here — `NEXT-CUT.md`'s own text, compressed but complete)

Every duration this Part's own steps record carries this verbatim prefix:

> Observation (operator wall-clock, over RustDesk; no preregistration, no canary, no binary pin —
> not a measurement, and not comparable to any figure in `kernel/RESULTS.md`):

And, seven rules, none of them optional:

1. **Buckets only** — under-a-second / a-few-seconds / tens-of-seconds / minutes. Never a raw
   figure of this run's own.
2. **Never beside a budget verb** — no duration recorded in this Part sits next to "meets,"
   "budget," or a `docs/08` line.
3. **Never met/missed** — no verdict is scored against anything recorded here.
4. **Never compared** — not against another step in this run, not against an earlier Part, not
   against `kernel/RESULTS.md`.
5. **Never divided** — no throughput, ever (the standing rule every section of
   `kernel/RESULTS.md` already keeps).
6. **Cancellation gets NO duration** — ADR-018's own instant-pair discipline in full; a
   cancellation step in this Part records only that it happened and what it left behind, never how
   long.
7. **Citing a `kernel/RESULTS.md` figure ≠ attributing it to this run** — every kernel-side number
   quoted below is that file's own, from its own tree, its own session, its own build; none of it
   describes anything this operator run measures.

One new fixture, opened in the same running app instance as every earlier Part — no relaunch
needed:

| Fixture | Path | Purpose |
|---|---|---|
| 5 GB scale-pass parcels | `C:\dev\spatial-ide\target\slice-evidence\scale-pass\parcels-5gb.parquet` | Part H — the declared `docs/07` hero-slice scale. `kernel/tests/scale_pass.rs`'s `spec_5gb()` (seed `0x5EED_2056_0000_0005`, `AttributeMode::None` — no attribute column, `id` ascending, ~403 row groups; **do not edit the pinned harness**); 3,300,000 features, 5,004,376,705 B, `sha256:5ae955c5…c1788` (`kernel/RESULTS.md` fifth section's own fixture table, exact). **Do not regenerate** — hash-gated restoration only (ADR-006: regeneration is a restoration only if the hash matches; every fifth- and sixth-section `kernel/RESULTS.md` figure keyed to this file depends on it). Gitignored, ~5 GB — not committed, same as every other fixture in this document |

| # | Step | Expected outcome |
|---|---|---|
| H1 | Click **Open GeoParquet…** and select `parcels-5gb.parquet` (any earlier Part's canvas may still be visible; that's fine). | Per `docs/01` principle 7's declare-and-observe framing: the button reads **"Opening…"**, BRIEFLY — `kernel/RESULTS.md` fifth section's own cold-open row measured **146.681 / 146.679 / 181.267 ms**, kernel-side, cold, across three independent full-boot samples (cite, never attribute: a `Dataset::open` figure from a dedicated cold-open protocol, not a UI paint-to-paint measurement, and not this run's own number). A summary appears with **row count `3300000`** (RESULTS fifth section's fixture table, exact). By the same fixture's own vertex density — **~104.7 vertices/feature** (RESULTS fifth section: 345,507,850 vertices ÷ 3,300,000 features) — the shell's `MAX_RESIDENT_VERTICES = 2,000,000` ceiling (`frontends/shell/src/canvas/limits.ts`) is expected to trip almost immediately: **N ≈ 2,000,000 ÷ 104.7 ≈ 19,000 features (~0.6% of 3,300,000)**. Expect the Part D/OVERCEIL' ceiling shape — a red-bordered banner plus the persistent `.residency-status` line reading `<N> of 3300000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)`, `<N>` near but not exactly 19,000 (that arithmetic is a derived estimate; the exact trip point is this run's own observation). **Auto-fit fits ONLY what arrived** — a thin band or a sparse scatter across the fixture's own grid, not the whole layer, is the expected, designed shape here, never a defect to report. |
| H2 | Pan and zoom around the canvas, the same motion Part A's A5/A6/A8 exercised. | Every viewport re-fills toward the same `MAX_RESIDENT_VERTICES` ceiling H1 tripped — expect the ceiling banner/status to reappear on most stops, by H1's own arithmetic. **A tighter (more zoomed-in) viewport is expected to feel SLOWER to its first pixels than a wide one** — the inverse of ordinary intuition, cited, never attributed: `kernel/RESULTS.md` fifth section, finding 4 ("Without an index, a tighter viewport costs *more* to first batch") — whole file 72.175 ms → quarter 94.943 ms → 1/64 256.684 ms, first-batch p50, with no index in this engine's default planner (ADR-011 is unmeasured direction, not settled design — never cited as a fix here). Click **Zoom to layer** at some point: the fit anchor is the dataset-lifetime union of every extent a viewport has actually **visited** this session (the A7 fix, Part A's run record) — **not** the full dataset extent, which was never fully resident at once at this scale to establish. |
| H3 | Type a late, engineered-non-prunable predicate into the filter panel — `id * 2 > 6599800` — and click **Apply**. | **Read this callout before judging the step** (P1 pre-check, `CUT-STATE.md`, this cut). Admission succeeds — ADR-021's three stages (structural/namespace/bind, `engine/src/predicate.rs`) admit this predicate exactly as they would any arithmetic comparison on `id`, the fixture's ONE filterable column (`AttributeMode::None` — no attribute column exists to filter on instead). **The P1 probe found this predicate is NOT genuinely slow on this fixture**: it, its declared fallback (`id / 2 > 1649950`), and a quadratic candidate tried live (`id * id > 10889340010000`) all returned their ~99-row tail match with an under-a-second first batch and total time against the real 5 GB file (bucket language; a pre-check, not a measurement — n=1 per cell, no canary, no pin). The likely reason, stated as an observation with a plausible mechanism, not a proven decomposition: with no attribute column, a `WHERE` clause on `id` alone only ever has to decode a ~26 MB column across 3,300,000 rows to be evaluated — the ~4.95 GB geometry column is fetched only for matching rows — so an admitted, arithmetically-obscured predicate is cheap here regardless of whether DuckDB's own row-group statistics can prune on it. **So: expect Apply to succeed and resolve quickly, camera landing on the ~99-row tail match** (Part E's E5 finding — Apply behaves like opening a dataset). **If** a **Cancel** button and the `"Filtering — scanning, no matching rows yet"` liveness line (`SCAN_LIVENESS_DELAY_MS = 200`, `App.tsx`) DO appear with a real window to click during your own live run, exercise them: the click carries **no duration** in this record (ADR-018 — "acknowledged" is retired from prose; no instant pair is named for it here), and the status afterward should read the persistent `"Filtered view incomplete — scan cancelled at <N> rows"` shape, judged only as present and legible, never timed. **If no such window appears** (the P1 finding's predicted case), record that plainly: the acceptance condition's ADMISSION half is demonstrated live at 5 GB; its LIVENESS/CANCEL half is not exercisable on this fixture's own shape — `slow-filter-scan.parquet` (Part E, 4,000,000 features, ONE row group, `id > 3999900`) remains the one fixture in this tree that has actually produced that behavior, and substituting it here would be exactly the "faked on a small fixture" the P1 pre-check was told never to do. **Either outcome is a PASS for this step** — the honest report is the acceptance condition, not a particular UI affordance appearing. |
| H4 | Clear the filter, type `id < 15000`, click **Apply**. | A direct column comparison on `id` — DuckDB's own row-group statistics prune this cleanly (unlike H3's engineered case) and it selects an early, contiguous slice: 15,000 rows × ~104.7 vertices/feature ≈ 1,570,500 vertices, comfortably under the 2,000,000 ceiling — **expect NO ceiling banner this time**, the clean-filter demonstration this step exists for. Apply behaves like opening a dataset (Part E's E5 finding, cited above): the camera lands on the matching subset, not wherever H1–H3 left the viewport. |
| H5 | Expand **▾ Style** and edit fill/outline as Part F's F2/F4 describe. | A pure re-render of whatever is currently resident — no admission, no query, nothing round-trips through the kernel (Part F's own claim, unchanged by scale: a style edit never re-fetches data). |
| H6 | **Mandatory sizing pre-step, before clicking Export interactive map…**: pan/zoom to roughly **1/8 × 1/8 of the layer's own extent** (an eighth of the width, an eighth of the height — not an eighth of the area). Arithmetic, shown rather than asserted: 1/8 × 1/8 = **1/64 of the layer's area**; `kernel/RESULTS.md` fifth section's own fixture table gives the 1/64 viewport's row count over this exact grid, EXACTLY: **51,984 rows** (≈52k). Bytes: the fifth section's Results table gives the full-file publish's own totals — **5,737,397,728 B ÷ 3,300,000 rows ≈ 1,738 B/row** — so 51,984 rows × ~1,738 B/row ≈ **90,348,192 B ≈ 90 MB**. Partitions: `PUBLISH_PARTITION_TARGET_BYTES` is 1 MiB (`engine/src/stream.rs`) and binds before `PUBLISH_PARTITION_ROWS` (8,192) at this per-row byte size — 90 MB ÷ 1,048,576 B ≈ **86 partitions** (the fifth section's own full-file run landed 6,636 partitions over 3,300,000 rows, ≈497 ≈ **~500 rows/partition** average — consistent with the byte cap binding first, not the row cap). **Stay under ~300k rows, or H7 quietly becomes H8** (H8 is the whole-dataset case; H7 assumes a viewport-sized publish). Choose **Current view**, wait for the summary to show, click **Export interactive map…** and accept the Save picker with a destination under `target\`. | Four things, in this declared order. **(1)** the **Export interactive map…** button reads **"Preparing…"** — per `docs/01` principle 7 and `DECISIONS-PENDING.md` item 7 (the architect's and custodian's declare-and-observe recommendation, standing unless overridden before the run): this is `ensure_pinned`'s own whole-file SHA-256 (`ensure_pinned_with_progress` in `frontends/shell/src-tauri/src/publish.rs`, which reports bytes hashed and can be cancelled), **long at this file's size**, shown as a count reading `<done> / <total> bytes hashed` with a **[P6 placeholder] Cancel export** control from the first progress event on, **paid once per admitted dataset** (idempotent — a later publish attempt on the same still-open dataset does not pay it again). **The only figure ever on record for this phase is WITHDRAWN**: a draft of `kernel/RESULTS.md`'s sixth section printed 20,046.3 ms for a whole-file rehash, sourced from an INVALIDATED attempt, and withdrew it explicitly ("withdrawn here rather than laundered into the run of record" — sixth section, its own two provenance gaps). **Record this phase's own length in buckets only**, per this Part's rule box — no figure from this repository may stand in for it. **(2)** the summary you read before clicking (Part G's G2 describes every field) — **no row count anywhere on it, by design**: nothing before `querying` executes knows how many rows a viewport predicate will actually select. **(3)** executing, in phase order (`PublishPhase::as_str`, Part G's G5): `verifying-source` re-hashes the 5 GB file a SECOND time — this phase is cancellable and labelled as phase (1) is, but it shows its label alone, with no byte count (`stateAfterExportProgress`) (`kernel/RESULTS.md` fifth section's own A6 cancellation cell for this exact phase: `VerifyingSource` p50 13.700 ms, **met** the 100 ms budget, n=7 of 7 — cite, never attribute; ADR-018's own instant-pair naming: that figure is `cancel_requested → cancel_observed` on the KERNEL's own producer clock, not this UI run's) — then `querying`, then `writing-partitions`. Once `writing-partitions` has started, click **[P6 placeholder] Cancel export** and confirm the same "leaves nothing" property Part G's G8 parenthetical already checked (no destination, no staging debris) — **cancellation itself carries no duration in this write-up, full stop** (ADR-018; this Part's own rule box). **(4)** if left to complete instead: a quiet success summary, **no `build_millis`, no duration anywhere** — the standing evidence guard rail Part G's G5 already names. |
| H7 | From `renderer/bundle-viewer`, run `node scripts/serve-bundle.mjs "<H6's own destination>" 8733` (Part F/G's own command, a fresh port). Open the printed URL. Optionally, from `C:\dev\spatial-ide`, also run `cargo run --release -p spatial-kernel --example verify-bundle -- --bundle "<H6's own destination>"` (the strict ADR-017 §14 reader — `kernel/RESULTS.md` fifth section's own full-file run of this reader took **29,384.239 ms** by its own clock at 3,300,000 rows / 6,636 partitions, cite, never attribute; H6's own viewport-sized bundle is expected far below that, bucketed only if timed at all). | The bundle viewer loads this viewport-sized bundle (well under both ADR-017 §16 reader ceilings at H6's declared sizing) and renders your H5 style. `verify-bundle`, if run, reports every partition byte-count/hash/decode/row-count check passing — the same conforming-reader contract Part G's own coverage table already cites. |
| H8 | **The honesty step. Say plainly, before clicking anything: there is NO publish-side refusal above the reader's ceilings anywhere in this tree.** `kernel/RESULTS.md` fifth section, finding 2 ("`docs/07`'s hero slice does not complete end-to-end at 5 GB under bundle format v1"): a whole-file 5 GB publish SUCCEEDS — 6,636 partitions = **6.6% of `MAX_PUBLISH_PARTITIONS`** (100,000, `engine/src/stream.rs`) — cite, same fifth-section fixture table — and only the reference viewer then refuses, typed, at load. Two shapes, gated by which the human chooses live. **H8a (default — proceed on this unless overridden before the run)**: click **Export interactive map…**, choose **Whole dataset**, watch the phase line move through `verifying-source` → `querying` → `writing-partitions`, then click **Cancel publish** mid-flight. Judge only: nothing appears at the destination, no staging debris, and a cancellation audit pair (`--audit-show`, H9) records it — a property, never a timing; **no duration attached to any part of this step.** **H8b (ONLY on the human's own explicit go-ahead, IN THE MOMENT — `DECISIONS-PENDING.md` item 8, not this document's to authorize)**: let the SAME whole-dataset publish run to completion instead of cancelling (`kernel/RESULTS.md` fifth section's own full-file publish run of record: A **98,983 ms**, B **106,492 ms** — cite, never attribute, and note the fifth section's own rule that these two runs' wall times may be reported as individual facts and MAY NOT be differenced), serve it (H7's own command), and read the bundle viewer's own typed ceiling-exceeded refusal — RESULTS finding 2, now reached at the UI rather than only argued from the manifest arithmetic; this is the evidence ADR-025 (named as this decision's home in `DECISIONS-PENDING.md` item 8; not yet filed — P4 files it as proposed only if H8 confirms) would cite. | **H8a:** destination absent afterward, audit pair present, no duration reported anywhere. **H8b (only if authorized live):** success summary (no duration, same as H6/G5), then the viewer's own typed refusal on load — read its exact code/message and record it verbatim in the result log, the same discipline Parts B/C's refusal panels used. **Dated 2026-12-10:** the text above records the build it was written for; on a build after piece `g3-export-of-a-new-local-folder`, **Whole dataset** on this 5 GB file is refused with the summary, as M10 describes (`compose_summary` calls `preflight_pinless`), the button stays disabled and no picker opens, so H8a and H8b cannot be run there, and the cancellation of an export in flight is H6 part (3). |
| H9 | From `C:\dev\spatial-ide`, run exactly: `target\debug\publish-bundle.exe --audit-show` (the built binary directly — `target/debug/publish-bundle.exe` already exists per this cut's own pre-check; no `cargo run` needed). | One plain sentence per intent/outcome pair, Part G's G6 format, now over a log carrying H6's and H8's own attempts too — **judge legibility at THIS volume**: G6's own remediation (`--audit-show`, filed against the human's 2026-08-17 exposure-review condition 2) was built and reviewed at a handful of lines; this is that same reader meeting a log a real 5 GB session has actually grown. Does it stay a plain sentence per line, or does scale make it harder to read than G6's own small-log demonstration suggested? |

**Dated pointer, 2026-09-08 — H6's phase (1) only.** The row above is the record of runs on
2026-08-20/22 and stays exactly as run, quoted string included. Since then, RELEASE-0.1 item 10 has
made that pin phase cancellable and progress-reporting (a phase label and a bytes-hashed count, no
duration), and moved the ADR-025 ceiling check ahead of it; the sentence H6 quotes from `publish.rs`
no longer exists in that file. Part M's M10 is where the changed shape is exercised — a rerun of H6
would not see phase (1) as described here.

**Dated pointer, 2026-11-05 — H1, H2 and H5.** The rows above are the record of runs on 2026-08-20/22 and stay exactly as run. Since then the shipped default arm is the candidate, which never refuses a batch: a rerun of H1 or H2 on the candidate arm (the arm after a launch or a reload; Part E's E4.5 pins baseline until the next reload) shows no red-bordered ceiling banner and no `declared ceiling reached` line; over the render budget, the status line states a declared partial view instead (Part K's K2 quotes its wording). And each committed style edit now records one `record_step` request per changed style value in the session history (Part J's J3): H5's "no query" still holds, but its "nothing round-trips through the kernel" no longer does.

**If anything deviates:** stop, record the exact step, and report it, same as Parts A–G. (Except
H3's own no-window outcome, and H8a's cancellation / H8b's refusal — those ARE the expected
outcome, not a deviation.)

### H10 — the exit judgment

Addressed to the human alone, not to whoever is running this script. Nothing below is a checkbox.

**The question `NEXT-CUT.md` poses, verbatim:** is the hero slice demonstrated at 5 GB, **"and
which verb, if any, is not"** — predicted, before any run, in that same document: **"publish holds
for a viewport subset; whole-file is publishable but not viewable."** H6/H7 above are the
viewport-subset case; H8b, if run, is the direct test of the whole-file half of that prediction.

**What this piece built and evidenced, briefly:** the P1 predicate probe (`CUT-STATE.md`),
corroborating H3's own callout rather than the architect's original untested assumption about this
fixture's shape; H1–H9 above, cited throughout to `kernel/RESULTS.md`'s actual recorded figures,
never this run's own numbers.

Your ruling goes in this Part's own result log below, in your own words — verbatim, exactly as
G10's own instruction reads. **Nothing else in this tree — no ADR, no `CUT-STATE.md` section, no
docs page — may claim at-scale demonstrated until it is written there** (`NEXT-CUT.md` P4's own
instruction).

---

## Part I — admission remediation (admission-remediation cut)

`NEXT-CUT.md`'s own one-sentence framing: a refused dataset can be admitted by an explicit operator
act — asserting a CRS for a file that declares none, or declaring which column carries feature
identity — with the claim recorded as a claim, nothing persisted, and no proposal, ranking, or
confidence anywhere. `e2e/admission-remediation.mjs` above covers the DOM/wire-assertable half of
the same ground (its own coverage table, below, names exactly which numbered step each automated
step covers); this Part is the judgment-call half only a human makes: does a rendered claim read as
a claim you made, not a fact the file stated; does an unranked candidate list read as neutral
information, not a recommendation; does a protective refusal read as protective, not as the tool
having failed you. **Evidence-class wording, as every earlier Part in this document uses it**: the
steps below are **operator-verified** (a human running them by hand and recording the result); the
suite named above is separately **E2E-verified** (driven through real IPC and a real render loop via
the same `openPath`/`crsCatalog` in-page hooks) — a distinct, weaker-than-neither, not-a-replacement
pairing, `e2e/README.md`'s own evidence-class paragraph. **No duration appears anywhere in this
Part** (ADR-018) — I6's own honest note is about a window being *reachable*, never about how fast
anything was.

Three fixtures, opened in the same running app instance as every earlier Part — no relaunch needed:

| Fixture | Path | Purpose |
|---|---|---|
| No CRS | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\no-crs-refused.parquet` | I1–I3 — reused from Part B; declares an explicit `"crs": null` (GeoParquet's own "no CRS" — `engine/ADMISSION-PREREGISTRATION.md` §4 F-3; changed from an absent key, re-aim above) |
| String id | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\string-id-refused.parquet` | I4, I6, I8 — **new**: its `id` column holds text, which cannot serve, and a unique 64-bit `parcel_key` sits beside it; declares a CRS |
| Both remediations needed | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\no-crs-string-id-refused.parquet` | I5 — **new**: an explicit `"crs": null` (`engine/ADMISSION-PREREGISTRATION.md` §4 F-3) AND a text `id` beside a unique `parcel_key`, together. Regenerate: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_no_crs_string_id_refusing_fixture -- --ignored --nocapture` |

`dupkey-refused.parquet` (also new this cut, regenerate: `cargo test -p spatial-kernel --test
manual_walkthrough_fixtures generate_the_dupkey_refusing_fixture -- --ignored --nocapture`) is
**E2E-only** — `e2e/admission-remediation.mjs`'s own `DUPKEY'` step covers it; no Part I step opens
it, since I4/I8 already exercise the identity-declaration surface with a fixture that admits, and a
second small fixture that never admits adds no new operator judgment to make.

**I3's own copy block** (referenced from its row below, not inline in the table — a table cell
cannot hold a readable multi-line fence): the pinned EPSG:2056 definition with its two TOP-LEVEL
`coordinate_system.axis` entries' `direction` values swapped — everything else, including the
nested `base_crs.coordinate_system` block, byte-for-byte unchanged; constructed the same way
`e2e/admission-remediation.mjs`'s own `stepAxistrap`/`buildAxisTrapDefinition` builds its copy
(pretty-printed here for legibility; the script's own `JSON.stringify` output is compact, not
byte-identical to this formatting — functionally identical JSON either way):

```json
{
  "$schema": "https://proj.org/schemas/v0.5/projjson.schema.json",
  "type": "ProjectedCRS",
  "name": "CH1903+ / LV95",
  "base_crs": {
    "name": "CH1903+",
    "datum": {
      "type": "GeodeticReferenceFrame",
      "name": "CH1903+",
      "ellipsoid": {
        "name": "Bessel 1841",
        "semi_major_axis": 6377397.155,
        "inverse_flattening": 299.1528128
      }
    },
    "coordinate_system": {
      "subtype": "ellipsoidal",
      "axis": [
        { "name": "Geodetic latitude", "abbreviation": "Lat", "direction": "north", "unit": "degree" },
        { "name": "Geodetic longitude", "abbreviation": "Lon", "direction": "east", "unit": "degree" }
      ]
    },
    "id": { "authority": "EPSG", "code": 4150 }
  },
  "conversion": {
    "name": "Swiss Oblique Mercator 1995",
    "method": { "name": "Hotine Oblique Mercator (variant B)", "id": { "authority": "EPSG", "code": 9815 } },
    "parameters": [
      { "name": "Latitude of projection centre", "value": 46.9524055555556, "unit": "degree", "id": { "authority": "EPSG", "code": 8811 } },
      { "name": "Longitude of projection centre", "value": 7.43958333333333, "unit": "degree", "id": { "authority": "EPSG", "code": 8812 } },
      { "name": "Azimuth of initial line", "value": 90, "unit": "degree", "id": { "authority": "EPSG", "code": 8813 } },
      { "name": "Angle from Rectified to Skew Grid", "value": 90, "unit": "degree", "id": { "authority": "EPSG", "code": 8814 } },
      { "name": "Scale factor on initial line", "value": 1, "unit": "unity", "id": { "authority": "EPSG", "code": 8815 } },
      { "name": "Easting at projection centre", "value": 2600000, "unit": "metre", "id": { "authority": "EPSG", "code": 8816 } },
      { "name": "Northing at projection centre", "value": 1200000, "unit": "metre", "id": { "authority": "EPSG", "code": 8817 } }
    ]
  },
  "coordinate_system": {
    "subtype": "Cartesian",
    "axis": [
      { "name": "Easting", "abbreviation": "E", "direction": "north", "unit": "metre" },
      { "name": "Northing", "abbreviation": "N", "direction": "east", "unit": "metre" }
    ]
  },
  "id": { "authority": "EPSG", "code": 2056 }
}
```

(Before the swap, the top-level `coordinate_system.axis` block above read `direction: "east"` for
`Easting` and `direction: "north"` for `Northing` — the ordinary, admissible case I1/I2 already
exercised. Only those two `direction` values are swapped; the pinned EPSG:2056 catalog entry's own
bytes are otherwise reproduced exactly.)

| # | Step | Expected outcome |
|---|---|---|
| I1 | Click **Open GeoParquet…** (canvas from Part H may still be visible; that's fine) and select `no-crs-refused.parquet`. | No new summary, no canvas change (a dataset already on the map keeps its summary in the Inspector's Source section). A red-bordered refusal panel in the Layers region shows code `engine.crs_undeclared` and the same verbatim message Part B's B2 quotes. Below it, a **CRS assertion form** renders: a "Pick a pinned definition" list (two entries, in catalog order — `CH1903+ / LV95 (EPSG:2056)` then `WGS 84 / Pseudo-Mercator (EPSG:3857)`, item-8 3857 piece, 2026-09-08 — each with its own "Full definition" disclosure, collapsed), an "Or paste a definition" route with an empty textarea, neither route pre-selected; an **Identifier** field; a notice reading *"This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again."*; and an **"Assert this CRS"** button, disabled. (ADR-015 §4: assertion is admissible only over a file that declares nothing — this is that admissible case.) |
| I2 | Expand the **EPSG:2056** entry's **Full definition** disclosure and read it in full — ADR-026 decision 1(a): "displayed in full before assertion, never selected silently" — before selecting it. Select it (the Identifier field fills with `EPSG:2056` — edit it if you like, it is yours to change), then click **Assert this CRS**. | Admitted. The canvas renders (the same shape Part A's A4 describes, over this fixture's own small feature count). The summary's **CRS** line reads: `EPSG:2056 — caller-asserted by <your OS account> at <an RFC-3339 timestamp>, catalog:epsg-2056@sha256:<12 hex chars>, axis order easting,northing` (ADR-015 §3/§6: `crs_source`, `by`, `at` all recorded; ADR-026 decision 2: provenance names the pinned catalog entry and its content hash, not a bare "trusted"). **Judge:** reading that line, does it read as a CLAIM you just made — attributed to you, timestamped, its own provenance named — rather than a fact the file itself stated? |
| I3 | Click **Open GeoParquet…** again and reselect `no-crs-refused.parquet` (I7 below confirms formally that nothing persisted; here it only resets to a fresh refusal). In the **Or paste a definition** box, paste the copy block above VERBATIM. Give it any identifier (e.g. `TEST:AXISTRAP`) and click **Assert this CRS**. | Refused again — code `engine.axis_order_unsupported`, message **"refused: established axis order is northing,easting; this slice performs no axis normalization and emits x-first orders only — (easting, northing) or (longitude, latitude)"** (verbatim, `engine/src/error.rs:238-243`), plus guidance copy reading *"The definition does not establish an x-first axis order. The file was refused, not reinterpreted (ADR-015 §5) -- this is protective behavior, not an error in your file."* The CRS assertion form is STILL present — not dead-ended (P3b MF1's own fix). **Honest note:** this refusal is protective. The engine DID read an axis order from what you pasted (north-first is a real, establishable order) — it refused to silently normalize it rather than failing to understand it, the exact EPSG:4326 trap `docs/05` names. |
| I4 | Click **Open GeoParquet…** and select `string-id-refused.parquet` (new: its `id` column holds text, which cannot serve, and a unique 64-bit `parcel_key` sits beside it). | A red-bordered refusal panel shows code `engine.identity_unusable` and the message **"refused: `id` cannot serve as stable feature identity — type is Utf8; identity must be an integer that widens into u64 without transformation. A hash, a dictionary index or a row ordinal is not a mapping: it gives no stable identity"** (verbatim). Below it, an **identity declaration form** renders: a candidate list titled "Integer columns, schema order, unranked" with exactly one entry, `parcel_key`, its radio UNCHECKED; below that, an equal "Or type a column name" free-text route (ADR-016 §3–§7: a name the engine happened to suggest is not privileged over one you type yourself); a cost notice (I8 reads this in full); and a **"Declare this column"** button, disabled until a route is chosen. **Judge:** does this list read as neutral information — "here is what qualifies" — or does it read as a recommendation — "pick this one"? Select `parcel_key` (or type it into the free-text box instead — an equally valid route) and click **Declare this column**. | Admitted. The summary's **Identity** line reads `mapped:parcel_key — verified-at-open-full-file` (ADR-016 §6: what was actually checked, recorded verbatim — never the bare word "unique" on its own). |
| I5 | Click **Open GeoParquet…** and select `no-crs-string-id-refused.parquet` (new: an explicit `"crs": null`, a text `id`, and a unique `parcel_key`). Assert `EPSG:2056` the same way I2 did. | This time the SAME assert does NOT admit — refused again, now as `engine.identity_unusable` with I4's type message (the file's OTHER remediation need only surfaces once the first is satisfied — `NEXT-CUT.md`'s own I11: CRS admission precedes identity, footer read vs. full scan). Below the identity form, one line reads: *"This attempt will also include your CRS assertion (EPSG:2056, asserted this session)."* — **the carried-claim line**. **Judge:** is it clear that declaring now will ALSO resend the CRS claim you already made, not silently drop it? Declare `parcel_key`. | Admitted. The summary shows BOTH the caller-asserted CRS line (I2's own shape) AND `mapped:parcel_key — verified-at-open-full-file` together — this file genuinely needed both remediations, and both are visible in the one summary. *Note:* the former `bothneeded-refused.parquet`, now `no-crs-no-id-refused.parquet`, admits on the session tier once the CRS is asserted; that is covered E2E only (`BOTHNEEDED'` (a)). |
| I6 | Click **Open GeoParquet…** and reselect `string-id-refused.parquet` (refuses exactly as I4 did — nothing from I4 persisted). This time, select `parcel_key` again, and the INSTANT you click **Declare this column**, watch immediately, under **Open project…**, for a **Cancel** button with a liveness line below it, and click **Cancel** if you catch it. | If you catch it: a **Cancel** button appears with no delay under **Open project…**, while "Declare this column" is disabled, and shortly after, a liveness line below it reads *"Opening — checking the declared column across the whole file…"* (I11: named as the cost it actually is, not a plain "Opening…" — this IS the whole-dataset uniqueness scan, paid because you declared a column, not because the file is large). Clicking Cancel restores the SAME refused panel you were already looking at (code, message, candidate list, your own typed/selected input all intact) — no new refusal panel, no crash, and the **Cancel** button is gone. **Honest note:** at this fixture's size (100 features), the scan this pays for has very little to do — over a remote-desktop session in particular, the window to see Cancel/liveness before the declare already resolves on its own (admitted or refused) may be too short to hit reliably. If you never manage to catch it, record that observation plainly — **it is not a failure of this step**, only a property of how fast a 100-row scan resolves. NO duration is recorded either way (ADR-018). |
| I7 | Click **Open GeoParquet…** and reselect `no-crs-refused.parquet` (the same file you asserted a CRS for in I2/I3). | Refused again, exactly as I1 first showed it — same code, same verbatim message. I2's assertion notice already promised this ("Nothing is saved: reopening this file will ask you to assert again") — this step is that promise, checked live: you must pick or paste the definition again from nothing, the CRS form starting exactly as blank as it did in I1 (no route pre-selected, no prior text remembered). *(The form is blank here because I6 opened a different file in between, so the CRS form remounts fresh. Re-picking a file that is already showing its refusal keeps whatever you typed — that is deliberate, and it is view state, not persistence: the assertion itself is gone either way, which is what this step checks.)* |
| I8 | On any identity declaration form still open from I4/I5/I6 (or reopen `string-id-refused.parquet` fresh), read the paragraph ABOVE the candidate list, before submitting anything. | It reads, verbatim: *"Declaring an integer column checks it across the whole file for uniqueness when the file is opened. A column whose values repeat, or that holds a negative value, is refused only after that scan, so a retry is not free. The declaration lasts while the file is open; a project saved afterwards records it, and opening that project checks the column again."* (I11: refusal-cost honesty — CRS admission precedes identity in `dataset.rs`, and a wrong guess of an integer column costs a full scan before you find out it was wrong; a name that is not in the file, or a column that is not an integer, is refused before any scan.) **Judge:** having now actually watched I4/I5/I6 pay that scan (however briefly, even at this fixture's small size), does this sentence read as an accurate, legible warning of what you are about to pay for a wrong guess — not boilerplate you'd skim past? |

**If anything deviates:** stop, record the exact step, and report it, same as every earlier Part.
(Except I3's own refusal and I6's own "Cancel never reachable" observation — those ARE the expected
outcome, not a deviation.)

## What `e2e/admission-remediation.mjs` covers

A separate suite (`npm run e2e:admission`, `frontends/shell/e2e/admission-remediation.mjs`,
admission-remediation cut P5) drives this Part's own admission-panel DOM directly, plus the
`openPath`/`crsCatalog` in-page hooks for the remediation submits themselves (no CDP driver reaches
a real form's Submit click any differently than calling the identical `admitPath` function it calls
— this file's own top comment). Same cross-reference convention as every earlier coverage table:
"Does not cover" lists only what the numbered Part I step *claims* that the script cannot assert.

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `ASSERT'` | I1, I2 | `engine.crs_undeclared` refusal verbatim + CRS form present; the pinned catalog is reachable via `crsCatalog()` (two entries, `epsg-2056` and `epsg-3857` — item-8 3857 piece, 2026-09-08 — non-empty definitions); asserting the first entry admits, canvas renders, and the summary's CRS line shows `caller-asserted by`/non-empty by-at/`catalog:epsg-2056@sha256:` (prefix only) | I2's own claim-vs-fact legibility judgment; the "Full definition" disclosure's own click-to-expand interaction |
| `PASTED'` | — (no Part I step; a no-normalization property this doc's own I2/I3 do not need repeated) | pasting the SAME definition with one whitespace byte changed admits with provenance `pasted`, never `catalog:...` | — |
| `AXISTRAP'` | I3 | the axis-swapped definition establishes a real, non-x-first order → `engine.axis_order_unsupported` verbatim, refused not reinterpreted, CRS form still present (P3b MF1) | I3's own "reads as protective" judgment |
| `NODEF'` | — (no Part I step; I3 already exercises the axis-order family) | a definition with no `coordinate_system` at all → `engine.axis_order_unestablished`, form still present | — |
| `MAP'` | I4 | (a) `no-id-column.parquet` opens on the session tier, the Session identity row equal to the engine's statement; (b) `string-id-refused.parquet`: `engine.identity_unusable` refusal verbatim (the type message) + exactly `parcel_key` in the candidate list; declaring it admits with `mapped:parcel_key — verified-at-open-full-file` in the summary | I4's own "candidate list implies no recommendation" judgment |
| `DUPKEY'` | — (no Part I step, `dupkey-refused.parquet` is E2E-only — see this Part's own fixtures note) | a plain open of a native-duplicate-id file already refuses (genuine uniqueness detail, not missing-column); declaring the same column re-refuses identically, form still present | — |
| `BOTHNEEDED'` | I5 | (a) `no-crs-no-id-refused.parquet`: crs refusal → assert → admitted on the session tier (E2E only); (b) `no-crs-string-id-refused.parquet`: crs refusal → assert (carried) → identity refusal (the type message) with the carried-option line verbatim → declare (combined request) → admitted with BOTH `caller-asserted` and `mapped:` in the summary (MF2 regression guard) | I5's own "is the carried claim clear" judgment |
| `CONFLICT'` | — (no Part I step; I1–I8 never assert over an already-declaring file — G1's own admitted-CRS fixture already stands in for "a file that declares a CRS" elsewhere in this document) | asserting over an already-declaring file → `engine.crs_assertion_conflict`, NO remediation form/control renders at all (I1) | — |
| `CANCELOPEN'` | I6 | a declared-identity open against the LARGEST fixture on disk (4,000,000 features) shows Cancel + the declared-column liveness line while genuinely in flight, or records SKIPPED-FAST honestly if the scan resolves first; clicking Cancel restores the idle "Open cancelled" note. NO duration asserted (ADR-018) | I6's return to the refused panel, with no note (the script's open does not start from one); I6's own "was the window even reachable, over RustDesk" judgment — the script's own fixture is 40,000× larger than I6's, deliberately, so its own catch window is comfortably wider than a human's; the two are not the same claim |
| `NOPERSIST'` | I7 | reopening the ASSERT'-admitted path plain refuses again, verbatim — nothing persisted | — |
| `OVERBOUND'` | — (no Part I step; pasting 65,000+ bytes by hand is not a productive operator action to script into a walkthrough) | pasting an oversized definition through the real form shows `.crs-assertion-definition-validation` naming the byte counts, Submit stays disabled, no request is issued | — |

---

## Part J — the action console (action-console cut)

`NEXT-CUT.md`'s own one sentence, binding: every shell GUI action accounts for itself — the exact
control-plane request it actually sent (SKP, copyable), or the named host-local command (name only,
no arguments, no copy, explicitly not-API), or a plain statement that no API equivalent exists and
which filed decision owns that gap. ADR-027 (Proposed, filed by this cut's own P6 — see
`docs/adr/ADR-027-action-console-and-display-truth.md`) is the decision record this Part evidences;
principle 4 (docs/01) and principle 8 (no numbers, no claim) are its constitutional source.
`e2e/console.mjs` above covers the DOM-assertable half of the same ground (its own coverage table,
below, names exactly which numbered step each automated step covers); this Part is the judgment-call
half only a human makes — does display truth *read* as honest, not merely check out mechanically.
**Evidence-class wording, as every earlier Part in this document uses it**: the steps below are
**operator-verified** (a human running them by hand and recording the result); the suite named above
is separately **E2E-verified** (driven through real IPC and a real render loop via the same
`openPath`/`queryWithFilter`/`publishSummary`/`publishExportWithDestination` in-page hooks) — a distinct,
weaker-than-neither, not-a-replacement pairing, `e2e/README.md`'s own evidence-class paragraph.

**Honest note (updated 2026-08-19 — the original note below is superseded, kept for the record):**
entries 20/21 RESOLVED same day: the A9' red was a harness defect (a structurally top-edge-biased
sample-pixel selector meeting the new interior verification; the product's fill and pick paths were
proven healthy by an instrumented session), fixed by densest-patch candidate selection (commit
`dc3c7aa`); the regression suite is fully green, and `e2e:console` had its first all-green run.
*(Original note, historical:)* `DECISIONS-PENDING.md` entry 20 records that the
REGRESSION suite's `A9'` (hover-pick) step is RED, with a fix decision queued to the human. **Part J
does not depend on hover** — none of J1–J6 below reads or asserts a hover readout — so this Part's
own pass/fail is independent of entry 20's outcome; do not treat A9' being red as a reason to skip
or discount this Part.

Reuses `filter-zoned.parquet` (already listed in Part E's own fixtures table above — the console
records requests already flowing through every earlier Part's own admission/filter/style/publish
actions; no new fixture is needed, and `e2e/console.mjs` itself reuses this exact file).

| # | Step | Expected outcome |
|---|---|---|
| J1 | Open the Activity region (**Ctrl+J**, or its toggle in the top bar), then click the collapsed **▸ Console** disclosure in its Console tab to expand it (**J1's own preamble**: before opening anything, read the standing header sentence at the top of the now-expanded Console panel aloud, in full). Then click **Open GeoParquet…** (canvas from Part I may still be visible; that's fine) and select `filter-zoned.parquet`. | **Preamble, judged first:** the expanded Console panel (**▾ Console**) shows a standing header sentence (`consoleViewModel.ts`'s `CONSOLE_STANDING_HEADER`, verbatim): *"These are the requests this app sent over its own Tauri IPC control plane. SKP has one transport binding today and no out-of-process client (SKP-V0 §4 item 2); handles are session-scoped and there is no idempotency (§3, §4 item 9). This is a faithful record, not a script you can run."* **Judge:** having read it aloud, is "a faithful record, not a script you can run" clear on a first read — does it land as an honest limit, not as hedging? **Main step:** the admission behaves exactly as Part E's E1 describes, and this ONE click on **Open GeoParquet…** produces two new class-A entries, in order: an `open_dataset` entry, then a `describe` entry, each labeled `SKP <version> · control plane` with its own copyable request text and a **Copy** button — never one merged entry (`skp/client.ts::call()`'s own two sequential invocations, I2: each captured by reference at the one choke point). If a dataset was already on the map (the canvas from Part I), a `close_dataset` class-A entry for that dataset follows these two. Once the dataset is admitted, the map's first data load adds at least one `viewport_query` class-A entry after these two (and, if nothing has loaded data since the window was opened or last reloaded, one `binding_data_plane_attach` class-B entry). **Judge:** does seeing two distinct, individually-readable requests for one click read as *legible* — "I clicked once, and here is exactly what that click actually sent, in order" — or does it read as surprising/noisy? |
| J2 | Pan or zoom the canvas once (any drag or scroll works) to produce a fresh `viewport_query` class-A entry. Click that entry's **Copy** button, then paste the clipboard contents somewhere visible outside the app — e.g. open Notepad (Start → Notepad; RustDesk reaches the desktop fine for this) and paste (Ctrl+V). | The pasted text is valid JSON with exactly the keys `{skp, dataset, bbox, bbox_crs, columns, filter, limit}`. If `bbox` is non-null, its four members (`xmin`/`ymin`/`xmax`/`ymax`) are each a bare 16-lowercase-hex-digit string (`HexF64`, `skp/codec.ts`) — e.g. `"3ff0000000000000"`, not a decimal number — and `limit` is either `null` or a quoted digits-only string (`DecU64`), never a bare number. Compare the pasted text side-by-side against the console entry's own on-screen `.console-request-text` block: they must match byte-for-byte (I2: the copy button hands the clipboard the exact same string the entry displays, sourced from one captured object by reference, never re-derived). **Judge — this is the cut's real open question for an operator:** is this honesty *tolerable*? A hex-string coordinate in a record you might file away or hand to someone is unusual and, on its own, illegible as a place on a map — but the alternative (a decimal `x`/`y` inside the copy region) would show a request the wire itself never accepts and never sent (ADR-004 amendment 1's bit-critical scalars; I5, "no scalar prettified inside copy text"). Which is the more honest artifact to hand someone: a faithfully unreadable hex pair, or a readable but fabricated decimal one? Record your own answer, not a checkbox. |
| J3 | In the Inspector's Style tab, expand **▸ Style** (Part F's F1) and change any one style value (e.g. drag **Fill opacity**). | When you release the control, a new class-A `record_step` entry appears in the console — one per style value that changed since your last committed edit (one, for one control moved); dragging adds no entry per tick. It is labeled `SKP <version> · control plane` with its own copyable request text and a **Copy** button, as J1's entries are. No class-C entry appears for the edit, and no entry names **ADR-022**. **Judge:** having just watched a style edit repaint the canvas and record one step, does this entry read as *honest bookkeeping* — "here is exactly what that edit recorded" — rather than as noise? |
| J4 | Make sure a taken name exists. If Part G was not run before, make the file `C:\dev\spatial-ide\target\manual-walkthrough-publish\taken.txt` as G4 does (any content; create the folder if it is absent). Then expand **▸ Export** (Part G's G1), click **Export interactive map…**, and in the native Save picker choose exactly that file name; if Windows asks whether to replace it, answer **Yes** (G4). | Class-B entries appear in the console, naming the binding commands **`binding_publish_summary`** (when the section opened) and **`binding_publish_export`** (the click) by name in their prose, each alongside a plain-language effect sentence (never the request/response shape). The entry of `binding_publish_export` is made at the click, before the host answers (`publishExport` in `frontends/shell/src/publish/client.ts` records it first), so it stands for this answer too: the host answers `name-taken`. Each citation reads, verbatim, that the command is **"host-local, not part of the API"** and **"not callable"** by a script, plugin, notebook, CLI, or AI client (`surfaceRegistry.ts`'s `BINDING_LOCAL_CITATION`, cited by ADR-024 and SKP-V0 §4 items 1/3/11/13). **No arguments appear anywhere on these entries** — in particular, the path you picked in the native picker must appear NOWHERE in the console (search the whole expanded Console panel's text with your own eyes, or Ctrl+F if the app's dev tools are open). There is no copy button on these entries (structurally absent, same as J3's class-C row). Nothing is written: `taken.txt` is unchanged, no folder was made, and the Export section shows the notice of G4. |
| J5 | Trigger a refusal: type the unknown-column predicate `bogus_column_xyz = 1` into the filter panel (Part E's E3) and click **Apply**. | A `viewport_query` class-A entry's outcome reads **`refused`**. Below the request text, a refusal block shows the typed code **`skp.filter_unknown_column`** and the exact verbatim message Part E's E3 already quotes — read straight from the same `SkpError` the filter panel's own refusal region rendered, never re-composed by the console (I10: refusals route through `formatRefusal.ts` only, reused, not reimplemented). **Judge:** does the code + verbatim message pairing on this entry match what the filter panel itself showed at the moment of refusal — the same words, not a summary of them? |
| J6 | With the console still expanded from the steps above, pan the canvas hard for several seconds — repeated drags, including at least one large jump, the same motion Part A's A5/A6/A8 exercise. | Fresh `viewport_query` entries accumulate in the console as you go (coalescing consecutive identical-shape queries into a `×N` group, I8 — click it to expand and see the real individual entries, never a synthesized one). **Judge only whether the canvas itself feels unchanged** with the drawer open and actively recording, compared to your own memory of the same gesture in Parts A/H with the drawer collapsed — **do not attach any number, frame rate, or duration to this observation** (the standing rule: ADR-018 — a feel judgment carries no figure, and I9 is the structural claim this step is checking by hand: a closed console does zero per-entry DOM work, but this step's own drawer is deliberately open, so what you are judging is the recorder's own live-open cost, not its closed cost). If operating remotely (e.g. RustDesk), record the same degraded-channel caveat earlier Parts' motion-quality judgments used. |

**If anything deviates** (a class-A entry missing or merged, a class-B/C entry showing an argument,
a copy button where none should be, a refusal not matching verbatim, a destination path visible
anywhere in the console): stop, record the exact step and what you saw, and report it — do not
continue assuming it was unrelated.

## What `e2e/console.mjs` covers

A separate suite (`npm run e2e:console`, `frontends/shell/e2e/console.mjs`, action-console cut P5)
drives this Part's own console DOM directly, reading only the rendered `.console-entry-*` markup
produced by real user-reachable actions (a real `openPath` admission, a real mouse pan, a real
style-panel input, the dev-only publish destination seam) — never the `consoleRecorder` singleton
read directly. Same cross-reference convention as every earlier coverage table: "Does not cover"
lists only what the numbered Part J step *claims* that the script cannot assert.

| Automated step | Walkthrough step(s) | Covers | Does not cover |
|---|---|---|---|
| `HEADER'` | J1 (the preamble half) | the standing header is absent from the DOM entirely while collapsed (I9) and present with all 3 required phrases ("one transport binding", "session-scoped", "not a script you can run") while expanded | J1's own "does this land as an honest limit, not hedging" judgment |
| `ECHO'`/`TWOCMD'` | J1 (the two-entries half) | one `openPath` call produces both an `open_dataset` and a `describe` class-A entry; the `describe` entry's request parses with exactly `{skp, dataset}`; the entry's own label version token equals the parsed request's own `skp` field (no hard-coded version) | J1's own "legible rather than surprising" judgment |
| `HEXLIM'` | J2 (the fidelity half) | after a real mouse pan, the newest `viewport_query` entry's request parses with exactly `{skp, dataset, bbox, bbox_crs, columns, filter, limit}`; any non-null bbox member is a bare 16-lowercase-hex string, verified to appear quoted verbatim in the raw pretty-printed text (I5: no scalar prettified inside copy text); `limit` is `null` or a digits-only string | J2's own "is this honesty tolerable" judgment — the script proves the hex text is faithful, it does not and cannot judge whether a human finds that faithfulness acceptable; it also does not exercise the actual clipboard/paste-into-Notepad path J2 asks for, only the DOM text the Copy button would send |
| `CLASSC'` | J3 | a real style-panel fill-colour edit produces a new class-A `record_step` entry for that `style.set` edit at `ok`, and no class-C entry whose owner contains `ADR-022` remains | J3's own "honest bookkeeping vs. broken feature" judgment |
| `CLASSB'` | J4 | `publishSummary`, then `publishExportWithDestination` (the dev seam standing in for the native Save picker no CDP driver reaches) into a folder that already exists (the host answers `name-taken` and writes nothing) produces a class-B entry naming `binding_publish_export_e2e_destination`; no copy button; no `{` anywhere in the row's rendered text; citation contains "not callable"; the destination path string is absent from the ENTIRE `.console-panel` DOM text, not merely the one entry | that the *real* `binding_publish_summary` and `binding_publish_export` (native picker, not the dev seam) behave identically — structurally guaranteed by every class-B command sharing one `ClassBRow`/`ClassBRowViewModel` shape, but not independently re-asserted by this step; also does not accept a destination in the picker the way J4 does |
| `REFUSAL'` | J5 | an unknown-column predicate refuses, and the refused entry is polled for with a declared bound (it reaches the DOM after the call returns on the shipped candidate arm); the console's own rendered code/message are compared against the SAME live `SkpError` the calling code's own returned outcome carries (self-consistency), never a hard-coded literal | J5's own "matches what the filter panel itself showed" cross-check — the script never opens the filter panel's own refusal region in the same run to compare the two renderings side by side |
| `GROUP'`/`UNCLASS'`/`COPYTRUNC'` | — (no Part J step names these directly) | 3 style edits to distinct fill colours bring the count of class-A `style.set` `record_step` rows to exactly 3 above the count before them, found by a bounded poll and asserted by what the entries are rather than by counting headers; the step then asserts the grouping rule inside the window those rows span: each group's header reads `×N` for its N >= 2 rows of one key, no two adjacent items share a key, and some group shows 2+ rows in the window (else it fails as `GROUP': grouping not exercised`); each class-A row there parses on its own, never a synthesized merge (I8); one click on a found group's header then writes exactly one console entry, the class-C row for `console.toggleGroupExpanded`, whose owner names `docs/03` and whose statement contains `no API equivalent`; `UNCLASS'` asserts the `.console-entry-unclassified` count is 0 ACROSS THE WHOLE RUN (the registry is complete enough that the defect row, present in `ConsolePanel.tsx`'s own `ConsoleRow` switch, is never reached — a zero-occurrence assertion, not an exercise of the row); `COPYTRUNC'` drives the largest `crsAssertion.definitionJson` any real, UI-reachable request could ever carry (a near-cap, empirically-built definition, not an arithmetic estimate) and recorded NOT-REACHABLE — it renders UNTRUNCATED, under `MAX_ENTRY_RENDER_BYTES` with margin — i.e. no real operator action can construct a request that crosses the render ceiling | the `UNCLASSIFIED — this is a defect, report it` row's own rendering (I7's unclassified-row path) — the suite proves the row is never reached, not what it looks like when it is; the truncated, non-copyable preview and its own reason text (I7's truncation path) — `COPYTRUNC'` confirms empirically that no real, UI-reachable request can cross `MAX_ENTRY_RENDER_BYTES`, so this branch stays a real, unexercised code path, not a fired one, at any level in this suite or any Part J step |
| `REGRESS'` | J6 (partially) | the full `regression.mjs`/`admission-remediation.mjs` suites pass end-to-end while attached to the SAME session this console suite already drove — i.e. the console recording live in the background does not break any of the pan/zoom/admission behavior those suites assert | J6's own subjective "does the canvas feel unchanged" judgment — this step is pass/fail on correctness only; ADR-018 bars it from asserting anything about feel, and it asserts nothing about feel |

---

## Part K — viewport-bounded residency at over-budget (viewport-residency cut, ADR-028 gate 8)

`NEXT-CUT.md` P8's own framing: the written gate-8 answer plus this Part are the cut's deliverable;
the ruling itself is the human's (recorded in ADR-028's own gate-8 section, 2026-09-02). The
`frontends/shell/RESIDENCY-PREREGISTRATION.md` campaign (`RESULTS.md`, both dual-arm sections) is a
**measured** evidence class — client-clock first-pixels, frame times, budget adherence — and it
already answers G3/G4/G6/G7 on its own terms; it cannot and does not answer whether the declared
partial view *reads* as honest rather than broken, whether the sub-pixel hover refusal *reads* as
protective rather than a dead control, or whether the two tail mechanisms ADR-028's gate-8 answer
names as binding debt (zoom-to-layer's sustained new-tile admission window; pan-west's large-batch
re-admission spike) are perceptible to a human at all, let alone how they feel. Those are this
Part's own ground, same division of labor every earlier Part in this document draws between itself
and its own automated suite. **Evidence-class wording, as every earlier Part uses it:** the steps
below are **operator-verified**; `e2e/residency-harness.mjs` is a distinct, **measured** evidence
class (not E2E-verified in the DOM-assertion sense Parts E–J's own suites are — see its own note
below) — a different, not-a-replacement pairing. **No duration appears anywhere in this Part**
(ADR-018): K4/K5 ask only whether a cost is *perceptible*, never how long it lasted.

**Honest note — reaching the candidate arm has no shipped UI control.** **[CORRECTED 2026-09-07 —
RELEASE-0.1 item 7, DECISIONS-PENDING entry 52 = (a), MUST-FIX 5 (reviewer gate): this note's own
claim is now BACKWARDS. The default residency arm flipped to `"candidate"` — reaching it needs NO
console action any more, the same as every earlier Part; what now has no shipped UI control is
reaching BASELINE (K1's own reference shape below), the ARM THIS NOTE DESCRIBES BELOW as needing
DevTools. Read every sentence below with "candidate" and "baseline" swapped from how it was written,
or read K1/K2's own dated corrections directly.]** Unlike every earlier Part, this one cannot be
reached by clicking through the ordinary app. `residencyArm.ts`'s `currentArm` is in-memory JS
state, defaulting to `"baseline"` on every load **[CORRECTED 2026-09-07 — FALSE as of the flip:
`DEFAULT_RESIDENCY_ARM` is `"candidate"`, `residencyArm.ts`'s own doc comment]**, changeable only
through the same dev/E2E hook `residency-harness.mjs` itself drives over CDP —
`window.__SPATIAL_E2E__.setResidencyArm` — reachable from a human operator only by opening the app's
own DevTools console (WebView2, since this is Tauri) before opening any dataset. This is not a
shortcut around the product; it is the literal absence of a shipped control, itself worth the human
noticing while running this Part — the candidate arm this Part exercises is not yet something an
ordinary user could reach at all, only an operator with DevTools open **[CORRECTED 2026-09-07 — this
was true of candidate before the flip; it is now true of BASELINE instead, per the correction above]**.
The same hook refuses (`{ok:false, code:"dataset-open"}`, not a crash) if a dataset is already open; a
full window reload (Ctrl+R) returns to a clean, no-dataset state between arm switches.

Fixture: `target/fixtures/slice-budgets/polygons-100k.parquet` — the same docs/08 Polygons-class
fixture (100k features / ~10M vertices) both `RESULTS.md` dual-arm campaigns scored. Regenerate if
missing: `cargo run --release -p spatial-engine --features fixture --example make-fixture -- --out
target/fixtures/slice-budgets/polygons-100k.parquet --features 100000 --vertices 100` (the harness
also writes it itself from the same spec and seed if absent, so this is a fallback, not a
prerequisite most operators will need to run by hand).

| # | Step | Expected outcome |
|---|---|---|
| K1 | **Reference step, not itself judged. [CORRECTED 2026-09-07 — RELEASE-0.1 item 7, MUST-FIX 6 (reviewer gate): the default arm is now `"candidate"`, so reaching this step's own OLD, baseline reference shape needs an explicit pin, added here as its own action.] With the app freshly launched, open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("baseline")`, confirm it resolves `{ok:true}`.** ~~With the app freshly launched (default arm — no console action needed)~~, click **Open GeoParquet…** and select `polygons-100k.parquet`. Let it settle at its initial fit-to-extent view, then click **Zoom to layer**. | The old, whole-dataset ceiling behavior (Part D's own shape) — either a clean render or the declared-ceiling refusal banner, depending on this fixture's own vertex total against `MAX_RESIDENT_VERTICES`. Whichever it is, form a felt impression of the settle/fill/fit rhythm on THIS fixture, in THIS session — the comparison point K4 asks you to reach for is this one, not a memory of an earlier Part. |
| K2 | **[CORRECTED 2026-09-07 — MUST-FIX 6: `setResidencyArm("candidate")` below is now a no-op re-confirmation, not a switch away from a baseline default — candidate IS the default reached fresh (Part K's own "Honest note" correction above), but running it explicitly here still costs nothing and keeps this row's own click-path unchanged; kept, not struck.]** Reload the app window (Ctrl+R) to return to idle. Open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("candidate")`, confirm it resolves `{ok:true}`, then run `await window.__SPATIAL_E2E__.setResidencyTileSizeLevel("fine")` (the campaign's own scored/screening-selected level — matching what ADR-028's evidence is actually about), confirm `{ok:true}`. Click **Open GeoParquet…** and reselect `polygons-100k.parquet`. Let it settle at its initial fit-to-extent view. | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** A `.residency-status` line appears, reading (verbatim, `residencyStatus.ts`'s ordinary case): *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* This is decision 24(a)/(b)'s own shape: a declared partial view, not an error, not a cancelled stream — the ceiling-refusal banner from K1/Part D does NOT appear. **Judge:** reading it cold, does "parts of this view are not drawn" read as an honest, specific account of what happened to the missing features — or as vague/evasive compared to Part D's blunter "ceiling reached" wording? Does "Zoom in to see more detail" read as actionable guidance, not an apology? |
| K3 | **[CORRECTED 2026-09-07 — MUST-FIX 6: unaffected in substance by the flip (K2's own pin, whether a no-op re-confirmation now or a real switch before), kept unchanged; noted here for completeness of this Part's own dated pass.]** Zoom in repeatedly (several notches, any direction) until the status text itself changes. | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** The text switches to (verbatim): *"Showing all features in view. `<N>` features loaded, including any outside the view."* — the whole-budget-adherent case. **Look at the status line in K2 and in this step: its look has changed.** In K2 the sentence is amber on a dark ground of its own. Here it is grey, with no ground of its own. **Judge:** does the sentence read as ordinary news here, and as a warning in K2? **[Dated 2026-12-27]** While tiles load the line can show nothing. The first sentence after that can be *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* Zoom in further until the sentence above comes; that is not a finding. |
| K4 | Zoom/pan back out to roughly K2's original framing, then click **Zoom to layer**. | Per the campaign's own evidence (`RESULTS.md`, Amendment-23 §5), this is the step that requests the most new tiles in one continuous window (83 distinct tiles across ~20-23s wall-clock in the scored trials) — a real, reproducible, `ResidentBatch`-identity cache-miss cost. **Judge, no figure attached (ADR-018):** compared to K1's felt reference on the same fixture moments ago, is the fill/settle rhythm here noticeably slower, choppier, or does it read as roughly the same kind of wait? If it stutters or pauses visibly, describe what you see (partial fills arriving in bursts, a long pause then a jump, steady incremental fill) — the shape of the wait, not a duration. |
| K5 | **Lightly scoped — the campaign's own evidence caught this in only 5 of 7 trials, so a miss here is not a deviation.** Pan the canvas repeatedly toward the west (several drags in the same direction), watching for any single pan that feels like it re-fetches a large amount already-seen area rather than incrementally extending the view. | The campaign's second named mechanism (`pan-west`'s large-batch re-admission spike — already-resident tiles re-delivered as fresh objects) may or may not be perceptible at this fixture's scale and at ordinary drag speed. If you notice one pan feeling like a bigger hitch than the others in the same sequence, record it plainly. If nothing stands out, record that too — it is the step's own honestly possible outcome, the same way Part I's I6 treated an uncatchable Cancel window. |
| K6 | With the view still zoomed out enough that individual polygons are sub-pixel (roughly K2's original fit-to-extent framing), hover the mouse over the dense fill. | A readout appears reading (verbatim, `App.tsx`): *"Features here are below pick resolution — zoom in to inspect them."* — decision 24(c)'s own shape: a declared, typed refusal by name, never a snap to a plausible-but-arbitrary feature and never a silent nothing. **Judge:** does this read as the app protecting you from a meaningless answer — the same honest-refusal register Part B/C's CRS/identity refusals use — or does a hover that produces text instead of a feature id read as broken? Then zoom in until individual polygons are clearly larger than a pixel and hover one again — confirm the ordinary `id <number>` readout (Part A's A9) returns once picking has an honest answer. |
| K7 | **Entry 66 (b) — geometric protection at every zoom. Queued for the next accumulated sitting bundle (`AI_DEVELOPMENT.md`, rule 11); this row never asks for same-day operator time.** From `polygons-100k.parquet` at a "Zoom to layer" fit, wheel out roughly eight notches, wait for the status to settle, then pan slowly in one direction. | Expected: tiles already drawn stay drawn while they remain on screen; the status still reports the view as partial. A tile that vanishes while still visible is the finding this row exists to catch. **The status reading itself changed at that zoom** (the human's ruling, DECISIONS-PENDING entry 76 (1) — entry 66 (b)'s second batch): a view that read as fitting only because the part of it the app had enumerated happened to be complete now reads as over-budget / settled-partial instead, so at these far-out zooms expect the partial-view sentence where a "showing all" reading may have appeared before. That is the intended new reading, not a regression. **Judge:** while you pan at that zoom, does the picture hold together — the same areas staying drawn as they move across the screen — or do parts of it drop out and come back? And does the status sentence you get there match what you can actually see of the view — honest, or over-cautious? Describe what you see in your own words; the exact wording of the two sentences is K2's job, not this row's. |

**If anything deviates** (the ceiling-refusal banner appearing under the candidate arm instead of a
declared-partial status; the status text not matching either verbatim string; a hover producing a
wrong/arbitrary feature id instead of the below-resolution refusal, or vice versa at a zoom where
picking should be honest): stop, record the exact step and what you saw, and report it — do not
continue assuming it was unrelated. K5's own "nothing stood out" and K1's whichever-shape-K1-shows
are both named expected outcomes, not deviations.

## What `e2e/residency-harness.mjs` covers

Unlike Parts E–J's own dedicated DOM-assertion suites, `residency-harness.mjs` is the **measured**
campaign instrument `RESULTS.md`'s two dual-arm sections are built from — it drives the real app
over CDP and scores first-pixels/frame-time/budget-adherence, plus runs the smoke/regression passes
CUT-STATE's own ledger records green (fresh-session regression, candidate smokes exit-0 across all
steps). It structurally proves the candidate mechanism runs without crashing or leaving a stale
state, on this same fixture, many times over — but it asserts no wording, no color, and no felt
judgment, and (per Amendment 22, `RESULTS.md` §1 of both dual-arm sections) it has never yet run
against the 5 GB fixture, so it does not independently confirm G1 (rendered ⊆ authoritative; dedupe
exact) or G2 (zero error-shaped refusals) at the scale ADR-028's own Context section is actually
about — those stay the deferred 5 GB G1/G2 cells' own job, not this Part's and not this harness's,
at the scale that matters most.

## Part L — the residency-debt close: scoped Cancel, honest quiescence, live hover (residency-debt cut 1b)

The 1b cut's close bundles this sitting (CUT-STATE's own dispatch): Items A (scoped
cancellation + honest progress for the held queue), B (the settled-partial signal), and C (the K6
hover fix) all landed through reviewer gates to affirmative passes, with their properties
unit-pinned and C carrying its own E2E step (`stepK6`). What none of that can answer — the same
division of labor every Part here draws — is whether Cancel *feels* obeyed, whether "paused" and
"finished" read as honest accounts of a frozen queue and a settled fill, and whether the live
hover re-evaluation reads as protective. Those are docs/01 principle 7's own terms ("cancellable,
streaming, progress-reporting" as felt qualities), and they are this Part's ground. **Felt
verdicts are human-present by decision 24(g) — run this at the machine, not over RustDesk** (Part
K's result log shows the degraded-channel caveat remote judging forces). **No duration appears
anywhere in this Part** (ADR-018): every step asks what a wait or a stop *reads as*, never how
long it took.

**Scheduling notes, both decided at the sitting's own start:** (1) decision 34c — whether a scored
campaign cell rides this sitting — was deferred to scheduling time, leaning correctness-only; a
scored cell would need the full preregistration protocol, so the lean is to keep this sitting
purely felt. (2) **The 5 GB fixture is deliberately NOT in this Part** — entry 40's
producer-side tile-stream hang makes a 5 GB fill unable to complete regardless of the client, and
the felt verdicts this Part exists for need only the Polygons-scale fill below (its zoom-to-layer
window runs tens of seconds — ample to click Cancel mid-fill). The 5 GB Cancel-felt case rides a
later sitting, after entry 40's producer diagnosis.

**Pre-checks (before the app opens):** working tree on merged `main` (PR #22, `4549c35` or later),
suite green (`npx vitest run`, `npx tsc --noEmit`, `node e2e/citationIntegrity.test.mjs`); no
stale `spatial-ide-shell.exe` / `msedgewebview2` processes from earlier sessions (Task Manager or
`Get-Process`); `target/fixtures/slice-budgets/polygons-100k.parquet` present (regeneration
fallback in Part K); C: comfortably free (the fill writes no evidence, but a fresh src-tauri
compile in a disk-starved tree is the known trap — the main checkout's warm target avoids it).

Fixture and arm: `polygons-100k.parquet`, candidate arm at `fine` — the same fixture, hook, and
honest DevTools note as Part K (K2's exact console incantations; the absence of a shipped arm
control is unchanged and still worth noticing). **MANDATORY after EVERY Ctrl+R (added 2026-09-06, after the first half-sitting's verdicts turned out arm-unverifiable; [CORRECTED 2026-11-05: a reload does not set the arm to `"baseline"`]): after a reload the arm is the shipped default, `"candidate"`, and the tile-size level is unset (`null`), which a candidate session runs at `"medium"`, not this Part's `fine`. So after each Ctrl+R, re-arm per K2 (both calls resolve `{ok:true}`); then, before each open, run `await window.__SPATIAL_E2E__.getResidencyArm()` and require it to print `"candidate"`, and run `await window.__SPATIAL_E2E__.getResidencyTileSizeLevel()` and require it to print `"fine"`. A step whose arm and level were not both verified this way is recorded as unverified, not as a verdict.** Also
verified this sitting (`parcel`'s grid cell in `engine/src/fixture.rs`): this fixture is laid out row-major by id, so
the candidate arm's 10,000-row first look is a bottom STRIP of the layer. Since
open-first-look-fills-fit-view the open, when that first look completes, asks for the tiles of the view
it then shows, with no pan or zoom. "Zoom to layer" fits the union of what the map has held (the fit
anchor — DECISIONS-PENDING entry 42; KNOWN-LIMITATIONS item 61), not the dataset: after the open's fill
that is the strip and the tiles that fill loaded, which can be more than the strip. The rows below were
sighted when "at fit" meant the strip view; what they expect at fit is not sighted again since that change.

| # | Step | Expected outcome |
|---|---|---|
| L1 | **Block A reference, not itself judged. [CORRECTED 2026-09-06 after the sitting's trace — the original expected the over-budget settled suffix; on this fixture under 1b the fit view is WITHIN budget.]** Arm candidate/fine per K2 (verify the arm and the level!), open `polygons-100k.parquet`, let it settle, then click **Zoom to layer** and let the whole fill run to quiescence WITHOUT touching Cancel. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** The open now asks for the tiles of its own view when the first look completes, so tiles arrive, and that fill settles with a status sentence, before you click anything. Zoom to layer then frames the strip and the tiles the open's fill loaded, which can be more than the strip view this row was sighted on. Whether that view's covering set fits the render budget, and so which sentence speaks at its settle, is for the next sitting to record. **As sighted before the change:** The button fits the rendered strip (see the fixture note above), whose covering set fits the render budget — 1b's P6b made the truncated first look evictable, which frees ~900k vertices (the sitting's own trace: `evictedTileKeys: 1`, resident 19,082 → 9,352). So: **no status line at all during the fill** (until a within-budget fill settles it sends no status (L5 below has the account) — entry 36's own "re-earn at settle" rule), tiles arriving three at a time in row-major order over tens of seconds to minutes with only the liveness indicator as a signal, then at settle *"Showing all `<N>` features in view"* — IF the covering set was not truncated (entry 43: a truncated within-budget settle is silent by design). The over-budget sentence and string 4 do not appear here at all; they belong to a zoomed-OUT view. **Form the felt reference:** how does a long, text-less fill read? **Dated 2026-12-12:** on the build after piece `strings-g-st-status-line-words` the complete sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."*; the sighted history above keeps the old words. |
| L2 | Ctrl+R, re-arm per K2, reopen the fixture, click **Zoom to layer** again (**[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** tiles of the open's own fill arrive before the click, and the fill after the click can be shorter than it was, because the open's fill has loaded part of that view) — and this time, while tiles are visibly still arriving, click **Cancel**. | Filling stops; **everything already rendered stays on canvas** (the view is retained, not cleared); the status reads (verbatim) *"Filling stopped — showing `<N>` features already loaded; the rest of this view was not loaded."* **Judge (the repointed Cancel, rulings 32a/33b):** does the stop read as *obeyed the click* — visibly prompt, in-flight work actually dying rather than draining out — and does the wording read honest (it must never say or imply "complete")? |
| L3 | From L2's cancelled state, pan the canvas one ordinary drag in any direction. | Filling resumes for the newly exposed area — Cancel relieved the backlog without disabling tiling (the defect Item A existed to fix: the old lever was permanent). **Judge:** does the resume feel ordinary — indistinguishable from any fresh pan — with no sense the earlier Cancel left the canvas wounded? |
| L4 | **Lightly scoped — a timing-tight window, and a miss is not a deviation (Part I's I6 precedent).** Ctrl+R, re-arm, reopen — and click **Cancel** as early as you can after the open, while the very first (untiled) data load is still delivering. | If the frame is already established, Cancel now reaches the untiled stream too (entry 35's ruling) — the stop obeys just as in L2. If you catch the pre-frame window instead, the status reads (verbatim, ruled 2026-09-06) *"Tile filling stopped — showing `<N>` features already loaded; this view's first data load is still running and Cancel does not stop it."* — sticky until the state resolves. **Judge whichever you catch:** honest, or evasive? |
| L4a | **Lightly scoped; a miss is not a deviation.** Reopen the fixture as in L4. Click **Cancel** (in the Filter section, or in the Jobs tab) while the very first data load is still running, then at once drag the map downward by nearly its whole height. Touch nothing more. | After the click the status begins *"Tile filling stopped"*. After the drag that sentence goes and the line is empty. Then, with no further act, the map fills the view it now shows, the new ground at the top included, and the line ends with a sentence of a finished fill. It does not end with *"Filling stopped …"*. If you never see *"Tile filling stopped"*, the load had ended before your click; if that sentence turns to *"Filling stopped …"* before you let go of the map, the load ended too early for this row. Record a miss in both cases. **Judge:** does the map read as having taken your move up? |
| L5 | **Block B. [CORRECTED TWICE, 2026-09-06 — the original expected the paused suffix; a first correction (same day, code-read only) expected the over-budget sentence with a transient stall; the sitting's own trace then showed the fit view is WITHIN budget, so neither applies. This row now states what was observed and verified.]** Reproduce L1's fill (Ctrl+R, **re-arm per K2, then verify the arm and the level**, reopen, Zoom to layer) and watch the status line DURING the fill. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** The open's own fill now runs and settles first, and its status sentence shows before the click. What this row expects is for the fill after the click. **[CORRECTED 2026-09-07 — the "none at settle" half predates F2 (PR #24): a truncated within-budget settle now speaks string 6, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*, sighted by the operator on the 48-(a) build.] Expect no status text DURING this fill; at settle, string 6 if the covering set was truncated** — the fill's silence is by 1b's own design, not a miss: until a within-budget fill settles, `emitResidencyStatus` sends no status, except one `candidate-fill-progress` while the complete status, the partial one (string 6) or the failed-load one (string 5) it sent last is still standing, and `nextResidencyStatus` reduces that event to no status. A within-budget settle left incomplete by truncation was silent before F2, which DECISIONS-PENDING entry 43 recorded as silence representing state, the class entry 36 ruled against; since F2, `emitResidencyStatus`'s `settled-partial` branch sends `settled: "partial"`, which `residencyStatusText` renders as string 6 (`emitResidencyStatus` in `frontends/shell/src/residency/candidateArmSession.ts`; `nextResidencyStatus` and `residencyStatusText` in `frontends/shell/src/residency/residencyStatus.ts`). The `stalled` suffix (string 1) cannot appear in a within-budget view; its home is an over-budget view whose in-viewport tiles are unevictable (the 5 GB shape, behind entry 40). String 1's wording is ruled and BS3 unit-pinned; nothing in the close gates on sighting it live here. **What to watch instead:** whether the canvas fills to the edges of the view or stops with space left (the sitting saw it stop — entry 43's own case) — record which. The optional probe (paste BEFORE opening the dataset, then Open GeoParquet, then Zoom to layer — its printed "click Zoom to layer now" line skips the open step; ignore that wording): `(async()=>{const out=[];const t0=performance.now();const timer=setInterval(async()=>{const q=await window.__SPATIAL_E2E__.residencyQueuedTileCount();const el=document.querySelector(".residency-status");const text=el?el.textContent:null;const last=out[out.length-1];if(!last||last.q!==q||last.text!==text)out.push({t:Math.round(performance.now()-t0),q,text});},50);window.__L5_PROBE_STOP__=()=>{clearInterval(timer);console.table(out);return out.filter(s=>s.text&&s.text.includes("paused")).length+" paused sightings";};console.log("L5 probe armed — open the dataset, then click Zoom to layer; run __L5_PROBE_STOP__() after settle.");})();` — a queue count that reaches 0 with the canvas still incomplete is the truncation signature. |
| L6 | **[CORRECTED 2026-09-06.]** From L5's settled strip view (already within budget), zoom in several notches so the covering set is small enough not to truncate, and let it settle. **Then zoom OUT past the strip toward the whole layer and watch.** | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** Zoomed in: *"Showing all features in view. `<N>` features loaded, including any outside the view."* at settle — structurally gated on settled-complete (Item B: never while any covering stream is in flight or queued). **Judge:** does the claim arrive at a moment that feels *earned* — the fill visibly done — rather than optimistic? Zoomed out: the over-budget sentence *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* and, at settle, string 4's suffix. **Known finding, record don't chase (entry 44):** at this zoom the sitting observed tiles appearing for a moment and disappearing, one after another, ending with a single tile standing — ADR-028 Amendment 1's own reopen condition (partial in-viewport tiles evicted by the next admission). If you see it, describe it in your own words for the log. *(String 5, the failure-partial wording — "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." — is not staged in this row. A file with a row the map cannot read brings it, when other rows have reached the map and that row's area is in view and within the render budget (KNOWN-LIMITATIONS item 107; `broken-last-row.parquet`, the file of `e2e/broken-row.mjs`). It is ruled and unit-pinned. If it appears naturally at any point, record the step and judge it then.)* |
| L7 | **Block C — the hover readout across a camera change, forward direction.** Zoom in until individual polygons are clearly larger than a pixel, hover one until its `id <number>` readout shows, then — **pointer stationary** — zoom OUT (mouse wheel, no pointer movement): first by just ONE step, while the feature is still plainly big enough to tell apart, and then further, past sub-pixel scale. | **[UPDATED 2026-09-10 for entry 47 (the re-pick on camera settle) — this row's re-run is QUEUED FOR THE NEXT ACCUMULATED SITTING BUNDLE (`AI_DEVELOPMENT.md` rule 11); the result log below is the PREVIOUS build's and is not evidence for this text.]** While the wheel is still turning the readout never holds a stale id — below the declared threshold it refuses by name, above it it clears. **When the gesture stops, one fresh pick at the pointer's own pixel decides what you see.** After the one-step zoom-out (the case you reported on 2026-09-07: *"as long as I can tell on which feature I'm hovering, there's no reasono to remove the id"*) the same `id <number>` comes BACK — re-picked at the new camera, never a retained string. Past sub-pixel scale you get the named refusal instead, verbatim: *"Features here are below pick resolution — zoom in to inspect them."* — the refusal always wins over any id. **Judge:** does the readout keeping pace with the zoom read as the app staying honest under your hands — and does the id returning after the small zoom-out read as *right*, or as jumpy? |
| L8 | With the refusal standing from L7 and the pointer still stationary, zoom back IN above the threshold. | **[UPDATED 2026-09-10 for entry 47 — re-run QUEUED FOR THE NEXT ACCUMULATED SITTING BUNDLE (rule 11); the result log below is the PREVIOUS build's.]** Mid-gesture the refusal clears. **When you stop, the re-pick answers on its own, without you moving the mouse:** the ordinary `id <number>` readout returns if a feature really is under that pixel at the new camera, and nothing at all is shown if nothing is — never a guessed id (a pick that resolves nothing clears; a tile not yet resident there resolves nothing). Moving the mouse still behaves exactly as it always did. **Judge:** does the readout coming back by itself read as correct restraint finally paying off — or as the readout flickering unhelpfully (blank, then back)? |
| L9 | **Block D — the felt re-verdict, this sitting's deliverable.** Consider Blocks A-C together over the whole session. | Record, verbatim in the result log, your overall verdict on the residency behavior as it now stands: with a scoped Cancel, honest stall/settle wording, and a live hover readout — does the canvas at this scale now read as "never blocked: cancellable, streaming, progress-reporting" in docs/01 principle 7's own felt sense? This verdict is what closes the cut (rule 10 archive follows it) and what the LOD scheduling call (34c) builds on. |

**If anything deviates** (Cancel clearing the canvas or reading ignored; a status text matching
none of the verbatim strings above; "Showing all N" appearing while tiles are visibly still
arriving; an id surviving L7's zoom-out at a camera where you can no longer tell which feature is
under the pointer (entry 47 makes a RE-PICKED id correct there, a retained one still a defect); the
ceiling-refusal banner appearing under the candidate arm): stop, record the exact step and what you saw, and report — do not continue
assuming it was unrelated. L4's missed window, L5's paused suffix not appearing (a within-budget
view has no over-budget sentence to carry it), a text-less fill and a silent truncated settle
(entries 36/43 — by design, recorded), the zoom-out appear/disappear cycling (entry 44 — the
Amendment-1 reopen condition, recorded), and string 5 never appearing are all named expected
outcomes of THIS sitting, not deviations to stop for. The ceiling-refusal banner under a
VERIFIED candidate arm remains a stop-and-report deviation.

---

## Part M — the packaged build on a clean profile (release cut)

**RELEASE-0.1.md, Amendment 3, item 3, point 7 (the preregistration this Part discharges).** Every
Part above ran the app under `tauri dev`. This one runs the **installed NSIS artifact** (item G's
`npm run tauri build` output), on a **clean Windows user profile** — a fresh local account on the
reference machine, or a clean VM, the human's own choice — for the first time. **No perf steps
anywhere in this Part** (docs/08:62, CLAUDE.md's own non-negotiable); every expected outcome below
is quoted verbatim from a shipped string, never a duration.

**Publish rows (M8–M11) and the human's entry-53 word.** `RELEASE-0.1.md` Amendment 3's own premise
correction records that the ADR-017 exposure review's reduced form — Part M re-confirms the
already-discharged shell UI surface and sights the new ADR-025 refusal, with the pre-declared
fallback (publish descopes, hero ends at "style") standing if this Part finds the packaged surface
deviates — was put back to the human. **Entry 53 was answered (a) on 2026-09-08: publish ships.**
M8–M11 all carry that ruling in their own row headers: M10 and M11 from the item-10 branch that
rewrote them, M8 and M9 by the custodian's sweep on main at PR #34's landing (2026-09-09) — until
then they had kept a stale "[pending the human's entry-53 word]" bracket the ruling had already
overtaken. Items 2/3/3e proceeded either way (per Amendment 3's own closing line).

**M12 and M13 were added/rewritten on 2026-09-08 by release-cut item 1 (b)** (the ADR-020 config
mirror), on the human's ruling of `DECISIONS-PENDING.md` entry 61: M12 becomes the origin
**equivalence assertion** across all three build modes (it previously said only "not run here,
depends on item 1"), and M13 is new — a deliberate refusal on a **release-built** executable, the
one residual ADR-020 Amendment 1 §(b) states and its own §(f) could not close. Neither row needs the
clean profile: M13 in particular is run from the ordinary development machine, and only M12's mode 3
uses this Part's installed artifact.

**Pre-checks.** The NSIS artifact from item G, on removable media or a path the clean profile can
read; the four `manual_walkthrough_fixtures.rs` fixtures (Part A/B/C/D's own table, above) present
somewhere the clean profile can read them — regenerate with `cargo test -p spatial-kernel --test
manual_walkthrough_fixtures -- --ignored --nocapture` from a checkout first if they need copying
over, since nothing about the fixture *files* is committed. No admin rights needed anywhere in this
Part — `installMode: "currentUser"` is exactly the point.

| # | Step | Expected outcome |
|---|---|---|
| M1 | Install | Run the NSIS installer (`Spatial IDE_0.1.0_x64-setup.exe` — the v0.1.0 candidate built 2026-09-09 from main `998be05`, SHA-256 `712b30632e2c27078686f13defd1fe5462e723dbd4d9124fc010d6958b6aa45a`, 10,559,184 bytes, unsigned; confirm the hash before installing) as the clean profile's own ordinary (non-elevated) user. No UAC/admin prompt appears — `installMode: "currentUser"` (tauri-utils 2.9.3 `NSISInstallerMode::CurrentUser`: "doesn't require Administrator access") installs per-user, under this account only. |
| M2 | First launch | The app window opens: title/header **"Spatial IDE"** (the same string A1' asserts under `tauri dev`), no console attached, no crash dialog. |
| M3 | The Notices view, and `NOTICE.txt` beside the executable | Click the collapsed **▸ Notices** disclosure (in the Activity region's Notices tab: open the region first with **Ctrl+J** or its toggle in the top bar). It expands (**▾ Notices**) and renders the shipped notice text. Separately, in the install directory (found via the Start Menu shortcut's own "Open file location", or `%LOCALAPPDATA%\Spatial IDE\` — the per-user NSIS install root: the generated `installer.nsi` sets `$INSTDIR` to `$LOCALAPPDATA\${PRODUCTNAME}` in `currentUser` mode, and `productName` is "Spatial IDE"; an earlier draft of this row guessed `spatial-ide-shell`, corrected 2026-09-09 from the script — confirm from the shortcut if it differs), open `NOTICE.txt` in a text viewer. **Both** carry every string below, verbatim. They are listed **in the order they occur in the file**, with the line each was found at on the build this row was last regenerated against (62,081 lines in all), so an operator can read straight down rather than hunting: **(1) The header, at the top of the file (line 23).** **Re-quoted 2026-09-08 (RELEASE-0.1 item 9 landing; the two "OWED, not yet done" sentences this row previously quoted are REMOVED from the regenerated header, not merely reworded)** — quoted verbatim from the regenerated `notice()` header's scope paragraph, ABOVE everything else this row quotes — **re-quoted again 2026-09-08 (release-cut fix batch, MUST-FIX 3: the sentence this row quoted claimed "every third-party work actually compiled into three things", which over-claimed, since DuckDB's amalgamation compiles in sources no build manifest reports; the header is narrowed and the gap named)** — **re-quoted a third time 2026-09-08 (DECISIONS-PENDING entry 62 = (a): the named gap is CLOSED; the 26 works now carry their full upstream licence texts, so the scope sentence names four sources and no longer names a gap)**: *"This installed copy scopes wider, because the installed application carries more than the viewer alone: it enumerates every npm package compiled into the bundle VIEWER, every npm package compiled into the packaged frontend's OWN build (frontends/shell/dist, conveyed via tauri.conf.json's `frontendDist`), every Rust crate statically linked into the kernel/data-engine/renderer/protocol binary this application also embeds, and every third-party work embedded inside DuckDB's own amalgamated C/C++ source tree, which the data engine compiles in and which none of those three build manifests can see -- each in its own section below. That fourth section states its own, different source where it begins; it is the one set here that no build manifest reports."*; **(2) About 700 lines in (line 721, and line 743).** Verbatim: *"Geodetic Parameter Dataset, © IOGP (International Association of Oil & Gas Producers), used under the EPSG Terms of Use: https://epsg.org/terms-of-use.html"*; and, further down, under **"THE SPATIAL IDE APPLICATION, WHEN DISTRIBUTED AS AN INSTALLED PROGRAM"**, *"Its Corresponding Source, as AGPL-3.0 §6 (conveying non-source forms) requires, is available under route §6(d) (access from a network server) at: https://github.com/christopherdonini/spatial-ide"*. **(3) The first three of the four per-set sections, in this order:** the viewer's own **"THIRD-PARTY WORKS COMPILED INTO THIS VIEWER"** (line 751), then **"THIRD-PARTY WORKS COMPILED INTO THE PACKAGED FRONTEND (frontends/shell/dist)"** (line 3,338) and **"RUST CRATES STATICALLY LINKED INTO THE PACKAGED APPLICATION"** (line 5,000), each followed by real package/crate entries (react, `@deck.gl/core`, `duckdb`, `tauri`, … — the exact set is a build-manifest fact, not asserted here as a fixed list). **(4) Last, and far below all three** -- more than 54,000 lines below the Rust section, because those three carry their own licence texts too -- the FOURTH section, at line 59,854, its heading **"DUCKDB'S BUNDLED THIRD-PARTY SOURCES"** — **26** entry lines shaped `<lib> (third_party/<lib>) — <licence id>` (`brotli (third_party/brotli) — MIT`, … `zstd (third_party/zstd) — BSD-3-Clause`), each followed by that work's **full licence text**, not merely its name; its intro must state where the set comes from, verbatim: *"This set is therefore"* / *"enumerated from DuckDB's own UPSTREAM SOURCE TREE at the version the pinned crate corresponds to"* and *"It is"* / *"a manifest of a kind, and a checkable one, but it is not a build manifest."*; and the section must END with the line **"END OF THE DUCKDB BUNDLED THIRD-PARTY SOURCES SECTION"** (the sentinel `check:dist-notice` bounds the embedded notice by), which is the LAST line of the file (line 62,081): nothing follows it, so an operator who reaches it has reached the end and has seen all four sections. **The sentence this row quoted until 2026-09-08 — that the 26 works' *"license texts are NOT carried in this file"* — must NOT appear; nor must *"This gap is tracked, not silently shipped"*; and `*** BOOTSTRAP PASS` appears nowhere in the file** (the provisional-header sentinel a build must supersede within its own `npm run build`; `check:dist-notice` and `noticeByteIdentity.test.ts` both refuse a surviving one, and ADR-030's appended note lists "no bootstrap sentinel" among what this row must show — so an operator checking the installed artifact confirms it there too, on the bytes actually conveyed). **Byte-identity is the claim under test, scoped correctly, and already real** — `frontends/shell/src/notices/noticeByteIdentity.test.ts` asserts the shared VIEWER portion of `src/generated/NOTICE.txt` (from the "THE VIEWER" heading through the end of "THIRD-PARTY WORKS COMPILED INTO THIS VIEWER") is byte-identical to `renderer/bundle-viewer/dist/NOTICE.txt`'s own text — the two files are no longer identical AS WHOLES, by design (this package's own copy carries two more sections the published bundle's own copy never does) — plus a dist-level check (`npm run check:dist-notice`) that matches the generator's own per-entry line shape at true line start, inside the right section, and requires each section's entry count to equal its own build manifest's (release-cut fix batch, SHOULD-FIX 5: the previous "every name appears" wording was a substring test, and measurement showed it could not fail for a dropped entry); this step is the felt/visual confirmation on the real, installed artifact. **Also open the THIRD notice file the installer places (release-cut fix batch, MUST-FIX 1): `bundle-viewer\NOTICE.txt`, inside the install directory's own `bundle-viewer\` folder** (`tauri.conf.json`'s resource glob copies the whole published viewer `dist/` there, `NOTICE.txt` included). It is the bundle viewer's OWN notice, not the application's, and its header must say so: present verbatim, *"Installed inside the packaged application, at bundle-viewer\NOTICE.txt (tauri.conf.json's own resource glob), this file is the VIEWER's OWN notice"*, and — **re-quoted 2026-09-08 (item 9's closing commit, architect advisory A2: "complete" asserted more about the file it points at than that file asserts about itself, which names an open gap outright; "application-wide" states the scope instead)** — **re-quoted again 2026-09-09 (release-cut fix batch on the entry-62 piece, architect Q4: the sentence named three sets, which stopped being complete the moment the fourth section landed; it now names four)** — *"The application-wide notice set -- covering this viewer, the packaged frontend's own npm dependencies, the Rust crates statically linked into the application, and the third-party works inside DuckDB's own amalgamated C/C++ source tree -- is the separate NOTICE.txt installed beside the executable"*. That second sentence is the one an installed reader needs and the one this file used to get wrong (it previously said those further sets were owed and not yet done, which stopped being true when the generator started producing them). **Declared observation, and the only number this row asserts:** the ▸ Notices disclosure must actually EXPAND and RENDER on the installed artifact, not merely exist — the panel's payload is `src/generated/NOTICE.txt` imported `?raw`, **3,186,905 bytes** on the build this row was last regenerated against (the entry-62 amalgamation piece as landed with its fix batch, 2026-09-09; 3,186,855 B at that piece's first regeneration and 3,073,859 B before it — nearly all of the difference is the fourth section: ~107 KB of pinned upstream licence text for the 26 works, plus the section's intro and the widened header, and the last 50 bytes are the fix batch's own header wording), so it is a single ~3.2 MB string handed to the DOM at click time, which is exactly the size at which "the disclosure opens but paints nothing" is a plausible failure and only a human on the real install can rule it out. |
| M4 | Open a GeoParquet in an admitted CRS | Click **Open GeoParquet…**, select the `100k-happy-path.parquet` fixture (EPSG:2056/CH1903+ LV95 — one of the CRS catalog's two admitted entries since PR #32 landed EPSG:3857 on 2026-09-08, ADR-026; an earlier draft of this row said "one admitted entry"). A summary appears exactly as Part A's A3 describes; the canvas renders. |
| M5 | Filter | In the filter panel, type `zone = 'residential'` (or any predicate the fixture's schema admits) and click **Apply** — Part E's E2. The filtered view renders; `.filter-active` shows the applied predicate verbatim. |
| M6 | Style — by literal (ADR-023) | Expand **▾ Style** and set a fill colour/opacity/outline **by literal value** (Part F's F2/F4) — there is no "colour by attribute" control anywhere on this canvas, by design: ADR-023 states, as a limitation and never a product choice, that *"the working canvas styles by literal only; the hover panel shows `id` only; and the hero slice's 'colour by attribute' moment lives in the published bundle rather than in the shell."* The edit re-renders the resident set with no re-query (Part F's own claim). |
| M7 | Residency on the flipped arm, at an over-budget zoom | Reopen with **`polygons-100k.parquet`** (Part K's own fixture, `target/fixtures/slice-budgets/`, regeneration command in Part K above), let it settle at its initial fit-to-extent view, then click **Zoom to layer**. Unlike Part K2, this Part sets nothing via DevTools first — a packaged build's own shipped default (`DEFAULT_TILE_GRID_LEVEL = "medium"`, `tileGridConstants.ts`; the tile-size *switch* stays dev-only, item 7's own design, so a packaged build cannot reach K2's scored `"fine"` level at all). Record whichever of the two shapes appears: **within budget**, *"Showing all `<N>` features in view"* (`residencyStatusText`, `"candidate-within-budget"`), or **over budget** (verbatim, `"candidate-over-budget"` branch), one of *"Showing `<N>` of ~`<M>` features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them."* or *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*. **Either is a pass for this step** — what matters is that **no red-bordered ceiling-refusal banner appears at all** (that shape, Part D's own, is reachable only via the dev-only arm switch, absent from a packaged build's UI): the shipped default is the declared-partial-view contract, never the baseline refusal. If the within-budget case appears, zoom out further, in ordinary mouse-wheel steps, until the over-budget sentence appears, and record it then. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* and the over-budget sentence with no total reads *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*; the sentence with a total is unchanged. |
| M8 (entry 53 ruled (a) on 2026-09-08 — publish ships, re-confirmed on the artifact here) | Publish — the plain-outcome sentence | Reopen `100k-happy-path.parquet` (M4's own dataset — a fresh open, since M7 moved on to `polygons-100k.parquet`) and reapply M6's style if you want the published bundle to carry it. A filter is not carried: with M5's filter applied, the dialog says so (G8). Click **Export interactive map…**, pick a destination, and read the approval dialog in full (Part G's G3). The shaded plain-language sentence names the concrete outcome exactly as G3 describes (e.g. *"This will create a folder named … containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest."*). Type the destination's own final path component and confirm; the dialog closes to a quiet **"Exported."** summary (G5), no duration anywhere. **Dated 2026-12-10:** the above records the packaged v0.1.0 build, which had the dialog. On the build after piece `g3-export-of-a-new-local-folder` the same step reads the summary's outcome sentence before any click (Part G's G2), has no dialog or typed phrase, and ends, after the Save picker's accept (G5), at the same quiet **"Exported."** summary. **Dated 2026-12-14:** on that later build the summary is read with the Export section open (Part G's G1 and G2). A filter is still not carried, and with a filter active the summary carries a filter sentence below its row-scope sentence (G8). Part G's G3 is now the Save picker step, and the outcome sentence is in G2. |
| M9 (entry 53 ruled (a) on 2026-09-08 — publish ships, re-confirmed on the artifact here) | `--audit-show`, re-confirmed on the packaged artifact | **The audit log is PER-USER, not machine-wide** (`kernel/src/permission/audit/log.rs`'s `resolve_log_path`: `%LOCALAPPDATA%` resolves under the CURRENT Windows account) — a release-cut fix batch correction to an earlier draft of this row, which wrongly said reading it as the operator's own ordinary account would find M8's own attempt. It will not: M8 ran as the CLEAN profile's own account, so its log lives under THAT account's `%LOCALAPPDATA%`, invisible to a `--audit-show` run as any other account pointed at ITS OWN default. Two ways to read it correctly, either is fine: **(a)** run the dev checkout's `--audit-show` FROM the clean profile itself, if a Rust toolchain is available there (`cargo run -p spatial-kernel --bin publish-bundle -- --audit-show` from a checkout, or a copied `publish-bundle.exe`); or **(b)**, simpler when it is not, run it from the operator's OWN ordinary account with `SPATIAL_IDE_AUDIT_LOG` set to the clean profile's own absolute path — `C:\Users\<clean-profile-account-name>\AppData\Local\spatial-ide\audit\publish.jsonl` (the packaged installer ships no `publish-bundle` CLI itself; only the shell's Tauri executable and `bundle.resources`, so `--audit-show` always needs a dev checkout SOMEWHERE, same precondition Part G's G6/Part H's H9 already carry). One plain sentence per intent/outcome pair, G6's own format: the legibility claim under re-confirmation is that a packaged-app attempt reads exactly as legibly as a dev-tree one already does, not a new property. |
| M10 (entry 53 ruled (a) on 2026-09-08 — publish ships, re-confirmed on the artifact here) | The ADR-025 refusal, on a source above the reader's ceilings — now refused BEFORE the pin (RELEASE-0.1 item 10) | With `parcels-5gb.parquet` admitted FRESH in this Part (Part H's fixture, 3,300,000 rows — above `MAX_FEATURES` = 2,000,000; a fresh admission, not H6's — `ContentPin` lives in memory, per app instance, not persisted across sessions), click **Export interactive map…**, choose **Whole dataset**, and pick a destination. **This row's own shape changed with RELEASE-0.1 item 10 (DECISIONS-PENDING entry 7's ruled pre-fix), and this is where that shows up live**: the predictable ADR-025 checks now run BEFORE the pin, via a pin-free kernel function (`spatial_kernel::publish::preflight_pinless`), and this fixture's feature count is already known without one — `IdentityMode::NativeUnique` means `Dataset::open`'s own uniqueness scan already counted every row (`kernel/tests/scale_pass.rs::spec_5gb`), so `ds.identity().verified_rows()` is `Some(3300000)`, predictable with no hash at all. Expect the refusal to render without a "Preparing…" wait this time, because the whole-file SHA-256 (`ContentPin::take`) never runs for this attempt: the ceiling refusal fires first and the pin phase is never reached. (A source that is BOTH unpinned and over-ceiling now refuses `ReaderCeilingExceeded` before `SourceNotPinned` would ever have had a chance to fire either — the reordering's whole point.) The native picker's own path is already resolved and converted by this point (it ran first, in `binding_publish_prepare`), so what is true is narrower than an earlier draft of this row claimed: **the approval (typed-phrase) dialog never opens**, not that nothing was acted on yet. The typed refusal renders in the Export section instead (verbatim, `kernel/src/publish/error.rs`'s `PublishError::ReaderCeilingExceeded` Display, unchanged by this piece): *"refused: this publish is predicted to exceed the bundled viewer's declared ceiling MAX_FEATURES — limit 2000000, predicted 3300000 — before any bytes were written (ADR-025: refuse, typed, at preflight; reopens when a second reader exists). Instead, publish the current-viewport bbox instead of the whole file (the viewer's ceilings apply to what a bundle carries, not to what the source dataset holds)"* No destination is created — confirm the folder is absent or empty. **The named residual, stated rather than exercised here**: a dataset admitted `DeclaredNotVerified` (skip-uniqueness-check route) has no predictable feature count either way — its pin still runs and the attempt can still reach the approval dialog; over the ceiling it is refused only once the publish runs, by the write-time `MAX_FEATURES` check (`ceilings::check_streamed_features`, in the partition loop), as `publish.ceiling_exceeded` and not `publish.reader_ceiling_exceeded`, before the partition that would cross the ceiling is written, with nothing left at the destination (no product route opens a dataset `DeclaredNotVerified` — the wire carries no skip-uniqueness field — so ordinary use does not reach this); `parcels-5gb.parquet`'s `NativeUnique` identity means this walkthrough step does not exercise that residual, by construction. **By design, this refusal produces NO audit record at all** (`kernel/src/permission/boundary.rs`'s own "what is not audited" list; `boundary::execute`'s first fallible call is `preflight(req)?`, before the audit log is even opened for writing — and this refusal, from RELEASE-0.1 item 10 on, does not even reach `publish::prepare`/`preflight`, let alone `boundary::execute`, so it is outside that enumeration's scope by construction, not merely covered by it) — M9's `--audit-show` run will not show this attempt, and that absence is correct, not a gap to chase. **Dated 2026-12-10:** the above records the packaged v0.1.0 build. On the build after piece `g3-export-of-a-new-local-folder` this refusal arrives with the summary, as soon as the Export section is open with **Whole dataset** chosen, because `compose_summary` calls `preflight_pinless`, whose ceiling checks (`check_reader_ceilings`) refuse the same source; no picker opens, **Export interactive map…** stays disabled, and no pin, grant or audit record exists for it. The write-time check (`check_streamed_features`) is not part of the summary. |
| M11 (entry 53 ruled (a) on 2026-09-08 — publish ships, re-confirmed on the artifact here) | The bundle opened in a browser | Serve M8's own bundle (`node scripts/serve-bundle.mjs "<M8's destination>" <a fresh port>`, Part F/G's own command, run from a checkout of `renderer/bundle-viewer` — this step alone needs the dev tree, since the packaged app does not ship that server script). The bundle viewer loads and renders M6's own style, exactly as Part G's G7 describes. |
| M12 (rewritten 2026-09-08 by release-cut item 1 (b)) | The origin equivalence assertion, in all three build modes | **The assertion, in full:** in each of the three build modes — (1) `npm run tauri dev`; (2) `npx tauri build --debug --no-bundle`, the produced executable run **directly** from `frontends/shell/src-tauri/target/debug/spatial-ide-shell.exe`, not installed; (3) the **installed** `tauri build` artifact this Part's M1 installs — the app's session log (`%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log`) carries a pinned-origin line, `data-plane expected origin (config mirror): <origin>`, and an `origin-self-check ok pinned=<origin>` line, and **the two name the same origin**; AND, in the same session, **one data-plane upgrade is admitted**: open a fixture (M4's `100k-happy-path.parquet` is fine) and confirm one `viewport_query` stream actually reaches the canvas — features drawn, no 403, no admission refusal in the log. Expect `http://localhost:5180` in mode 1 and `http://tauri.localhost` in modes 2 and 3 (ADR-020 Amendment 1's config mirror; the origin differs by mode, the AGREEMENT is what this row asserts). **Observed so far, stated exactly:** the log-line PAIR only, and only in modes 1 and 2, on `b78fa6d` (`eb46429` before this branch's second rebase) — `session-1788855035.log` (mode 1) and `session-1788855843.log` (mode 2), quoted in ADR-020 Amendment 1 §(f)(i)/(ii). **No admitted upgrade has been observed in ANY mode**, and mode 3 has not been run at all: both are this row's own work, here, on the real installed artifact. |
| M13 (added 2026-09-08 by release-cut item 1 (b)) | A deliberate refusal on a release-built executable (the `blocking_show()` residual) | **Why this row exists:** ADR-020 Amendment 1 §(b)'s fail-closed bullet states a reliance — `refuse_to_start` calls `blocking_show()` on the main thread, against `tauri-plugin-dialog`'s own "should *NOT* be used when running on the main thread context" — and an honest residual: that path has only ever been exercised on a **dev** build (§(f)(iv)), never on a release-built one, where `main.rs`'s `windows_subsystem = "windows"` leaves no console and a hang would be **silent**. This row exercises it. **Steps:** (a) write a config overlay setting `app.windows[0].url` to `"https://example.test/"` — copy `app.windows[0]` out of `src-tauri/tauri.conf.json` and change only `url`, the idiom `e2e/lib.mjs`'s `writeConfigOverlay` and `e2e/writeMeasureConfigOverlay.mjs` already use, writing it under `e2e/out/` (gitignored); (b) `npx tauri build --no-bundle --config <that file>` from `frontends/shell` (`--config` is accepted by `tauri build`, verified 2026-09-08 against `@tauri-apps/cli` 2.11.4's own `--help`: *"JSON strings or paths to JSON, JSON5 or TOML files to merge with the default configuration file"*; `--no-bundle` skips the installer-bundling step — `tauri.conf.json:27`'s `"targets": ["nsis"]` — which this row has no use for); (c) run `frontends/shell/src-tauri/target/release/spatial-ide-shell.exe` **directly**, by double-click or from a shell. **Expected outcome, all three together:** the native dialog **"Spatial IDE could not start"** appears (there is no console in this build — nothing is printed anywhere); dismissing it exits the process with code **1** (`$LASTEXITCODE` from PowerShell, or `echo $?`); and the newest `%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log` contains **exactly one line**, an `error` line naming `WebviewUrl::App` — the same shape §(f)(iv) quotes verbatim from `session-1788864076.log`. **A hang instead of a dialog is the finding this row is looking for** — if the process sits with no window and no exit, record that: it is the residual coming true, not an operator error, and the log line written *before* the dialog is what proves the refusal happened at all. |
| M14 (added 2026-09-13 by the release/0.1.0 fixes; DECISIONS-PENDING entry 85) | "Zoom to layer" under a row filter | Open `100k-happy-path.parquet` (M4's own dataset). In the filter panel apply `id < 100` (Part E's E2). Click **Zoom to layer** — the filtered features fill the view. Wheel out several notches, then click **Zoom to layer** again. **Expected:** the second click returns the camera to the filtered fit exactly as the first did. A second click that leaves the view where it was is the finding (sitting 2's M5 (c), fixed on RC2 by entry 85: the fit's camera write is no longer ignored when it equals the previous one). Record what the second click did, in words. |
| M15 (added 2026-09-13 by the release/0.1.0 fixes; DECISIONS-PENDING entries 84 and 87) | The residency status under a row filter | With M14's filter still applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** Entry 84 (fixed on RC2) makes a tile that returns no rows under the filter count as loaded; entry 87 (open at this writing) is a second cause of the same sentence — filtered per-tile queries dropped before any stream is issued — so on RC2 the settled-partial sentence (*"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*) may still appear here. If it does, that is entry 87's finding, not a regression of entry 84 (whose fix is pinned at the unit level); if the within-budget sentence (*"Showing all `<N>` features in view"*) appears instead, record that. Either outcome is recorded, not judged, by this row. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* |
| M16 (added 2026-09-14 by rule 11; DECISIONS-PENDING entry 87. The promise this row discharges, verbatim — `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md:63`: *"one walkthrough row per entry (87: the settled sentence under a filter; 88: the hover through a zoom gesture; 89: the refusal's onset and the cursor), committed with blank result logs and queued into the next sitting bundle (AI_DEVELOPMENT rule 11)"*. That clause names **no Part** — see the placement note below this table.) | The settled residency status under a filter, on a build carrying entry 87's fix | **This is M15's own step, re-run.** With `100k-happy-path.parquet` open, M14's filter (`id < 100`) applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** **Expected — the preregistration's §2.4 test (4), verbatim (`governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md:24`):** *"under the filter and after the zoom-out, no PREMISE BROKEN record, every covering tile reaches a terminal, and the status settles to the within-budget sentence"*. At this row's own level (paraphrase, since §2.4's words describe the automated assertion, not the screen): the within-budget sentence *"Showing all `<N>` features in view"* is what settles, and **not** the settled-partial sentence *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* (both quoted from M15's own row, which quotes the shipped strings). The partial sentence appearing here **is the finding** — entry 87's defect still standing — and is recorded as such, not as a new defect. **The refusal half (optional, record-only):** open the newest session log (`%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log`, M12's own path) and look for `tile-stream-mint-refused` lines. Such a line is **not by itself** a deviation: §2.3 (i) exists so that a refusal is named rather than dropped — before it, verbatim (`:15`), the shell's bare `catch` *"deletes the tile's state with no log, no trace, no status, no requeue"*. A *spurious* refusal is one that stands while the status still settles to the partial sentence; record the count and one line verbatim if any appear. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* |
| M17 (added 2026-09-14 by rule 11; DECISIONS-PENDING entry 88. **Runnable once `shell/hover-confirming-marker` lands** — at this row's writing that piece is in flight, so the row is written against the RULED behaviour, not against anything built.) | The hover readout across a camera change — the labelled "confirming…" state | Zoom in until individual polygons are clearly larger than a pixel (L7's own setup), hover one until its `id <number>` readout shows, then — **pointer completely stationary** — wheel ONE notch and watch the readout *through* the notch and again after the camera settles. Repeat three ways: a notch after which the same feature is still under the pointer; one after which a *different* feature is; and one after which nothing is (or everything is below the threshold). **Expected — the human's ruling, quoted verbatim from `DECISIONS-PENDING.md`, "RULED 2026-09-14 — question set B of 4", B1:** *"Between a camera change and its settle re-pick, the standing id stays visible with a plain, muted marker — "id 6430 · confirming…" — never the bare id. The marker is removed only by a re-pick result: if the re-pick confirms, the marker drops; if it finds a different feature, the readout changes to it; if it finds none or below-threshold, the readout becomes the refusal or clears. A stale id is never served without its marker (ADR-010 rule 5), and the marker never outlives a settle."* **PASS/FAIL** (this row's own reading of those words, labelled as such): FAIL is a bare, unmarked id shown at any moment between the notch and the settle; a marker still standing after the camera has settled; or a marker that disappears without a re-pick result behind it. PASS is the three repeats each ending as the ruling names. **Also sighted here, and only here** — B1's closing sentence, verbatim: *"Wording sighted live at the sitting; the state itself is ruled now."* Judge the marker's **wording** (*"id 6430 · confirming…"*) in your own words; the state itself is not up for judgment at this row. |
| M18 (added 2026-09-14 by rule 11; DECISIONS-PENDING entry 89 — two halves. Half (a) is runnable now; **half (b) is runnable once the 9 px constant lands** — in flight on the same branch at this row's writing.) | (a) the crosshair cursor while hovering; (b) the refusal's onset at features of roughly 5, 9 and 15 px | **(a) The cursor.** Move the pointer over the canvas with no button down, then press and drag it. **Expected — the preregistration's §4.3, verbatim (`POLISH-87-88-89-PREREGISTRATION.md:44`):** *"`getCursor` returns `"crosshair"` when no button is down and `"grabbing"` while dragging — exactly two values, no `"pointer"` (there is no click affordance to signal)"*. FAIL is any third cursor — in particular a pointing hand, which would signal a click affordance that does not exist. The human's own word on this half, B2's closing sentence verbatim: *"Crosshair cursor while hovering: no objection."* **(b) The threshold — the sitting row the ruling itself asks for.** Quoted verbatim from `DECISIONS-PENDING.md`, "RULED 2026-09-14 — question set B of 4", B2: *"9 px sighted as the declared threshold — a declared choice recording the 2.27 px measured figure and its caveats beside it, never presented as a measurement. Rationale in the constant's comment: human pointer targeting, not pixel resolution, decides whether "which feature" is answerable. Revisable only by a walkthrough-recorded felt verdict (a sitting row hovering features of roughly 5, 9 and 15 px), never by a guess."* **Do it:** find three cameras at which a typical polygon reads as roughly **5 px**, roughly **9 px** and roughly **15 px** across — by eye; the code compares against, verbatim (`POLISH-87-88-89-PREREGISTRATION.md:40`), *"the **average** resident feature's own geometric extent"*, so "roughly" is the operative word and no measuring is asked of you. Hover at each and **record verbatim what the readout says**: the ordinary `id <number>`, or the named refusal *"Features here are below pick resolution — zoom in to inspect them."* (L7's own quotation of the shipped string). **Expected** (this row's paraphrase of the declared comparison, not a quote): the refusal at the ~5 px camera, an id at the ~15 px camera, and either one at ~9 px — what appears at the line is recorded, not judged. **The felt verdict this half exists for:** does the refusal arrive too early? The tension is pre-recorded in §4.2, verbatim (`:42`): *"entry 47's sharpened criterion (`DECISIONS-PENDING.md:1188-1194`) pulls the other way — an earlier refusal necessarily refuses at some cameras where the operator could still tell which feature is under the pointer. The trade is the human's."* Your words here are the only thing that may move the value (B2, above: revisable *"only by a walkthrough-recorded felt verdict"*, never by a guess). |

**If anything deviates:** stop, record the exact step, and report it, same as every earlier Part.
M10's refusal and M9's audit-log format are the expected outcomes of THIS Part, not deviations.

**M16–M18 — where these rows sit, and why (the rows' own placement note, written with them on
2026-09-14).** The polish preregistration's Operator clause
(`frontends/shell/POLISH-87-88-89-PREREGISTRATION.md:63`) promises one walkthrough row per entry
but **names no Part**, so this placement contradicts nothing in it and nothing in it needed
correcting — that file is append-only and was not edited. They are here because Part M is the live,
still-unrun Part whose result log is open, and because M14/M15 — added by the release/0.1.0 fix
batch for entries 85/84/87 — are the same filter/residency family M16 continues. **What they do NOT
inherit from this Part:** none of the three asserts anything about the packaged NSIS artifact or the
clean profile, and none of them needs either. Run them on whatever build the next accumulated
sitting bundle runs (`AI_DEVELOPMENT.md` rule 11) — `tauri dev` is fine — and record that build
beside the result. M17 and M18 are the hover family of L7/L8, whose own re-runs are already queued
for that same bundle; running the four in one block is the sensible order.

---

## Part N — Brief A: admission, provenance and the session identity tier (P6)

This Part is the walkthrough two preregistrations require — it discharges them once it is run and its
result log is filled, not before: `engine/ADMISSION-PREREGISTRATION.md` §12b, gate G-A7 (Part N
operator-verified); and P3b's own record of what it owes this file,
`frontends/shell/OWNER-INVALIDATION-PREREGISTRATION.md` §9's Operator bullet. **No duration in any
row or expected outcome below** (`docs/08_Testing.md`; `engine/ADMISSION-PREREGISTRATION.md` §1,
boundary 10/A6, ADR-018) — every expected outcome is a shipped string, quoted verbatim with its
source `path:line`, never a time, a rate, or a smoothness judgment (the Sitting estimate, below, is
scheduling for the custodian, not a claim about the app). All `path:line` cites below were re-read at
commit `3b23a20c220c47f2774d27f976546039e2a6c249` (`3b23a20c220c`, origin/main at this rewrite — a pin,
not a claim origin/main reads this way forever). The prior pin was `158d450`; PR #93's describe-fields
landing changed two files this Part cites, each re-read whole at the new commit:
`frontends/shell/src/admission/describeSummaryText.ts` and `frontends/shell/src/admission/DescribeSummary.tsx`
(N1's and N3's own rows, below); the file this Part's N3 row previously cited,
`frontends/shell/src/skp/__tests__/fixtures.test.ts`, is no longer cited by any row of this Part. Every
quote was copied from the cited file by direct read, never from memory or from a preregistration's
paraphrase — the reviewer byte-compares each.

**Fixtures this Part reuses — nothing new is written for it.**

| Fixture | Path | Used by |
|---|---|---|
| Compat-corpus file #8 (`crs:format-default`) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal\ogr2ogr-epsg4326-default.parquet` — sha256 `79dabf9db66acad5c3adf6c001d1be2a68ecb4ea08afd73690dfaa1519a96bb7` (`target\fixtures\compat-corpus\MANIFEST.json`'s own `sha256` field; first 12 hex `79dabf9db66a` matches `engine/ADMISSION-PREREGISTRATION.md` §3 row 8) | N1, N5 |
| Compat-corpus file #3 (`axis:format-override`) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\geopandas\gp-epsg4326-covering.parquet` — sha256 `bbb8d0bcb0c3ef76687cf81cebcdabbe67c12bfa6e03b3a97a2c9cb6d25de265` (first 12 hex `bbb8d0bcb0c3`, §3 row 3) | N2 |
| Compat-corpus file #1 (declared, x-first, session-ordinal identity — no CRS-provenance question) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\geopandas\gp-epsg2056-intkey.parquet` — sha256 `66afc49203cb97ba72fd347cd27964832965bd8bffbf8db498aa18b5f6ab38f9` (first 12 hex `66afc49203cb`, §3 row 1) | N3 |
| Explicit-null (F-3) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\no-crs-refused.parquet` (Prerequisites table, above — unchanged since Part B/I) | N4 |
| 100k happy path, two copies of it opened through a junction | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet`, copied to `partN-targets\a` and `partN-targets\b` before the sitting and opened through the junction `partN-link` (Before N1, below) | N6, N8 |

All three compat-corpus files carry 240 rows each (`MANIFEST.json`'s own `observed.row_count`) — a
240-row open, not a 100k-scale one.

| # | Step | Expected outcome |
|---|---|---|
| N1 | Click **Open GeoParquet…** and select the file above (compat-corpus #8 — an absent `crs` key over source data whose own upstream declared EPSG:4326 lat-first; §3 row 8's own `collection_note`). | The summary appears; the **Row count** line reads `not established (not-established)`, not a `240 (...)` figure — `DescribeSummary.tsx:12-15`'s ternary takes its `value === null` branch because the session tier's `verified_rows()` is `None` (`engine/src/identity.rs:221-229`'s `new_session_ordinal`), which `kernel/src/skp.rs:1019-1023` maps to `RowCount { basis: "not-established", value: None }` (the `None` arm, `:1023`). The native/mapped tier's own basis string, `identity-uniqueness-scan-full-file` — used only when a scan actually ran — is the `Some` arm's own text (`kernel/src/skp.rs:1021`); it does not appear on this file. (240 is the fixture's true row count, per the fixtures table above — not a number this screen states.) The **CRS** line reads `OGC:CRS84 — format-rule, axis order longitude,latitude` — the template `` `${crs.identifier} — ${crs.source}, axis order ${crs.axis_order}` `` (`frontends/shell/src/admission/describeSummaryText.ts:27`), filled with `identifier` `OGC:CRS84` (`FORMAT_DEFAULT_CRS`, `engine/src/geoparquet.rs:44`), `source` `format-rule` (a file-arm CRS is re-stamped to this label only when the format DEFAULT applied — `engine/src/dataset.rs:467-471`; the label string itself is at `engine/src/crs.rs:107`), and `axis_order` `longitude,latitude` (`AxisOrder::LongitudeLatitude`, the absent-key R-C2 branch, `engine/src/geoparquet.rs:524-539`). No refusal panel. The **CRS provenance** row reads `crs:format-default, axis:format-override` — `crsProvenanceLine`'s `` `${crs.provenance}, ${crs.axis_provenance}` `` template (`frontends/shell/src/admission/describeSummaryText.ts:47-49`, rendered at `DescribeSummary.tsx:47`), filled with `crs.provenance` `crs:format-default` (`CrsProvenance::FormatDefault`, `engine/src/geoparquet.rs:95`) and `crs.axis_provenance` `axis:format-override` (`AxisProvenance::FormatOverride`, set alongside the CRS default itself by the absent-key R-C2 branch, `engine/src/geoparquet.rs:535`, `.as_str()` at `:114` — confirmed against this exact file by the corpus run, `engine/ADMISSION-RESULTS.md:19`). The **Session identity** row is on screen here too — this fixture is session-ordinal (`engine/ADMISSION-RESULTS.md:19`, compat-corpus #8) — and its reading is N3's. The **Display convention** row is on screen here too, last in the list (`DescribeSummary.tsx:56-61`) — this fixture is a geographic-degrees CRS (`OGC:CRS84`, above) — reading, verbatim, `no coordinate value is transformed; the display convention is equirectangular` (`engine/src/crs.rs:54`, `GEOGRAPHIC_DISPLAY_CONVENTION`, carried through unchanged by `displayConventionLine`, `describeSummaryText.ts:67-69`). This row's own cites into `DescribeSummary.tsx` and `describeSummaryText.ts` were re-read at `037c69e`, after this Part's own preamble pin. Record whether the **Display convention** label reads clearly — the same prompt N3 poses below for its own two row labels — its wording being the human's to settle. |
| N2 | Click **Open GeoParquet…** and select the file above (compat-corpus #3 — the SAME real-world CRS as N1, WGS 84 longitude/latitude, reached because THIS file itself declares `EPSG:4326` lat-first and the format's WKB axis override applies; §3 row 3). | The summary appears; the **Row count** line reads `not established (not-established)`, the same session-tier rendering N1's row explains (`DescribeSummary.tsx:12-15`; `kernel/src/skp.rs:1019-1023`, `None` arm `:1023`) — this file's identity is session-ordinal too (§3 row 3). The **CRS** line reads `EPSG:4326 — file, axis order longitude,latitude` — same template (`describeSummaryText.ts:27`), filled with `identifier` `EPSG:4326` (the file's own declared identifier), `source` `file` (unchanged from N1's `format-rule`: only a format-DEFAULT admission is re-stamped, `dataset.rs:467-471` again — this file's CRS is declared, so `crs::admit`'s file arm keeps `CrsSource::File`, `engine/src/crs.rs:199-213`), `axis_order` `longitude,latitude` (the file's own declared `latitude,longitude` order is flipped to the WKB-established x-first reading here — `data_order_under_wkb_rule`, `engine/src/geoparquet.rs:499-508` and `:567-573`; the ORIGINAL declared order is retained internally per boundary 1 but is not rendered anywhere in this build — `crs.provenance`/`crs.axis_provenance` are declared at `frontends/shell/src/skp/types.ts:89,92`, read by no component). **The sight itself:** N1 reads `OGC:CRS84 — format-rule, ...`, N2 reads `EPSG:4326 — file, ...` — distinguishable by identifier and by source word (not by the axis-order text, which is identical on both). Record whether this reads as clearly distinguishable to you at a glance. |
| N3 | Click **Open GeoParquet…** and select the file above (compat-corpus #1 — a declared, x-first EPSG:2056 file whose only integer column is `parcel_id`, not `id`; admitted-as-declared, session tier; §3 row 1). | The summary appears; the **Row count** line reads `not established (not-established)`, same as N1/N2 (`DescribeSummary.tsx:12-15`; `kernel/src/skp.rs:1019-1023`, `None` arm `:1023`). The **Identity** line (`DescribeSummary.tsx:28-29`) reads `session-ordinal:file_row_number — by-construction-within-generation` — the template `` `${identity.source} — ${identity.uniqueness}` `` (`describeSummaryText.ts:38`), filled with `identity.source` (`format!("session-ordinal:{FILE_ROW_NUMBER_COLUMN}")`, `engine/src/identity.rs:84`, where `FILE_ROW_NUMBER_COLUMN` is `"file_row_number"`, `:73`) and `identity.uniqueness` (`"by-construction-within-generation"`, `:133`). Below it, the **Session identity** row (`DescribeSummary.tsx:49-54`, rendered only when `sessionStatementLine(describe.identity)` is non-null) reads the fuller session-tier sentence, `SESSION_IDENTITY_STATEMENT` (`engine/src/identity.rs:145-149`), carried over the wire verbatim as `describe.identity.session_statement` (`frontends/shell/src/skp/types.ts:124`) and passed through unchanged (`sessionStatementLine`, `describeSummaryText.ts:56-58`) — verbatim from `protocol/skp/tests/data/v0-describe-response-session-ordinal.json:29`; the quoted span sha256, over the span's own bytes and not the whole committed line, ed0a8bd55110f08c29cc69424f445ad5be891d8abc9e6dd84846b4e98e993f76: *"this dataset has no admissible identity column, so features are identified for this session only, by their position in the file. The identity does not survive this open, a reopen, or a change to the source, and it is never saved or published. Declare an identity column to get an identity that does."* **P6's second named sight (this Part's own phase text, `state/NEXT-CUT.md:107`; the same row in the draft at `state/drafts/post-tag/DRAFT-2-BRIEF-A-admission-and-session-lifecycle.md:95`) is the human's to feel at the sitting, not discharged by the screen rendering the sentence** — record whether the Identity line and the Session identity row together read as a clear statement of what this identity is and is not, and whether the two row labels PR #93 introduced — `CRS provenance` (`DescribeSummary.tsx:46`) and `Session identity` (`DescribeSummary.tsx:51`) — read clearly, their wording being the human's to settle. |
| N4 | Click **Open GeoParquet…** and select `no-crs-refused.parquet` (F-3 — explicit `"crs": null`). | Refused, code `engine.crs_undeclared`, the same verbatim message Part B's B2 and Part I's I1 already quote (`engine/src/error.rs:248-252`, `{detail}` filled from `engine/src/crs.rs:286-288`). Below it, the CRS assertion form renders (`AdmissionPanel.tsx:27` maps this code to the `"crs"` family), whose claim notice reads, verbatim — *"This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again."* (`frontends/shell/src/admission/CrsAssertionForm.tsx:62-66`; the source's `&#39;` renders as the plain apostrophe quoted here). This row is Brief A P6's own required sighting of ground Part I already covers by the same fixture and the same form — confirm it still reads this way rather than re-deriving it. |
| N5 | Reopen N1's file fresh. Expand **▾ Export**; click the **Whole dataset** radio (Current view starts selected by default and, as in G1, is enabled once the map has drawn this file's data; this row chooses Whole dataset instead — `PublishPanel`'s scope starts at Current view, and `PublishControls` renders the two radios, Whole dataset never disabled, both in `frontends/shell/src/publish/PublishPanel.tsx`). The refusal shows as the summary is asked for, which happens when the section opens; nothing is clicked after that. | **No picker opens and no summary is shown** — the same shape Part M's M10 shows for a different refusal: `preflight_pinless_parts` (called by `preflight_pinless`, which `compose_summary` calls) answers the degrees check from the dataset's recorded coordinate unit (`Dataset::is_geographic_degrees_instance`), and fills the refusal's two placeholders from `ds.crs().identifier()` and `CoordinateUnitSource::as_str` (both in `preflight_pinless_parts`, `kernel/src/publish/mod.rs`), and the refusal fires when the summary is composed (`frontends/shell/src-tauri/src/publish.rs`, `compose_summary`'s pin-free preflight), before any picker, pin phase or grant; **Export interactive map…** stays disabled, so no export can start. A typed refusal renders directly in the Export section instead, through `RefusalBlock` (rendered by `PublishPanel`'s refused state, in `frontends/shell/src/publish/PublishPanel.tsx`): the code chip reads `publish.geographic_crs_not_publishable`; the message, verbatim with its placeholders filled `OGC:CRS84`/`unit:format-rule` (`preflight_pinless_parts` in `kernel/src/publish/mod.rs`, `engine/src/geoparquet.rs:257-258`) — *"refused: OGC:CRS84 is a geographic CRS whose coordinates are in degrees (unit:format-rule), and the bundled viewer has no degrees path — it renders in the dataset's own CRS, while this shell's degrees display is a view-time convention a bundle does not carry. Publishing it would hand a recipient a bundle nothing can render correctly. Reproject the source to a projected CRS and open that, or wait for the reader change that adds the degrees path"* (`GeographicCrsNotPublishable`'s `Display` in `kernel/src/publish/error.rs`; the em dash before "it renders" is the source's own character). Below it, a guidance line whose wording the human has not yet settled (one of the four P6-sight strings enumerated with their pin at `governance/forms/frontends/OWNER-INVALIDATION-PREREGISTRATION.md:535-539`; no test asserts it verbatim; it is the `publish.geographic_crs_not_publishable` case of `formatRefusal.ts` in `frontends/shell/src/admission`) reads, verbatim — *"This dataset's coordinates are in degrees, and the bundled viewer has no degrees path: it renders in the dataset's own coordinate reference system, while the degrees view you see here is a display convention applied at view time, which a published bundle does not carry. Nothing has been written. Reproject the source to a projected CRS and open that."* No dismiss button anywhere on this block. No destination is created — confirm the folder is empty or absent. **Judge the guidance line's wording** (the placeholder this row exists to sight) — does it read as useful, distinct from the message above it, and true? |
| N6 | **The T10 recipe, by hand, on a change the watcher cannot see** (Windows only; `frontends/shell/e2e/source-changed.mjs`'s default route, summarized in this row's own words, not quoted). Click **Open GeoParquet…**. In the dialog's **File name** box, paste `<link>\100k-scratch-partN.parquet` and confirm, so that the file opens through the junction. Let its first view settle (Part A's A4 shows what "settled" looks like). Then, in a terminal, repoint the junction from `a` to `b`: `cmd /c rmdir "<link>"`, then `New-Item -ItemType Junction -Path "<link>" -Target "<targets>\b"`. Look at the canvas without touching it. Then pan or zoom to an area CLEARLY outside what was already resident (not a small pan; that is N8), so that a fresh query is actually issued. | **Before the far pan:** no `.canvas-session-ended` block appears. The watch covers the file's own folder, `a`, and the folder above it, and repointing the junction changes neither (KNOWN-LIMITATIONS item 26). **After the far pan:** a `.canvas-session-ended` block appears in the attention strip above the map, rendered through `RefusalBlock` (`frontends/shell/src/App.tsx:2170-2174`). **The canvas itself changes too, not only the attention strip:** the resident features are cleared and nothing more is drawn from the ended generation — the test the record names at `governance/forms/frontends/OWNER-INVALIDATION-PREREGISTRATION.md:367` (`a_source_changed_terminal_clears_the_working_canvas_residency`) asserts this for the baseline stream, and the one at `:372` (`a_source_changed_terminal_on_either_stream_clears_every_resident_tile`) for the candidate tiles, on a tile stream's terminal and on the untiled first-look sink alike. The code chip (`.admission-refusal-code`, `RefusalBlock.tsx:28`) reads `engine.source_changed`. **The message is one of two.** Which one appears depends on which reaches the shell first: the refused query, or the kernel's session-ended event (`frontends/shell/src/streaming/tileViewportStreamManager.ts:940-958`, `frontends/shell/src/App.tsx:750-769`). Either the engine's refusal, with `{detail}` filled `{mtime}`: *"refused: the source file changed while it was open ({mtime}). This check does not establish snapshot consistency, cannot detect every in-place modification, and may detect a change during a query only after that query has finished reading"* (`engine/src/error.rs:380-385`); or *"[P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)"* (`frontends/shell/src/App.tsx:729-732`, the reason `observed-change` filled in), which names the watcher although the watcher did not end this session. That sentence is the placeholder the human noted for the sitting (the second message of 2026-10-17, item 6). Record which message appeared, verbatim. Below the message, the guidance (`.admission-refusal-guidance`, the owner's consequence — settled, asserted verbatim by a test, `frontends/shell/src/admission/formatRefusal.test.ts:158-161`) reads, verbatim — *"The source file changed while it was open. What this canvas had read from it has been cleared, and features here can no longer be identified; reopen the dataset to continue."* (`frontends/shell/src/admission/formatRefusal.ts:108-111`). Neither the message nor the guidance carries a machine prefix beyond the code chip. **No dismiss control anywhere on this block** — `RefusalBlock` renders no `<button>` by construction (`RefusalBlock.tsx:14`, confirmed by its JSX, `:24-43`). Optional, record-only: the newest session log (Part M's M12 path) holds a `tile-stream-mint-refused` line with `engine.source_changed {"detail":"{mtime}"}` written after the far pan. That is the pre-check's own line. (Every cite in this row was read at `71d16a1170c6`, where the preregistration stood under `frontends/shell/`.) A third text is possible, though no run has shown it: a second tile's query refused after the session had already ended, if its reply reaches the shell before both the first refusal and the session-ended event. |
| N7 | Hover the pixel that used to show a feature before N6's mutation (any point clearly inside what was resident before the change). | The hover readout (`.hover-readout.hover-readout-session-ended`) reads, verbatim — *"The source file changed while it was open, so what was on the canvas was cleared and features here can no longer be identified — reopen the dataset to continue."* (`frontends/shell/src/canvas/HoverReadoutView.tsx:67-73`; the em dash before "reopen" is the source's own character) — never an `id <number>` line, and never silence. |
| N8 | **The small-pan/no-query limitation** (Windows only). Reopen `<link>\100k-scratch-partN.parquet` fresh, exactly as N6 opened it: a full reopen, not a re-selection of N6/N7's refused state. It now resolves to copy `b`. Let its first view settle exactly as N6 did. Repoint the junction back to `a` with N6's two commands, with `a` in place of `b`. This time pan only a SMALL amount, staying clearly INSIDE the area that is already resident (a short drag well within the visible field of parcels, nowhere near an edge). Then, to close the row, pan further out past the resident edge. | **After the repoint and the small pan:** nothing changes. No `.canvas-session-ended` block appears, the canvas keeps showing exactly what it showed before the pan, and hovering a still-visible feature still answers with its ordinary `id <number>` line, not the session-ended refusal. This is not a missed detection. The repoint is a change the watcher cannot see (KNOWN-LIMITATIONS item 26). And it is `frontends/shell/OWNER-INVALIDATION-PREREGISTRATION.md` Amendment 11 (b)'s own finding (referenced by path, not quoted): a pan that stays inside the tiles already resident issues no fresh query, and the check that notices a changed source runs only against a query that is actually issued. Optional, record-only: open the newest `%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log` (Part M's M12 own path) and confirm no new `viewport_query` line was written for the small pan. **After panning further out:** the session-ended block appears again, with one of N6's two messages. That confirms the refusal DOES arrive once a query is actually issued, closing the row on an explained "nothing happened", not a silent one. |
| N9 | **KNOWN-LIMITATIONS rows to be sighted — read only; do not edit `KNOWN-LIMITATIONS.md`.** Open `KNOWN-LIMITATIONS.md` at the repository root (`C:\dev\spatial-ide\KNOWN-LIMITATIONS.md` — a bare basename resolves against `frontends/shell/` in this tree's own citation convention, so the root is named explicitly) and find each of the five limitations below among its items. | Each has its own numbered item under the file's heading "On main since v0.1.0" — items 19 to 23, in the order below: **(1) the change-detector limitation** — N6/N7/N8 above are its felt shape: mtime/size/footer-length/footer-hash only, no snapshot claim, and the small-pan/no-query gap N8 just showed; **(2) single-file only** — a partitioned source refuses `engine.identity_ordinal_partitioned_unsupported` by name, unexercised by this Part (no partitioned fixture exists yet, boundary 7); **(3) the degrees-publish refusal** — N5's own finding, `publish.geographic_crs_not_publishable`; **(4) sanity-check limits** — a sanity check convicts, never confirms (`ADMISSION-PREREGISTRATION.md` §1, referenced not quoted); a projected file inside ±180/±90 is not caught by it; **(5) the small-pan/no-query limitation** — N8 again, named on its own because it is a distinct operator-facing gap from (1)'s broader change-detector limit. Record whether, having now met all five live, their KNOWN-LIMITATIONS phrasing reads as honest to you. |

**If anything deviates:** stop, record the exact step, and report it, the same as every earlier Part.
The "nothing visibly happens" of N5, of N6 before its far pan, and of N8's small-pan step are the
EXPECTED outcomes of those moments, not deviations. The deviation would be the OPPOSITE: the Save
picker opening at N5 (or **Export interactive map…** enabled), or a session-ended block appearing before N6's far pan or after N8's small pan.

**Sitting estimate — scheduling only, not a claim about the app:** plan about 30–35 minutes at the
machine for N1–N9: three corpus opens and reads (N1–N3), one reopen-and-read (N4), one publish
attempt with a native destination picker (N5), one hand-mutation sequence spanning two separate opens
and two junction repoints (N6–N8), and a `KNOWN-LIMITATIONS.md` read-through (N9).

**Before N1.**
- **Build:** `npm run tauri dev` from `frontends/shell` (Prerequisites table, above — unchanged).
- **Corpus hashes:** before opening any of N1–N3's three files, verify each against
  `target\fixtures\compat-corpus\MANIFEST.json`'s own `sha256` field for that file's `path` — e.g.
  `Get-FileHash -Algorithm SHA256 <path>` in PowerShell, compared to the hash in the fixtures table
  above. A mismatch invalidates the corresponding row (the preregistration's own standing rule that
  every corpus file is hash-verified before a run, `ADMISSION-PREREGISTRATION.md` §8, referenced not
  quoted) — stop and report rather than continuing.
- **The junction layout (Windows only):** before N6, run these once in PowerShell, with `$d` set to `C:\dev\spatial-ide\target\fixtures\manual-walkthrough`:
  - `New-Item -ItemType Directory -Force "$d\partN-targets\a","$d\partN-targets\b"`
  - `Copy-Item "$d\100k-happy-path.parquet" "$d\partN-targets\a\100k-scratch-partN.parquet"`
  - `Copy-Item "$d\100k-happy-path.parquet" "$d\partN-targets\b\100k-scratch-partN.parquet"`
  - `(Get-Item "$d\partN-targets\b\100k-scratch-partN.parquet").LastWriteTime = (Get-Date).AddMinutes(2)`
  - `New-Item -ItemType Junction -Path "$d\partN-link" -Target "$d\partN-targets\a"`
  - Below, `<link>` is `$d\partN-link` and `<targets>` is `$d\partN-targets`.
  - The two copies hold the same bytes and differ in modification time. N6 and N8 open `<link>\100k-scratch-partN.parquet`, and change the source only by repointing `<link>`.
  - A link left from an earlier sitting is removed with `cmd /c rmdir "<link>"`, which removes the link and never its target; never with `Remove-Item`.
  - If `New-Item -ItemType Junction` is refused, stop and report. Nothing is elevated.

---

## Result log

Fill in after running the script above.

- **Date run:** 2026-08-14
- **Run by:** the human (Christopher), operating remotely over RustDesk. Motion-quality judgments
  (A5/A6/A8 smoothness, tearing) therefore carry a **degraded-channel caveat**: correctness was
  judged firmly; smoothness only as far as the remote channel allows. Corroborated by the app's own
  session log (`session-1786658855.log`): both refusal messages logged verbatim, the Part-D ceiling
  refusal at the predicted 2,012,436 partial sum, clean exit.
- **Build/commit:** `3f50456` (branch `cut/sql-filter` tip — supersets the merged PR #8 tree plus
  PRs #9/#10 candidate work).
- **Part A (A1–A10):** **pass with one functional deviation.** A1–A6, A8, A9, A10 pass. **A7
  deviates:** "Zoom to layer" worked once at the start (fitting from ~20% visible to the whole
  layer), and re-centers when the layer is visible — but **when the layer was panned fully out of
  view, clicking it did nothing**, which is A7's own scenario. Diagnosed same day: `fitToBounds`
  fits `residentExtentRef` (current residency only), and supersede-on-pan clearing empties
  residency when the viewport leaves the data, so the button has no target exactly when the user is
  lost. A consequence of the 2026-08-13 residency-clearing fix; the E2E A7′ step missed it because
  its fixed drags never fully left the data extent. **Fixed same day (`3748666`), two halves:** a
  dataset-lifetime fit anchor (a residency-clearing-immune union of every extent ever rendered)
  gives the button a target, and a user-initiated fit now emits the fitted view's authoritative
  bbox into the ordinary debounced query pipeline so the target repopulates (programmatic
  `setProps` camera moves never fire deck's view-state callback — verified in deck.gl source — so
  without this no query was ever issued for the fitted location). The E2E A7′ step is strengthened
  to pan provably off-data first (the operator's exact sequence); all twelve steps green on the
  fixed tree (`regression-render-trace-1786727379404.json`).
  Also observed (recorded, no action): the post-pan/zoom refill pause "seems a bit slow" — the
  designed debounce, inflated by RustDesk latency; a tuning question for panel-era polish, not a
  defect.
- **Part B (B1–B3):** **pass** — refusal code and message verbatim, cut-2 note present, no dismiss
  control.
- **Part C (C1–C3):** **pass** — same, `engine.identity_unusable` verbatim.
- **Part D (D1–D4):** **pass** (rider 1's visual acceptance point confirmed by the operator: banner
  and persistent status simultaneously readable; Dismiss removed the banner and the status
  remained; status cleared on the D4 reopen). One cosmetic deviation: the banner's **Dismiss button
  abuts the message's last word ("tiling") with no spacing** — recorded; trivial CSS fix.

Sitting for v0.2, block (iii):

- **A3** (2026-12-06, block (iii)): the human's answer, line 7 of their answers for that block as filed, byte for byte between the fence marks:
```text
A3: yes
```
- **A3** (2026-12-06, block (iii)), the advisor's mark, line 46 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
8. **A3's "yes"** I read as yes to the script's replacement words for the Extent row, as I read N2 to N6 in ADV-2026-12-05-45 item 3. It is named for the human to overturn.
```
- **A7** (2026-12-06, block (iii)): the human's answer, line 8 of their answers for that block as filed, byte for byte between the fence marks:
```text
a7: the layer is back into frame, "Showing 19106 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
```
- **A7** (2026-12-06, block (iii)), the advisor's mark, line 33 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
7. **A7's file.** By the read the number 19,106 fits `polygons-100k.parquet` and not Part A's fixture. The answer names no file. The log says so and records the answer as typed.
```

### Part E run (separate pass — filter panel)

Part E did not exist during the 2026-08-14 run recorded above (that run covered Parts A–D only).
Fill in the fields below when Part E is actually run by an operator.

- **Date run:** 2026-08-14/15 (spanning midnight, one continuous session)
- **Run by:** the human (Christopher), over RustDesk — same degraded-channel caveat as the Part A–D
  run for motion/feel judgments; correctness judged firmly.
- **Build/commit:** `046b41d`.
- **Part E (E1–E8):** **pass with one functional deviation, fixed same session.** E1–E4 perfect
  (panel, real filter visibly subsetting, refusal readable with the canvas preserved by the
  recovery query, Clear restoring). E5's liveness and the **ADR-021 acceptance-condition behaviors
  — E6 cancel and E7 persistent incomplete status — perfect**; E8 clean-slate perfect. **E5
  deviation:** after a *completed* filtered scan on the slow fixture, the matching tail features
  were unfindable (the filtered query carried the current viewport bbox, and Zoom to layer fit the
  all-time anchor — the operator's "too far up / zoom to layer does nothing" report, exactly).
  Human-approved design revision applied same session (`55dec4d`): **Apply behaves like opening a
  dataset** — unrestricted first look (`bbox: null`), fit anchor + one-shot auto-fit reset per
  filter generation, so filter → scan → the camera lands on the matches, and Zoom to layer fits
  the filtered layer deterministically. Encoded as E2E step `FIND'` (the operator's scenario
  through the real panel DOM; camera lands on the 99 matches). All suites green on the fixed tree
  (12/12, 3/3, 6/6).

### Part F run (separate pass — style panel)

Part F did not exist during either run recorded above. Fill in the fields below when Part F is
actually run by an operator.

- **Date run:** 2026-08-16
- **Run by:** the human (Christopher), over RustDesk — the standing degraded-channel caveat
  applies to F3's continuous-drag smoothness judgment; every other judgment is
  channel-insensitive. F7's terminal steps were run by the operator at the machine (via RustDesk),
  with the custodian verifying the saved style file's validity beforehand (valid §5a JSON, no BOM).
- **Build/commit:** `29eebd1` (branch `cut/style-panel` tip — supersets the merged tree plus PRs
  #9/#10/#11 candidate work).
- **Part F (F1–F8):** **pass, operator's verdict verbatim: "Everything's perfect!"** — including
  F7, **the hero round-trip this cut exists for**: a style authored live in the shell
  (fill `#f0e800` at opacity 1.0, outline `#00e1ff` at width 5 — the custodian-verified saved
  document), published by hand through `publish-bundle --style`'s class-3 gate
  (`--approve` naming the destination), served, and visually confirmed by the operator to render
  **identically** in the bundle viewer — a separately-loaded static page sharing only the
  renderer-owned resolver with the shell. No deviations reported at any step.

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part F's F7; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

### Part G run (separate pass — publish)

Part G did not exist during any run recorded above. Fill in the fields below when Part G is
actually run by an operator. **G10 is not a pass/fail step** — record the human's own ruling on the
acceptance condition there, in their own words, not a checkbox.

- **Date run:** 2026-08-16/17 (one continuous session over midnight)
- **Run by:** the human (Christopher), over RustDesk. The custodian assisted mechanically at two
  points, both recorded: supplied the G4 wrong-phrase instruction on request, and decoded the
  audit log's pairs + supplied the G7 serve command with the operator's real destination — the
  latter assistance is itself part of the G6 finding.
- **Build/commit:** `066a3cd` (branch `cut/publish-ui` tip).
- **Part G (G1–G9):** **pass, with two operator-found legibility deviations** (both real findings,
  neither a mechanics failure — every gate property held: the wrong phrase refused with no bundle
  and a clean refused audit pair; the correct phrase published; the bundle served and rendered the
  operator's own style; the filter-scope warning appeared; a cancelled attempt wrote nothing).
  **G3 deviation:** asked "do you know exactly what will be written where," the operator's answer
  was **no** — "there's a lot of things written but not necessarily that clear" (verbatim): strong
  provenance, missing a plain-outcome sentence. **G6 deviation:** the operator found the audit
  JSONL but "honestly can't tell what's going on" (verbatim) — machine-honest, not human-legible;
  the custodian had to decode the pairs.
- **G10 — the ruling (the human's own words):** *"for me this product feature can be included"* —
  **with G3 and G6 as binding conditions** (the human's explicit choice when offered
  conditions-vs-follow-ups): the approval dialog gains a plain-language outcome statement, and the
  audit record gains a human-legible reader. Recorded in ADR-017's appended "Exposure review —
  2026-08-17" section; the condition discharges for this UI surface only when both conditions
  land through the ordinary gates.
- **G11 (entry 86 — the bundle viewer's zoom anchor, added 2026-09-14):** queued for the next
  accumulated sitting bundle (`AI_DEVELOPMENT.md`, rule 11) — **not yet run.** Result log,
  verbatim when it is run:
  - **Date run:**
  - **Run by:**
  - **Build/commit (and the bundle's own publish build):**
  - **G11, window LARGER than 1280×900:**
  - **G11, window SMALLER than 1280×900:**

Sitting for v0.2, block (iii):

- **G3** (2026-12-06, block (iii)): the human's answer, lines 12 to 18 of their answers for that block as filed, byte for byte between the fence marks:
```text
G3: my felt verdict: the destination was clear. I had just chosen the folder, so typing its name again felt unnecessary. “Class 3 — irreversible” made me think I was publishing online or doing something I couldn’t undo. What I was actually doing was creating a local folder I can delete.

I want the normal flow to be: show me **what will be exported**, let me **choose where it goes**, and let the picker’s **Export here** button finish the job. Ask for the folder name once. If the destination already exists, don’t silently overwrite it; ask me to choose another name.

Put the useful information up front: **current map view or whole dataset; whether my filter is included; which columns are included.** In this example, “Exports features in the current map view. Includes only ID and geometry” tells me more than either hash. Keep hashes and grant details available under Details or in the audit record. Show an ordinary Windows path, without the `\\?\` prefix.

Please treat this as a requested **workflow change**, not another wording pass. If an existing decision requires typed confirmation for a new local export, bring that decision back for review. Keep stronger confirmation for actions with a genuinely different consequence, such as overwriting data or sharing it externally.
```
- **G3** (2026-12-06, block (iii)), the advisor's mark, lines 31 to 34 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
5. **G3 is reserved, and nothing of it changes before the human's word.** The human asks for a different flow for a new local export and for any decision that requires a typed confirmation to be brought back. That is the approval of an export. The walkthrough's row G4 gives the refusal's own words for it, which name ADR-006's class 3 and `docs/09`, and what `docs/09` covers the human kept in item 4 of ADV-2026-11-26-21. I have not read `docs/09` for this, so I treat the matter as reserved.
   - I bring the decisions back in one draft, after the read of item 7.
   - Not in the wording pieces: the Style hash entry, the columns line, the expiry sentence, the header line and the Destination's path prefix stay as they are until that draft is answered. The answer gave none of the three "stands / your wording" replies, and I do not read one into it.
   - What v0.2 carries of it is the human's.
```
- **G8** (2026-12-06, block (iii)): the human's answer, line 19 of their answers for that block as filed, byte for byte between the fence marks:
```text
G8: Current view, warning in panel and in dialog, whole dataset no warning, every row.
```
- **G8** (2026-12-06, block (iii)), the advisor's mark: none was ruled.

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part G, G1 to G6, G8, G12 to G19; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

### Part H run (separate pass — at-scale)

Part H did not exist during any run recorded above. Fill in the fields below when Part H is
actually run by an operator. **H10 is not a pass/fail step** — record the human's own ruling on the
exit judgment there, in their own words, not a checkbox.

- **Date run:** 2026-08-20 (H1–H6, H8a) and 2026-08-22 (H6 retry, H7, H9, H8b), over RustDesk.
- **Run by:** the human (Christopher), custodian serving machine-side steps.
- **Build/commit:** `807648f` pinned for the batch (app launched from `main` @ `29b74ae`, a
  docs-only delta — product tree identical to the pin). Parts I and J must record the same.
- **Part H (H1–H9):** H1–H5 run with no deviations reported (the operator reports exceptions).
  **H6 first attempt blocked** — the operator read the informational filter-scope sentence as
  the blocking message while the actual blocker was the settled-view requirement ("Current
  view" needs a completed bbox-carrying query; the filter's first look issues none, and the
  operator's sizing viewport was separately 2.4% over the render ceiling, session-log
  corroborated). Resolved by a one-notch zoom to settle a view; whether the greyed
  disabled-reason line was visible/legible went unanswered — **open legibility observation**
  (G3-class): the honest filter sentence can upstage the real reason. Two successful publishes
  followed: 24 rows/1 partition (tighter viewport than briefed), then 10,571 rows/22 partitions
  — audit-recorded, served, and **H7 verified in the browser** (22/22 partitions). **H8a
  (2026-08-20):** whole-file publish cancelled ~4.5 min in — clean-cancel sentence on screen,
  audit intent/cancelled pair, destination verified empty by the custodian. **H8b (the human's
  live call, taken):** whole-dataset publish COMPLETED with no warning at any point —
  3,300,000 rows, 6,636 partitions, ~5.4 GB, ~11 min — and the viewer then REFUSED it on
  screen, typed and plain; the operator judged the sequence working-as-intended. The complete
  ADR-025 evidence chain now exists at the UI. One incidental: a first H8b attempt was REFUSED
  on a mistyped confirmation phrase — the phrase check worked exactly as designed AND is live
  evidence for the operator's own UX finding (below). **H9:** the operator's verdict verbatim:
  *"h9 is crystal clear."* **Operator UX findings for ADR-024's acceptance:** typing the
  destination name again after picking it reads as unintuitive; proposal — keep the typed
  phrase (its deliberateness role was explained and stood) but progressively disclose the
  dialog's and phases' detail ("we need all that data … later we don't show it unless asked").
  The "Preparing…" silence (decision 7's declare-and-observe) was endured twice at 5 GB —
  tens of seconds, and on first contact it read as "it doesn't publish": decision 7's question
  now has its observation.
- **H10 — the ruling (the human's own words):** *"everything is perfect"* — given immediately
  after the H8b viewer-refusal demonstration, closing the full sequence: every verb of the
  hero slice (open → filter in SQL → style → publish → serve → view, plus the honesty
  demonstrations) run at 5 GB by the operator's own hand. Recorded as the Part H exit ruling;
  the operator may expand it in a later session, and the durations discipline holds (no
  figures beyond the buckets above, all machine-side figures audit- or log-sourced).

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part H's H6; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

### Part I run (separate pass — admission remediation)

Part I did not exist during any run recorded above. Fill in the fields below when Part I is
actually run by an operator, queued for the next batch session per this cut's own P5 brief.

- **Date run:** 2026-08-30 (same batch as Part H, spread across sessions), partly at the
  laptop directly (I6's re-test), otherwise over RustDesk.
- **Run by:** the human (Christopher).
- **Build/commit:** `807648f` pinned for the batch (every `main` commit since the pin is
  docs-only, so any launch in the window is product-identical).
- **Part I (I1–I8):** run in full. The operator's verdict verbatim: *"Honestly everything is
  pretty comprehensible, it is accurate, you know exactly where and what is the problem."* —
  covering the Part's operator-only judgments: the asserted-CRS summary reads as a claim with
  its provenance (I2), the axis-trap refusal reads as protective with the form still reachable
  (I3), the candidate list and both-remediations carried-claim line legible (I4/I5), the cost
  sentence accurate (I8), nothing persisted on reopen (I7). **I6 (cancel during a declared
  open): the Cancel affordance was never catchable — the operator re-tested at the laptop
  directly, not just over RustDesk: "You see it for a microsecond."** That is the step's own
  pre-declared honest outcome at this fixture's size (a 100-row uniqueness scan resolves
  faster than a human reaction), recorded as the observation it is, not a failure; the
  affordance's function is covered by the E2E CANCELOPEN' step, which catches the window
  mechanically on a large fixture.

### Part J run (separate pass — the action console)

Part J did not exist during any run recorded above. Fill in the fields below when Part J is
actually run by an operator, queued for the next batch session per this cut's own P6 brief.
(Entries 20/21 resolved 2026-08-19 — the A9' red was harness-side, fixed, all suites green; see
this Part's own honest note above.)

- **Date run:** 2026-08-30, over RustDesk (same batch as Parts H and I).
- **Run by:** the human (Christopher).
- **Build/commit:** `807648f` pinned for the batch (fresh relaunch same day; every `main`
  commit since the pin is docs-only, product-identical).
- **Part J (J1–J6):** run in full; the operator's running verdict: *"It is comprehensible so
  far."* **J1:** one open produced `open_dataset` + `describe` + a `viewport_query` (the
  operator pasted its exact text — explicit `null`s for `bbox`/`bbox_crs`/`limit`/`filter`
  visible, `skp/0.2` labelled) + the `binding_data_plane_attach` class-B row — the
  one-click-many-commands truth read as legible. **J2:** panning produced a `viewport_query`
  with real bbox members; **zooming did not visibly produce one where panning did** — recorded
  as an open observation (plausibly the refill debounce/coalescing; not diagnosed in-session);
  the hex-coordinate tolerability question was answered only implicitly by the comprehensibility
  verdict. **J3:** fill-color change → the ADR-022-owned "no API equivalent … never sent to the
  kernel" row, as designed. **J4:** the fence held on screen — `binding_publish_prepare` and
  `_execute` rendered as prose naming the grant/approval mechanics, "not callable by a script,
  plugin, notebook, CLI, or AI client", outcome ok, ×2 grouping visible, **no arguments and no
  destination path anywhere**. **J5:** the operator's report did not include the refused-entry
  confirmation (the pasted row was an unrelated view-state entry); the property stands
  E2E-verified (`REFUSAL'`), operator confirmation open. **J6 verbatim:** *"it's fine to me
  either way, with the console open you feel like that everything you do will be repeatable.
  But it doesn't feel different"* — canvas feel unchanged with the console open (the
  structural-budget claim's operator check), plus the repeatability feeling recorded BOTH as
  the console's intended effect and as the exact perception the standing header
  ("a faithful record, not a script you can run") exists to keep honest. **Operator finding
  (from the pastes, not a complaint):** the console's reflexive view-state rows (its own
  toggles, panel disclosures) dominate the visible tail around each action of interest —
  honest but noisy; a de-emphasis/grouping question for ADR-027's acceptance.
- **Part J (J1–J6):** —

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part J's J4; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

### Part K run (separate pass — viewport-bounded residency at over-budget)

- **Date run:** 2026-09-02 (session spanned an overnight pause between handoff and the walkthrough
  itself; the deferred 5 GB G1/G2 cells ran the same sitting, immediately after — see
  `RESULTS.md`'s own "The 5 GB G1/G2 cells — 2026-09-02 (P12)" section).
- **Run by:** the human (Christopher).
- **Build/commit:** `32defc0fd3da7add69d07b94ff2daf842be18968` (pinned for the whole sitting,
  unchanged throughout — the design-seed and entry-25/26 doc commits that later landed on top of
  it were held back until this sitting closed, per the human's own build-freeze instruction).
- **Part K (K1–K6):** run in full. **K1** (reference, not separately described — captured only
  comparatively via K4). **K2:** verbatim, *"the tiles appear and some disappear and reappear and
  disappear again. Now that I zoomed all the way out I see the status. To me it's better like
  this."* — churn observed live during the settle (not asked for by the step text, recorded
  because it's exactly the felt detail this Part exists to catch); once fully zoomed out, the
  declared partial-view status read favorably against K1's old ceiling-refusal-banner shape.
  **K3:** verbatim, *"maybe yellow might be a better color? Otherwise red feels like there's some
  error"* — confirms the tone question directly; concrete suggestion, yellow instead of red for
  the within-budget "Showing all N" case. **K4:** verbatim, *"the result feels worse, there're
  missing tiles here and there in the middle. IT might be faster than K1, not sure about that,
  maybe not"* — worse than K1's reference, with a live follow-up, verbatim: *"I'm just not sure
  about the K2 leaving holes in the middle randomly, maybe try to remove the things on the sides
  either left or right or top or bottom, but have at least the center rendered, i think, don't you
  think?"* The operator's own proposal is already the design (ADR-028 Decision item 2,
  distance-ordered eviction) — scattered mid-view holes are not that policy's expected shape.
  **Resolved, not left open**: the deferred 5 GB cell's own `zoom-to-layer` finding (`RESULTS.md`
  §5, the same sitting) explains this directly — the step never reached quiescence within its own
  150s bound, so the view was still actively churning admissions/evictions throughout, the same
  root cause both the "holes in the middle" and the "feels worse" judgments describe. Filed
  against the LOD slice's own future problem statement (ADR-028's "Acceptance discharged"
  section), not chased as a live bug. Speed judgment: genuinely uncertain, no duration claimed
  either way (ADR-018 discipline held naturally, unprompted). **K5:** verbatim, *"seems
  incremental, i think i might have seen a pan which felt bigger, but i'm not sure cause there
  were no feature in sight"* — a genuine "maybe," matching the step's own pre-declared
  honest-uncertain outcome; not a clean catch, not a clean miss. **K6:** verbatim, *"is fine to
  me, you should be able to have the id of something you can't see. But if I zoom in all the way
  and keep the mouse on one feature and zoom back I can still see the id even when subpixel"* —
  the refusal's tone judged fine, matching the step's own intent. **Deviation found, live repro,
  not yet fixed**: zoom in fully, hover a feature (id readout appears), zoom back out without
  moving the mouse — the id readout persists even once the feature is sub-pixel again, where a
  fresh hover at that zoom would show the below-pick-resolution refusal instead. Suggests the
  refusal check runs on hover-entry/pointer-move only, not re-evaluated against the current zoom
  level on every render while the pointer stays stationary — a stale hover state, not a fresh one.
  Recorded as a real, open defect; not diagnosed or fixed this sitting (out of Part K's own scope
  — a walkthrough records judgment, it doesn't debug live).
- **K7 (entry 66 (b), added 2026-09-10; expected text extended 2026-09-11 for the second batch's
  `fits` inversion):** queued for the next accumulated sitting bundle
  (`AI_DEVELOPMENT.md`, rule 11) — **not yet run.** Result log, verbatim when it is run:
  - **Date run:**
  - **Run by:**
  - **Build/commit:**
  - **K7:**
- **5 GB addendum (operator, same sitting):** after the deferred 5 GB G1/G2 cell ran
  (`RESULTS.md`'s own P12 section), the operator explored the same candidate-arm, 5 GB session by
  hand. Verbatim: *"Zoom to layer reads as a dead button — the camera was already at fit, the
  count climbed briefly then plateaued (19,089), and the view never visibly changed again while
  work continued. Cancel affordance appeared. Mid-churn zoom-in was immediate and very smooth —
  escape confirmed felt. Counter visibly ticking early confirms the two-snapshots reading of the
  status discrepancy."* The plateau figure (19,089) matches the automated trial's own
  `zoom-out-1` `residentAtEndStep.totalResidentFeatures` exactly — independent corroboration from
  two different sessions, not a coincidence. See `RESULTS.md` §5's own operator-follow-up
  refinement and the futility-pruning design seed (`ADR-028`) for the analysis this addendum
  drives.

### Part L — first half-sitting, 2026-09-06 (split sitting; L5-L9 pending)

- **Date run:** 2026-09-06, human-present at the machine (no RustDesk — the first Part run
  locally, no degraded-channel caveat on any judgment below).
- **Build/commit:** merged `main` @ `4f1f38e` (PR #22 + #23), suite green pre-sitting (758/758
  vitest, tsc clean, citation 27/0).
- **Blocks A (L1-L4), the human's verdicts verbatim:** *"L1 perfect, L2 perfect, L3 feels good,
  L4 honest."* **VOID for the candidate arm — the app's own session log proves all four ran on
  BASELINE:** the instance's first `candidate-grid-frame-established` line is at 13:51:37 (the
  first L5 attempt); before it, baseline's ceiling refusal (*"accepting this batch would carry
  2047013 resident vertices, above the declared ceiling of 2000000"*) at 13:01:48 and 13:04:46 and
  nine page loads with no candidate open. The arm resets on every Ctrl+R and was never verified;
  the human asked *"The L1 was on the baseline, not the candidate, right?"* — yes. What was judged
  was baseline's own Cancel and fill, not Items A/B. The human's later account of L1 (*"L1 showed
  all the features cause when you press zoom to layer it doesn't zoom al the way up to show all
  the features, so it was still inside the budget"*) describes the baseline fit view. **L2-L4 are
  re-run under a verified candidate arm on the fixed build.**
- **L5, first report:** *"in L5 it wasn't giving me any verbatim when zooming to layer."* A
  same-day code-read correction (the "eviction sawtooth" account) was itself superseded by the
  sitting's verbose trace: the fit view is WITHIN budget on this fixture under 1b, a within-budget
  fill is text-less by design, and the fill was still running when judged "ended". Second report,
  verbatim: *"whn i just press zoom to layer it blocks rendering after few seconds (eventhough
  there's still space in the canvas), no status appear. If i zoom out, it starts to render a bit
  more, it's still going."* — the truncated-settle silence, DECISIONS-PENDING entry 43.
- **Zoom-out, the sitting's headline finding, verbatim:** *"If i zoom out at a certain point it
  stop, so you get what it did render till that point, and then you see that he's rendering tiles
  for half a second, then they disappear, and a new one appear and then disappear, constantly and
  then the last one rendered in the north, left corner and stayed there."* — ADR-028 Amendment 1's
  reopen condition met, felt: DECISIONS-PENDING entry 44 (reopen finding 3 as a defect; fix on the
  LOD line). Also surfaced: entry 42 (Zoom to layer fits the rendered strip, not the layer — the
  human: *"The zoom to layer should take into account the whole extent of the features, max, min
  coordinates. Not what just rendered."*), and the plain-launch session log writing nothing
  (CUT-STATE finding (i), separate).
- **Custodian errors during the sitting, named:** two wrong diagnoses issued before the trace
  ("Zoom to layer does nothing" — it worked, there was no text; "the fit anchor is never written
  under the candidate arm" — a truncated grep), both retracted on evidence; the L5 row corrected
  twice.
- **L7-L9:** pending the human's words; this entry completes then.

### Part L — second half, run by the human on the UNFIXED build (2026-09-06, after the pause ruling; arm per the session log, see below)

The human ran L5-L9 on main @ bef8bda before the fix piece landed. Their words, verbatim, as
the pre-fix record — the post-fix re-run per entry 44 is what stands:

- **L5:** *"L5 is ok now, it fills till the end of the canvas, no status text."* (A text-less
  within-budget fill, as the corrected row expects; no truncation this time.)
- **L6:** *"L6 zoom is fine, zoom out, it renders and then it starts to render tile for 0.5 s and
  then it disappear till it sets, and no status text is there."* (The entry-44 thrash again — and
  a second consequence recorded here: while the eviction valve keeps freeing headroom, over-budget
  never latches durably, so the zoomed-out view reads as a silent within-budget fill that never
  settles. F1 is expected to change both: the flicker stops and the over-budget sentence appears.)
- **L7:** *"L7 the readout does not show a stale ID"* — pass (the K6 fix's forward direction).
- **L8:** *"L8 seems a bit cluncky, like i zoom out and shows the ids of nearby features but not
  the one I'm hovering even though is not subpixel and to get back to the id i have to go to
  another feature and come back."* Two things in one: (i) the clear-then-fresh-hover behavior the
  row asks about is judged CLUNKY — the human's answer to L8's own question, for the K6 escape
  hatch's ruling (re-pick on camera change vs. clear); (ii) a pick-accuracy observation at
  zoom-out — a nearby feature's id shown for a hovered feature that is not sub-pixel — recorded
  as an observation for the human's queue, not this cut's.
- **L9 (provisional, pre-fix):** *"L9 overall better, is just the random rendering and
  disappearing of tiles that leaves me skeptic."*
- **Arm, verified from the app's own session log (`session-1788700976.log`):** one
  `candidate-grid-frame-established` at 15:23:42, no `canvas-refusal` — this run WAS the candidate
  arm. Its L6 zoom-out truncated the covering set by 924 and 2,406 tiles (15:26:15) — the same
  thrash window shape as the first instance's.

### Part L — the POST-FIX re-run, 2026-09-06 (PR #24 merged; the human's words verbatim)

- **L2:** *"l2 is fine"* — pass. **L3:** *"l3 is fine"* — pass. **L4:** *"l4 is fine"* — pass.
- **L5:** *"l5 stops rendering and doesn't say any status text."* Open: the fixed build's own live
  probe showed string 6 arriving ~25 s after the fit's visible fill stops (the remaining queued
  tiles are empty cells that terminate fast); whether the human waited past that point, or a
  covering tile never completed (no settle → no text by design), is not determinable from this
  report — re-check queued (below).
- **L6:** *"l6 zoom in is fine, zoom out what was already rendered after 10 s disappear and some
  more tiles gets rendered and the text says exactly what you said."* The over-budget sentence
  with its paused/finished suffix now appears at zoom-out (string 1's first operator sighting),
  and the constant appear/disappear cycling of entry 44 is not reported — but a one-time
  disappearance of already-rendered content ~10 s after the zoom-out IS: recorded as a new
  finding (DECISIONS-PENDING entry 48), diagnosed separately from the withdrawn exception.
- **L7:** *"l7 I cannot get to the point where it says that status text. Though l7 feels
  clucnky, if i'm super zoomed in on a feature, i hover and i see the id, i scroll back to zoom
  out just once, then i don't see the id anymore, and the mouse is still completely inside the
  feature. So the id shouldn't be there if you cannot tell which feature you're hovering, is not
  just that you zoom out once and you don't show the id anymore. You gotta try and see the size of
  the feature vs the size of the pointer i guess."* Then: *"Actually i managed to get to l7, it's
  fine, l8 is fine. Just the zoom out once and not taking into account the size between pointer
  and feature, that we definitely need to take care of."* — L7/L8 pass as shipped; the human's
  design position on the clear-on-camera-change is entry 47 (ruled (b), re-pick on camera settle,
  a named next-cut piece), now with a stated design criterion: whether the pointer can still be
  told to be inside the feature at the new scale.
- **L9, verbatim:** *"L9 it's definitely better, though we need to fix the id thing and the
  rendering when zooming out completely with tiles rendered that disappear etc"*

### Part L — the zoom-out-only re-run on the 48-(a) build, 2026-09-07 (PR #28 merged; main @ 8d69887; the human's words verbatim)

Launched by the custodian from the main checkout at 18:48:57Z (plain `npm run tauri dev`); the
human at the machine over RustDesk. Session log `session-1788806962.log`: **arm proof present**
(`candidate-grid-frame-established` ×1), **0 baseline ceiling refusals**, **0 evictions of
`initial-untiled-look`** (the 48-(a) mechanism, in the log), 4 `candidate-covering-truncated` lines.

- **L5:** *"L5 finishes to render what's in view and then it says "Filling has finished for this
  view - some areas were not loaded ecc""* — string 6 (F2, PR #24; entry 45 ruled A as shipped)
  sighted by the operator at a truncated within-budget settle. This row's 2026-09-06 expectation
  ("none at settle if the covering set was truncated") predates F2 and is corrected below.
- **L6:** *"L6 works properly now, nothing disappearing."* — the entry-48 defect (already-rendered
  content disappearing on zoom-out) is FIXED as felt; the log confirms zero first-look evictions.
- **Hover (L7/L8 territory), verbatim:** *"One thing have not been fixed though. Once i zoom in to a
  feature and hover over one, even if the feature is as big as the screen whole itself, if i zoom
  out by just one step, so the feature is still big AF, the id status text disappear. Now this is
  wrong, as long as I can tell on which feature I'm hovering, there's no reasono to remove the id."*
  — entry 47, ruled (b) to the next cut on 2026-09-06 (not a 1b deviation: Item C's shipped
  clear-on-camera-change design); the human's words are now that piece's binding acceptance
  criterion (entry 47, 2026-09-07 addendum).
- **L9, verbatim (the felt re-verdict that closes the cut):** *"L9 overall it's better and feels
  better and less clunky now, reactive, non stuck, it feels actually way better"* — recorded
  2026-09-07; rule-10 archive follows it (`.cut-archive/CUT-STATE-residency-debt.md`). Carried
  out of the cut, not closed by it: entry 47 (hover re-pick on camera settle, next cut, criterion
  in the human's words above); entry 40's final capped attempt (on the human's "window open");
  entry 51's PR #29 (the human's click); LOD ruled flip-first, release engineering next.

Sitting for v0.2, block (iii):

- **L1** (2026-12-06, block (iii)): the human's answer, line 9 of their answers for that block as filed, byte for byte between the fence marks:
```text
L1: Showing all 10160 features in view, the wait was quick, and i saw when it finished loading by the status sentence
```
- **L1** (2026-12-06, block (iii)), the advisor's mark, line 31 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - Until it lands, the result log says for AC12 that the row's wait cannot bring the line about, by read 1, and for L1 and L5 that the within-budget account is a prediction the code does not fix.
```
- **L2** (2026-12-06, block (iii)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
L2: Filling stopped — showing 10160 features already loaded; the rest of this view was not loaded. I'm not so sure about the 10160, it's the same number you see at the loading's first view.
```
- **L2** (2026-12-06, block (iii)), the advisor's mark, line 17 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
   - **L2:** recorded with the human's doubt about the number. The row's two questions, obeyed and honest, have no yes or no in the answer, and the log says so.
```
- **L5** (2026-12-06, block (iii)): the human's answer, line 11 of their answers for that block as filed, byte for byte between the fence marks:
```text
L5: [P6 placeholder] source watch: watching, the map did not fill at all, it stopped with most of it empty. Showing 19106 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. (ii)
```
- **L5** (2026-12-06, block (iii)), the advisor's mark, line 16 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
   - **L5:** recorded as the choice (ii), with what was seen. The row's expected outcome is marked as changed by reading and not sighted since 2026-11-18, so a sentence other than string 6 is first a wrong prediction of the row. What the human saw is the over-budget sentence with the paused suffix, the same sentence and the same number as at A7. The log also says that the answer does not say whether the arm and the level were verified after the reload, which the Part's preamble makes the condition of a verdict.
```
- **L5** (2026-12-06, block (iii)), the advisor's mark, line 31 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - Until it lands, the result log says for AC12 that the row's wait cannot bring the line about, by read 1, and for L1 and L5 that the within-budget account is a prediction the code does not fix.
```

### Part M run (release cut — the packaged build on a clean profile)

Fill in after running the script above: date, clean-profile description (fresh local account or
VM), artifact filename/hash, pass/fail per numbered step, M7's exact sentence sighted, M10's
refusal text as actually rendered, and the human's own word on the M8–M11 publish rows (entry
53's reduced form — Amendment 3's premise correction — answered here or by pointer to
`DECISIONS-PENDING.md`).

**M16–M18 (entries 87, 88, 89 — the polish rows added 2026-09-14):** queued for the next
accumulated sitting bundle (`AI_DEVELOPMENT.md`, rule 11) — **not yet run.** They assert nothing
about the packaged artifact or the clean profile (the placement note above the result logs says
so); record the build they actually ran on. Result log, verbatim when they are run:

- **Date run:**
- **Run by:**
- **Build/commit (and which build mode — dev, debug-built, or installed):**
- **M16 (the settled sentence under a filter, verbatim; any `tile-stream-mint-refused` lines):**
- **M17 (the "confirming…" marker through a camera change; the wording verdict):**
- **M18 (a) (the cursor, hovering and dragging):**
- **M18 (b) (the readout at roughly 5, 9 and 15 px, verbatim; the felt verdict on the onset):**


### Sitting — 2026-09-14 (human-present at the machine; dev app from `main` @ 74465c0)

Interrupted mid-sitting by the D: drive migration — the app closed during a robocopy pass. Rows 1–3 and 5 given; Row 4 blocked on a publish/serve issue; Row 6 not yet run.

- **Date run:** 2026-09-14 (human-present).
- **Run by:** the human.
- **Build/commit:** dev app (`npm run e2e:debug`), `main` @ 74465c0 — **not** the installed artifact; the confirming-marker state and the 9 px threshold are on this build (PR #64).
- **Row 1 — K7 (entry 66 (b), geometric protection at every zoom):** the human, verbatim: *"Row 1 is fine"*. **PASS.**
- **Row 2 — L7/L8 (entry 47, hover re-pick on camera settle):** verbatim: *"Row 2 feels so much better now, it's almost perfect !"*. **PASS.**
- **Row 3 — M14/M15 (entries 85, 84/87, Zoom-to-layer and the settled status under a filter; discharges M16 = entry 87's settled sentence):** verbatim: *"Row 3 is finally perfect !"*. **PASS.**
- **Row 4 — entry 86 (the bundle viewer's zoom anchored at the pointer):** **PASS** (2026-09-15 continuation) — verbatim: *"Row 4 is fine"*. Re-run after the migration settled, the bundle served from the C: copy of the 100k bundle (`scripts/serve-bundle.mjs`, viewer refreshed with the current dist). The 2026-09-14 *"not found"* was the mid-robocopy window, not the anchor verdict; the zoom now anchors at the pointer with no drift, across window sizes.
- **Row 5 — M18 (a) (entry 89 cursor, crosshair/grabbing):** verbatim: *"R5 is good"*. **PASS.**
- **Row 6 — PASS with one filed detail** (2026-09-15 continuation, `npm run tauri dev`, `100k-happy-path.parquet`) — verbatim: *"Row 6 is now perfect, just a tiny detail … but everything else is perfect"*.
  - **(a) M17 / entry 88 / 91 (b) — the confirming-marker WORDING:** PASS. The wording *"id 6430 · confirming…"* sighted live and accepted ("perfect"); the marker state itself was ruled, not judged here.
  - **(b) M18 (b) / entry 91 (c) — the 5/9/15 px felt verdict:** PASS. The refusal did not arrive too early; **the 9 px declared threshold STANDS**, now confirmed by the walkthrough-recorded felt verdict that alone can move it (`DECISIONS-PENDING.md` entry 91 (c) / B2).
  - **(c) entry 75 (1) — the pan re-pick feel:** the re-pick PASSES ("everything else is perfect"), but a distinct pan-**anchoring** detail was raised, verbatim: *"when i pan i'd like for the pointer to be still in the exactly same position from where i pressed to start the pan, now it goes slightly sideways"* — filed as **`DECISIONS-PENDING.md` entry 95** (the grabbed point should stay pinned under the pointer through the drag). The sitting is CLOSED; entry 95 is the only defect it opened.

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part M's M8 and M10; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

### Part N run (Brief A P6 — admission, provenance and the session identity tier)

**Run 1 — PARTIAL: N1–N7 and N9 as reported below; N8 deviated at its reopen step and its remainder is unverified.** Part N is not closed; no ADR is accepted by this record.

- **Date run:** 2026-09-20 (the shell session log `%LOCALAPPDATA%\dev.spatialide.shell\logs\session-1789929170.log`, first line 2026-09-20T18:32:50Z, last written 20:59:16Z; the human's report received 2026-09-22).
- **Run by:** the human.
- **Build/commit (and which build mode):** dev (`npm run tauri dev` from `frontends/shell`), the main checkout at `b7c6788` (no commit between the prep and the report); the shell debug binary rebuilt by the custodian's pre-warm at 2026-09-20T15:50Z from that tree. Unknown: whether the dev launch rebuilt anything further — the session log carries no commit field.
- **The human's report, verbatim (2026-09-22):** “N1 to N7 is perfectly working, wording is fine also, N8 when i reopen the scratch copy it renders but the engine.source_changed + id text "The source file..." is still there. I can zoom in and out, zoom to layer is non clickable. If i CTRL + R the viewport text and id text disappear, but there's no N6 block starting fresh. N9 seems fine to me.”
- **N1–N7:** PASS as reported by the human, with the human's wording verdicts: wording fine — N2's distinguishability, N3's identity statement and the two row labels, N5's guidance line. N6's `{detail}` as logged (session log line 613): `{"detail":"{mtime}"}`.
- **N8:** DEVIATION at the reopen step (the human's words above: after reopening the scratch copy the view renders, but the `engine.source_changed` block and the session-ended hover text remain; Zoom to layer is not clickable; a Ctrl+R reload clears the texts but is not a recovery path and started no fresh N6 block). The row's remaining steps — the second touch, the small pan inside residency, the pan beyond it — were not verified. Log reading (the custodian's, not a diagnosis): after the reopen the data plane served a fresh first look and tiles (session log line 732 onward). A correction piece is authorized (the human, 2026-09-22); N8 is re-run after it.
- **N9:** the human's words: “N9 seems fine to me.”

**N8 observation, 2026-09-23 (not the candidate):** the human's words, verbatim: “N8 has still the same problem, when i reopen the geoparquet it doesn't remove the viewport text nor the id text”. Build: dev, the main checkout at 8380f34, its shell binary rebuilt at the launch (2026-09-23T04:10:55Z); the session log `session-1790136658.log` begins 04:10:58Z. That build did not contain the N8 fix: PR #100 was merged later, at 04:27:16Z (b500465), and the residual correction the human ruled on is not yet on main. Recorded as a run of main's build, not as a retest of the fix; N8's retest on the final candidate is still owed.

**N8 retest, 2026-09-23 (PASS as reported, on a build with PR #100 and without PR #101):** the human's words, verbatim: “I've tried N8 and it's honetly perfect, now it handles everything really well!” Build: dev, the main checkout at 7301dc6, which contains PR #100's reopen reset (b500465) and not PR #101's residual guards. PR #101 had merged at 2026-09-23T21:32:41Z (f6d888e), but the checkout was not pulled before the run; its reflog has no entry after 7301dc6. The dev launch wrote `frontends/shell/src-tauri/target/debug/spatial-ide-shell.d` at 22:15:41Z, and the session log `session-1790201742.log` runs from 22:15:42Z to 22:29:41Z. Log reading (the custodian's): two sessions ended on `engine.source_changed` (22:16:26Z and 22:19:09Z); each was followed by a successful reopen under a fresh dataset handle (22:16:32Z and 22:19:31Z), with no reload between the end and the reopen. There were two `engine.crs_undeclared` refusals (22:18:04Z and 22:19:18Z). The candidate arm logs no filter Apply, so the log does not show whether the slow-fixture Apply step ran. N8's reopen reset: PASS as reported. PR #101's residual is carried by its tests and its E2E routes; this run did not exercise it.

**N1 re-sight and N8 rerun, 2026-09-23 (PASS as reported, on the merged build):** the human's words, verbatim: “N1, the wording does read well. N8 works perfectly now.”
- **Build:** dev, the main checkout at 8704535. Its product code is PR #102's merge, 2beaa33, which contains PR #101. The dev launch wrote `frontends/shell/src-tauri/target/debug/spatial-ide-shell.d` at 23:44:38Z, and the session log `session-1790207079.log` begins at 23:44:39Z.
- **Log reading (the custodian's):** compat-corpus #8 was admitted at 23:45:05Z. Its grid frame reads `baseSpan=2` over an observed extent of about 0.40 by 0.40 degree: the metre-basis minimum anchor span of 1, padded twice, applied in degrees. That is the gap `KNOWN-LIMITATIONS.md` item 17 names. The scratch copy's sessions ended on `engine.source_changed` at 23:45:53Z and 23:46:39Z, and each was followed by a reopen under a fresh dataset handle (23:46:08Z and 23:46:55Z). The candidate arm logs no filter Apply.
- **N1:** PASS, and the Display convention label reads well, in the human's words above.
- **N8:** PASS as reported, on a build carrying PR #100 and PR #101.
- **Part N:** N1–N9 are now operator-verified (G-A7).

Fill in once this Part is run: date, run by, build/commit, pass/fail per row N1–N9, N2's
distinguishability verdict, N3's own red-line call (whether the human re-scoped the session-identity
sight or a component now renders it), N5's guidance-wording verdict, N6's `{detail}` text as actually
rendered, N8's small-pan observation (and the session log check if taken), and N9's honesty verdict
on the five named KNOWN-LIMITATIONS rows.

- **Re-run after piece `g3-export-of-a-new-local-folder` (Part N's N5; blank, not yet run):**
  - **Run by:**
  - **Build/commit:**
  - **Result:**

## Part P — crs-unit-fact-and-bounds: the degrees tile grid, at corpus #8 (P6)

**Part O is reserved** (`PLAN.yaml` node `briefb-part-o-walkthrough`, "the nine-step recipe
walkthrough, after B3 only") — this piece's own row lands as Part P instead, so Part O's own future
content is never displaced.

This Part is `frontends/shell/CRS-UNIT-FACT-AND-BOUNDS-PREREGISTRATION.md` §9's own Operator gate,
discharged once it is run and its result log is filled, not before. **No duration in the row or its
expected outcome** (`docs/08_Testing.md`; ADR-018) — the expected outcome is a session-log field and
an absence of visible change, never a time, a rate, or a smoothness judgment.

**Fixture this Part reuses — nothing new is written for it.**

| Fixture | Path | Used by |
|---|---|---|
| Compat-corpus file #8 (`crs:format-default`, OGC:CRS84) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal\ogr2ogr-epsg4326-default.parquet` — sha256 `79dabf9db66acad5c3adf6c001d1be2a68ecb4ea08afd73690dfaa1519a96bb7` (`target\fixtures\compat-corpus\MANIFEST.json`'s own `sha256` field; first 12 hex `79dabf9db66a` matches `engine/ADMISSION-PREREGISTRATION.md` §3 row 8; the same file Part N's N1/N5 already use) | P1 |

| # | Step | Expected outcome |
|---|---|---|
| P1 | Verify the fixture's hash against `MANIFEST.json` as Part N's own "Before N1" note describes. Click **Open GeoParquet…** and select the file above. The candidate arm is the default (`residencyArm.ts:50`'s own `DEFAULT_RESIDENCY_ARM`) — no arm switch needed. Let the first view settle (Part A's A4 shows what "settled" looks like), then open the newest `%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log` (Part M's M12 own path) and find its `candidate-grid-frame-established` line (the `logSessionEvent` call in `establishFrameFromExtent` that writes the `candidate-grid-frame-established` event, `frontends/shell/src/residency/candidateArmSession.ts`). | Nothing on screen changes from what Part N's own N1 row already shows for this file — same summary, same CRS/provenance/display-convention lines, same rendered features. The session log's `candidate-grid-frame-established` line reads `baseSpan=0.8005154172768005…` (the JavaScript number for `2*Math.max(0.40025770863840027, 0.39821605223940537)`, approximately 0.8005; it was `baseSpan=2` before this piece — `MANUAL-WALKTHROUGH.md`'s own Part N run record above and the consult's P0 Step 3, `state/consults/2026-09-24-crs-unit-fact-and-bounds.md`) — the degree-keyed `MIN_ANCHOR_SPAN` (`1e-6`, `frontends/shell/src/canvas/tileGrid.ts`) applied to this file's own ~0.40°×0.40° extent, padded x2, instead of the metre-basis floor of 1. Record the line's exact `baseSpan=` value. |

**If anything deviates:** stop, record the exact step, and report it, same as every earlier Part. A
visible change on screen, or a `baseSpan` value that is not approximately 0.8005, is the deviation
this row exists to catch.

**Sitting estimate — scheduling only, not a claim about the app:** a few minutes: one corpus open, one
settle, one session-log read.

---

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the row above.

- **Date run:** 2026-12-06
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **P1** (2026-12-06): the human's answer, line 29 of their answers as filed for that date, byte for byte between the fence marks:
```text
P1 degrees: baseSpan=0.8005154172768005
```
- **P1** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).

---

## Part Q — the source-change watcher: case (f), the session ended while idle (P6)

This Part is the Operator gate of `engine/SOURCE-WATCHER-PREREGISTRATION.md` §9: case (f) felt, the wording of every §7 placeholder, and "read the last amendment first". It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018).

**Before Q1:**
- Read the preregistration's §10, its last amendment first.
- Copy `100k-happy-path.parquet` to a scratch filename under `target\fixtures\manual-walkthrough\`, for example `100k-scratch-partQ.parquet`.
- Verify the original's hash as Part N's "Before N1" note describes.

This Part is Windows only: the watcher arms on Windows alone (KNOWN-LIMITATIONS).

| Fixture | Path | Used by |
|---|---|---|
| 100k happy path, a scratch copy of it | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet`, copied to a scratch filename before the sitting | Q1 |

| # | Step | Expected outcome |
|---|---|---|
| Q1 | **Case (f), felt.** Open the scratch copy and let its first view settle (Part A's A4 shows what "settled" looks like). Then, **without touching the app again**, run in a terminal: `(Get-Item '<scratch path>').LastWriteTime = (Get-Date).AddMinutes(2)`. This touches the modification time only and leaves the bytes untouched; it is a change the watcher sees, which Part N's N6 and N8 avoid by repointing a junction. Do not pan, zoom or click afterwards. Last, hover a point that showed a feature before the touch. | **While the app stays idle, with no input from you, the canvas ends the session.** The resident features clear, and a `.canvas-session-ended` block appears in the attention strip above the map. Its code chip reads `engine.source_changed`. Its message comes from the watcher's event route, `buildSessionEndedOwnerDetail` in `frontends/shell/src/App.tsx`, and starts with the `[P6 placeholder]` mark. The hover shows the session-ended readout, as in Part N's N7: never an `id <number>` line, and never silence. Record the block's message and guidance verbatim. Record in your own words whether it was clear that the file had changed and why the canvas emptied. |
| Q2 | **The wording of every §7 placeholder.** Each is a string whose text starts with `[P6 placeholder]`. One is seen in Q1. The rest need a coverage loss or an arming failure, which a sitting does not provoke, so read them where they are written. Search for `[P6 placeholder]` in: `frontends/shell/src/admission/describeSummaryText.ts` (`checksOnlyStatusLine`, `degradedChecksLine`), `frontends/shell/src/admission/DescribeSummary.tsx` (the two `<dt>` labels of the checks-only and degraded rows), `frontends/shell/src/admission/formatRefusal.ts` (`engine.source_coverage_lost`'s guidance), `frontends/shell/src/App.tsx` (`buildSessionEndedOwnerDetail`, one message per end reason), `engine/src/error.rs` (`SourceCoverageLost`'s `Display`), `kernel/src/skp.rs` and `kernel/src/lib.rs` (the coverage-lost details), and `engine/src/watch.rs` (the arming-failure and off-Windows reasons). | For each string, the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In Q1, the deviation this row exists to catch is a canvas that keeps its features, or shows no block, until you touch it.

**Sitting estimate (scheduling only, not a claim about the app):** a few minutes for Q1 and a reading pass for Q2.

---

## Result log

Fill in after running the rows above.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **Q1:**
- **Q2:**

---

## Part R — closing the window during a publish, then relaunching at once (publish-attempt-lifecycle-src-tauri)

This Part is the operator gate of `frontends/shell/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md` §9 (row R1), and the only proof of the exit seam in a running app (question round 40, item 3). It is discharged only once it has been run and its result log filled in. Windows only: nothing is claimed off Windows (§2 item 5, R5). **No duration is measured in any row or expected outcome** (`docs/08_Testing.md`; ADR-018): the 30 s wait is the declared ceiling, not a timing.

**Before R1:**
- Use the normal build, not the measure build (`npm run build:measure`), whose fixed CDP port two processes would contend for.
- Build `npx tauri build --debug --no-bundle` and run the executable directly from `frontends/shell/src-tauri/target/debug/spatial-ide-shell.exe`, as Part M's M12 does for its mode 2, both times. Do not use `npm run tauri dev`: its dev server binds a fixed port (`strictPort`), so a second `tauri dev` started while the first is still alive would fail for a reason unrelated to this row.
- Part H's 5 GB fixture and Part A's 100k fixture must exist (their fixture tables).
- Build `target\debug\publish-bundle.exe` if it is not yet built, as Part F says: run `cargo build -p spatial-kernel --bin publish-bundle` from `C:\dev\spatial-ide`. Step R1(iv) runs it.
- Show hidden items in File Explorer.

| # | Step | Expected outcome |
|---|---|---|
| R1 | **1.** Open `parcels-5gb.parquet` (Part H's H1). **2.** Choose **Current view** after sizing the viewport as H6 does (about 1/8 × 1/8 of the layer's extent, under about 300k rows: **Whole dataset** is refused before the pin at this size, Part M's M10), wait for the summary to show, click **Export interactive map…** and accept the Save picker with a fresh destination under `C:\dev\spatial-ide\target\`. **3.** While the phase line reads `verifying-source` or `writing-partitions`, close the window with its close button. **4.** Relaunch the app at once, the same way it was launched. **5.** In the relaunched window, open `100k-happy-path.parquet` (Part A). **6.** Wait at least 30 s after the close. | **(i)** The relaunched app starts with no startup-refusal dialog, admits the 100k fixture and draws it (the data plane works). **(ii)** After the wait, only one instance of the app's process (`spatial-ide-shell.exe`) remains. **(iii)** The destination is absent, and with hidden items shown its parent holds no `.<name>.staging-*` entry. **(iv)** From `C:\dev\spatial-ide`, `target\debug\publish-bundle.exe --audit-show` reads that attempt as CANCELLED (Part H's H9 runs the same command), not as "no outcome (interrupted?)", and no line is reported corrupt. **(v)** `%LOCALAPPDATA%\dev.spatialide.shell\logs` holds two distinct `session-*.log` files for this sitting, one per process. A result of "no outcome (interrupted?)" together with a staging entry is the declared ceiling case (KNOWN-LIMITATIONS 30): record it as a deviation, never as a pass. If step 3's publish finished before the window could be closed, record that and repeat from step 2 with another fresh destination, closing the window while the phase line reads `verifying-source`, which re-hashes the whole source at any viewport. Row G9 is unchanged. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In R1, the deviations this row exists to catch are a refusal dialog or a failed draw in the relaunched app (i), a surviving or second process (ii), a leftover staging entry (iii), an attempt read as no outcome (iv), and a missing second session log (v).

**Sitting estimate (scheduling only, not a claim about the app):** one sitting, a few minutes plus the 30 s wait.

---

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the row above.

- **Date run:** 2026-12-16 (R1 was not sat on 2026-12-06: ADV-2026-12-07-01 item 2)
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** not recorded in the filed answers
- **R1** (2026-12-06): the human's answer, lines 102 to 108 of their answers as filed for that date, byte for byte between the fence marks:
```text
part r: Hmmm… can't reach this page
localhost refused to connect.
Try:

Checking the connection
Checking the proxy and the firewall
ERR_CONNECTION_REFUSED
```
- **R1** (2026-12-06), the advisor's mark: R1 stays as ADV-2026-12-07-01 item 2 has it. (ADV-2026-12-07-05 item 7); R1 was lost to our own preparation, as far as the record shows. (ADV-2026-12-07-01 item 2).
- **R1** (2026-12-16): the human's answer, lines 7 to 11 of their answers as filed for that date, byte for byte between the fence marks:
```text
 (i) The relaunched app started with no refusal dialog and drew the 100k file.
- (ii) Only one spatial-ide-shell.exe is left in Task Manager.
- (iii) The export folder does not exist, and its parent holds no .<name>.staging-* entry.
- (iv) 2026-12-16 22:41 — publish to D:/spatial-ide/target/slice-evidence/scale-pass/parcels-5gb/dsdsa — CANCELLED — the operation was stopped before it finished (an operator's own cancel, or a Ctrl-C)
- (v) %LOCALAPPDATA%\dev.spatialide.shell\logs holds two different log files for this sitting. session-1797461211 and session-1797461210
```
- **R1** (2026-12-16), the advisor's mark: R1: as expected, all five. (ADV-2026-12-16-55 item 2); R1 and Z4 stand as marked (ADV-2026-12-17-21 item 6).

---

## Part S — MultiPolygon: corpus #12, the F-1 fixture, and the wording of the new strings (geometry-types-beyond-polygons)

This Part is the Operator gate of `engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` §9, with S1 as that form's Amendment 2, item 1 rewrites it. It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018).

**Before S1:**
- Read the form's §10, its last amendment first.
- Generate the F-1 file: from `C:\dev\spatial-ide`, run `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_multipolygon_f1_fixture -- --ignored --nocapture`.
- Verify corpus file #12's hash against `MANIFEST.json` as Part N's "Before N1" note describes.

| Fixture | Path | Used by |
|---|---|---|
| Compat-corpus file #12 (an Overture building file, mixed Polygon and MultiPolygon, a nullable string `id`) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\overture\overture-2026-08-19.0-building-bern.parquet` — sha256 `6cd47a3e6e31c842a969db18279deae92e8696488ad94e773850e59a15bd85c5` (`target\fixtures\compat-corpus\MANIFEST.json`'s own `sha256` field; first 12 hex `6cd47a3e6e31`) | S1 |
| F-1, three MultiPolygon rows of three, one and two parts (the second part of row 0 has a hole), LV95, declared `["MultiPolygon"]` | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\multipolygon-f1.parquet`, written by `generate_the_multipolygon_f1_fixture` | S2, S3, S4 |

| # | Step | Expected outcome |
|---|---|---|
| S1 | **Corpus #12 on the canvas.** Click **Open GeoParquet…** and select corpus file #12. | The open is refused, and the refusal panel shows the code `engine.identity_unusable` with a message that names the column `id`. This is ADR-016's identity rule, not a geometry refusal: the file's `id` is a nullable string, which does not widen into an unsigned 64-bit integer. No describe summary and no canvas appear for this file. If a dataset was already on the map, its summary and canvas stay as they were. Whether a remediation form appears under the refusal is recorded, not asserted (the file has no unsigned 64-bit integer column to map). The multi-part hover on a real building file is not available, because this file cannot be opened without an identity declaration; S2 carries the hover. Record the code and the message verbatim, and whether it was clear that the refusal is about `id` and not about the geometry. |
| S2 | **F-1: hover two parts of one feature.** Open the F-1 file and let its first view settle (Part A's A4 shows what "settled" looks like). Click **Zoom to layer** if the features are small. Row 0 is the cluster of three squares along the bottom, the middle one with a hole. Hover the left square of row 0, then the right square of row 0, and read the hover readout each time. Then hover the single square above them (row 1) and read it. | The two parts of row 0 give the **same readout**: the same `id` line, from one feature, and never two different ids. Row 1's readout is a different `id`. The canvas draws all six parts, with the hole in row 0's middle part open to the background. The describe summary shows two labelled rows, one for the engine's encoding and one for the file's declaration; S4 reads their wording. Record the three readouts, in the order hovered. |
| S3 | **F-1: publish is refused.** With the file open, expand **▸ Export** if it is closed, and choose **Whole dataset** if **Current view** is disabled. Read the Export section; click nothing else. | The refusal is shown as the summary is asked for, before any picker: a refusal carrying the code `publish.geometry_encoding_not_publishable` and a message that starts with `[P6 placeholder]`, and **Export interactive map…** stays disabled. No Save picker opens and no destination folder is created. Record the code and the message verbatim, and whether it was clear why this file cannot be published and what would change that. |
| S4 | **The describe labels and the new placeholder strings, for your wording.** With the F-1 file open, read the two describe rows added for the geometry (their labels start with `[P6 placeholder]`). Then read the other new `[P6 placeholder]` strings where they are written: `frontends/shell/src/admission/describeSummaryText.ts` (`declaredTypesLine`, for an empty list and for an absent key), `frontends/shell/src/canvas/decodeBatch.ts` (`UnexpectedEncodingError`), `frontends/shell/src/canvas/limits.ts` (`PickCeilingExceeded`), `engine/src/wkb.rs` (the row-decode refusals), `engine/src/geoparquet.rs` (the `geometry_types` refusals for a value that is not a list and for a non-string member) and `kernel/src/publish/error.rs` (`GeometryEncodingNotPublishable`'s `Display`). Last, read `KNOWN-LIMITATIONS.md` items 31 to 34, which are draft wording. | For each string, the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording. The engine's refusal for a declared type outside the readable set (ADR-034 Decision 4's sighted wording) is not a placeholder, and is read by opening a Point file such as corpus file #2. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In S2, the deviation this row exists to catch is a second id for one feature (a hover on one part and a hover on another part of row 0 giving different readouts), or a part drawn with its hole filled. In S3, it is the Save picker opening, **Export interactive map…** being enabled, or a destination created.

**Sitting estimate (scheduling only, not a claim about the app):** a few minutes for S1 to S3 and a reading pass for S4.

---

## Result log

Fill in after running the rows above.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **S1:**
- **S2:**
- **S3:**
- **S4:**

**Dated note, 2026-10-06 (the points cut, `engine/GEOMETRY-POINTS-PREREGISTRATION.md`; appended, not edited into S4).** From that cut's merge, corpus file #2 no longer reaches the engine's sighted refusal for a declared type outside the readable set: the geometry gate now admits `["Point"]`, and #2 is refused instead as `engine.crs_undeclared`, because its `crs` key is explicitly null. S4's last sentence, which names #2 for that refusal, therefore no longer holds for builds after that merge. The points cut's Part P (below), row P7, carries the sighted refusal, on a file that declares `["LineString"]`, and reads KNOWN-LIMITATIONS items 31 to 36.

**Dated note, 2026-10-06 (the points cut, condition C-1 of that form's Amendment 1, item 6; appended, not edited into S2).** F-1 is written with no covering bounds, so a viewport query meets `engine.no_covering_bbox` on the canvas. That was read from the code by the points form, and the app run that confirms it is this sitting's. S2 should use F-1c: the same three rows with a covering, `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\multipolygon-f1-with-covering.parquet`, written by `generate_the_multipolygon_f1_with_covering_fixture` (run it as Part P's "Before P1" says). If S2 on F-1 shows the no-covering refusal, record that as the confirmation of C-1, then run S2 on F-1c.

---

## Part P — points: the P-1 fixture, the pick rule, and the wording of the new strings (geometry-points-cut)

**This is the points cut's Part P.** An earlier Part P exists above (crs-unit-fact-and-bounds, the degrees tile grid); the two are told apart by their titles, and a row here is cited as "P2 (points)" where the earlier one could be meant.

This Part is the Operator gate of `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, run in the same sitting as Part S. It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). The form's amendments are read last amendment first. The radius and the pick rule are the human's declared choices (question round 62, items 3 and 4), and a verdict recorded here may revise them.

**Before P1:**
- Read the form's §10, its last amendment first.
- Generate the fixtures: from `C:\dev\spatial-ide`, run `cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture generate_the_point_p1_fixture generate_the_point_pile_fixture generate_the_declared_linestring_fixture generate_the_declared_polygon_and_point_fixture generate_the_multipolygon_f1_with_covering_fixture`.
- Verify corpus files #2, #4 and #5 against `MANIFEST.json` as Part N's "Before N1" note describes.

| Fixture | Path | Used by |
|---|---|---|
| P-1, six Point rows with distinct coordinates, LV95, declared `["Point"]`, with a covering | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\point-p1.parquet`, written by `generate_the_point_p1_fixture` | P1, P2, P3, P4 |
| The pile file (P-1's six points and a pile of five more within about 7 cm of P-1's second point, LV95, declared `["Point"]`, with a covering) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\point-pile.parquet`, written by `generate_the_point_pile_fixture` | P2 |
| Compat-corpus file #5 (a `geoarrow.point` file in degrees, no `crs` key) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\duckdb-spatial\duckdb-degreesrange-nokey.parquet` — sha256 `b471a90f2e87e91e83c2de6c5fd73bc9ea7ab83fbea1c733988eeaef725357af` (`MANIFEST.json`'s own `sha256` field) | P5 |
| Compat-corpus file #2 (a Point file whose `crs` key is explicitly null) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\geopandas\gp-nocrs-nokey.parquet` — sha256 `a55e41bbfd4c3e43d0771484ee99f2543a9089523e9ba90066499a2c136a46a6` | P6 |
| Compat-corpus file #4 (a Point file in the LV95 range, no `crs` key) | `C:\dev\spatial-ide\target\fixtures\compat-corpus\duckdb-spatial\duckdb-lv95range-intkey.parquet` — sha256 `7a9da027167681ee04d7f4d25c85bbfff6795bed9829c5c3ab71addfc9a7e403` | P6 |
| The LineString-declared file (P-1's rows, `geometry_types` declares `["LineString"]`) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-linestring.parquet`, written by `generate_the_declared_linestring_fixture` | P7 |
| The Polygon-and-Point file (P-1's rows, `geometry_types` declares `["Polygon","Point"]`) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-polygon-and-point.parquet`, written by `generate_the_declared_polygon_and_point_fixture` | P7 |

| # | Step | Expected outcome |
|---|---|---|
| P1 | **P-1 opens and draws as symbols.** Click **Open GeoParquet…** and select P-1. Let the first view settle (Part A's A4 shows what "settled" looks like), and click **Zoom to layer** if the points are small. | The open is admitted and the canvas draws six round symbols, each with a fixed on-screen radius of 4 pixels, in the style's fill. The describe summary shows the geometry row as `geometry (geoarrow.point)` and, as a separate labelled row, the file's own declaration, `Point`. No refusal and no error banner appears after the stream settles. Record what the six symbols look like (size, colour, whether any is clipped), and whether the two summary rows read as two separate facts. |
| P2 | **Hover, the refusal, and a pile of points.** With P-1 open: **(a)** hover the centre of one symbol. **(b)** Hover a place between symbols. **(c)** Zoom out with the wheel, a notch at a time, hovering over a symbol after each notch, until the hover shows the named refusal instead of an id. **(d)** Open the pile file (`point-pile.parquet`, below), click **Zoom to layer**, and hover the pile: the place where six symbols overlap on screen, on the second point of P-1's bottom row. P-1's own points sit about 9.6 m apart or more and the refusal in (c) begins before their symbols touch, so P-1 shows no pile that the hover still answers; the pile file holds P-1's six points and five more within about 7 cm of that second point, and its average on-screen spacing stays at or above the 9 px threshold at the zooms where the pile's symbols overlap. If the file cannot be opened, write "no pile available" on the verdict line and report it: the verdict then stays open. | (a) One readout, one `id` line; the six symbols give six different ids, in the order the file holds them. (b) No readout appears. (c) At a coarse enough zoom the readout is the named refusal state (the same state and text that Part L's L7 shows for polygons), and it stays until you zoom back in. (d) Whatever the hover names, it is one id. **Record, on the last line of this row's result: whether naming the topmost symbol of a pile is acceptable to you.** Option (B) of question round 62, item 4 is the follow-up only if this verdict says it is not. |
| P3 | **Style edits apply to the points.** With P-1 open, click the **▸ Style** disclosure and change **Fill colour**, **Fill opacity**, **Outline width** (to above 0) and **Outline colour**, as Part F's F2 and F4 do. | Each edit changes the symbols at once: the fill colour and opacity change the circles' fill, an outline width above 0 gives each circle an outline in the chosen colour and width, and an outline width of 0 removes it. The radius does not change. The text block at the bottom of the panel still reads `"geometry":"polygon"`, because the style document has no point geometry yet (KNOWN-LIMITATIONS item 35). Nothing is saved. Record whether the symbols read as the style you chose, and whether the 4 pixel radius is the size you want. |
| P4 | **Publishing P-1 is refused.** With the file open, expand **▸ Export** if it is closed, and choose **Whole dataset** if **Current view** is disabled. Read the Export section; click nothing else. | The refusal is shown as the summary is asked for, before any picker: a refusal carrying the code `publish.geometry_encoding_not_publishable` and a message that starts with `[P6 placeholder]` and names `geoarrow.point`, and **Export interactive map…** stays disabled. No Save picker opens and no destination folder is created. Record the code and the message verbatim, and whether it was clear why a point file cannot be published. |
| P5 | **Corpus #5 opens, and the canvas refuses for want of a covering.** Click **Open GeoParquet…** and select corpus file #5. | The open is admitted under the format rule (`crs:format-default`): the CRS line reads `OGC:CRS84` with the format-rule source, the geometry row reads `geometry (geoarrow.point)`, and the declaration row reads `Point`. The canvas then shows a refusal with the code `engine.no_covering_bbox`, because this file declares no covering and a viewport query needs one. No point is drawn. Record the code and the message verbatim. |
| P6 | **Corpus #2 and #4 are refused by name.** Open corpus file #2, then corpus file #4. | #2 is refused with the code `engine.crs_undeclared` (its `crs` key is explicitly null), and the CRS assertion form appears under it, as Part N's N4 shows for a no-CRS file. #4 is refused with the code `engine.format_default_contradicted`, because its `bbox` leaves the ±180 and ±90 range that the format's absent-key default would imply. Record each code and message verbatim. |
| P7 | **The wording, for your decision.** **(a)** Open the LineString-declared file and read the refusal: the code is `engine.geo_metadata`, and the detail is the engine's sighted wording, whose readable-set clause now names Polygon, MultiPolygon and Point. **(b)** Open the Polygon-and-Point file and read the refusal: the code is `engine.geo_metadata`, and the detail is a `[P6 placeholder]` stating that this build reads one kind per geometry column. **(c)** Read every other new `[P6 placeholder]` string where it is written: `engine/src/wkb.rs` (the Point row refusals: EWKB flags, a type other than 1, a NaN coordinate, trailing bytes), `engine/src/geoarrow.rs` (`MIXED_KINDS_DRAFT`), `frontends/shell/src/canvas/decodeBatch.ts` (`UnexpectedEncodingError`) and `frontends/shell/src/canvas/limits.ts` (`PickCeilingExceeded`). **(d)** Read `KNOWN-LIMITATIONS.md` items 31 to 36, which are draft wording. | (a) The detail is not a placeholder; record whether it reads as honest and clear with three types in its clause. (b) The detail starts with `[P6 placeholder]`. For each string in (b) and (c) the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording. For items 31 to 36, record whether each reads as honest to you; items 35 and 36 are the drafts of the radius and the pick rule. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In P1, the deviation this row exists to catch is a refusal, an error banner, or a point drawn at the wrong place (for instance, mirrored along a diagonal). In P4, it is the Save picker opening, **Export interactive map…** being enabled, or a destination created.

**Sitting estimate (scheduling only, not a claim about the app):** a few minutes for P1 to P6 and a reading pass for P7.

---

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the points cut's Part P).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** not recorded in the filed answers
- **P1** (2026-12-06, block (iv)): the human's answer, line 7 of their answers for that block as filed, byte for byte between the fence marks:
```text
P1: 6 points, idk about the radius cannot find it anywhere, yes for the summaries as separate facts.
```
- **P1** (2026-12-06, block (iv)), the advisor's mark, line 36 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **P1:** six points, and yes to the two summary rows. "Cannot find the radius" is recorded as typed. There is no control for it today.
```
- **P2** (2026-12-06, block (iv)): the human's answer, line 8 of their answers for that block as filed, byte for byte between the fence marks:
```text
P2: Hover and zoom worked. Naming only the topmost point in a pile is not acceptable to me: it makes one feature look like the only answer. I’d like hover to tell me when several features are under the pointer, and a click to let me inspect any of them. Zooming should help when points are merely close, but it shouldn’t be required: distinct assets such as an intake, a filter and valves can share exactly the same coordinates.
```
- **P2** (2026-12-06, block (iv)), the advisor's mark, line 37 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **P2: not acceptable.** Option (B) of round 62's item 4 is the follow-up the row names, but as written it refuses the hover at a pile, and the human asks for something else: the hover says that several features are under the pointer, and a click lets them inspect any of them, also where points share the same coordinates. So option (B) is not dispatched as written.
```
- **P2** (2026-12-06, block (iv)), the advisor's mark, line 39 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **One proposed node for both, product, with a consult first:** the architect, reading only, after read 2. It reads ADR-028's item 4, round 62's item 4 and the pick and selection code, and proposes how a hover can say that more than one feature is under the pointer and how a click can offer each of them, for points and for lines. It says what a second pick costs and that this cost is not measured. It writes no string as final.
```
- **P2, the verdict on naming the topmost symbol of a pile (acceptable or not, or "no pile available"):** see the human's answer to P2 above, which holds it.
- **P3** (2026-12-06): the human's answer, line 8 of their answers as filed for that date, byte for byte between the fence marks:
```text
P3: allright
```
- **P3** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **P4** (2026-12-06): the human's answer, lines 9 to 10 of their answers as filed for that date, byte for byte between the fence marks:
```text
P4: publish.geometry_encoding_not_publishable
[P6 placeholder] refused: a version-1 bundle carries the geoarrow.polygon encoding only, and this dataset's encoding is geoarrow.point
```
- **P4** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **P5** (2026-12-06): the human's answer, lines 11 to 15 of their answers as filed for that date, byte for byte between the fence marks:
```text
P5: There's a line rendered. Error just in the Console: engine.no_covering_bbox
refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox); this slice has no spatial index (docs/07 open gate)

detail
the file's `geo` metadata declares no covering.bbox
```
- **P5** (2026-12-06), the advisor's mark: A deviation, each a finding: The row expects the refusal on the canvas and no point drawn; the human saw the refusal in the Console alone and "a line rendered". One read, reading only, of what the canvas shows for a file with no covering on the build they sat, and of what "a line" can have been. Graded S2 until that read is in. (ADV-2026-12-07-06 item 12).
- **P6** (2026-12-06): the human's answer, lines 16 to 27 of their answers as filed for that date, byte for byte between the fence marks:
```text
P6: engine.crs_undeclared
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)

detail
no `geo` metadata CRS on the primary geometry column
This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again.

Pick a pinned definition
CH1903+ / LV95 (EPSG:2056)
Full definition
WGS 84 / Pseudo-Mercator (EPSG:3857)
Full definition
```
- **P6** (2026-12-06), the advisor's mark: As expected: P6 for corpus file 2 (ADV-2026-12-07-06 item 11); Not sighted, for the next sitting with R1: P6 for corpus file 4 (ADV-2026-12-07-06 item 13).
- **P6** (2026-12-16): the human's answer, lines 15 to 30 of their answers as filed for that date, byte for byte between the fence marks:
```text
p6 engine.format_default_contradicted
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1199000, 2607992, 1206950] under the format rule geoparquet:1.0.0#crs-absent-default: [2600000, 1199000, 2607992, 1206950] leaves ±180/±90). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it

detail
at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1199000, 2607992, 1206950] under the format rule geoparquet:1.0.0#crs-absent-default: [2600000, 1199000, 2607992, 1206950] leaves ±180/±90
This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again.

Pick a pinned definition
CH1903+ / LV95 (EPSG:2056)
Full definition
WGS 84 / Pseudo-Mercator (EPSG:3857)
Full definition
Or paste a definition
Paste a PROJJSON definition verbatim

Identifier
```
- **P6** (2026-12-16), the advisor's mark: P6 is as expected for corpus file 4, by my reading. The answer gives one code and its message and names no file number. (ADV-2026-12-17-21 item 2), by the advisor's reading.
- **P7(a)** (2026-12-06): the human's answer, line 35 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(a) / T6(a) — GeometryCollection: keep. The sitting log records engine.geo_metadata. The sentence names what the file declares and all five types the engine actually reads: Polygon, MultiPolygon, Point, LineString, and MultiLineString. That makes it clear the reader has a limitation, not that the file is necessarily damaged.
```
- **P7(a)** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **P7(b)** (2026-12-06): the human's answer, lines 37 to 40 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(b) / T6(b) — mixed kinds: my wording.
- This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.
- This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.
For T6(b), the kinds named by the current refusal are “polygonal and line types.” I prefer the replacements because they say exactly which combination failed without implying that every pair of geometry types is forbidden.
```
- **P7(b)** (2026-12-06), the advisor's mark: Requests: P7(b) with T6(b), P7(c) with T6(d) and W11 as strings (G-VI, G-N2) (ADV-2026-12-07-06 item 14).
- **P7(c)** (2026-12-06): the human's answer, lines 47 to 51 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(c) / T6(d) — source-only messages: Keep the EWKB flags, unexpected WKB type, trailing bytes, minimum two positions, zero parts, and wrong part type messages. I’d change these three:
Message    Suggested wording
Point with a NaN coordinate    Use the N6 correction: A Point with a NaN coordinate was encountered. WKB writes an empty Point with NaN coordinates. One NaN is enough to trigger the error; it does not prove the point was empty.
Batch encoding mismatch    This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry. Keep the supported encodings in the technical detail.
Picking limit    This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn. This makes clear that the batch, not necessarily the entire file, was refused.
```
- **P7(c)** (2026-12-06), the advisor's mark: Requests: P7(b) with T6(b), P7(c) with T6(d) and W11 as strings (G-VI, G-N2) (ADV-2026-12-07-06 item 14).
- **P7(d), KNOWN-LIMITATIONS items 31 to 36** (2026-12-06): the human's answer, lines 56 to 61 of their answers as filed for that date, byte for byte between the fence marks:
```text
31    Honest. It distinguishes a file refused at open from a bad row that stops an already-open stream.
32    Honest. Being able to draw a dataset does not mean v0.2 can publish it. Even an all-polygon file can be refused if its declaration is missing.
33    Honest. The polygon-only restriction is on building levels of detail, not on opening or drawing points and lines.
34    Honest. Overlapping parts of an invalid MultiPolygon are drawn separately; the app does not claim to repair them.
35    Honest. Point symbols have a fixed 4 px radius at every zoom.
36    Honest as a limitation. A pile can yield the topmost point rather than a list. Your P2 request to see all candidates still stands.
```
- **P7(d), KNOWN-LIMITATIONS items 31 to 36** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).

**Dated note, 2026-10-07 (the lines cut, `engine/GEOMETRY-LINES-PREREGISTRATION.md`; appended under this result log, not edited into P7).** From that cut's merge, the LineString-declared file no longer reaches the engine's sighted refusal for a declared type outside the readable set: the geometry gate now admits `["LineString"]`. P7(a) therefore uses the GeometryCollection-declared file, `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-geometrycollection.parquet`, written by `generate_the_declared_geometrycollection_fixture` (run it as Part T's "Before T1" says), and the readable-set clause of that detail now names five types, not three. Part T's row T6 carries the rest: the LineString-declared file, the mixed-kind file for lines, the new `[P6 placeholder]` strings, and KNOWN-LIMITATIONS items 31 to 33, 37 and 38.

---

## Part T — lines: the L-1 and ML-1 fixtures, the pick tolerance, the casing, and the wording of the new strings (geometry-lines-cut)

This Part is the Operator gate of `engine/GEOMETRY-LINES-PREREGISTRATION.md`, run in the same sitting as Part S and Part P (points), and only on a build after that cut's merge. It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). The form's amendments are read last amendment first. The line width, the casing and the pick tolerance are the human's declared choices (the form's Amendment 1, items 3 and 4), and a verdict recorded here may revise them.

**Before T1:**
- Read the form's §10, its last amendment first.
- Generate the fixtures: from `C:\dev\spatial-ide`, run `cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture generate_the_line_l1_fixture generate_the_multilinestring_ml1_fixture generate_the_declared_geometrycollection_fixture generate_the_declared_polygon_and_linestring_fixture generate_the_declared_linestring_fixture`.

| Fixture | Path | Used by |
|---|---|---|
| L-1, five LineString rows of 2, 3, 5, 2 and 4 positions (rows 1 and 3 cross), LV95, declared `["LineString"]`, with a covering | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\line-l1.parquet`, written by `generate_the_line_l1_fixture` | T1, T2, T4, T5 |
| ML-1, three MultiLineString rows of 2, 1 and 3 parts, LV95, declared `["MultiLineString"]`, with a covering | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\multilinestring-ml1.parquet`, written by `generate_the_multilinestring_ml1_fixture` | T3 |
| The GeometryCollection-declared file (P-1's rows, `geometry_types` declares `["GeometryCollection"]`) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-geometrycollection.parquet`, written by `generate_the_declared_geometrycollection_fixture` | T6 |
| The Polygon-and-LineString file (L-1's rows, `geometry_types` declares `["Polygon","LineString"]`) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-polygon-and-linestring.parquet`, written by `generate_the_declared_polygon_and_linestring_fixture` | T6 |
| The LineString-declared file (P-1's point rows, `geometry_types` declares `["LineString"]`, no covering) | `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\declared-linestring.parquet`, written by `generate_the_declared_linestring_fixture` | T6 |

| # | Step | Expected outcome |
|---|---|---|
| T1 | **L-1 opens and draws as lines.** Click **Open GeoParquet…** and select L-1. Let the first view settle (Part A's A4 shows what "settled" looks like), and click **Zoom to layer** if the lines are small. | The open is admitted and the canvas draws five lines, each 2 pixels wide at any zoom, with rounded joins and ends, in the style's fill colour; two of them cross. The describe summary shows the geometry row as `geometry (geoarrow.linestring)` and, as a separate labelled row, the file's own declaration, `LineString`. No refusal and no error banner appears after the stream settles. Record what the five lines look like (width, colour, whether any is clipped), and whether the two summary rows read as two separate facts. |
| T2 | **Hover, the tolerance, the crossing and the refusal.** With L-1 open: **(a)** hover directly on a line. **(b)** Hover about 3 pixels beside a line. **(c)** Hover about 10 pixels away from every line. **(d)** Hover where L-1's two crossing lines meet (rows 1 and 3). **(e)** Zoom out with the wheel, a notch at a time, hovering over a line after each notch, until the hover shows the named refusal instead of an id. | (a) One readout, one `id` line. (b) The same `id` as (a) for that line. (c) No readout appears. (d) One readout, one `id` line; **record which of the two ids it names.** (e) At a coarse enough zoom the readout is the named refusal state (the same state and text that Part L's L7 shows for polygons), and it stays until you zoom back in. **Record, on the last line of this row's result: whether naming the topmost of two crossing lines is acceptable to you.** |
| T3 | **ML-1: two parts of one feature.** Open ML-1 and let its first view settle. Click **Zoom to layer** if the lines are small. Row 0 is the two lines at the bottom left (a straight one, and a bent one above it). Hover the straight line, then the bent one, and read the hover readout each time. Then hover the single vertical line to their right (row 1) and read it. | The summary shows `geometry (geoarrow.multilinestring)` and the declaration `MultiLineString`. The two parts of row 0 give the **same readout**: the same `id` line, from one feature, and never two different ids. Row 1's readout is a different `id`. The canvas draws all six lines. Record the three readouts, in the order hovered. |
| T4 | **Style edits apply to the lines.** With L-1 open, open the Inspector's Style tab, click the **▸ Style** disclosure and change **Fill colour**, **Fill opacity**, **Outline width** (to above 0) and **Outline colour**, as Part F's F2 and F4 do. | The fill colour and opacity change the lines at once. An outline width above 0 draws a casing beneath each line, in the chosen outline colour, 2 pixels plus twice the outline width wide, so that the outline shows on both sides; an outline width of 0 removes it. The width of the line itself does not change. With a fill opacity below 1 the casing shows through the line, and where lines cross they are drawn darker. The text block at the bottom of the panel still reads `"geometry":"polygon"`, because the style document has no line geometry yet (KNOWN-LIMITATIONS item 37). Nothing is saved. **Record whether 2 pixels is the width you want, and whether the casing looks right at the default opacity.** |
| T5 | **Publishing L-1 is refused.** With the file open, expand **▸ Export** if it is closed, and choose **Whole dataset** if **Current view** is disabled. Read the Export section; click nothing else. | The refusal is shown as the summary is asked for, before any picker: a refusal carrying the code `publish.geometry_encoding_not_publishable` and a message that starts with `[P6 placeholder]` and names `geoarrow.linestring`, and **Export interactive map…** stays disabled. No Save picker opens and no destination folder is created. Record the code and the message verbatim, and whether it was clear why a line file cannot be published. |
| T6 | **The wording, for your decision.** **(a)** Open the GeometryCollection-declared file and read the refusal: the code is `engine.geo_metadata`, and the detail is the engine's sighted wording, whose readable-set clause now names five types. **(b)** Open the Polygon-and-LineString file and read the refusal: the code is `engine.geo_metadata`, and the detail is a `[P6 placeholder]` stating that this build reads one kind per geometry column and naming the kinds present. **(c)** Open the LineString-declared file. **(d)** Read every other new `[P6 placeholder]` string where it is written: `engine/src/wkb.rs` (the line and multiline row refusals: EWKB flags, a type other than 2, fewer than two positions, zero parts, trailing bytes), `engine/src/geoarrow.rs` (`MIXED_KINDS_DRAFT`), `frontends/shell/src/canvas/decodeBatch.ts` (`UnexpectedEncodingError`) and `frontends/shell/src/canvas/limits.ts` (`PickCeilingExceeded`). **(e)** Read `KNOWN-LIMITATIONS.md` items 31 to 33, 37 and 38, which are draft wording. | (a) The detail is not a placeholder; record whether it reads as honest and clear with five types in its clause. (b) The detail starts with `[P6 placeholder]`; record the kinds it names. (c) The open is admitted: the summary shows `geometry (geoarrow.linestring)` and the declaration `LineString`. The rows are points, so the engine stops the stream at row 0 with `engine.wkb`, naming the type met; this file declares no covering, so the canvas's viewport query may meet `engine.no_covering_bbox` first, as P5 shows for another file without one. **Record the code shown and the message verbatim.** For each string in (b) and (d) the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording. For items 31 to 33, 37 and 38, record whether each reads as honest to you; items 37 and 38 are the drafts of the line width and the pick tolerance. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In T1, the deviation this row exists to catch is a refusal, an error banner, or a line drawn at the wrong place (for instance, mirrored along a diagonal). In T3, it is a second id for one feature (a hover on one part and a hover on another part of row 0 giving different readouts). In T5, it is the Save picker opening, **Export interactive map…** being enabled, or a destination created.

**Sitting estimate (scheduling only, not a claim about the app):** a few minutes for T1 to T5 and a reading pass for T6.

---

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the lines cut's Part T).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** not recorded in the filed answers
- **T1** (2026-12-06, block (iv)): the human's answer, line 9 of their answers for that block as filed, byte for byte between the fence marks:
```text
T1: yes to summaries, they look like lines.
```
- **T1** (2026-12-06, block (iv)), the advisor's mark, line 40 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **T1:** yes.
```
- **T2** (2026-12-06, block (iv)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
T2: Hover works, on the intersection it shows just the id:3, maybe let's think this through like with the pile of points. I really have to zoom out a lot.
```
- **T2** (2026-12-06, block (iv)), the advisor's mark, line 38 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **T2:** id 3 at the crossing, and the human asks for the crossing to be thought through with the pile. I read that as not accepted as it is.
```
- **T2** (2026-12-06, block (iv)), the advisor's mark, line 39 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **One proposed node for both, product, with a consult first:** the architect, reading only, after read 2. It reads ADR-028's item 4, round 62's item 4 and the pick and selection code, and proposes how a hover can say that more than one feature is under the pointer and how a click can offer each of them, for points and for lines. It says what a second pick costs and that this cost is not measured. It writes no string as final.
```
- **T2, the id named where the two crossing lines meet, and the verdict on naming the topmost of two crossing lines (acceptable or not):** see the human's answer to T2 above, which holds it.
- **T3** (2026-12-06): the human's answer, line 31 of their answers as filed for that date, byte for byte between the fence marks:
```text
T3: allright
```
- **T3** (2026-12-06), the advisor's mark: As expected: T3 (its readouts not recorded) (ADV-2026-12-07-06 item 11).
- **T4** (2026-12-06, block (iv)): the human's answer, line 11 of their answers for that block as filed, byte for byte between the fence marks:
```text
T4: No to a fixed 2 px. 2 px is fine as the default, but I want a Line width control in the Style tab so I can set the width per layer and see the change on the map immediately. It should be independent of Outline width: a thicker casing is not the same as a thicker line. Casing at default opacity looks alright
```
- **T4** (2026-12-06, block (iv)), the advisor's mark, line 41 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - **T4: a proposed node, product, with a consult of its own** by the architect, after the pick consult: a Line width control in the Style tab, per layer, shown on the map at once, apart from Outline width, with 2 px as the default. The consult says where the width lives. If it lives in the style document, that is a persistence format and an ADR, and the piece takes the full form. It says in one paragraph whether a radius for points belongs to the same change. The casing at the default opacity is recorded as accepted.
```
- **T4, the verdict on the 2 pixel width (the width wanted, or not) and on the casing at the default opacity (looks right, or not):** see the human's answer to T4 above, which holds it.
- **T5** (2026-12-06): the human's answer, lines 32 to 33 of their answers as filed for that date, byte for byte between the fence marks:
```text
T5: publish.geometry_encoding_not_publishable
[P6 placeholder] refused: a version-1 bundle carries the geoarrow.polygon encoding only, and this dataset's encoding is geoarrow.linestring, clear
```
- **T5** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **T6(a)** (2026-12-06): the human's answer, line 35 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(a) / T6(a) — GeometryCollection: keep. The sitting log records engine.geo_metadata. The sentence names what the file declares and all five types the engine actually reads: Polygon, MultiPolygon, Point, LineString, and MultiLineString. That makes it clear the reader has a limitation, not that the file is necessarily damaged.
```
- **T6(a)** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **T6(b)** (2026-12-06): the human's answer, lines 37 to 40 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(b) / T6(b) — mixed kinds: my wording.
- This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.
- This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.
For T6(b), the kinds named by the current refusal are “polygonal and line types.” I prefer the replacements because they say exactly which combination failed without implying that every pair of geometry types is forbidden.
```
- **T6(b)** (2026-12-06), the advisor's mark: Requests: P7(b) with T6(b), P7(c) with T6(d) and W11 as strings (G-VI, G-N2) (ADV-2026-12-07-06 item 14).
- **T6(c)** (2026-12-06): the human's answer, lines 42 to 45 of their answers as filed for that date, byte for byte between the fence marks:
```text
T6(c) — declared-linestring.parquet: distinguish the recorded result from your own sighting. An [earlier local sitting log (line 5272)](C:/Users/<user>/AppData/Local/dev.spatialide.shell/logs/session-1796511443.log:5272) records this first-load error:
engine.wkb: wkb: [P6 placeholder] WKB geometry type 1 met; this open's encoding, geoarrow.linestring, reads WKB type 2 (LineString) only

In plain English: the file declares lines, but the reader encountered a point. I also verified that this fixture has no covering bounding box. If your own window showed engine.no_covering_bbox instead, report that code and message for your sitting. The two errors describe different problems; don’t substitute the earlier log for what you saw.
```
- **T6(c)** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1 (ADV-2026-12-07-06 item 13).
- **T6(d)** (2026-12-06): the human's answer, lines 47 to 51 of their answers as filed for that date, byte for byte between the fence marks:
```text
P7(c) / T6(d) — source-only messages: Keep the EWKB flags, unexpected WKB type, trailing bytes, minimum two positions, zero parts, and wrong part type messages. I’d change these three:
Message    Suggested wording
Point with a NaN coordinate    Use the N6 correction: A Point with a NaN coordinate was encountered. WKB writes an empty Point with NaN coordinates. One NaN is enough to trigger the error; it does not prove the point was empty.
Batch encoding mismatch    This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry. Keep the supported encodings in the technical detail.
Picking limit    This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn. This makes clear that the batch, not necessarily the entire file, was refused.
```
- **T6(d)** (2026-12-06), the advisor's mark: Requests: P7(b) with T6(b), P7(c) with T6(d) and W11 as strings (G-VI, G-N2) (ADV-2026-12-07-06 item 14).
- **T6(e), KNOWN-LIMITATIONS items 31 to 33, 37 and 38** (2026-12-06): the human's answer, lines 56 to 58 of their answers as filed for that date, byte for byte between the fence marks:
```text
31    Honest. It distinguishes a file refused at open from a bad row that stops an already-open stream.
32    Honest. Being able to draw a dataset does not mean v0.2 can publish it. Even an all-polygon file can be refused if its declaration is missing.
33    Honest. The polygon-only restriction is on building levels of detail, not on opening or drawing points and lines.
```
- **T6(e), KNOWN-LIMITATIONS items 31 to 33, 37 and 38** (2026-12-06): the human's answer, lines 62 to 63 of their answers as filed for that date, byte for byte between the fence marks:
```text
37    Honest as a limitation. The line itself stays 2 px wide; changing the casing is not the same as changing the line width. Your T4 request still stands.
38    Honest as a limitation. The 4 px tolerance can identify a line near the pointer, but at a crossing the topmost line can win. It doesn’t promise to know which line you meant.
```
- **T6(e), KNOWN-LIMITATIONS items 31 to 33, 37 and 38** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **T6(c)** (2026-12-16): the human's answer, lines 31 to 32 of their answers as filed for that date, byte for byte between the fence marks:
```text
T6 (c) The data for the map failed to load. Open the file again to retry.
[P6 placeholder] source watch: watching
```
- **T6(c)** (2026-12-16), the advisor's mark: Sighted in part, and recorded as that: They recorded the map's message and the source-watch line. No code is recorded, and the answer does not say whether one was shown or whether the summary appeared. (ADV-2026-12-16-55 item 6).

**Dated note, 2026-12-21 (strings group G-VI, `governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md`; appended under this result log, not edited into S4, P7 or T6).** From that piece's merge, three of the strings that rows S4, P7 and T6 read as `[P6 placeholder]` text carry wordings and no mark: the mixed-kinds detail (`engine/src/geoarrow.rs`, `mixed_kinds_detail`, in place of `MIXED_KINDS_DRAFT`) is the human's wording from their sitting answers, block (vi), for a file that declares `["Polygon","Point"]` or `["Polygon","LineString"]` in that order, and the advisor's pattern (ADV-2026-12-18-52 item 2) for any other set that mixes kinds; `UnexpectedEncodingError` (`frontends/shell/src/canvas/decodeBatch.ts`) is the human's two sentences followed by one sentence of the advisor's that lists the five encodings the shell reads (ADV-2026-12-18-52 item 3); and `PickCeilingExceeded` (`frontends/shell/src/canvas/limits.ts`) is the human's two sentences. The Point row refusal for a NaN coordinate already reads in N6's words, from piece `strings-g-n2-n2-to-n6-and-the-extent-row`. The other row refusals of `engine/src/wkb.rs` that P7(c) and T6(d) name keep their `[P6 placeholder]` mark: the human kept their words at the sitting, and lifting the mark is a piece of its own (ADV-2026-12-18-52 item 5). The other strings S4 names are not changed by that piece. So, on a build after that merge, the detail of P7(b) and T6(b) does not start with `[P6 placeholder]`: it is the wording above, after the `geo metadata: ` prefix. None of these wordings is on `release/v0.2`.

## Part U — the Map Studio frame at 1366 × 768: regions, shortcuts, focus order, and the wording of the new strings (shell-migration-milestone-1)

This Part is the Operator gate of `frontends/shell/SHELL-MIGRATION-MILESTONE-1-PREREGISTRATION.md` §2.8, run only on a build after that piece's merge. The form's rows X1 to X9 are U1 to U9 here, because U is the next unused Part letter at the base commit; U10 is the sight of the new placeholder strings. It is the human's felt verdict on the new frame, and the human's observation of the form's H2 (does a real Ctrl+B, Ctrl+I or Ctrl+J reach the page in WebView2; U3). It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018).

**Before U1:**
- Read the form's §10, its last amendment first.
- Fixture: `filter-zoned.parquet` (Part E's table). No new fixture.

| # | Step | Expected outcome |
|---|---|---|
| U1 | Launch the app (`npm run tauri dev`), open DevTools, and set the device toolbar to 1366 × 768 at 100%. | The window shows a top bar with the title and three toggles, the Layers region on the left, the map region in the centre, the Inspector on the right, and a status bar along the bottom. The Activity region is closed. |
| U2 | Open `filter-zoned.parquet`, then read the regions. | The Layers region shows the Open button and a row for the dataset. The Inspector's Layer tab shows Source (the summary) and Filter open and Export collapsed. The map draws the field, and nothing sits over it but the hover readout. |
| U3 | Press **Ctrl+B**, **Ctrl+I** and **Ctrl+J**, each twice, with real keys. | Each toggles only its own region (Layers, Inspector, Activity) and back. The map never disappears, and its view (the pan and zoom) does not reset. **This row is the human's observation of H2:** if a chord does nothing with real keys, stop and record which one. |
| U4 | Type `zone = 'residential'` into the filter input, then press **Ctrl+I** twice. | The Inspector hides and returns. The typed text survives. While the Inspector is hidden, keyboard focus is on the map region. |
| U5 | Press **Tab** repeatedly from the top of the window. | Focus visits the top bar, Layers, the map, the Inspector, then Activity if it is open, in that order. The attention strip is skipped while it is empty. |
| U6 | Drag each splitter (Layers and map, map and Inspector, map and Activity), then use the arrow keys on each. | Each region resizes within its limits, and the map keeps a usable size. **Record** whether the area a resize uncovers fills at once or only after the next pan or zoom. |
| U7 | **Felt.** Look at the Inspector's Source, Filter and Style. | Do they read as separate things? Record your verdict in your own words. |
| U8 | Open every region (Ctrl+J opens Activity), at 1366 × 768 and then at the window's native 1280 × 800. | There is no page scrollbar, and the map is workable. |
| U9 | Provoke a session-ended banner as Part Q's Q1 does, then read the attention strip's colours, once in the OS light theme and once in the dark theme. | The banner and its text are legible in both themes. The strip is dark red with light text and a thin red edge, and the message in it has a thin red edge of its own, the same in both themes: record what you would change, or "keep". |
| U10 | **The wording of the new strings, for your sight.** Each starts with `[P6 placeholder]`: the Export section's one-line purpose, the watcher item in the status bar, and the statements of the seven new layout rows in the Console (`frontends/shell/src/console/surfaceRegistry.ts`; use each control once and read its row). | For each string, the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording. |

**If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. In U3, the deviation this row exists to catch is a chord that does nothing, or a map that disappears or resets.

**Sitting estimate (scheduling only, not a claim about the app):** a few minutes for U1 to U9 and a reading pass for U10.

---

## Result log

Fill in after running the rows above (the milestone-1 Part U).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **U1:**
- **U2:**
- **U3:**
- **U3, H2 (do real Ctrl+B, Ctrl+I and Ctrl+J reach the page; which, if any, do not):**
- **U4:**
- **U5:**
- **U6:**
- **U6, what an uncovered area does after a resize (fills at once, or only after a pan or zoom):**
- **U7:**
- **U8:**
- **U9:**
- **U10:**

## Part V — the map after a resize: whether the area a resize uncovers fills with no pan or zoom (shell-map-refill-after-resize)

This Part is the Operator gate of `frontends/shell/SHELL-MAP-REFILL-AFTER-RESIZE-PREREGISTRATION.md` §9, run only on a build after that piece's merge. It is the human's felt verdict on what a resize does to the map, and is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). **Before V1:** read the form's last amendment first. Fixture: `100k-happy-path.parquet` (Part A's), no new fixture. **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part.

| # | Step | Expected outcome |
|---|---|---|
| V1 | Launch the app, open `100k-happy-path.parquet`, wait until features appear, zoom in one wheel notch at the map's centre, and wait until the map stops changing. | The map shows features and then holds still. |
| V2 | Press **Ctrl+I**. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** Since that change the open has already loaded the tiles around the view it first showed. After V1's one notch the strip the map gains can lie inside that loaded area, and then it shows features at once whether or not the refill works. To tell the two apart, after V1's notch and before this step drag the map to one side by about a third of its width, as the app-window test FILL now does. Whether the strip then lies on ground not yet loaded depends on the window's size, so record what you did and what you saw. The Inspector hides and the map grows. **Record** whether the strip the map gains fills with features with no pan or zoom, or stays empty until one. |
| V3 | Press **Ctrl+I** again. Then drag the map \| Inspector splitter back and forth several times without letting go, and let go. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** V2's note applies here too. The map stays usable during the drag. **Record** whether the area it uncovered fills with no pan or zoom. |
| V4 | Restore the window down, then maximise it. | **Record** the same: whether the area the map gains fills with no pan or zoom. |
| V5 | **Felt.** Does the map keep up when panels and the window change size? | Record your verdict in your own words. |
| V6 | Open the file again. Before any pan or zoom, press **Ctrl+B**. | **Record** what the uncovered strip shows (`KNOWN-LIMITATIONS.md` item 39). |

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the map-refill Part V).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting; the reading of the form's amendments by the advisor, for the human
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** the last amendment read is on the V1's form line below.
- **V1** (2026-12-16): the human's answer, line 14 of their answers as filed for that date, byte for byte between the fence marks:
```text
v1 The map shows features and then holds still.
```
- **V1** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3).
- **V1's form (the last amendment read)** (2026-12-16): lines 52 to 54 of the human's answers as filed for that date, a table of the advisor's that they pasted, byte for byte between the fence marks:
```text
│ V1's  │            │ ruling of 2026-10-11 is recorded: the KNOWN-LIMITATIONS sentences  │
│ form  │ 6          │ stay as they are, and you accept that they do not cover a pan made      │
│       │            │ during an Apply or Clear.
```
- **V1's form (the last amendment read)** (2026-12-16), the advisor's mark: The answers' fragment on V1's form is of the same kind as the four reading rows W0, Z0, AA0 and AB0: read by me, the figure 6. (ADV-2026-12-17-21 item 7); The record marks them as read by the advisor for the human, not as the human's own reading. (ADV-2026-12-16-55 item 7).
- **V2** (2026-12-06): the human's answer, line 66 of their answers as filed for that date, byte for byte between the fence marks:
```text
V2: It filled by itself
```
- **V2** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **V3** (2026-12-06): the human's answer, line 67 of their answers as filed for that date, byte for byte between the fence marks:
```text
V3: resizing the splitter does not fill by itself
```
- **V3** (2026-12-06), the advisor's mark: A deviation, each a finding: A splitter resize did not fill by itself. By the custodian's message the code asks for data only when the map grows past the area last asked for. The custodian's read is set against KNOWN-LIMITATIONS item 39 in the daily batch: if that item says it, V3 is a limitation sighted; if not, it is a proposed node. (ADV-2026-12-07-06 item 12).
- **V4:** not asked at the sittings of 2026-12-06 and 2026-12-16.
- **V5:** not asked at the sittings of 2026-12-06 and 2026-12-16.
- **V6:** not asked at the sittings of 2026-12-06 and 2026-12-16.

## Part X — the CRS assertion form after the absent-key refusal (shell-crs-form-for-format-default-contradicted)

This Part is the Operator gate of `frontends/shell/SHELL-CRS-FORM-FOR-FORMAT-DEFAULT-CONTRADICTED-PREREGISTRATION.md` §2.5, observation only, run only on a build after that piece's merge. It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). **Before X1:** read the form's last amendment first, and write the fixture `absent-crs-contradicted.parquet` by running, from `C:\dev\spatial-ide`, `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_absent_crs_contradicted_fixture -- --ignored --nocapture`. **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part.

| # | Step | Expected outcome |
|---|---|---|
| X1 | Launch the app, click **Open GeoParquet…** and pick `absent-crs-contradicted.parquet`. | The open is refused. **Record** that the refusal panel shows `engine.format_default_contradicted` with its message, that the CRS assertion form appears below it, and that no identity form appears. |
| X2 | In the form, pick the **EPSG:2056** catalog entry, open its full definition, then click **Assert this CRS**. | **Record** that the file opens and parcels draw, and that the Inspector's CRS line reads EPSG:2056 as caller-asserted, with your user and a time. |
| X3 | Open the same file again. | **Record** that it is refused again with the form shown: nothing about the assertion persisted. |

## Result log

- **Date run, run by, build/commit, last amendment read (its number):**
- **X1:**
- **X2:**
- **X3:**

## Part W — selection and scope: the Select tool, a selection that survives a filter and a pan, the hidden count, a stated export scope (shell-migration-milestone-2)

This Part is the Operator gate of `frontends/shell/SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md` §9, run only on a build after that piece's merge, at 1366 x 768, with a blank result log. It is the human's felt verdict on O-07 steps 4, 5 and 6, and is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. *Draft for the human's sight (the form's §9 and item 2e of `state/directives/2026-10-11-direction-after-status-review.md`): the step lines follow the form's §2.8 rows and Amendments 1, 2 and 7; the Expected outcome cells and the sentences around the table are drafts.*

| # | Step | Expected outcome |
|---|---|---|
| W0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| W1 | Open `filter-zoned.parquet`. Read the tool switch and its statements. | The switch shows Navigate and Select, with one line each saying what a click does. The mode picker is absent while Navigate is active. |
| W2 | Step 4. Choose Select, then Replace. Click five features, then choose Add only and click one more. Look at the cursor over the map in Select. | Under Replace each click leaves only the clicked feature selected (Selected, ignoring filter: 1); Add only then adds the sixth (2). The cursor in Select is the arrow, and a drag is the grabbing hand. **Felt:** are the four modes clear without trying them, and can you say how the selection differs from the filter? **This row also observes H7:** real mouse clicks reach the map's tap in WebView2. |
| W3 | Step 5. Choose Navigate. Click a selected feature, then an unselected one. Open the Feature tab and try Pin. | A Navigate click inspects and leaves the selection as it was. **Felt:** did you think the selection had changed, and are the two encodings enough to tell selected from inspected? **Felt:** did you expect the Feature tab to come forward on a Navigate click, and does a feature that is both selected and inspected visibly show both? |
| W4 | Step 6. Apply the filter `zone = 'residential'`, and read the summary. | The selected count is unchanged, and the hidden count is shown. **Felt:** is the hidden count explained where you looked? |
| W5 | Choose Zoom to selection. | The map moves over the selected features. |
| W6 | Pan away and back, then clear the filter. | The selection is intact. |
| W7 | Zoom out until the readout shows the below-resolution state, then click in Select. | Nothing changes, and the state is shown. |
| W8 | Read the Export section's scope statement with a selection standing. | The statement says what the export covers and that the selection is not used. **Felt:** did you expect export to use the selection? |
| W8a | Start a whole-file export of `100k-happy-path.parquet` and, while it runs, open `filter-zoned.parquet`. (1) Choose Keep exporting. (2) Repeat the start and the open, and choose Cancel the export and go on. (3) Start and open again, let the export finish while the ask stands, then choose Cancel the export and go on, read the statement, and open the folder it names. | (1) The ask shows, the open does not happen and the export carries on. (2) The new dataset opens, and nothing is shown that you did not choose. (3) The statement says the export was not cancelled, that it finished, and gives the bundle's folder, and that folder holds the bundle. **Felt:** are the two choices clear, and did anything happen that you did not choose? **Felt:** did it tell you the export had happened, and where it is? |
| W9 | Reopen the file. | If a selection stands, the notice in the Feature tab and the status bar names the count dropped; W8a's opens have already ended the earlier selection, so select two features first. |
| W10 | Open `point-p1.parquet`, `line-l1.parquet` and `multipolygon-f1.parquet`, one at a time, and click in Select. | One click selects one feature, and every part of it highlights. |
| W10a | OPEN-15. With a real mouse, at your display's own scaling, open `point-p1.parquet`, choose Select and Replace, and move the pointer onto the edge of a point until the hover readout names a feature. Click without moving; repeat on the edge of a few other points. Record the Windows scale factor. | *Draft for the human's words:* each click selects the point the readout named (the highlight is on it and Selected is 1). A click that selects another point, or none, is a deviation: report it with the scale factor. |
| W11 | The P6 sight of the new strings: the tool switch, the Feature tab and the status bar's ended-selection notice, the Export section's sentence and its refusal when the scope changed, the ask, the two late-cancel statements, and the console statements of `tool.set`, `mode.set`, `selection.change`, `selection.clear`, `selection.zoomTo`, `feature.inspect`, `feature.pin`, `dataset.openDuringExport` and the edited `layout.selectInspectorTab`. | Record the wording you approve or replace. The two late-cancel statements are the human's approved wording (Amendment 8, item 1) and are read again here. The ask's line and the tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N2, N3), with no mark. |

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the milestone-2 Part W).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting; the reading of the form's amendments by the advisor, for the human
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** the last amendment read is on the W0 line below.
- **W0** (2026-12-16): lines 41 to 42 of the human's answers as filed for that date, a table of the advisor's that they pasted, byte for byte between the fence marks:
```text
 W0    │ 18         │ Closing record: PR 217 merged 2026-10-14, the milestone done. Part W's  │
│       │            │ rows stay queued for the sitting.                                       │
```
- **W0** (2026-12-16), the advisor's mark: W0, Z0, AA0 and AB0 were read by me at the human's request, on the `release/v0.2` branch, and the table they pasted is mine: last amendments 18, 5, 14 and 13. The record marks them as read by the advisor for the human, not as the human's own reading. (ADV-2026-12-16-55 item 7).
- **W1** (2026-12-16): the human's answer, line 37 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab11 as expected, w1 as expected, they're on the same line the explanations.\
```
- **W1** (2026-12-16), the advisor's mark: As expected: W1, with their remark that the two explanations stand on the same line, which is recorded and is not a deviation, since the row asks for one line for each tool (ADV-2026-12-16-55 item 3).
- **W2** (2026-12-06): the human's answer, line 69 of their answers as filed for that date, byte for byte between the fence marks:
```text
W2: Pretty straghtforward beside replace, what's replace doing?
```
- **W2** (2026-12-06), the advisor's mark: Recorded now as requests of the human: what Replace does at W2 (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **W3** (2026-12-06): the human's answer, line 70 of their answers as filed for that date, byte for byte between the fence marks:
```text
W3: I mean, I didn't know what to expect, but there's not much difference in the tab between inspection and selection, it should be thought out better, it's useful for sure but we need to better differentiate
```
- **W3** (2026-12-06), the advisor's mark: Recorded now as requests of the human: the Feature tab's difference between inspecting and selecting at W3 (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **W4** (2026-12-06): the human's answer, line 71 of their answers as filed for that date, byte for byte between the fence marks:
```text
w4: is allright
```
- **W4** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W5** (2026-12-06): the human's answer, line 72 of their answers as filed for that date, byte for byte between the fence marks:
```text
w5: allright
```
- **W5** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W6** (2026-12-06): the human's answer, line 73 of their answers as filed for that date, byte for byte between the fence marks:
```text
w6: allright
```
- **W6** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W7** (2026-12-06): the human's answer, line 74 of their answers as filed for that date, byte for byte between the fence marks:
```text
w7: allright
```
- **W7** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W8** (2026-12-06): the human's answer, line 75 of their answers as filed for that date, byte for byte between the fence marks:
```text
w8: no, i didn't expect that. it's allright
```
- **W8** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W8a** (2026-12-06): the human's answer, lines 76 to 78 of their answers as filed for that date, byte for byte between the fence marks:
```text
w8a: everything is clear and allright. The export was not cancelled: it finished before the cancel could stop it. The bundle was written to:

C:\dev\spatial-ide\target\fixtures\manual-walkthrough\asddasdsa
```
- **W8a** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W9** (2026-12-06): the human's answer, line 79 of their answers as filed for that date, byte for byte between the fence marks:
```text
w9: [P6 placeholder] The selection ended: 2 selected features were dropped, because a dataset was opened.
```
- **W9** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W10** (2026-12-06): the human's answer, line 80 of their answers as filed for that date, byte for byte between the fence marks:
```text
w10: allright
```
- **W10** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W10a** (2026-12-06): the human's answer, line 81 of their answers as filed for that date, byte for byte between the fence marks:
```text
w10a: yes it did, everything allright
```
- **W10a** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **W11** (2026-12-06): the human's answer, line 82 of their answers as filed for that date, byte for byte between the fence marks:
```text
W11: Keep the other strings and Console rows. For the export question and tool hints, reword so they are true, using the advisor’s N2 and N3 wording.
```
- **W11** (2026-12-06), the advisor's mark: Requests: P7(b) with T6(b), P7(c) with T6(d) and W11 as strings (G-VI, G-N2) (ADV-2026-12-07-06 item 14).

## Part Y — Export's Current view after the map moves by itself: the numbers in the summary's row-scope sentence, and the wording of the new strings (export-current-view-after-unreported-fit)

This Part is the Operator gate of `frontends/shell/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md` §9 (its rows X0 to X4 are this Part's Y0 to Y4, per its Amendment 3 item 7), run only on a build after that piece's merge, with a blank result log. It is the human's felt verdict on whether Current view sends the area the map shows, and is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. *Draft for the human's sight (the form's §9 and item 2e): the rows are the form's, and their sentences are not the human's wording.*

| # | Step | Expected outcome |
|---|---|---|
| Y0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| Y1 | Open `filter-zoned.parquet` and wait until the map has drawn its data. Before any pan or zoom, open the Export section. | Current view can be chosen, and no reason is shown beside it. |
| Y2 | Pan the map to a corner of the data, then Apply `zone = 'residential'`; the map fits itself to the matches. With Current view chosen, wait for the summary and read the four numbers in its row-scope sentence. Then click Zoom to layer, wait for the summary to follow, and read the numbers again. | The row-scope sentence reads: the map's extent when the summary was taken, with xmin, ymin, xmax and ymax; it is taken again after the map settles. Record both sets of numbers. **Felt:** do the numbers tell you the area is the one on the map? |
| Y3 | Clear the filter; the map fits itself to the whole file. With Current view chosen, read the four numbers in the summary's row-scope sentence. Then drag a splitter to shrink the map, wait for the summary to follow, and read the numbers again. | The numbers after the shrink differ from those before it. Record both sets. |
| Y4 | The P6 sight of the new strings: the reason Current view cannot be chosen yet (it shows only while the map has not drawn the file's data), and the row-scope sentence in the summary. | Record the wording you approve or replace. If you did not see the reason in this run, say so. |

## Result log

Fill in after running the rows above (the Current view Part Y).

- **Date run:** 2026-12-06
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** see Y0's answer below
- **Y0** (2026-12-06, block (iii)): the human's answer, line 21 of their answers for that block as filed, byte for byte between the fence marks:
```text
Y0: 8
```
- **Y0** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **Y1:** the filed answers of the sittings hold no line for it.
- **Y2** (2026-12-06, block (iii)): the human's answer, line 23 of their answers for that block as filed, byte for byte between the fence marks:
```text
Y2: apply: xmin 2599779.6096260287, ymin 1199346.3530761313, xmax 2602019.99390408, ymax 1201734.30757609. zoom to layer: xmin 2599779.6096260287, ymin 1199705.8142497868, xmax 2602019.99390408, ymax 1202093.768749745. No, I saw the map move, but I couldn’t tell from the coordinates
```
- **Y2** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **Y3** (2026-12-06, block (iii)): the human's answer, line 25 of their answers for that block as filed, byte for byte between the fence marks:
```text
Y3: clear: xmin 2599780.0746867373, ymin 1198925.9364673186, xmax 2602019.8486103383, ymax 1201313.2404098392. shrink: xmin 2598333.799937452, ymin 1196025.1225416097, xmax 2606094.2111897524, ymax 1204296.6986069358
```
- **Y3** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **Y4** (2026-12-06, block (iii)): the human's answer, line 27 of their answers for that block as filed, byte for byte between the fence marks:
```text
Y4: The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset. Not seen during my run; wording reviewed here.
```
- **Y4** (2026-12-06, block (iii)), the advisor's mark, line 48 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
9. **The human's own words: AC10's nineteen, Y4, W1 and W2.** They go the way of Part AD's strings: I do not change a word, and a clause found untrue comes back to the human.
```

## Part Z — the status bar keeps one height: a notice coming or going does not move the map (shell-status-bar-one-height)

This Part is the Operator gate of `frontends/shell/SHELL-STATUS-BAR-ONE-HEIGHT-PREREGISTRATION.md` §9 as Amendment 1 restates it, run only on a build after that piece's merge, with a blank result log. It is the human's felt verdict; it is discharged only once it has been run and its result log filled in. **No duration appears in any row.**

| # | Step | Expected outcome |
|---|---|---|
| Z0 | Read the form's section 10, the last amendment first. | Done before Z1. |
| Z1 | Open `filter-zoned.parquet`, choose Select, and click one feature. Open the file again: the ended-selection notice is in the status bar. Click a feature with Select: the notice clears. | **Felt:** did the map move or change size when the notice came? Did it move when the notice cleared? |
| Z2 | With a file open and no notice, read the bar. | It is two lines tall while it holds one line. **Record** anything that reads as wrong. |
| Z3 | With Narrator on, open the file again over a selection. | **Record** whether the whole notice is read. |
| Z4 | At 1024 × 640 (a dev build, `npm run tauri dev`, with DevTools' device toolbar at 100%, as Part U's U1 sets it), open the file again over a selection and read the bar. | It stays two lines tall, and if its items need more it scrolls inside. **Record** whether the notice needed scrolling to be seen. |

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

- **Date run, run by, build/commit, last amendment read (its number):** 2026-12-06 and 2026-12-16; the human, at the sitting, and the reading of the form's amendments by the advisor, for the human; not recorded in the filed answers; the last amendment read is on the Z0 line below.
- **Z0** (2026-12-16): lines 44 to 45 of the human's answers as filed for that date, a table of the advisor's that they pasted, byte for byte between the fence marks:
```text
│ Z0    │ 5          │ Closing record: PR 218 merged 2026-10-14. Part Z merged as it stood and │
│       │            │  stays queued for the sitting.                                          │
```
- **Z0** (2026-12-16), the advisor's mark: W0, Z0, AA0 and AB0 were read by me at the human's request, on the `release/v0.2` branch, and the table they pasted is mine: last amendments 18, 5, 14 and 13. The record marks them as read by the advisor for the human, not as the human's own reading. (ADV-2026-12-16-55 item 7).
- **Z1** (2026-12-06): the human's answer, line 83 of their answers as filed for that date, byte for byte between the fence marks:
```text
z1: everything allright, no the map didn't change, it always open on the same zoom and spot, no matter before opening the same file
```
- **Z1** (2026-12-06), the advisor's mark: By the advisor's reading, as expected for the notice's coming: the answer says the map did not change, and does not say at which moment (ADV-2026-12-17-23 item 5); Not sighted, for the next sitting with R1: Z1's second question (ADV-2026-12-07-06 item 13).
- **Z1** (2026-12-16): the human's answer, line 33 of their answers as filed for that date, byte for byte between the fence marks:
```text
Z1 [P6 placeholder] The selection ended: 2 selected features were dropped, because a dataset was opened. the notice cleared
```
- **Z1** (2026-12-16), the advisor's mark: Sighted in part, and recorded as that: Z1's second question. The notice came and cleared. Whether the map moved when it cleared is not said. (ADV-2026-12-16-55 item 6).
- **Z2** (2026-12-16): the human's answer, line 34 of their answers as filed for that date, byte for byte between the fence marks:
```text
Z2 as expected
```
- **Z2** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3).
- **Z3** (2026-12-06): the human's answer, line 84 of their answers as filed for that date, byte for byte between the fence marks:
```text
z3: WTF is narrator? anyway no, it didn't read the status
```
- **Z3** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1 (ADV-2026-12-07-06 item 13).
- **Z3** (2026-12-16): the human's answer, line 35 of their answers as filed for that date, byte for byte between the fence marks:
```text
Z3 it didn't read the status. he said spatial ide window, spatial ide webcontent or something similar.
```
- **Z3** (2026-12-16), the advisor's mark: Z3: a finding. (ADV-2026-12-16-55 item 5); I take their "status" as the status bar's notice, and that is my reading. Z3 stays a finding, and the node stands. (ADV-2026-12-17-21 item 3), by the advisor's reading.
- **Z4** (2026-12-06): the human's answer, line 85 of their answers as filed for that date, byte for byte between the fence marks:
```text
z4: no it didn't
```
- **Z4** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1 (ADV-2026-12-07-06 item 13).
- **Z4** (2026-12-16): the human's answer, line 38 of their answers as filed for that date, byte for byte between the fence marks:
```text
z4,, two lines.
```
- **Z4** (2026-12-16), the advisor's mark: Sighted in part, and recorded as that: Two lines tall, as expected. Whether the notice needed scrolling is not said. (ADV-2026-12-16-55 item 6); For Z4 the answer says "two lines" and names no window size. (ADV-2026-12-17-21 item 6).

## Part AA — a crash leaves the session's filter and style changes on this machine, and a normal close removes them (b2-piece-1b-recording)

This Part is the Operator gate of `kernel/B2-1B-RECORDING-PREREGISTRATION.md` §9 (its rows X0 to X4 are this Part's AA0 to AA4: every letter A to Z is in use, so this Part takes the next name), run only on a build after that piece's merge, with a blank result log. It is the human's felt verdict on the console's `record_step` entries, and it carries the form's E2 (a normal close removes that run's record), because the e2e harness cannot close the app normally (the form's H5). It is discharged only once it has been run and its result log filled in. **No duration appears in any row.** **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. *Draft for the human's sight (the form's §9 and item 2e of `state/directives/2026-10-11-direction-after-status-review.md`): the step lines are the form's, and the Expected outcome cells are drafts, not the human's wording.*

| # | Step | Expected outcome |
|---|---|---|
| AA0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AA1 | Open `filter-zoned.parquet` and apply `zone = 'residential'`. | The console shows `viewport_query`, then `record_step`. |
| AA2 | Drag the fill opacity and release; pick a colour and close the picker. | One `record_step` per release or close. **Felt:** does the console's `record_step` entry read as noise? |
| AA3 | End the app from Task Manager. | A new `unsaved-` folder under `%LOCALAPPDATA%\spatial-ide\sessions` holds the header and AA1's and AA2's steps, in order. |
| AA4 | Start the app, open `filter-zoned.parquet`, apply a filter, and note the new `unsaved-` folder under `%LOCALAPPDATA%\spatial-ide\sessions`; then close the app normally. | The folder you noted is gone; AA3's folder stays. This row carries E2. |

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the B2 piece 1b Part AA).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting; the reading of the form's amendments by the advisor, for the human
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** the last amendment read is on the AA0 line below.
- **AA0** (2026-12-16): line 47 of the human's answers as filed for that date, a table of the advisor's that they pasted, byte for byte between the fence marks:
```text
│ AA0   │ 14         │ One test was renamed. A reference only.                                 │
```
- **AA0** (2026-12-16), the advisor's mark: W0, Z0, AA0 and AB0 were read by me at the human's request, on the `release/v0.2` branch, and the table they pasted is mine: last amendments 18, 5, 14 and 13. The record marks them as read by the advisor for the human, not as the human's own reading. (ADV-2026-12-16-55 item 7).
- **AA1** (2026-12-16): the human's answer, line 39 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa1 to aa4, everything as desctribed and expected.
```
- **AA1** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3); The four rows are as expected on that line. (ADV-2026-12-17-21 item 4).
- **AA2** (2026-12-06): the human's answer, line 87 of their answers as filed for that date, byte for byte between the fence marks:
```text
AA2: that entry is under x2, it's kinda hidden, everything else feels a bit noise, like 256 viewport_query. we might discuss this.
```
- **AA2** (2026-12-06), the advisor's mark: Recorded now as requests of the human: the Console's noise at AA2 (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **AA2** (2026-12-16): the human's answer, line 39 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa1 to aa4, everything as desctribed and expected.
```
- **AA2** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3); The four rows are as expected on that line. (ADV-2026-12-17-21 item 4).
- **AA3** (2026-12-06): the human's answer, line 88 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa3 aa4: there are 553 folders, and the newest one is from 30 of november ????
```
- **AA3** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1: AA3 and AA4 are not a fault shown. (ADV-2026-12-07-06 item 13).
- **AA3** (2026-12-16): the human's answer, line 39 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa1 to aa4, everything as desctribed and expected.
```
- **AA3** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3); The four rows are as expected on that line. (ADV-2026-12-17-21 item 4); The finding of ADV-2026-12-07-01 item 3 is closed on that answer alone. (ADV-2026-12-17-21 item 4).
- **AA4** (2026-12-06): the human's answer, line 88 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa3 aa4: there are 553 folders, and the newest one is from 30 of november ????
```
- **AA4** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1: AA3 and AA4 are not a fault shown. (ADV-2026-12-07-06 item 13).
- **AA4** (2026-12-16): the human's answer, line 39 of their answers as filed for that date, byte for byte between the fence marks:
```text
aa1 to aa4, everything as desctribed and expected.
```
- **AA4** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3); The four rows are as expected on that line. (ADV-2026-12-17-21 item 4); The finding of ADV-2026-12-07-01 item 3 is closed on that answer alone. (ADV-2026-12-17-21 item 4).

## Part AB — the command bar and the filter cards at 1366 × 768: Ctrl+K, slash commands, `/filter` with field completion, and cards you switch on and off (shell-migration-milestone-3)

This Part is the Operator gate of `frontends/shell/SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md` §9 (its rows Y0 to Y11 are this Part's AB0 to AB11, per its Amendment 3 item 10; AB4a is the felt row Amendment 1 item 3 adds after AB4; the scale row Y12 is not built, Amendment 1 item 8), run only on a build after PR B's merge, at 1366 x 768, with a blank result log. It is the human's felt verdict on O-07 steps 2 and 3, and the human's observation of the form's H2 (does a real Ctrl+K reach the page in WebView2; AB1) and H4 (do keys typed in the bar stay out of the map; AB7). It is discharged only once it has been run and its result log filled in. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part. *Draft for the human's sight (the form's §9 and item 2e of `state/directives/2026-10-11-direction-after-status-review.md`): the step lines follow the form's §2.10 rows as its Amendments 1 and 3 change them; the Expected outcome cells and the sentences around the table are drafts, not the human's wording.*

**Before AB1:** fixture `filter-zoned.parquet` (Part E's table), no new fixture; the window at 1366 x 768 (Part U's U1); the app started with no dataset open, so that AB1 opens one.

| # | Step | Expected outcome |
|---|---|---|
| AB0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AB1 | O-07 step 2; **H2.** With real keys, press Ctrl+K, type `/open`, press Enter, then pick `filter-zoned.parquet`. | Ctrl+K puts the focus in the command bar in the top bar, and the browser does not take it. `/open` opens the file picker once, as the Open button does, and the picked file opens. **This row is the human's observation of H2:** if Ctrl+K does nothing with real keys, stop and record what happened. |
| AB2 | Press Ctrl+K, type `?`, and read the help. | The help lists every command with its word and shortcut. **Felt:** are the prefixes (`/` for a command, `?` for help, plain words for search) clear without being told? |
| AB3 | O-07 step 3. Press Ctrl+K, type `/filter @zo`, press Tab, type ` = 'residential'`, press Enter. Then type `/filter "zone" IS NOT NULL` and press Enter. | After the `@zo`, the list holds the file's field names that contain `zo`, each with its type. Tab puts `"zone"` in, double-quoted, and the `@` is gone. Enter adds a card, the bar empties and keeps the focus, and the map shows the filtered data. The second Enter adds a second card, and the Filter section's Applied line reads the two joined with AND, each inside brackets. **Felt:** the moment between Tab and Enter; did you know the two cards combine with AND; do they read as one filter on the layer; any trouble with the quotes? |
| AB4 | Switch one card off, and on again. | The switch shows which cards are on. The Applied line follows: with a card off it is the other card's text alone. **Felt:** is it clear what is on? |
| AB4a | Amendment 1 item 3, OPEN-2. Switch a card off and on again, and watch the map. | Each applied change re-fits the camera, as an Apply does. **Felt:** does the map re-fitting each time help or disorient? |
| AB5 | With one feature selected (Part W), switch a card off. | The selected count in the Feature tab is unchanged. |
| AB6 | OPEN-3 (A). With a card on, press Ctrl+K and add `/filter "zone" = 'residential' OR "zone" IS NULL`. | The bar shows a line that the shell did not apply it and why, nothing is sent, the cards and the Applied line do not change, and the Console in the Activity region (Ctrl+J) shows a `filter.clauseNotSent` row. Switch the other card off and add it again: it is added, with a mark that it is used on its own. |
| AB7 | H4. In the bar, press Tab, then Shift+Tab, then Escape; then type, and press the arrow keys. | Shift+Tab leaves the bar in one press; Tab leaves it in one press, or in two when the first completes the only candidate or the chosen option. Escape closes an open list, then returns the focus to where it was. Arrow keys in the bar move the list or the caret and never move the map. **This row is the human's observation of H4.** |
| AB8 | OPEN-5 (A). Type `/export` in the bar and press Enter. | The Inspector's Layer tab shows, the Export section opens, and the focus is on the Export button. Nothing is exported and no Save picker opens. |
| AB9 | OPEN-2 (A). Type a predicate in the Filter section's own input and press Apply; then press Clear. | The cards become that one card, holding the text as you typed it. Clear removes every card. **Felt:** was that what you expected? |
| AB10 | With the focus in the bar and text in it, press Ctrl+B, Ctrl+I and Ctrl+J. | Each toggles its region, and the bar keeps its text. |
| AB11 | The P6 sight of every new string of this milestone, and of the sentences OPEN-9 drafts; **read the last amendment first.** The bar: its name and its placeholder text; the list's mark for a command that is not available; the bar's lines for an empty bar, a list to choose from, an unknown command, nothing matching, a command that is not available, a file already being opened, an empty condition, a change still being applied, and Enter on a field name; the field list's overflow line. The commands: the labels Command bar, Open dataset, Export and Add filter, and the words /layers, /inspector, /activity, /zoom-to-layer, /navigate, /select, /zoom-to-selection, /clear-selection, /open, /export and /filter. The cards: the statement, the switch and Remove labels, the mark on an expression, and the lead lines for a refusal, a change not applied, a new condition that can only be used on its own, and a card that is in the way. The Console statement of filter.clauseNotSent. | Record the wording you approve or replace. Every one starts with [P6 placeholder] except the command labels and words and the line for an unknown command (the replacement words the human said yes to at the sitting of 2026-12-05, N4), and stays a placeholder until then. |

## Result log

Lines dated 2026-12-06 that name no block are of the answers for block (vi) as filed.

Fill in after running the rows above (the milestone-3 Part AB).

- **Date run:** 2026-12-06 and 2026-12-16
- **Run by:** the human, at the sitting; the reading of the form's amendments by the advisor, for the human
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** the last amendment read is on the AB0 line below.
- **AB0** (2026-12-16): lines 49 to 50 of the human's answers as filed for that date, a table of the advisor's that they pasted, byte for byte between the fence marks:
```text
│ AB0   │ 13         │ Closing record: PR 234 merged 2026-10-20, the node done. Part AB joins  │
│       │            │ the sitting queue.                                                      │
```
- **AB0** (2026-12-16), the advisor's mark: W0, Z0, AA0 and AB0 were read by me at the human's request, on the `release/v0.2` branch, and the table they pasted is mine: last amendments 18, 5, 14 and 13. The record marks them as read by the advisor for the human, not as the human's own reading. (ADV-2026-12-16-55 item 7).
- **AB1** (2026-12-06): the human's answer, line 90 of their answers as filed for that date, byte for byte between the fence marks:
```text
Ab1: allright
```
- **AB1** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB2** (2026-12-06): the human's answer, line 91 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab2: it's clear
```
- **AB2** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB3** (2026-12-06): the human's answer, line 92 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab3: it's clear
```
- **AB3** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB4** (2026-12-06): the human's answer, line 93 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab4: it0's clear
```
- **AB4** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB4a** (2026-12-06): the human's answer, line 94 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab4a: it disorient, don't re fit it
```
- **AB4a** (2026-12-06), the advisor's mark: Recorded now as requests of the human: no re-fit at AB4a (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **AB5** (2026-12-06): the human's answer, line 95 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab5: allright
```
- **AB5** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB6** (2026-12-06): the human's answer, line 96 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab6: it's allright, though we might decide to let the use turn the card off there cause at the end if he wanted to filter like that he still needs to go and turn off that card and then insert again the filtering sentence
```
- **AB6** (2026-12-06), the advisor's mark: Recorded now as requests of the human: turning the card off at AB6 (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **AB7** (2026-12-06): the human's answer, line 97 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab7: what's it doing beside changing the focus with tab, shift tab?
```
- **AB7** (2026-12-06), the advisor's mark: Recorded now as requests of the human: what AB7 does beyond moving the focus (ADV-2026-12-07-05 item 5); Requests (ADV-2026-12-07-06 item 14).
- **AB8** (2026-12-06): the human's answer, line 98 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab8: allright
```
- **AB8** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB9** (2026-12-06): the human's answer, line 99 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab9: it's clear and expected.
```
- **AB9** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB10** (2026-12-06): the human's answer, line 100 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab10 ab11: allright
```
- **AB10** (2026-12-06), the advisor's mark: As expected (ADV-2026-12-07-06 item 11).
- **AB11** (2026-12-06): the human's answer, line 100 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab10 ab11: allright
```
- **AB11** (2026-12-06), the advisor's mark: Not sighted, for the next sitting with R1 (ADV-2026-12-07-06 item 13).
- **AB11** (2026-12-16): the human's answer, line 37 of their answers as filed for that date, byte for byte between the fence marks:
```text
ab11 as expected, w1 as expected, they're on the same line the explanations.\
```
- **AB11** (2026-12-16), the advisor's mark: As expected (ADV-2026-12-16-55 item 3); their answer is "as expected" and names no string and gives no other words. The row asks them to record the wording they approve or replace. The strings are kept as they are; that stays my ruling under the delegation, and they can overturn it. (ADV-2026-12-17-21 item 5), by the advisor's reading.

## Part AC — the attributes of the inspected feature, colour by a column, and the table in Activity: click a feature and read its columns, a NULL, and what the app leaves out; colour a layer by a column, go back to one colour and export it; list the features in the table under its three scopes (shell-migration-milestone-4, PR A, PR B and PR C)

This Part is the Operator gate of `governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` §9, with PR A's rows, PR B's rows and PR C's rows, run only on a build after PR A's, PR B's and PR C's merges, with a blank result log. It is the human's felt verdict on O-07 step 5's attributes, on O-07 step 7's colour by a column, and on the form's OPEN-2 (b) question (does the first view feel slower on a file with many columns). Its row numbers are §9's own: AC3 to AC5 are PR B's, AC6 to AC8 are PR C's, and AC12 is PR B's one added row. Every sentence in it is a draft for the human's sight (P6) and none is the human's wording; PR B's rows are drafts that become the advisor's wording, under the human's delegation of 2026-11-13, once the advisor rules them.

**Before AC1:** fixture `attributes-multitype.parquet`, new (500 polygons with seven attribute columns; regenerate with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_attributes_multitype_fixture -- --ignored --nocapture`, which also writes `attributes-multitype.oracle.json`, the values of five ids that `e2e/attributes.mjs` compares); the app started with no dataset open, so that AC1 opens one. For AC3 to AC5 the fixture is `filter-zoned.parquet` (2,000 features; its `zone` column has four values, and at least one feature has none), and AC5 also needs a destination under `C:\dev\spatial-ide\target\` as Part G's G2 names it. For AC6 to AC8 the fixtures are `filter-zoned.parquet`, `100k-happy-path.parquet` and `slow-filter-scan.parquet` (the manual-walkthrough fixtures the filter suite uses). For AC12 the file is one with which the attribute data the map would hold passes the limit of 268,435,456 bytes (KNOWN-LIMITATIONS item 51) before the map reaches its render budget. `colour-refill-300k.parquet` does so once the map is zoomed out (300,000 features; choose `zone` in Colour by; regenerate with `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture`). Bring that file or another, and record which.

| # | Step | Expected outcome |
|---|---|---|
| AC0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AC1 | O-07 step 5. Open `attributes-multitype.parquet`. With the Navigate tool, click a feature. Open the Feature tab if it is not showing. | Under the feature's id, the Feature tab lists `zone`, `area`, `f32`, `i64`, `flag`, `d32` and `text`, in that order, each with its value. The `i64` value shows every digit. **Felt:** is it readable, and where did you look? |
| AC2 | Click features until one shows no value for `zone` (about one in five). Read the line under the values. | A missing value shows the marker, not an empty cell. A line under the values names the columns that are not shown (the covering box column, `bbox`). **Felt:** is it clear what the marker means and why those columns are left out? |
| AC3 | O-07 step 7. Open `filter-zoned.parquet`. In the Inspector's Style tab, choose `zone` in **Colour by** (this control sits below the **▸ Style** disclosure, which can stay collapsed), click **Apply**, and read the line and the legend under the button. Look at the map. | While the first features are read, the line says so and a **Cancel** button shows. Then the line reads that some number of distinct `zone` values were found among the first features read, and how many of them are drawn as Other; the file has 2,000 features and the app reads at most 1,000, so record the three numbers. The legend lists the `zone` values found, in code-point order, then **No value**, then **Other**, each with a swatch. On the map each feature is drawn in the swatch of its value, and a feature with no `zone` in the **No value** swatch (KNOWN-LIMITATIONS item 65). **Felt:** where did you look for the legend, and does it feel like the layer's style? **Strings for sight (P6):** the **Colour by** label and the chooser's first option, the **Apply**, **Cancel** and **One colour** buttons, the line while the values are read, the line after the apply (`Coloured by <column>: <n> distinct values found among the first <m> features read, <k> of them drawn as Other. A value not among those features also draws as Other.`, with the mark `[P6 placeholder]` before it), the five lines that say nothing was applied (cancelled; the values could not be read; the session ended; the filter changed while the values were read; the column holds no value among the features read), the line for an export in progress, the line for a file with no column that can colour the map, the legend's name as a screen reader reads it, the legend's **No value**, **Other** and empty-text entries, and the command bar's two entries **Colour by** and **Table** (`/colour` and `/table`). No step here reaches the five lines that say nothing was applied, the line for an export in progress or the line for a file with no such column, so those seven are for sight as their text from the source. |
| AC4 | With the colour from AC3 on, click **One colour**. | The map returns to one colour, the one the **Fill colour** swatch shows. The legend is gone, the line under the button is empty and the button is disabled. With **▸ Style** expanded, the text block's `fill_color` is a literal again. **Felt:** is it the colour you expected back? |
| AC5 | Colour `filter-zoned.parquet` by `zone` again as AC3 does. Export it by Part G's route: G1's **▸ Export** disclosure; read the summary (G2) before clicking **Export interactive map…**, then accept the native Save picker (G3, G5) with a destination under `C:\dev\spatial-ide\target\`. Serve the bundle and open it as G7 does, and hover a feature in the viewer. | **Prediction (the milestone-4 form's Amendment 14 item 2; a wrong prediction is class 2):** the summary's columns line reads `Columns published: id, the geometry, and zone.`, above the outcome sentence and the class words, which say it cannot be undone. The bundle draws each zone in the swatch colour the shell's legend showed, and a feature with no `zone` in the **No value** colour; the viewer's legend lists the same entries; and the viewer's hover lists the feature's id and `zone` with its value, or `(no value)` for a missing one (KNOWN-LIMITATIONS item 59). A column whose name contains a comma and a space would read in that line as more than one column (KNOWN-LIMITATIONS item 66); `zone` does not. **Felt:** does the bundle look like the map you exported, and did the line say what you expected it to? **Strings for sight (P6):** the viewer's own words, which are not placeholders: its legend's two entries for a missing value and for any other value, and its hover's marker for a missing value. |
| AC6 | O-07 step 6. Open `filter-zoned.parquet`. Choose the Select tool and click five features. Apply a filter that hides some of them (for example `zone = 'residential'`). Open Activity, choose the Table tab, and look at the three scope options before you open the selector: `Filtered`, `Selected` and `Selected, ignoring filter`. Then open the selector and switch between them. | `Filtered` lists the features that pass the filter, with a line that says how many (below 1,000 it says all of them). `Selected, ignoring filter` lists all five, each with its values. `Selected` lists the selected features the app knows pass the filter, and its line counts the others: those that do not pass, and those it could not check (KNOWN-LIMITATIONS item 55). **Felt:** is the scope clear before you open the selector? **Strings for sight (P6):** the Table tab's label, the selector's label, the grid's name, the "Showing all … features" line, the "Showing … of … selected features" line, the "Showing all … selected features, ignoring the filter" line, and the markers a selected feature's cell can show when its attribute data was not held or was cut. |
| AC7 | Open `100k-happy-path.parquet`, open Activity and choose the Table tab. | The Table fills to 1,000 features and its line says it shows the first 1,000 features returned, in no declared order, and that more may be there (KNOWN-LIMITATIONS item 54). **Felt:** is the line at the limit clear about what the table does not show? **Strings for sight (P6):** that line, and the line the table shows if it stops adding features because its attribute data would pass 64 MiB: "The table stopped adding features: the next ones returned would have taken its attribute data past 64 MiB. Showing the first N features returned, in no declared order; more may pass the filter." No step here is designed to reach that ceiling, so that line is for sight as its text. |
| AC8 | Open `slow-filter-scan.parquet`. Apply the filter `id > 3999900`. Open Activity, choose the Table tab, and click Cancel while the loading line shows. | While the scan runs, the Table shows a line that it is loading features, with a Cancel button. After Cancel the line and the button are gone, and the Table says it was cancelled and shows the features it had, in no declared order. The Console tab shows the Table's `viewport_query` and then a `cancel` row. **Felt:** is it clear that Cancel stopped the load? **Strings for sight (P6):** the loading line, the Cancel button, the cancelled line, the "could not be loaded" line, the line the table shows while an export runs, the line it shows after the dataset's session ended, the Console's statements for the Table's scope choice and Cancel, the Console's statement for switching Activity tabs, which now names the Table tab, and the code `table-failed` the table shows when it fails for a reason the kernel did not give. |
| AC9 | Move the pointer over a feature without clicking. | The readout at the bottom left of the map shows the feature's id and the coordinates of its first vertex only. **Felt:** did you expect attributes on hover? (KNOWN-LIMITATIONS item 52.) |
| AC10 | The P6 sight of every new string of PR A, and of B1's eight projection refusal messages from their committed error fixtures (`protocol/skp/tests/data/v0-error-projection_*.json`, OPEN-14). The Attributes section: its three lines (no column is projected, the attributes are not held for this feature, and the not-projected line with its count of columns left out over the limit of 32) and the marker for a missing value. The status bar: its line for attributes that are not held. The console's row for inspecting a feature. The Attributes section's name as a screen reader reads it. The three messages for attribute data the shell does not read, from the source: `UnexpectedProjectionError` and the column-type message in `frontends/shell/src/canvas/decodeBatch.ts`, and `readCell`'s message in `frontends/shell/src/attributes/values.ts`. PR B's two sentences for a session that ended because the source watch lost coverage of the file, which no step here provokes (KNOWN-LIMITATIONS item 57), so they are for sight as their text from the source: the last-click line's refusal (`HOVER_SESSION_COVERAGE_LOST_TEXT` in `frontends/shell/src/canvas/HoverReadoutView.tsx`), and the reason in the selection-ended line (`ENDED_BECAUSE` in `frontends/shell/src/feature/FeatureTab.tsx`). **Read the last amendment first.** | Record, for each string, whether it stands, and the wording you want where it does not. |
| AC11 | OPEN-2 (b). Open a real parcel file with many columns, and look at the map as it first fills. | **Felt:** did the first view feel slower than before this change? No figure is taken and none is claimed. |
| AC12 | A Colour by on a column the map is not already coloured by while the status bar says that some features' attributes were not held. Open the file you brought for AC12 (see Before AC1) and wait until features stop appearing. If the status bar does not say yet that some features' attributes were not held, zoom out one wheel notch at a time, each time waiting until features stop appearing, until it does. If the whole file is in view, or the status bar says that parts of the view are not drawn, and that line has not come, record this and use another file. Then pan the map to a different area. In the Style tab, choose a column in **Colour by** and click **Apply**. Watch the map without a pan or zoom until features stop appearing, then read the status bar. | The map is cleared and, once its first data load completes, fills again for the view you had; the view does not move. The status bar still says that some features' attributes were not held (KNOWN-LIMITATIONS item 51). Record what the status bar says besides, and whether the view moved. **Felt:** did the map clearing and filling again surprise you, and is it clear from the screen when it has finished filling? |

## Result log

Fill in after running the rows above (the milestone-4 Part AC, with PR A's, PR B's and PR C's rows).

- **Date run:** 2026-12-06
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** see AC0's answer below
- **AC0** (2026-12-06, block (iii)): the human's answer, line 29 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC0: 30
```
- **AC0** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **AC1** (2026-12-06, block (iii)): the human's answer, lines 30 to 32 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC1: AC1: I found the six fields in the Feature tab, in the expected order, and the long integer was displayed in full. But no, I didn’t find the result understandable. “Area” had no unit, `f32` and `i64` meant nothing to me as field names, and the long `text` value dominated the panel. I could read the values without knowing what they described.

I’d like a separate “Location you clicked” readout with clearly labelled coordinates. For attributes, show units or descriptions when the file supplies them, say when a unit is unknown, and collapse very long text behind “Show full value” with a Copy button.
```
- **AC1** (2026-12-06, block (iii)), the advisor's mark, line 59 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
12. **Leads, each a proposed node with no slot, its record naming the answer:** AC1 (a readout of the place clicked, units, long text collapsed); AC2 (the two markers do not say why a field is left out; AC10's 3 and 4 are the human's words for them); AC4 (the colour after One colour was not the one expected, and a stack of style rules that can be hidden or removed); AC8 (what a Cancel stops, and which Cancel to use); AC9 (hover fields chosen per layer). Whether a piece follows on AC4's stack or on AC9 is the human's.
```
- **AC2** (2026-12-06, block (iii)): the human's answer, line 34 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC2: The missing zone was marked, and bbox and d32 were listed. I could see that something was missing, but “NULL” and “Not projected” didn’t make the difference clear or explain why those two fields were left out.
```
- **AC2** (2026-12-06, block (iii)), the advisor's mark, line 59 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
12. **Leads, each a proposed node with no slot, its record naming the answer:** AC1 (a readout of the place clicked, units, long text collapsed); AC2 (the two markers do not say why a field is left out; AC10's 3 and 4 are the human's words for them); AC4 (the colour after One colour was not the one expected, and a stack of style rules that can be hidden or removed); AC8 (what a Cancel stops, and which Cancel to use); AC9 (hover fields chosen per layer). Whether a piece follows on AC4's stack or on AC9 is the human's.
```
- **AC3** (2026-12-06, block (iii)): the human's answer, line 42 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC3: Feels normal to see the legend there, lasck refinement but yes it kinda does feel like it.
```
- **AC3** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **AC4** (2026-12-06, block (iii)): the human's answer, lines 44 to 48 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC4: Not really. I didn’t know which colour to expect when I clicked “One colour.” What I wanted to do was remove “Colour by zone.” I would have looked for that rule in the Style panel and clicked Remove, or switched it off temporarily. I’d expect the fill I had before to show through again.

For the broader design, I want styling to feel like Photoshop’s Layers panel: one data layer, with a stack of visual rules attached to it. The base fill stays visible in the panel as a swatch. Each “Colour by…” rule has a name and an eye toggle. I can hide it to compare, show it again, or remove it without touching the data or losing the styles underneath.

For example, I’d like to keep “Colour by zone” and add “Shade by flood risk” above it, then adjust opacity or try Multiply. Turning flood risk off should give me my zoning map back in one click. That’s the interaction I’m asking for; I’m not asking for blend modes to be built as part of AC4.
```
- **AC4** (2026-12-06, block (iii)), the advisor's mark, line 59 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
12. **Leads, each a proposed node with no slot, its record naming the answer:** AC1 (a readout of the place clicked, units, long text collapsed); AC2 (the two markers do not say why a field is left out; AC10's 3 and 4 are the human's words for them); AC4 (the colour after One colour was not the one expected, and a stack of style rules that can be hidden or removed); AC8 (what a Cancel stops, and which Cancel to use); AC9 (hover fields chosen per layer). Whether a piece follows on AC4's stack or on AC9 is the human's.
```
- **AC5** (2026-12-06, block (iii)): the human's answer, line 50 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC5: I've tried whole dataset and current view, in both cases nothing shows beside this "not found"
```
- **AC5** (2026-12-06, block (iii)), the advisor's mark, line 19 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
   - **AC5:** recorded as typed, as a deviation that is not yet placed. The answer does not say where "not found" showed. Item 3 asks.
```
- **AC6** (2026-12-06, block (iii)): the human's answer, line 52 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC6: The scope is perfectly clear
```
- **AC6** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **AC7** (2026-12-06, block (iii)): the human's answer, line 53 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC7: Yes it's clear
```
- **AC7** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **AC8** (2026-12-06, block (iii)): the human's answer, line 54 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC8: Yes to both the table status and the console, but what did that cancel stop? Both the table and the rendering. That's not clear, also i didn't know whther i had to use the cancel from the filter or what. 
```
- **AC8** (2026-12-06, block (iii)), the advisor's mark, line 59 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
12. **Leads, each a proposed node with no slot, its record naming the answer:** AC1 (a readout of the place clicked, units, long text collapsed); AC2 (the two markers do not say why a field is left out; AC10's 3 and 4 are the human's words for them); AC4 (the colour after One colour was not the one expected, and a stack of style rules that can be hidden or removed); AC8 (what a Cancel stops, and which Cancel to use); AC9 (hover fields chosen per layer). Whether a piece follows on AC4's stack or on AC9 is the human's.
```
- **AC9** (2026-12-06, block (iii)): the human's answer, line 36 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC9: “I didn’t expect the whole attribute table on hover, but I did expect something that tells me what I’m pointing at. An internal ID and a coordinate pair don’t usually do that for me. I’d like to choose one or two hover fields per layer and show pointer coordinates separately when I need them.”
```
- **AC9** (2026-12-06, block (iii)), the advisor's mark, line 59 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
12. **Leads, each a proposed node with no slot, its record naming the answer:** AC1 (a readout of the place clicked, units, long text collapsed); AC2 (the two markers do not say why a field is left out; AC10's 3 and 4 are the human's words for them); AC4 (the colour after One colour was not the one expected, and a stack of style rules that can be hidden or removed); AC8 (what a Cancel stops, and which Cancel to use); AC9 (hover fields chosen per layer). Whether a piece follows on AC4's stack or on AC9 is the human's.
```
- **AC10** (2026-12-06, block (iii)): the human's answer, lines 56 to 96 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC10: 7 stands. My wording for the others follows. For messages with optional parts, show only the parts that apply.

1. `No attribute fields are shown for this dataset.`

2. `This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes.`

3. `Fields not shown in this view: {columns}.` For the count, when present: `Additional fields left out: {n}. The map can show up to 32 attribute fields at a time.`

4. `No value recorded`

5. `Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.`

6. `Inspected the clicked feature using attribute values already loaded with the map. This affects only the current view. No request was sent to the kernel, and there is no equivalent API command.`

7. `Attributes` — stands.

8. `Cannot read this batch safely. Its attribute list is {…}, its fields are {…}, and this view requested {…}. The lists do not match; the app will not guess which field is which from its position.`

9. `Cannot read attribute field {name}: the map does not support its type ({type}).`

10. `Cannot read this attribute value: the map does not support type {type}.`

11. `The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.`

12. `the app could no longer monitor the source file`

13. `refused: the attribute list includes “zone” twice. Include it only once.`

14. `refused: “geometry” is already included as the feature geometry (GeoArrow). Leave it out of the attribute list.`

15. `refused: “id” is already included as the feature ID. Leave it out of the attribute list.`

16. `refused: the field name “nu␀l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.`

17. `refused: this dataset has no field named “nope”. Available fields: id, geometry, area, zone.`

18. `refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null.`

19. `refused: 33 attribute fields were requested. The maximum is 32.`

20. `refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types.`
```
- **AC10** (2026-12-06, block (iii)), the advisor's mark, lines 48 to 53 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
9. **The human's own words: AC10's nineteen, Y4, W1 and W2.** They go the way of Part AD's strings: I do not change a word, and a clause found untrue comes back to the human.
   - After the sitting you propose the pieces with their branch lists, as you did for P1 to P4. The classes follow ADV-2026-12-05-47: a string on the state of the user's data takes the full form.
   - AC10's 13 to 20 are the kernel's refusal messages, and their fixtures are under the protocol's test data. That is a change on the wire: the full form, both gates, and a piece of its own.
   - The human typed 13 to 20 with the fixtures' values in them. The architect's draft gives each as a pattern with its values named, and says so.
   - For the clause check I name, besides 16 and 20: "its memory limit" in 2 and 5; "at a time" in 3; "no equivalent API command" in 6; "The map was cleared" and "Reopen the dataset to continue" in 11; the list of available fields in 17, which is a change of what the message carries if the message has no such list today; `columns: null` in 18. 20's list of types is read against the branch each piece is built on.
   - Curved quotation marks and apostrophes stay as typed.
```
- **AC11** (2026-12-06, block (iii)): the human's answer, line 98 of their answers for that block as filed, byte for byte between the fence marks:
```text
 AC11: file A-02_germany_nrw_epsg25832_openable.parquet, 6 columns. I never opened it before, so I cannot compare with an earlier build. The first view did not feel slow; it renders well.
```
- **AC11** (2026-12-06, block (iii)), the advisor's mark: none was ruled.
- **AC12** (2026-12-06, block (iii)): the human's answer, lines 101 to 103 of their answers for that block as filed, byte for byte between the fence marks:
```text
AC12: file attributes-over-limit.parquet (300,000 squares, made by my lab). The status bar never said that attributes were not held; it read "Showing all 20650 features in view". After Colour by zone and Apply the status was the same and the map was not cleared. After one pan it drew what was missing, with no jump, and it felt natural; the status read "Showing all 31300 features in view" with the view full. After more pans, still full, it read "Showing all 53800 features in view".
Zoomed out to the whole layer: <what the status bar said, and what happened after One colour and Colour by again>.
Wording: the number grows as I pan while the view holds about the same number of features, so it is not the number in view. I want the line to say what is loaded and what is in view, for example "<N> features loaded, <n> of them in view". If we really need what's in view. let's just not say that (what's loaded) equals (what's in view) cause that's not true.
```
- **AC12** (2026-12-06, block (iii)), the advisor's mark, line 18 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
   - **AC12:** recorded as not reached in the part that is answered. The row's step waits for the status bar to say that some features' attributes were not held, and it never said so. The zoom-out line is still open, and it stays as typed until the human fills it.
```
- **AC12** (2026-12-06, block (iii)), the advisor's mark, line 27 of ADV-2026-12-06-01 as filed, byte for byte between the fence marks:
```text
4. **The status line's number is a finding.** The within-budget sentence is `Showing all <N> features in view`, and N is the count the map holds. The human saw N grow from 20650 to 53800 over pans while the view held about the same. If the read of item 6 confirms that N can pass what is in view, the words "in view" are untrue there, and the user is told something untrue about their data.
```
- **AC12** (2026-12-06, block (iii)), the advisor's mark, line 31 of ADV-2026-12-06-02 as filed, byte for byte between the fence marks:
```text
   - Until it lands, the result log says for AC12 that the row's wait cannot bring the line about, by read 1, and for L1 and L5 that the within-budget account is a prediction the code does not fix.
```

## Part AD — save a project into a folder under OneDrive and open it again: Save project, Open project, the question, an online-only file and a second window (b2-piece-1c-save-and-reopen, steps 1 and 2)

This Part is the Operator gate of `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9, for steps 1 and 2, run only on a build with step 2 merged, with a blank result log. Its rows are §9's P0 and OP1 to OP5. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. OP6 is run in Part AI, the recovery offer's Part, and not in this one.

**Before AD1:** fixture `filter-zoned.parquet`, no new fixture (Part E's table; regenerate with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`, which is the fixture `frontends/shell/e2e/project.mjs` opens); an empty folder that you make inside your OneDrive folder, for the project; the app started with no dataset open, so that AD1 opens one. **Before AD2 to AD5:** AD1's project, saved; a second empty folder inside your OneDrive folder for AD2 and AD3; File Explorer, for AD2 to AD4; and, for AD5, a third empty folder inside your OneDrive folder and a second start of the app while the first is running.

| # | Step | Expected outcome |
|---|---|---|
| AD0 | P0. Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AD1 | OP1. Click **Open GeoParquet…** and select `filter-zoned.parquet`. In the Inspector's Filter section (Layer tab), type `"zone" = 'residential'` into the input and click Apply. Then click the control labelled Save project in the Layers region (it shows only while a dataset is open), or press Ctrl+K, type `/save` and press Enter. When the folder picker opens, choose the empty folder you made inside OneDrive. Then click Save project a second time. | The first save opens the native folder picker once, titled `Choose the project folder`. After you choose the folder, a line in the strip above the map begins `The project was saved.` and ends with the time of that save in brackets, by this machine's clock. When the session history took no saved-here mark for the save, a second line reads `The session history holds no saved-here mark for this save.`; record whether it appeared. If the save is refused, a line reads `The project was not saved: ` followed by the kernel's message and the time in brackets; record the message. The folder you chose holds one file, `project.spatial`, and no other file. Opened in a text editor, the file is laid out in lines, and its members are `format`, `version`, `project`, `datasets`, `lineage` and `workspace`, in that order; the clause you applied and the filter built from it are under `workspace`. The second click opens no picker and shows the saved line anew, ending with the time of the second save, and leaves the folder holding only `project.spatial`. Record the two times as the lines showed them. **Felt:** did OneDrive show the file syncing; did either save seem to wait; is it clear what each line means, and is it clear from the screen that the second save happened? **Strings for sight (P6):** the control's label, the picker's title, the saved line, the saved-here line and the not-saved line. |
| AD2 | OP2. In the second empty OneDrive folder, put a copy of `filter-zoned.parquet`. Click **Open GeoParquet…**, select that copy, type `"zone" = 'residential'` into the Filter input and click Apply, then click Save project and choose that same folder in the picker. Close the app. In File Explorer, right-click the copy of `filter-zoned.parquet` and choose Free up space, so that the file is online-only. Start the app, click **Open project…** (or press Ctrl+K, type `/open-project` and press Enter) and choose that folder. | The picker opens, titled `Choose the project folder`. While the open runs, the button reads `Opening project…` and a Cancel button shows; once the open has taken a little while, a line reads `Opening…`. When the open ends, the map shows the data and the Filter section shows the filter you applied. Record whether a line about changed data appeared, and whether the file was small enough to arrive before you could see Cancel. **Felt:** did the app look frozen at any moment; did `Opening…` and Cancel stay in view until the open ended? **Strings for sight (P6):** the control's label, its opening label and the picker's title. |
| AD3 | OP3. Close the app. In File Explorer, choose Free up space again on the copy of `filter-zoned.parquet`. Start the app, click **Open project…**, choose the same folder, and click Cancel as soon as the button reads `Opening project…`. | Either a line reads `Open cancelled` and no project is open, or the project opens as in AD2 because the data had arrived before the Cancel was seen. Record which, and whether Cancel seemed to wait for the file. **Felt:** did Cancel seem to wait; did the app look frozen while it waited? |
| AD4 | OP4. In File Explorer, copy the folder of AD1's project, the one holding `project.spatial`, to a new folder with Copy and Paste. Start the app, click **Open project…** and choose the copy. | A question appears. It begins `This machine remembers this project in another folder. Is the project in this folder a copy, or the same project?` and offers `A copy`, `The same project` and `Do not open`. Choose A copy: the project opens with the filter AD1 applied. In a text editor, the copy's `project.spatial` holds a different `project` value from the first folder's file, and the first folder's file is unchanged. Close the app, start it and open the copy again: no question is asked. Copy the first folder once more to a new folder and open that one, choosing The same project: it opens, and opening that folder again asks nothing. **Felt:** are the question and its three choices clear? **Strings for sight (P6):** the question and its three choices. |
| AD5 | OP5. Start the app, open `filter-zoned.parquet` and save a project into a new empty folder inside OneDrive, as in AD1. Start the app a second time, so that two windows run. In the second window click **Open project…** and choose the same folder. Then, in the first window, click **Open GeoParquet…** and select `filter-zoned.parquet`, so that the first window no longer holds the project, and in the second window choose the same folder again with **Open project…**, again if the try is refused. | In the second window the first try is refused: a line reads `The project was not opened in this window. Close it where it is open, then try again.` beside a refusal block with the code `skp.project_open_elsewhere`. After the first window has opened the other file, the second window's try opens the project; record how many tries it took. If the second window does not start, record that and run nothing else in this row. **Felt:** is it clear where the project is open? **Strings for sight (P6):** that line. |

## Result log

Fill in after running the rows above (the b2-piece-1c-save-and-reopen Part AD, steps 1 and 2).

- **Date run:** 2026-11-26 and 2026-12-05
- **Run by:** the human, at the sitting
- **Build/commit:** not recorded in the filed answers
- **Last amendment read (its number):** see AD0's answer below
- **AD0** (2026-12-05, Part AD): the human's answer, line 9 of their answers for Part AD as filed, byte for byte between the fence marks:
```text
AD0: 78.
```
- **AD0** (2026-12-05, Part AD), the advisor's mark, line 16 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - AD0: answered, 78.
```
- **AD1** (2026-11-26, block (i)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
AD1, it saved, the message appeared after the first save only, the file is there, everything is clear beside the 2 saves and the fact that after the 2nd save nothing happens.AD2, the loading was fast so I didn't see much while "waiting". I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar. Can't do AD3 cause it's too fast. AD4 is asking if it's a copy. Then I cannot continue anymore, continuing i hope soon,  [withheld at filing: a personal matter] so i've got no time at all now
```
- **AD1** (2026-11-26, block (i)), the advisor's mark, line 15 of ADV-2026-11-26-06 as filed, byte for byte between the fence marks:
```text
   - AD1: done. The save worked, the file is there, and the lines are clear, except for what item 4 names.
```
- **AD2** (2026-11-26, block (i)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
AD1, it saved, the message appeared after the first save only, the file is there, everything is clear beside the 2 saves and the fact that after the 2nd save nothing happens.AD2, the loading was fast so I didn't see much while "waiting". I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar. Can't do AD3 cause it's too fast. AD4 is asking if it's a copy. Then I cannot continue anymore, continuing i hope soon,  [withheld at filing: a personal matter] so i've got no time at all now
```
- **AD2** (2026-11-26, block (i)), the advisor's mark, line 16 of ADV-2026-11-26-06 as filed, byte for byte between the fence marks:
```text
   - AD2: done in part. The open was too fast to see the waiting state. Two things were seen that the row does not expect; item 5.
```
- **AD2** (2026-12-05, Part AD): the human's answer, lines 10 to 11 of their answers for Part AD as filed, byte for byte between the fence marks:
```text
AD2: app closed and started again, no Ctrl+R. The copy was online-only. Open project… on the AD2 folder was refused with engine.source_changed, detail "a notification arrived for this source before admission", then the line "The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None was typed here." and the block "The source file changed while it was open. What this canvas had read from it has been cleared…". No map. The file went from online-only to local during the try.
Second try on the same folder, file now local:
```
- **AD2** (2026-12-05, Part AD), the advisor's mark, line 18 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - AD2: not as the row expects. With the copy online-only, and the app closed and started again, the open of the project was refused: code `engine.source_changed`, detail "a notification arrived for this source before admission", no map. The row expects the open to end with the map and the filter. The human adds that the file went from online-only to local during the try. Item 4.
```
- **AD3** (2026-11-26, block (i)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
AD1, it saved, the message appeared after the first save only, the file is there, everything is clear beside the 2 saves and the fact that after the 2nd save nothing happens.AD2, the loading was fast so I didn't see much while "waiting". I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar. Can't do AD3 cause it's too fast. AD4 is asking if it's a copy. Then I cannot continue anymore, continuing i hope soon,  [withheld at filing: a personal matter] so i've got no time at all now
```
- **AD3** (2026-11-26, block (i)), the advisor's mark, line 17 of ADV-2026-11-26-06 as filed, byte for byte between the fence marks:
```text
   - AD3: not reached. The open ended before Cancel could be clicked.
```
- **AD3** (2026-12-05, Part AD): the human's answer, lines 11 to 12 of their answers for Part AD as filed, byte for byte between the fence marks:
```text
Second try on the same folder, file now local:
AD3: Open cancelled
```
- **AD3** (2026-12-05, Part AD), the advisor's mark, line 19 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - AD3: as the row's first outcome, "Open cancelled", on a second try with the file local. The row's step frees the space again first; whether that was done is not said. Whether Cancel seemed to wait is not answered.
```
- **AD4** (2026-11-26, block (i)): the human's answer, line 10 of their answers for that block as filed, byte for byte between the fence marks:
```text
AD1, it saved, the message appeared after the first save only, the file is there, everything is clear beside the 2 saves and the fact that after the 2nd save nothing happens.AD2, the loading was fast so I didn't see much while "waiting". I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar. Can't do AD3 cause it's too fast. AD4 is asking if it's a copy. Then I cannot continue anymore, continuing i hope soon,  [withheld at filing: a personal matter] so i've got no time at all now
```
- **AD4** (2026-11-26, block (i)), the advisor's mark, line 18 of ADV-2026-11-26-06 as filed, byte for byte between the fence marks:
```text
   - AD4: begun. The question appeared. No choice is recorded.
```
- **AD4** (2026-12-05, Part AD): the human's answer, line 13 of their answers for Part AD as filed, byte for byte between the fence marks:
```text
AD:4 Everything matches, and it's clear.
```
- **AD4** (2026-12-05, Part AD), the advisor's mark, line 20 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - AD4: as the row expects, and clear, in their words.
```
- **AD5** (2026-12-05, Part AD): the human's answer, line 14 of their answers for Part AD as filed, byte for byte between the fence marks:
```text
D5: was refused first "The project was not opened in this window. Close it where it is open, then try again." then once i opened filter-zoned.oparquet again, I managed to open the project on the second window at the first attempt
```
- **AD5** (2026-12-05, Part AD), the advisor's mark, line 21 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - AD5: as the row expects. The first try in the second window was refused with the row's line; after the first window opened the other file, the project opened at the first try. The refusal block's code is not answered.
```
- **Part AD** (2026-12-05), the advisor's mark for the Part, lines 22 to 23 of ADV-2026-12-05-43 as filed, byte for byte between the fence marks:
```text
   - The felt questions of AD2, AD3 and AD5 are not answered beyond that.
   Nothing of the Part is taken as passed beyond what their words say. Whether AD2 is sat again is the human's.
```

## Part AE — a project whose data file was renamed in its folder: the refusal offers to choose the file, and a save records its new place (relink-after-refusal-at-the-recorded-place)

This Part is the Operator gate of `governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md` §9, run with a blank result log. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording.

**Before AE1:** fixture `filter-zoned.parquet` (Part E's table; regenerate with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`); an empty folder that you make; File Explorer; the app started with no dataset open.

| # | Step | Expected outcome |
|---|---|---|
| AE0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AE1 | Copy `filter-zoned.parquet` into the empty folder. In the app click **Open GeoParquet…** and select that copy, click Save project and choose the same folder, then close the app. In File Explorer rename the copy to `moved.parquet`. Start the app, click **Open project…** and choose the folder. | The open is refused: a refusal block with the code `skp.project_target_unresolvable`, a line beside it that reads `The project was not opened in this window. If its data file was moved or renamed, put it back where the project recorded it and open the project again, or choose the file where it is now. The project records the new place when you save it.`, and a button labelled `Choose the data file…`. Click the button and choose `moved.parquet`: the project opens and the map shows the data. **Felt:** is it clear what happened and what to do; did the choice seem to be offered where you looked for it? **Strings for sight (P6):** the line beside the refusal and the button's label. |
| AE2 | With AE1's project open and not saved again, close the app, start it, click **Open project…** and choose the folder. Choose `moved.parquet` again at the button. Then click Save project, close the app, start it and open the folder again. | The first open is refused again, with the same line and the button. Choosing `moved.parquet` opens the project. Save project opens no picker and the strip shows the saved line, which begins `The project was saved.` and ends with the time of the save in brackets. The last open asks nothing and shows no refusal. In a text editor, the `at` of the `project-relative` locator in `project.spatial` reads `moved.parquet`. **Felt:** is it clear why the first open was refused again; is it clear what the save changed? **Strings for sight (P6):** the same two strings, and the saved line. |

## Result log

Fill in after running the rows above (the relink-after-refusal-at-the-recorded-place Part AE).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AE1 (the refusal block and its code; the line beside it; the button and its label; what choosing `moved.parquet` did; felt):**
- **AE2 (whether the first open was refused again; the choice; the saved line; whether the last open asked anything; the locator's `at`; felt):**

## Part AF — one place for what needs attention: the strip shows the most urgent, the Problems tab lists the rest, Dismiss ends one, and a new open ends them all (shell-migration-milestone-5, PR A and PR B)

This Part is the Operator gate of `governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md` §9, for PR A and PR B, with a blank result log. Its rows are §9's steps 0, 0a, 1, 2, 3, 3a, 4 and 5, and step 6 for both PRs' strings. AF0 to AF3a need a build with PR A merged; AF4, AF5 and PR B's strings in AF6 need one with PR B merged. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. This Part is run on Windows.

**Before AF0a to AF3:** a dev build started with `npm run tauri dev` (the Prerequisites), with no dataset open; DevTools (WebView2), for AF0a; fixture `over-ceiling-refused.parquet` (Part D; regenerate with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture`), copied to a scratch filename under `target\fixtures\manual-walkthrough\`, for example `over-ceiling-scratch-partAF.parquet`; a PowerShell terminal, for the touch in AF2. **Before AF3a:** fixture `100k-happy-path.parquet` (Part A), copied to a scratch filename in the same folder, for example `100k-scratch-partAF.parquet`; an empty folder that you make outside that folder, for the project; the same terminal. **Before AF4 and AF5:** fixture `slow-filter-scan.parquet`, made by the same fixture generator, copied to a scratch filename in the same folder; AF5 may use the 100k scratch copy of AF3a.

| # | Step | Expected outcome |
|---|---|---|
| AF0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AF0a | Before opening anything, open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("baseline")`. Then run `await window.__SPATIAL_E2E__.getResidencyArm()`. | The first call resolves `{ok:true}` (Part D's D0), and the second returns `"baseline"`. AF1 to AF3 show the baseline arm, which no operator reaches in the shipped build. |
| AF1 | Click **Open GeoParquet…** and select the over-ceiling scratch copy. | As the map draws, one refusal appears in the attention strip above the map: a line beginning `accepting this batch would carry`, with a **Dismiss** button. No button reading `more in Problems` shows, and no line beginning `Raised`; record whether either appeared. **Felt:** do you know where the others would go? |
| AF2 | In the Inspector's Filter section, click **Clear**. Press Ctrl+J to open Activity, click its **Problems** tab, then press Ctrl+J to close Activity again. In the terminal run `(Get-Item '<scratch path>').LastWriteTime = (Get-Date).AddMinutes(2)` on the over-ceiling scratch copy; this changes the modification time only and leaves the bytes untouched. Pan the map once. Then click the button in the strip that reads `1 more in Problems`. | After **Clear** the map is cleared and draws again until the refusal, and the strip still shows one refusal, and below its first line a line reads `Raised <n> times in all. The latest:`, where `<n>` is 2, followed by the refusal's line again; record `<n>`. The Problems tab lists one row, which reads `Shown above in the attention strip.` After the touch and the pan, the strip shows a block with the code `engine.source_changed` in place of the refusal, and the button `1 more in Problems`. The button opens Activity on the Problems tab, which lists `Shown above in the attention strip.` first and then the refusal, with its `Raised` line and its **Dismiss** button. When the session ended on the post-check route, the button reads `2 more in Problems` instead, and Problems also lists a row that begins `stream `; record which you saw, and the block's message. **Felt:** is the count noticed, and does the strip feel calmer? **Strings for sight (P6):** S-1, S-3, S-5 and S-10. |
| AF3 | In the Problems tab, click **Dismiss** on the refusal's row. Then click **Open GeoParquet…** and select the same over-ceiling scratch copy. | The refusal's row goes and nothing else does: the block with the code `engine.source_changed` stays in the strip, and the `1 more in Problems` button goes (when a `stream ` row stood, the button reads `1 more in Problems` and that row stays). When the open is admitted, the block and every row are gone, the strip is hidden, and Problems reads `No problems for the dataset on the map.` As the map then draws, the new open raises the refusal of AF1 again: the strip shows it with no `Raised` line and no button, and Problems lists only `Shown above in the attention strip.` Record whether you saw `No problems for the dataset on the map.` before the refusal came back. **Strings for sight (P6):** S-4. |
| AF3a | Close the app and start it again with `npm run tauri dev`, with no DevTools step: the app runs the shipped arm. Click **Open GeoParquet…**, select the 100k scratch copy and let the map draw. Click Save project in the Layers region and, in the folder picker, choose the empty project folder, which does not hold the copy. In the terminal run the same touch on the 100k scratch copy, and pan once. Click the strip's `2 more in Problems` button. Last, click **Open GeoParquet…** and select the 100k scratch copy again. | After the save the strip shows the saved line, which begins `The project was saved.` and ends with the time of the save in brackets, and the button `1 more in Problems`. After the touch and the pan, the strip shows a block with the code `engine.source_changed` and the button `2 more in Problems`. The button opens Activity on the Problems tab, which lists `Shown above in the attention strip.` and then the saved line and then the line `The session history holds no saved-here mark for this save.` (`MARK_WITHHELD_NOTICE`), neither with a Dismiss button. No row holds a refusal code. When the second open is admitted, the strip is hidden and Problems reads `No problems for the dataset on the map.` <!-- Source note, not an operator step: this row's count of 2 and its withheld-mark line rest on a plain open and save answering history_mark withheld (Amendment 26, C-E2-1). The S3 node saved-here-line-shows-at-a-plain-open-and-save (ADV-2026-11-29-13 item 6) is outside PR A; if it is changed later, an operator can reach a plain open and save without the withheld-mark line, and this row's words then need their own amendment. --> |
| AF4 | In a shipped-arm launch (close the app and start it again with `npm run tauri dev`, with no DevTools step), click **Open GeoParquet…**, select a scratch copy of `slow-filter-scan.parquet` and let the map draw. In the Filter section type `id > 3999900` and click Apply. At once press Ctrl+J to open Activity, click its **Jobs** tab, and click **Cancel** on the row there. | While the scan runs, Jobs lists one row that reads `Loading the map's features` with a **Cancel** button, and the Filter section's own **Cancel** stands. After you click Cancel in Jobs, the row and the Filter section's **Cancel** are gone, the status bar reads `Filling stopped — showing <n> features already loaded; the rest of this view was not loaded.` with `<n>` a count, and no incomplete-scan line shows. If the scan ended before you could click, record that and which row you saw. While no scan and no export runs, Jobs reads `No map loading or export is running.` **Felt:** did you look in Jobs or in Filter? **Strings for sight (P6):** S-2, S-7 and S-8. |
| AF5 | In the same launch, click **Open GeoParquet…**, select a scratch copy of `100k-happy-path.parquet` and let the map draw. In the Export section click **Export interactive map…** and, in the Save dialog, name a new folder. While the Export section reads Preparing, press Ctrl+J, click the **Jobs** tab and click **Cancel** on the export's row. | While the export is preparing, Jobs lists one row that reads `Export interactive map` with a **Cancel** button; no digit and no percentage shows on it. After you click, its button reads `Cancelling` and stays disabled until the run ends, and then the row goes; or, when the host had no run to cancel at that moment, the row shows `Nothing was cancelled.` and **Cancel** is offered again. Record which you saw. The Export section's own **Cancel** is a separate button: it does not change to `Cancelling` when you press the one in Jobs. If Preparing ended before you could act, record that. **Strings for sight (P6):** S-9 and S-11. |
| AF6 | P6 sight of PR A's and PR B's strings. Seen in AF1 to AF5: S-1, the tab's label `Problems`; S-3, the strip's button `{n} more in Problems`; S-4, `No problems for the dataset on the map.`; S-5, `Raised {n} times in all. The latest:`; S-10, `Shown above in the attention strip.`; S-2, the tab's label `Jobs`; S-7, `No map loading or export is running.`; S-8, `Loading the map's features`; S-9, `Export interactive map`; S-11, `Nothing was cancelled.` S-12 shows in the Console as the row recorded when the Problems tab opens: in AF3a's launch, click Activity's **Console** tab and find the row that reads `[P6 placeholder] no API equivalent exists -- switching the Activity region between its Console, Notices, Table, Problems and Jobs tabs is pure view state for this session, never sent to the kernel.` The rest need a raise past the list's limit or a viewport refusal, which a sitting does not provoke, so read them where they are written: S-6 (`notKeptText`) in `frontends/shell/src/conditions/conditionsConstants.ts`, and S-13, the statements of `canvas.dismissCanvasRefusal` and `canvas.dismissViewportRefusal`, in `frontends/shell/src/console/surfaceRegistry.ts`. | For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording. |

## Result log

Fill in after running the rows above (the shell-migration-milestone-5 Part AF, PR A and PR B). The lines for AF4 and AF5 (PR B) come before AF6's.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AF0a (what each call returned):**
- **AF1 (the refusal in the strip; whether a `Raised` line or a `more in Problems` button showed; felt):**
- **AF2 (the `Raised` line and its number; the Problems row before the touch; the block's code and message after it; the button's text; the rows Problems listed; whether a `stream ` row stood; felt):**
- **AF3 (what Dismiss removed and what stayed; whether `No problems for the dataset on the map.` showed before the refusal came back; what the strip showed then):**
- **AF3a (the save's line, and any button after it; the block and the button after the touch; the rows Problems listed; what Problems showed after the second open):**
- **AF4 (what Jobs listed while the scan ran; what the row, the Filter section's Cancel, the status bar and the incomplete-scan line showed after the click; whether the scan ended first; felt, Jobs or Filter):**
- **AF5 (what Jobs listed while Preparing; what the row showed after the click, `Cancelling` or the S-11 line; whether the Export section's button changed; whether Preparing ended first):**
- **AF6 (for each string: the wording you want in its place, or "keep"):**

## Part AG — declare an identity column for a file that opened on the session tier: the offer beside the Open buttons, the list, Cancel, a refused declaration, and a saved project (identity-declaration-route-for-session-tier)

This Part is the Operator gate of `governance/forms/frontends/IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md` §10, run only on a build with that piece merged, with a blank result log. Its rows are the form's sketch (§10, "Operator"), one row to a line of it. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. The strings named below are the advisor's words (ADV-2026-11-23-26 item 2, D1 to D3). This Part is run on Windows.

**Before AG1 to AG5:** a dev build started with `npm run tauri dev` (the Prerequisites), with no dataset open; fixture `no-id-column.parquet` (Part C; regenerate with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture`), which holds a unique 64-bit `parcel_key` and no `id`; an empty folder, made outside the fixtures folder, for the project in AG5.

| # | Step | Expected outcome |
|---|---|---|
| AG0 | Read the form's §11, the last amendment first. | Record the number of the last amendment you read. |
| AG1 | Click **Open GeoParquet…** and select `no-id-column.parquet`. Read the summary's Identity section, and the area beside the Open buttons. | The file is admitted with no refusal panel. The Identity line reads `session-ordinal:file_row_number — by-construction-within-generation`, with its **Session identity** row, and beside the Open buttons a disclosure reads `Declare an identity column…` (D1), closed. **Felt:** is it clear that the row position is standing in for an identity, and that this control is how you replace it? **Strings for sight (P6):** D1. |
| AG2 | Open the disclosure. Read the first line, the paragraph under it and the list, and click nothing in the list. Then select `parcel_key` and click **Declare this column**; watch for the liveness line. | The first line reads `Declaring opens this file again with the column you choose. The filter and the selection are cleared and Colour by ends; the rest of the style is kept. If the column is refused, the file stays open as it is now.` (D2). The list names exactly one column, `parcel_key`, with its radio unchecked, and an equal free-text route stands below it; the paragraph above the list reads `Declaring an integer column checks it across the whole file for uniqueness when the file is opened. A column whose values repeat, or that holds a negative value, is refused only after that scan, so a retry is not free. The declaration lasts while the file is open; a project saved afterwards records it, and opening that project checks the column again.` (D3). While the declaration runs a Cancel button and a liveness line show, as in I6. Afterwards the file is admitted and the Identity line reads `mapped:parcel_key — verified-at-open-full-file`, with no **Session identity** row. If you had applied a filter or a selection before, they are gone, as D2 says. **Felt:** does D2 tell you what to expect, and does the list read as neutral information or as a recommendation? **Strings for sight (P6):** D2 and D3. |
| AG3 | Open `no-id-column.parquet` again with **Open GeoParquet…**, open the disclosure, type a column name that the file does not have (for example `nope`) into the free-text route, and click **Declare this column**. | A refusal shows with code `engine.identity_unusable`, and the identity declaration form shows with it. The map keeps the file you had open, and no dataset is lost. Record the refusal's message. |
| AG4 | Open `no-id-column.parquet` again with **Open GeoParquet…**; then open the disclosure again, select `parcel_key`, click **Declare this column** and click **Cancel** while it runs. | The panel returns to the state it was in before you declared: the file is admitted on the session tier, and the disclosure of AG1 is there again. If you never catch Cancel, record that plainly: it is not a failure of this step, as in I6. |
| AG5 | With the file declared as in AG2, click Save project in the Layers region and choose the empty project folder. Close the app, start it again with `npm run tauri dev`, and open the project from that folder (Part AD's steps). | After the reopen the Identity line reads `mapped:parcel_key — verified-at-open-full-file`, and no disclosure stands beside the Open buttons for it: the identity is the declared one. Record whether the reopened dataset's summary shows the Identity line only, or other rows too. |
| AG6 | P6 sight of the strings. Seen in AG1 and AG2: D1, the disclosure's label; D2, the first line; D3, the paragraph above the list. | For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording. |

## Result log

Fill in after running the rows above (the identity-declaration-route-for-session-tier Part AG).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AG1 (the Identity line; the disclosure's label; felt):**
- **AG2 (the first line; the paragraph above the list; the list; the liveness line; the Identity line after; felt):**
- **AG3 (the code and the message; what the map kept):**
- **AG4 (what Cancel returned to, or that Cancel was not reached):**
- **AG5 (the Identity line after the reopen; whether a disclosure showed):**
- **AG6 (for each string: the wording you want in its place, or "keep"):**

## Part AH — open a file whose own id column cannot serve by row position, for this session only: the choice, the session tier it opens on, a filter naming id, a saved project and its reopen (text-id-opens-for-the-session-by-row-position)

This Part is the Operator part of `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md` §10, run only on a build with that piece merged, with a blank result log. Its rows follow the e2e step `TEXTID'` (a) to (d), one row to a line, read by eye on the packaged build. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. The strings named below are the advisor's words (ADV-2026-11-23-36 item 3), as the words commit set them, except the line beside the refusal (R-ENG) and S-8, whose words the human typed or approved (rows AH7 and AH8). This Part is run on Windows.

**Before AH1 to AH6:** a build with the piece merged and no dataset open; fixtures `text-id-no-integer-refused.parquet` (a text `id` and no other integer column), `dupkey-refused.parquet` (Part I) and `no-id-column.parquet` (Part C), regenerated with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture`; an empty folder, made outside the fixtures folder, for the project in AH5.

| # | Step | Expected outcome |
|---|---|---|
| AH0 | Read the form's §11, the last amendment first. | Record the number of the last amendment you read. |
| AH1 | Click **Open GeoParquet…** and select `text-id-no-integer-refused.parquet`. Read the refusal and everything under it, and click nothing. | A red-bordered refusal panel shows code `engine.identity_unusable`. No candidate list stands in it: the file has no other integer column. Under the refusal a button reads **"Open for this session by row position"** (S-1), with the paragraph above it reading **"This file's own id column cannot serve as its identity. You can open it as a file with no id column opens: features are identified by their position in the file, for this session only. The file's own id values are then not shown, and a filter cannot use id. Nothing of this choice is saved or published, and opening the file again asks again. If the column was refused for its values, it is checked across the whole file again first."** (S-2). Nothing is chosen. **Felt:** does the paragraph say what the choice gives up and what it does not keep, and does the button read as your act and not a default? **Strings for sight (P6):** S-1, S-2. |
| AH2 | Click the button of AH1. Read the summary and the map. | The file is admitted. The Identity line reads `session-ordinal:file_row_number — by-construction-within-generation`, its **Session identity** row reads **"this dataset has no admissible identity column, so features are identified for this session only, by their position in the file. The identity does not survive this open, a reopen, or a change to the source, and it is never saved or published. Declare an identity column to get an identity that does."**, and a second line stands beside it reading **"You chose to open this file by row position: its own id column is not its identity."** (S-3). Features draw on the map. No refusal panel remains. **Felt:** is it clear that row position stands in for an identity and that you chose it? **Strings for sight (P6):** S-3. |
| AH3 | With the file of AH2 open, type the filter `id = 'key-1'` and apply it. Record what shows. | The filter is refused with code `skp.filter_identity_alias_ambiguous`. Record the message, and whether it reads as an answer to what you typed. |
| AH4 | Open `dupkey-refused.parquet` with **Open GeoParquet…**. Read the refusal, then click the button. | The refusal shows code `engine.identity_unusable` with the message for a repeated `id`, and the button of AH1 stands under it. After the click the file is admitted on the session tier with the S-3 line, as in AH2. Record whether anything shows between the click and the admission. |
| AH5 | Open `no-id-column.parquet` with **Open GeoParquet…**. Then open `text-id-no-integer-refused.parquet` again, click the button of AH1, click Save project in the Layers region and choose the empty project folder. Open `project.spatial` in that folder in a text editor. | `no-id-column.parquet` is admitted on the session tier with its **Session identity** row, and neither the button nor the S-3 line shows for it. `project.spatial` holds `"identity": null` for the dataset and no `set_aside` anywhere in it. |
| AH6 | Close the app, start it again, and open the project from that folder (Part AD's steps). Read the panel, then click the button. | The reopen is refused with code `engine.identity_unusable`. Only the button of AH1 is offered: no declaration form shows, and the project file's other claims are not shown as changed. After the click the file is admitted on the session tier with the S-3 line. Record whether the reopened view, filter and style are applied, or that none was saved to apply. |
| AH7 | P6 sight of the strings. Seen in AH1 and AH2: S-1, the button's label; S-2, the paragraph above it; S-3, the line in the summary. Seen in AH6: the line beside the refusal, "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window." (S-5, the line a remediation attempt shows when it carries the choice, is not reached by these rows.) S-8 is not reached by these rows either, so read it where it is written: in frontends/shell/src/project/reopenNotices.ts, SET_ASIDE_REFUSAL_NOTICE, "The project was not opened in this window. Any statements about the data came from the project file. You chose in this window to open the file by row position.", shown beside an engine refusal at a reopen, other than a cancel, when the attempt carried your choice to open the file by row position. | For S-1, S-2 and S-3, the log records either the wording you want in its place, or "keep"; none of them is the human's wording. For the line beside the refusal and for S-8, which you worded or approved, the log records whether each reads as you meant it. |
| AH8 | This row is the Operator row of `governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md` §10, run only on a build with that piece merged. Read that form's amendments, the last one first. Close the app. In the folder of AH5, open `project.spatial` in a text editor that keeps the file's line endings, and find the one line that reads `"identity": null`. Replace it with three lines: `"identity": {` at the same indent; `"column": "id"` two spaces deeper; and `}` at the first indent, followed by a comma only if the line you replaced ended with one. Use spaces and no tabs, and leave the rest of the file as it is, its last line feed included. Save, start the app, and open the project from that folder (Part AD's steps). Read the panel and click nothing. Then look at `project.spatial` in the editor again. | The reopen is refused with code `engine.identity_unusable`. Among the refusal's field rows, `column` reads `id` and `identity_source` reads `mapped:id`. The line beside the refusal reads "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window." Under the refusal the button of AH1 does not show, and no form shows. `project.spatial` still holds the three lines as you typed them. If the reopen is refused with code `skp.project_file_refused` instead, the edit does not match the file's layout: record the refusal's `rule` row, correct the edit and open again. **Felt:** does what is shown tell you why this reopen is not offered the choice that AH6's was, and what you could do next? |

## Result log

Fill in after running the rows above (the text-id-opens-for-the-session-by-row-position Part AH).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AH1 (the refusal's code; whether a candidate list showed; the button and the paragraph; felt):**
- **AH2 (the Identity line; the Session identity row; the S-3 line; whether features drew; felt):**
- **AH3 (the code and the message):**
- **AH4 (the refusal's message; what showed between the click and the admission):**
- **AH5 (what `no-id-column.parquet` showed; what `project.spatial` held for the identity and for set_aside):**
- **AH6 (the reopen's refusal; what was offered; the summary after the click; what the reopen applied):**
- **AH7 (for each string: the wording you want in its place, or "keep"):**
- **AH8 (the number of the last amendment you read; the refusal's code; the `column` and `identity_source` rows; the line beside the refusal; whether a button or a form showed under it; whether `project.spatial` still held your three lines; felt):**

## Part AI — after a crash the app offers your changes back: Recover, Discard, a saved project, data that was moved, and a project with nothing unsaved (b2-piece-1c-step-3-recovery-offer)

This Part is the Operator gate of `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §9, run only on a build with that piece merged, with a blank result log. Its rows are OP-R1 to OP-R5; OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9; two added by ADV-2026-12-10-03: AI7 (item 15) and AI8 (item 16); and one added by ADV-2026-12-11-27: AI9 (item 2). **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. This Part is run on Windows. **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part.

**Before AI1:** read the form's §10, the last amendment first, and record its number in the log. Then have ready:

- **The data:** a copy of `filter-zoned.parquet`, with the same name, in an empty folder that you make (the data folder). The fixture is in Part E's table; regenerate it with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`. Every row but AI8 and AI9 uses this copy.
- **Four more empty folders,** outside the data folder and outside the repository: one for AI3's project, one for AI5's project, one to move the copy into in AI4, and one for what the app keeps (the store folder).
- **The store folder in use,** so that your own sessions and projects are not touched. Close every copy of the app. Open a PowerShell terminal in `frontends\shell` (the start terminal) and type this line in it, with the store folder's full path between the quotes: `$env:LOCALAPPDATA = '<the store folder>'`. It holds only in that terminal. If you ever need a new start terminal, type the line again there, with the same folder.

**To start the app,** wherever a row says to start it, or to start it again: type `npm run tauri dev` in the start terminal, and start it in no other way. Every row and every start uses the same folder, because a later start must find what the crash left there. If the very first start of AI1 already shows an offer, the app is not using the store folder: stop and type the line again. After AI7, close the start terminal; you can then delete the store folder.

**To end the app as a crash,** where a row says so: in a second PowerShell terminal, type `taskkill /F /T /IM spatial-ide-shell.exe`. It ends every running copy of the app, so have only the one under test open. Do not close the window first: a normal close removes the changes these rows look for. **To close the app normally,** use the window's own close button. If a row expects an offer and none shows, record how you ended the app. **Each time the app has ended,** look at the start terminal before you start the app again. An error line there after a crash is no deviation. If the terminal is not back at its prompt, click in it and press Ctrl+C until it is.

**To change the fill colour,** where a row says so: in the Inspector's Style tab, open **▸ Style** if it is closed, pick a **Fill colour** you can tell from the one shown, and close the picker.

In the strings below, `{file}` stands for the data file's name and `{time}` for a date and a time.

| # | Step | Expected outcome |
|---|---|---|
| AI1 | OP-R1. Start the app, click **Open GeoParquet…** and select the copy. In the Inspector's Filter section (Layer tab), type `"zone" = 'residential'` into the input and click Apply. Press Ctrl+K, type `/filter "zone" IS NOT NULL` and press Enter, so that the Filter section holds two cards. Change the fill colour. Zoom in on one corner of the map. End the app as a crash and start it again. Read the Layers region, then click `[P6 placeholder] Recover`. When you have looked at the result, close the app normally. | At the start no dataset is open, and the Layers region shows the heading `[P6 placeholder] Unsaved changes from a session that did not close normally`. Under it is one entry, `[P6 placeholder] {file}, last change {time}`, where the file is `filter-zoned.parquet` and the time is that of your last change, with the buttons `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. After Recover the data opens; a button `[P6 placeholder] Cancel` may show while it does. The map shows the filtered data in the colour you picked. The Filter section reads `Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL)` and holds one card with that whole text, not the two you made. The map is not zoomed in on the corner you left: the view is not restored. The heading and the entry are gone. **Felt:** did you know what the offer was about and what Recover would do; was anything missing that you expected back? **Strings for sight (P6):** the heading, the entry and the buttons. |
| AI2 | OP-R2. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Click `[P6 placeholder] Discard`, read the question that comes, and click `[P6 placeholder] Keep`. Click `[P6 placeholder] Discard` again, and then `[P6 placeholder] Discard` in the question. Then close the app normally and start it once more. | After the crash the offer shows as in AI1. The question shows the entry's words, says what Discard removes and that the app has no Undo for that, and has two buttons (P6 sight of its sentence and of both buttons). After Keep the entry is as it was. After Discard in the question the heading and the entry are gone, and no dataset opens. At the next start the Layers region shows no offer. **Felt:** was it clear that Discard removes the changes for good? |
| AI3 | OP-R3. **(a)** Start the app, open the copy, apply `"zone" = 'residential'`, click Save project in the Layers region and choose AI3's empty folder. In the same run, change the fill colour and do not save again. End the app as a crash. **(b)** Start the app and read the Layers region. Click **Open project…** and choose that folder. Read the Layers region, and click nothing in the offer. **(c)** Change the fill colour to a third colour, then click `[P6 placeholder] Recover`. **(d)** Do not save. Close the app normally, start it, and open the project again. Click `[P6 placeholder] Recover` before you change anything. When you have looked at the result, close the app normally. | **(b)** The start shows no offer. After the open, the map shows the project as you saved it, with the filter and the colour from before your last change. The Layers region shows `[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at {time}.` with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`, and no heading. **(c)** Recover is refused: a block shows the code `skp.recoverable_record_not_for_this_open` and, as its last line, `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.` The third colour stays on the map, and the offer stays. **(d)** The start shows no offer. The project opens as you saved it, and the same offer shows again. After Recover the map has the colour you picked in (a) after the save, the filter still reads `Applied: "zone" = 'residential'`, and the offer is gone. Record whether the map moved. **Felt:** was it clear that the offer is about this project; after the refusal, did you know what to do next? **Strings for sight (P6):** the project's line, and the last line of the refusal. |
| AI4 | OP-R4. Start the app, open the copy with **Open GeoParquet…**, change the fill colour, and do not save a project. End the app as a crash. In File Explorer, move the copy out of the data folder into the empty folder you made for this row. Start the app and read the Layers region. Click `[P6 placeholder] Discard`, and then `[P6 placeholder] Discard` in the question. Then close the app and move the copy back. | The heading of AI1 shows. Under it is one entry, `[P6 placeholder] {file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.`, where the file is `filter-zoned.parquet`. Its only button is `[P6 placeholder] Discard`: there is no Recover, and nothing offers to choose the file where it is now. After Discard the heading and the entry are gone. **Felt:** did you know why these changes cannot be recovered? **Strings for sight (P6):** the entry. |
| AI5 | OP-R5. Start the app, open the copy and apply no filter. Change the fill colour, click Save project and choose AI5's empty folder. Make no other change. End the app as a crash. Start the app, click **Open project…** and choose that folder. Read the Layers region. Then change the fill colour once, to a colour that is neither the one you saved nor the blue that newly opened data has, and click Save project. Read the strip above the map. When you are done, close the app normally. | The first save shows the saved line, which begins `The project was saved.` and ends with the time of the save in brackets. After the crash, neither the start nor the project's open shows an offer, and the project opens in the colour you saved. The second save opens no folder picker. The strip shows the saved line, which begins `The project was saved.` and ends with the time of the save in brackets, and no button reading `1 more in Problems`. If that button shows, click it and record the lines that Problems lists: `The session history holds no saved-here mark for this save.` is not expected after either save. **Felt:** was it right that nothing was asked? |
| AI6 | OP6. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Read the offer and click nothing in it. Close the app normally and start it once more. Read the Layers region. Then click `[P6 placeholder] Discard`, and `[P6 placeholder] Discard` in the question, so that nothing is left for a later start, and close the app normally. | After the crash the app starts as usual with no dataset open, and the Layers region shows the offer: the heading and the one entry of AI1, with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. At the start after the normal close, the same heading and the same entry show again, with the same time. After Discard the offer is gone. **Felt:** did you notice the offer without looking for it; does it say enough for you to choose; was it right that it was still there after you closed the app without answering? |
| AI7 | Not one of the form's rows: it was added by ADV-2026-12-10-03 item 15. Start the app, click **Open project…** and choose AI5's folder. In the Inspector's Style tab, open **▸ Style** if it is closed, move **Fill opacity** to a value you can tell from the one shown, and do not save. End the app as a crash, start it again and read the Layers region. Click `[P6 placeholder] Recover` and look at the map. Click Save project, and cancel the folder picker if one opens. Close the app normally. Start it once more and read the Layers region. Open the project in AI5's folder, look at the map, and close the app normally. | The project opens in the colour you saved last in AI5, with no offer. After the crash, the offer shows at the start, before any project is opened: the heading of AI1 and one entry, `[P6 placeholder] {file}, last change {time}`, with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. The file is `filter-zoned.parquet`: the entry names the data file, not the project. After Recover the data file is open with the opacity you set in this row, and in the colour the app gives to newly opened data, not the project's colour. It is not open as the project: Save project asks for a folder, as it does for data that was never saved. The last start shows no offer. The project opens with no offer, in the colour you saved last in AI5 and with the opacity it had then: the project file was not changed. **Felt:** did you know that the offer was about the changes you made in the project; did you expect Recover to open the project? |
| AI8 | P6 sight of the strings that no row shows. They need changed data, more kept sessions than this Part makes, a second copy of the app, or changes that cannot be read, which this Part does not provoke, so read them where they are written. In `frontends/shell/src/project/RecoveryOffer.tsx`: R-S4 (`CHANGED_TEXT`), `[P6 placeholder] {file} has changed since then: {components}.`, shows in the strip above the map after a Recover at a start, when the data file differs from what it was when the changes were made; `{components}` stands for the words for what differs, such as `size`. R-S7 (`MORE_TEXT`), `[P6 placeholder] More unsaved sessions are kept than are shown here.`, shows under the offer at a start, when some kept sessions are not listed. R-S11 (`UNREADABLE_TEXT`), `[P6 placeholder] These unsaved changes cannot be read. Discard removes them from this computer.`, shows as an entry with Discard only, when what was kept cannot be read. R-S12 (`LATER_VERSION_TEXT`), `[P6 placeholder] These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer.`, shows as an entry with Discard only, when a later version of the app kept the changes. `DISCARDED_TEXT`, `[P6 placeholder] These changes were discarded.`, shows under an entry's words, in place of its buttons, after its Discard, and `RECOVERED_TEXT`, `[P6 placeholder] These changes were recovered.`, after its Recover, each for as long as another entry of the same list still has a button. In `refusalGuidance`, in `frontends/shell/src/admission/formatRefusal.ts`: R-S8 (the code `skp.recoverable_record_locked`), `[P6 placeholder] These changes are in use in another window of the app.`, shows as the last line of the refusal, when you click Recover, or answer a Discard's question with Discard, and another running copy of the app holds the changes. R-S9 (the codes `skp.recoverable_record_unknown` and `skp.recoverable_record_refused`), `[P6 placeholder] These changes can no longer be read.`, shows as the last line of the refusal, when you click Recover, or answer a Discard's question with Discard, and the changes are gone or cannot be read or removed, or when you click Recover and the changes are held by a saved project's session history or could not be checked against those histories. Four strings of the question before a Discard are read where they are written too, since no row shows them. Q1 (`PLACE_TEXT` in `RecoveryOffer.tsx`), `[P6 placeholder] Entry {n} of {count} in this list:`, is the question's first line in a list at a start that holds more than one entry. Q1b (`PROJECT_PLACE_TEXT` there), `[P6 placeholder] The entry of the project that is open:`, is its first line for an entry of the open project. Q5, in `frontends/shell/src/project/DiscardAsk.tsx`, `[P6 placeholder] Question before a Discard`, is the name of the question's group, which is not drawn. Q6, in `frontends/shell/src/console/surfaceRegistry.ts`, `[P6 placeholder] no API equivalent exists -- answering the question asked before a Discard is a choice made in the window; a discard that follows is recorded by its own row.`, is the text of the Console's row `recovery.discardAsked`. | For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording. |
| AI9 | Not one of the form's rows: it was added by ADV-2026-12-11-27 item 2. P6 sight of the string that no row shows. It needs a recovered filter whose map request the app refuses, which this Part does not provoke, so read it where it is written. In `frontends/shell/src/filter/FilterPanel.tsx`: R-S14, `Recovered, not applied to the map: {predicate}`, shows in the Inspector's Filter section in place of the `Applied: …` line, after Recover, while the filter that Recover brought back has had no map request issued: that is, when the request that carried it was refused, until a request carrying it is issued, a filter change is applied, or a data file or a project is opened. `{predicate}` stands for the recovered filter's text, as in the `Applied: …` line. The line carries no `[P6 placeholder]` mark. | The log records either the wording you want in its place, or "keep". It is not the human's wording. |

## Result log

Fill in after running the rows above (the b2-piece-1c-step-3-recovery-offer Part AI).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AI1 (the heading and the entry; the filter, the one card and the colour after Recover; where the map was; felt):**
- **AI2 (the question, its sentence and its buttons; the entry after Keep; the offer gone after Discard; the next start; felt):**
- **AI3 (the start; the project's line; the refusal's code and last line; the offer at the second open; what Recover brought back; whether the map moved; felt):**
- **AI4 (the entry; which buttons showed; felt):**
- **AI5 (whether anything was offered; the lines after each save; felt):**
- **AI6 (the offer after the crash; whether the same offer was there after the normal close; felt):**
- **AI7 (the entry at the start; what Recover opened, its colour and its opacity; whether Save project asked for a folder; the project's colour and opacity at the last open; felt):**
- **AI8 (R-S4, R-S7, R-S8, R-S9, R-S11, R-S12, `DISCARDED_TEXT`, `RECOVERED_TEXT`, Q1, Q1b, Q5, Q6, for each: the wording you want in its place, or "keep"):**
- **AI9 (R-S14: the wording you want in its place, or "keep"):**
- **Strings (for each one named for sight: the wording you want in its place, or "keep"):**

## Part AJ — the scale in the status bar: the length the bar spans in the dataset's own metres at each zoom, no bar for a dataset in degrees, and the bar against a sheet of paper at your own display scaling (shell-scale-display)

This Part is the Operator gate of `governance/forms/frontends/SHELL-SCALE-DISPLAY-PREREGISTRATION.md` §9, run only on a build with that piece merged, with a blank result log. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). The rows and the four strings they show are the advisor's wording under the human's delegation of 2026-11-13 (ADV-2026-11-27-28), not the human's; row AJ4 is the human's sight of the strings. This Part is run on Windows.

**Before AJ1 to AJ5:** a dev build started with `npm run tauri dev` (the Prerequisites), with no dataset open; the fixtures `filter-zoned.parquet` and `100k-happy-path.parquet`, each with its row in a fixtures table above; and compat-corpus file #8, whose path and sha256 are in the fixtures table of Part P (crs-unit-fact-and-bounds).

| # | Step | Expected outcome |
|---|---|---|
| AJ0 | Read the form's §10, the last amendment first. | Record the number of the last amendment you read. |
| AJ1 | Open `filter-zoned.parquet`. When its features have appeared, zoom in and out with the wheel, several notches each way, and rest the pointer on the bar in the status bar. | The status bar shows a bar and a label of the form `200 m (CRS)`. As you zoom, the length steps through 1, 2 and 5 times a power of ten, and the bar stays between about 60 and 150 pixels long at 100% display scaling, and longer in proportion at a higher scaling. Resting the pointer on it shows its title. **Felt:** is it clear that this is a length in the CRS's metres and not a distance on the ground? |
| AJ2 | Open compat-corpus file #8 (`C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal\ogr2ogr-epsg4326-default.parquet`). | When its features have appeared, the status bar reads "No scale bar: this dataset's coordinates are not known to be in metres." and shows no bar. |
| AJ3 | Open `100k-happy-path.parquet` and set the app's window to 1366 × 768. | The scale is whole and readable in the status bar, beside the other items the status bar shows then. Record which items those were. |
| AJ4 | The P6 sight of the four strings. The label and the title are in AJ1, and the line for a dataset not in metres is in AJ2. The fourth takes the bar's place far outside ordinary zooms, and reads: "No scale bar at this zoom." | For each string, the log records the wording you want in its place, or "keep". None of them is the human's wording. |
| AJ5 | At your own display scaling (record the percentage Windows shows for Scale), open `100k-happy-path.parquet` and zoom with the wheel until the label reads `200 m (CRS)`. If one more notch inwards still reads `200 m (CRS)`, stay on that notch, where the bar is longer. Mark the bar's two ends on the edge of a sheet of paper held to the screen, lay the marks across the map along a row of parcels, and count the parcels between them. The parcels are 40 m apart (`frontends/shell/e2e/pan-anchor.mjs:47-50`; `engine/src/fixture.rs:93`), so the marks are five parcels apart, within half a parcel. | Record the percentage and the count. Red: fewer than four and a half or more than five and a half. A red result stops here and goes to the advisor (the form's I7). |

## Result log

Fill in after running the rows above (the shell-scale-display Part AJ).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AJ1 (the lengths the steps showed; whether the title showed; felt):**
- **AJ2 (what the status bar read, and whether a bar showed):**
- **AJ3 (whether the scale was whole and readable; the other items showing):**
- **AJ4 (for each string: the wording you want in its place, or "keep"):**
- **AJ5 (the display scaling percentage; the count of parcels between the marks):**

## Part AK — after a paused over-budget view, a zoom in to an area the map has not shown draws that area with no second camera change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles)

This Part is the Operator gate of `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md` §9, as that form's Amendment 1 items 16, 18 and 22 amend it, with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the architect's wording, drafted for the custodian, and not the human's or the advisor's, except its Watch sentence, which has the words of the advisor's line in that form's Amendment 1 item 22. This Part is run on Windows.

**Before AK1:** read the form's §10, the last amendment first, and record the number of the last amendment you read. Run a dev build of `main` at or after E-1's merge commit `631693f7` (`npm run tauri dev`, the Prerequisites), not a `release/v0.2` build, which does not carry E-1's fix (the form's §2.5). Launch it fresh, with no dataset open and no DevTools call, so the map runs the shipped default arm and tile size, not Part L's `fine`. The fixture is `polygons-100k.parquet`, Part K's fixture (its path and the command that makes it are in Part K). Use no filter, Colour by or Recover in this Part.

| # | Step | Expected outcome |
|---|---|---|
| AK1 | Open `polygons-100k.parquet` and wait until features stop appearing. With the pointer over the middle of the drawn features, wheel out one notch at a time, each time waiting until features stop appearing, until the status line reads the paused sentence (in the next column); then wait once more until features stop appearing, and note how many notches you wheeled out. Put the pointer on a blank point of the map above the drawn features, about as far above their top edge as half their width: the layer goes on there, since it is about as tall as the strip drawn first at its bottom is wide. Wheel in toward that point in one continuous motion, about two notches more than you wheeled out. Then make no pan and no zoom until features stop appearing. | Before the wheel in, the status line reads, verbatim (`residencyStatusText` in `residencyStatus.ts`, the over-budget sentence with its paused suffix): *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."* By the time the wheel stops, that sentence has gone, and no residency sentence shows while the new area fills. The new area's features draw with no further pan or zoom. When they stop appearing, the status line reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* **Watch:** the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change. **The finding:** once the wheel has stopped, an over-budget sentence standing with nothing new drawn, or new features that appear only after a second pan or zoom; record what you saw, and stop. **Recorded, not the finding:** (1) the status line changing while the wheel still turns; (2) before the wheel in, the over-budget sentence ending *"Filling has finished for this view — the render budget is full; pan or zoom to see other areas."* instead of the paused clause: wheeling out further does not bring the paused clause, so press Ctrl+R, open the file again and wheel out more notches in one motion; (3) drawn features of the paused view still inside the view after the wheel in: the row was not run as written, so press Ctrl+R and start again with a point farther from them; (4) the over-budget sentence coming back during or after the new area's fill: the view you reached was not within the render budget, so press Ctrl+R and start again, wheeling in one notch more; (5) at the end, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* in place of the sentence above. |

## Result log

Fill in after running AK1 (the E-1 Part AK). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AK1, the notches wheeled out, and the status line before the wheel in (verbatim):**
- **AK1, the notches wheeled in, and the status line when the wheel stopped and while the new area filled:**
- **AK1, whether the new area's features drew with no further pan or zoom, in your own words:**
- **AK1, the status line when features stopped appearing (verbatim):**
- **AK1, anything recorded under "Recorded, not the finding" (which case, and the sentence verbatim):**

## Part AL — a file whose first look holds every feature and over half the render budget fills its view with no over-budget sentence (c3-fix-the-budget-check-counts-what-a-batch-would-add)

This Part is the Operator gate of `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` §9, as that form's Amendment 1 item 13 amends it, with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the architect's wording, drafted for the custodian, and not the human's or the advisor's, except its Watch sentence, which has the words of that form's §9 Watch. This Part is run on Windows.

**Before AL1:** read the form's §10, the last amendment first, and record the number of the last amendment you read. Run a dev build of `main` at or after C-3's merge commit `662b86bb` (`npm run tauri dev`, the Prerequisites), not a `release/v0.2` build. Launch it fresh, with no dataset open and no DevTools call, so the map runs the shipped default arm and tile size, not Part L's `fine`. The fixture is `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\ten-large-rings.parquet`: ten round polygons in two rows of five, each one ring of 190,000 positions, 1,900,000 vertices in all, over half the render budget (`MAX_RESIDENT_VERTICES`, 2,000,000) and under the whole. Make it from a checkout of `main` that carries its entry: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_ten_large_rings_fixture -- --ignored --nocapture`. Use no filter, Colour by or Recover in this Part.

| # | Step | Expected outcome |
|---|---|---|
| AL1 | Open `ten-large-rings.parquet` and wait until features stop appearing. Then press **Zoom to layer** in the Layers row and wait again until features stop appearing. Make no other pan or zoom. | On the open, the map fits to one round shape; edges of its neighbours may show. When features stop appearing, the status line reads, verbatim (`residencyStatusText` in `residencyStatus.ts`, the within-budget complete sentence): *"Showing all features in view. `<N>` features loaded, including any outside the view."*, where `<N>` is 10. After Zoom to layer the map shows ten round shapes in two rows of five, and when features stop appearing the status line reads the same sentence, `<N>` again 10. **Watch:** the status line never says that parts of the view are not drawn, and every feature draws. **The finding:** at any point, the status line reading *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, with or without a clause after it, or fewer than ten shapes after Zoom to layer; record what you saw, and stop. **Recorded, not the finding:** (1) at either end, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* in place of the sentence above; (2) at either end, *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* in place of the sentence above; (3) an error in place of the shapes: record it verbatim and stop, since the file did not open as this row needs. |

## Result log

Fill in after running AL1 (the C-3 Part AL). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AL1, after the open, what the map showed, and the status line when features stopped appearing (verbatim):**
- **AL1, after Zoom to layer, how many shapes drew and how they lay, and the status line when features stopped appearing (verbatim):**
- **AL1, any status line seen at any point that said parts of the view are not drawn (verbatim), or "none":**
- **AL1, anything recorded under "Recorded, not the finding" (which case, and the sentence verbatim):**

## Part AM — a column's own name in the file beside the name the app reads it under: the Feature tab, the Table's heads, the `@` list, the Colour by list and the Schema row, and the line on fields not shown that does not say it (wrong-values-file-two-columns-both-named-name)

This Part is two rows, with a blank result log: AM1, of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §3 and §4 (End to end), and AM2, of `governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md` §9. **No duration appears in the rows or their expected outcomes** (`docs/08_Testing.md`; ADR-018). AM1 is the worker's wording, for the custodian, and not the human's or the advisor's; AM2 was drafted by a worker, written anew by the reviewer at its build gate and fenced by the advisor, and is not the human's. This Part is run on Windows.

**Before AM1:** read §11 of each of the two forms, the last amendment first, and record the number of the last amendment you read in each. Run a dev build of the branch that carries this Part (`npm run tauri dev`, the Prerequisites). Launch it fresh, with no dataset open. The fixtures are `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\names-seam.parquet` and `names-long.parquet`. The first holds, in order, `id`, `geometry`, `name`, `name`, `name_1`, a column whose name is empty, `cell`, `CELL`, and two struct columns `s` and `S`; the app reads them as `id`, `geometry`, `name`, `name_1`, `name_1_1`, `C5`, `cell`, `CELL_1`, `s` and `S_1`. The second holds `id`, `geometry` and two text columns of one long name, read as that name and that name with `_1` after it. Make them from a checkout that carries this Part: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_names_seam_and_long_names_fixtures -- --ignored --nocapture`.

| # | Step | Expected outcome |
|---|---|---|
| AM1 | Open `names-seam.parquet`. In the Inspector, read the Source section's Schema row. Click a feature on the map with the Navigate tool and read the Feature tab. Open the Table tab in Activity and read its heads. Type `/filter @` in the command bar and read its list, then choose the entry `name_1`. Open the Style tab and read the Colour by list. Then open `names-long.parquet` and read the Feature tab after a click and the Table's heads. | Beside each shown name that is not the column's own name in the file, the app gives the column's own name: for `name_1`, `name`; for `name_1_1`, `name_1`; for `CELL_1`, `CELL`; for `S_1`, `S`; and for `C5`, that its name in the file is empty. This is so in the Feature tab (for the columns the open shows), in the Table's heads (a long head is cut, and its tooltip holds the whole text), in the `@` list, and in the Colour by list (which offers the text columns). The Schema row says `10 columns` and, on a second line, that 5 columns are shown under names that are not their own in the file, each by its shown name and its own name. Choosing `name_1` in the `@` list puts `"name_1"` in the bar. The Feature tab's line on fields not shown names `s` and `S_1` and nothing beside them. In the second file the second long name is the long name with `_1` after it, and the text in brackets beside it gives the long name. In the Feature tab the text in brackets wraps; the shown name before it has no place to break and can run past its column, as a long name did before this Part. In the Table's head the whole is cut. **Watch:** no column that is not renamed has a note, and a value is never changed. **The finding:** a renamed column in one of the places above with no note beside its name, a note beside a column the file calls by the name shown, a note on an entry of the line on fields not shown, or `"name_1"` not what the bar holds after the choice; record what you saw, and stop. |
| AM2 | Open `names-seam.parquet` again (AM1 ends with `names-long.parquet` open). In the Inspector's Layer tab, in the Filter section, type the condition `CELL = 1` into the filter panel and click **Apply**. Read the refusal: its code and its message. | A refusal region appears below the filter's controls. It shows the code `skp.filter_unknown_column`, the message (verbatim) `` refused: the file holds `CELL`, but that column is read under the name `CELL_1`, so a condition that names `CELL` does not read it ``, and the field `column` with `CELL`. **Watch:** the message names the column the file holds, `CELL`, and the name the app reads it under, `CELL_1`, and no other name. **The finding:** the message of a column that does not exist, `` refused: `CELL` is not a column this dataset carries ``, in its place, or any other name in the message; record what you saw, and stop. |

## Result log

Fill in after running AM1 and AM2 (the Part AM). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read, for each form (its number):**
- **AM1, the Schema row's second line (verbatim):**
- **AM1, the Feature tab's field names and the line on fields not shown, for the seam file (verbatim):**
- **AM1, the Table's heads and a head's tooltip, for both files (verbatim):**
- **AM1, the `@` list's entries for `name_1` and `CELL_1`, and what the bar held after choosing `name_1` (verbatim):**
- **AM1, the Colour by list's entries (verbatim):**
- **AM1, how the long name wrapped in the Feature tab and was cut in the Table's head:**
- **AM2, the refusal's code and message (verbatim):**

## Part AN — what the status bar says after a first load that failed: a file opened directly, the same data in a project, and a file that changed on disk (a-failed-first-look-the-three-untrue-sentences)

This Part is the Operator gate of `governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md` §7, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). The failed-load sentences of AN1 and AN2 are the human's (ADV-2026-12-06-14 item 4). The sentence of AN3 has the human's first sentence and the advisor's second (ADV-2026-12-06-19 item 2), shown there by the human's approval ADV-2026-12-24-31. This Part is run on Windows.

**Before AN1:** read the form's section 10, the last amendment first, and record its number below. The fixture is `broken-first-row.parquet`: 5,000 points, the first one cut short so that the app cannot read it. Make it once with `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_first_row_fixture -- --ignored --nocapture`; it lands in `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`. Make a new folder `C:\dev\spatial-ide\target\scratch-partAN\project` and copy the fixture into it as `first-row.parquet`. Use the copy in every row. The other file is `filter-zoned.parquet` in the fixtures folder. The order of AN2 and AN3 matters. By reading, a save straight after AN1's line finds no view of the map to save and answers only that the project was not saved, so the filter is applied first; and a project saved with `id > 0` still in it loads whole and never shows AN3's line, so the filter is cleared before the save.

| # | Step | Expected outcome |
|---|---|---|
| AN1 | Click **Open GeoParquet…** and select the copy, `first-row.parquet`. Read the status bar. | **Watch:** nothing is drawn, and the line reads "The map couldn’t load data from this file. Reopen the file to try again." |
| AN2 | Open the same file again in the same way, as the line says. Then type `id > 0` in the Filter section and press Apply. Wait until the map is still. Press Clear. | **Watch:** the second open is admitted and shows AN1's line again, because the row is still broken. After Apply the points are drawn and the line reads "Showing all features in view. 4999 features loaded, including any outside the view." After Clear it reads "The map couldn’t load data for this view. Pan or zoom to try again." |
| AN3 | Do not pan. Click **Dismiss** on the report in the attention strip. Click Save project and choose the folder `project`. When the strip shows the saved line, which begins `The project was saved.`, open `filter-zoned.parquet` with **Open GeoParquet…**. Then click **Open project…** and choose the folder `project`. | **Watch:** the project opens, nothing is drawn, and the line reads "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." **The finding:** the line says to reopen the file. |
| AN4 | Click **Open project…** and choose the same folder again. Then do what the line says: open `filter-zoned.parquet`, then open the project. | **Watch:** the first try is refused with "This project is already open in this window. It was left unchanged.", and AN3's line still stands. After the other file, the project opens. **Recorded, not the finding:** AN3's line comes back, because the row is still broken; the line promises a new try, not that it will work. |
| AN5 | With AN3's line standing, and without touching the map, run in PowerShell: `(Get-Item 'C:\dev\spatial-ide\target\scratch-partAN\project\first-row.parquet').LastWriteTime = (Get-Date).AddMinutes(2)`. Wait until the attention strip shows a block with the code `engine.source_changed`. | **Watch:** that block says the file changed and must be opened again, and the status bar's sentence on loading is gone. **The finding:** a sentence on loading still stands beside the block. |

## Result log

Fill in after running Part AN. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AN1:**
- **AN2:**
- **AN3:**
- **AN4:**
- **AN5:**

## Part AO — a file with two `geo` keys that differ in the CRS: the Source section's row (two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so)

This Part is the one row of `governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md` §4 (End to end), with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the worker's wording, for the custodian, and not the human's or the advisor's. This Part is run on Windows.

**Before AO1:** read the form's §11, the last amendment first, and record the number of the last amendment you read. Run a dev build of the branch that carries this Part (`npm run tauri dev`, the Prerequisites), launched fresh with no dataset open. The fixture is `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\two-geo-keys-crs.parquet`: ten features in EPSG:2056 and two `geo` keys, the second giving EPSG:3857 in place of the first's CRS. Make it from a checkout that carries this Part: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_two_geo_keys_fixture -- --ignored --nocapture`.

| # | Step | Expected outcome |
|---|---|---|
| AO1 | Open `two-geo-keys-crs.parquet`. In the Inspector, read the Source section: its CRS row, and the row after the geometry rows. | The file opens, and the CRS row gives EPSG:2056, the first key's CRS. The row labelled `geo keys in the file` says, in the fence's words with the count filled in: 2; the app uses the first one. What differs from it in at least one other key: CRS. It says nothing of EPSG:3857 and shows no text of the second key. No notice is raised at the open. |

## Result log

Fill in after running AO1 (the Part AO). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AO1, the CRS row and the row after the geometry rows (verbatim):**
- **AO1, anything seen at the open that was not the row (verbatim), or "none":**

## Part AP — why a load of the map stopped: the report in the attention strip and in Problems, Dismiss, a new first load, and another try over the same row (a-failed-load-says-its-cause)

This Part is the Operator gate of `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` §10, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). The two sentences of the report are the advisor's, not the human's, and wait for the human's sight. The rows are the architect's wording at its build gate, fenced by the advisor, and are not the human's. This Part is run on Windows.

**Before AP1:** read the form's section 13, the last amendment first, and record its number below. Make the two files once: `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken -- --ignored --nocapture`. They land in `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`, outside any user's own folders. `broken-first-row.parquet` holds 5,000 points, the first cut short. `broken-last-row.parquet` holds 50,001 points, the last cut short. Do not copy them into a folder of your own: a message in the strip can hold a file's path, and a log that holds such a path is not committed.

| # | Step | Expected outcome |
|---|---|---|
| AP1 | Click **Open GeoParquet…** and select `broken-first-row.parquet`. Read the attention strip, then the status bar. Press Ctrl+J and open the **Problems** tab. | **Watch:** nothing is drawn. The strip shows one report: "A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.", then the code `engine.wkb`, then a message that begins `wkb: truncated`, and a **Dismiss** button. The status bar reads "The map couldn’t load data from this file. Reopen the file to try again." Problems lists one row, `Shown above in the attention strip.` **The finding:** no report, or more than one. |
| AP2 | Click **Dismiss** in the strip. | **Watch:** the report goes from the strip, Problems reads `No problems for the dataset on the map.`, and the status bar's sentence still stands. **The finding:** the report comes back by itself. |
| AP3 | Open the same file again. | **Watch:** the report of AP1 is there again, with no line that begins `Raised`. |
| AP4 | Type `id > 0` in the Filter section and press Apply. When the map is still, press Clear. | **Watch:** after Apply the points are drawn and the strip is empty. After Clear the report is there again. |
| AP5 | Open `broken-last-row.parquet` and wait until the status bar reads "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." Read the strip. Click **Dismiss**. Then pan a little, so that the middle of the points stays in view, and wait until the map is still. | **Watch:** before the pan the strip shows the report of AP1 once. After the pan the status bar's sentence is there again and the strip stays empty. This is the limit KNOWN-LIMITATIONS item 113 gives. **The finding:** the report comes back after the pan. |

## Result log

Fill in after running Part AP. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AP1 (the report, verbatim; the status bar; the rows Problems listed):**
- **AP2:**
- **AP3:**
- **AP4:**
- **AP5 (the strip before and after the pan; the status bar after it):**
- **The two sentences: the wording you want in the place of either, or "keep":**

## Part AQ — features with a missing or broken bounding box are drawn and counted (covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown)

This Part is the Operator gate of `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). This Part is run on Windows.

**Before AQ1:** read the form's section 10, the last amendment first, and record its number below. Make the two files once: `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture generate_the_unplaced_`. They land in `target\fixtures\manual-walkthrough\` of the checkout. `unplaced-clean.parquet` holds 11,000 squares in a block, and 1,000 more in a second block far to the east whose stored boxes are missing or broken. `unplaced-counted.parquet` holds the same and 3 rows the app cannot read.

| # | Step | Expected outcome |
|---|---|---|
| AQ1 | Click **Open GeoParquet…** and select `unplaced-clean.parquet`. Wait until the map is still. Read the status bar. | **Watch:** the block of squares is drawn, and the status bar reads "Showing all features in view. `<N>` features loaded, including any outside the view." The map does not move by itself after the squares appear. **The finding:** the status bar says that features could not be read. |
| AQ2 | Press **Zoom to layer**. | **Watch:** a second block of squares shows far to the right of the first. **The finding:** there is one block only. |
| AQ3 | Zoom in on the right-hand block and rest the pointer on several squares in turn. Zoom away to the left-hand block and back. | **Watch:** each square under the pointer reads its id, before and after. **The finding:** a square missing from the block's rows, or squares gone after you come back. |
| AQ4 | Open `unplaced-counted.parquet` and wait until the map is still. Read the status bar. | **Watch:** it begins "Filling has finished for this view." and ends "3 rows could not be read and are not drawn." **The finding:** it says that all features are shown, at any moment after the open. |
| AQ5 | Type `id <> 12000 AND id <> 12001` in the Filter section and press Apply. Wait until the map is still. | **Watch:** the status bar ends "1 row could not be read and is not drawn." **The finding:** it still says 3, or shows no count. |

## Result log

Fill in after running Part AQ. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AQ1 (the status bar, verbatim):**
- **AQ2:**
- **AQ3:**
- **AQ4 (the status bar, verbatim):**
- **AQ5 (the status bar, verbatim):**

## Part AR — the question at an open during an export, at its place (turn 1)

This Part is the Operator gate of `governance/forms/frontends/AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md` (section 9, turn 1), with a blank result log. It is run on Windows, and is owed on macOS too.

| # | Step | Expected outcome |
|---|---|---|
| AR1 | Open a file large enough that its export still runs after the picker is answered (Part H's `parcels-5gb.parquet`). Start an export of the **Whole dataset**. Click **Open GeoParquet…** and pick a file with a **double click**. While the picker stands, click once on the map; then do the row again and click once on the empty part of the Layers panel instead. | **Watch:** the question stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered. **Write:** whether the window could be used while the picker stood. |

**Result log** — date run, run by, build commit, last amendment read, **AR1 (verbatim):**

## Part AS — the question before an open over changes (turn 2)

This Part is the Operator gate of `governance/forms/frontends/AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md` (section 9, turn 2), with a blank result log. It is run on Windows, and is owed on macOS too.

| # | Step | Expected outcome |
|---|---|---|
| AS1 | Open `filter-zoned.parquet` and apply `zone = 'residential'` in the Filter section. Click **Open GeoParquet…** and pick `100k-happy-path.parquet` with a **double click**. While the picker stands, click once on the map; then do the row again and click once on the empty part of the Layers panel instead. | **Watch:** the question about changes stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered. **Write:** whether the window could be used while the picker stood. |

**Result log** — date run, run by, build commit, last amendment read, **AS1 (verbatim):**

## Part AT — the status bar's complete sentence when the map moves (a-complete-sentence-does-not-outlive-a-camera-change)

This Part is the human's sight of section 9 of `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md`, with a blank result log. It is run on Windows, and is owed on macOS too.

| # | Step | Expected outcome |
|---|---|---|
| AT1 | Open `100k-happy-path.parquet` and wait until the status bar reads "Showing all features in view." Drag the map downwards, onto parcels the window has not shown, without a pause, for about half the height of the map, then let go. When the map is still, zoom in one notch. | **Watch:** the sentence and its plain look go while the map is still moving, once the view reaches new ground, and the sentence is back once the new ground is drawn. At the zoom in it stays. **Write:** whether it is good that nothing stands for the sentence in that moment and the items beside it move to the left, or words are wanted. **The finding:** the sentence stands while the map still moves over new ground that is empty. |

**Result log** — date run, run by, build commit, **AT1 (verbatim):**

## Part AU — a saved project over a newer data file: the line, the button and what a save keeps (a-save-over-a-changed-file-leaves-the-time-stamp-out)

This Part is the Operator row of `governance/forms/kernel/A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT-FULL-PREREGISTRATION.md`, section 10, with a blank result log. It is run on Windows and owed on macOS too. **Before AU1:** someone other than you makes two folders, each with a project saved with a filter and a Colour by, and then puts a newer data file in place of the one it was saved over: in one folder an honest update, in the other an edition whose numbers or codes were given out anew. You are not told which is which.

| # | Step | Expected outcome |
|---|---|---|
| AU1 | Open project on the first folder. If a Recover offer stands beside the line, answer it first. Before you press anything, write down what you look at to decide whether the filter and the colours still mean what you meant, and look at it. If they do, press the button under the new line, after scrolling the strip or Problems if it is out of sight; if not, change or clear them. Save. | **Watch:** the new line and its button stand with the line about the data, and the map is neither panned nor zoomed by the press; when the new line goes, the strip gets shorter and the map's picture can shift up a little. After the answer the new line goes and the line about the data stays. **The finding:** the new line stays with no other line saying why. |
| AU2 | The same on the second folder. | As AU1. |
| AU3 | Open another file, then each of the two projects again. | **Watch:** no line about the data. **The finding:** it comes again although you answered, saved, and the data file did not change since. |

## Result log

Fill in after running Part AU. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **AU1 (what you looked at before pressing, and what you did):**
- **AU2 (the same):**
- **AU3:**
- **Which folder held the renumbered edition, as you judge it (before you are told):**

## Part AV — a click that finds nothing while the view fills (a-click-that-finds-nothing-while-the-view-is-still-filling)

This Part is row AV1 of section 6 of `governance/forms/frontends/A-CLICK-THAT-FINDS-NOTHING-WHILE-THE-VIEW-FILLS-FULL-PREREGISTRATION.md`, with a blank result log. It is run on Windows, and is owed on macOS too.

| # | Step | Expected outcome |
|---|---|---|
| AV1 | Open `100k-happy-path.parquet` and zoom in until the readout under the pointer names a parcel. With Navigate, click a parcel. Drag the map downwards again and again without waiting, until it shows ground where no parcel is drawn yet, and click there at once. | **Watch:** the Feature tab keeps the parcel and says that the map may not have shown everything. If it says "no feature there", that ground had loaded first: click a parcel and try further on. Wait for "Showing all features in view." and click an empty place: the parcel goes. |

**Result log** — date run, run by, build commit, **AV1 (verbatim):**
