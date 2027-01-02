# E2E harness

Drives the shell's own dev-mode WebView2 with `playwright-core` over the Chrome DevTools Protocol (CDP) -- not a
Playwright-managed browser, no browser download. `lib.mjs` attaches to (or launches) the real `tauri dev` app;
`debug-session.mjs` admits a fixture through the real admission path and reads the rendered frame's pixels back.

## Security posture

The shipped build never opens the WebView2 remote-debugging port and carries no e2e hook. Two builds this repository makes do, by design, and neither is shipped: the e2e launch, where `attachOrLaunch` writes a Tauri config overlay at `e2e/out/tauri.e2e.conf.json` (gitignored) setting the window's `additionalBrowserArgs` to wry's own defaults plus `--remote-debugging-port=<port>` and runs `tauri dev --config <that path>`, regenerated per launch; and the measure build (`build:measure`, a release build with the `measure-build` feature), in which `src-tauri/src/lib.rs` opens the port with a checked-in default and `isInstrumentedBuild.ts` keeps the in-page hooks (`src/e2e-test-surface.ts`) in when `VITE_MEASURE_BUILD` is set, App.tsx's among them; the registrations gated on `import.meta.env.DEV` alone, in WorkingCanvas.tsx and PublishPanel.tsx, are out of it. The plain build has no default feature, references no debugging port and compiles the hooks out; `check:dist-clean`, run in CI after `npm run build`, greps the built dist/ for a fixed list of residency-instrument and e2e-hook identifiers, none of them for the debugging port: a hit fails the job, and a miss is a check, not a proof; the release artifact's own job runs no dist check. `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` is not used: wry always sets `additionalBrowserArgs` itself, so WebView2 ignores that variable (verified live against `msedgewebview2.exe`; root cause in `wry-0.55.1/src/webview2/mod.rs`), and setting `additionalBrowserArgs` replaces wry's defaults rather than appending (`spikes/adr-003-crs-rendering/README.md`'s "Remote debugging" note), so the overlay repeats them verbatim.

## Running it

```
npm run e2e:debug [-- <fixturePath>]
```

Defaults to `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\100k-happy-path.parquet` (regenerate: `cargo test
-p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture`). Attaches to an already-running
instance on CDP port 9223 (`SPATIAL_E2E_CDP_PORT` overrides) only when the command sets `SPATIAL_E2E_OWN_STORE=1` -- including one an operator launched by
hand the same way (`tauri dev --config e2e/out/tauri.e2e.conf.json`) -- and without it stops with a line that names the word; else it generates the overlay and launches
`tauri dev` itself, on a scratch store ("The store of a launched app"). Prints a summary and writes the full report to `e2e/out/debug-session-<epochms>.json`. Exit 0
means the run completed, not that anything rendered -- this is an instrument, read the report. A run this script
launches is left running afterward; a later run attaches to it only with that word; a run it merely attached to was never its to stop.

## Evidence class

Findings from this harness are **E2E-verified** -- driven through real IPC and a real render loop, but via an
in-page hook that bypasses the native file dialog. That is a distinct, weaker claim than **operator-verified**
(`MANUAL-WALKTHROUGH.md`): the native dialog and look-and-feel judgment calls stay operator-verified, since no CDP
driver reaches WebView2's own dialog chrome.

## Regression suite

```
npm run e2e:regression
```

`e2e/regression.mjs` encodes `MANUAL-WALKTHROUGH.md`'s automatable steps as assertions -- same
harness, same **E2E-verified** evidence class, not a replacement for the operator-verified
walkthrough (its own coverage table maps exactly which step each covers). Prints a per-step
PASS/FAIL table (`NET'` informational only); exit is non-zero iff any step FAILed; leaves the app
running afterward, same as `e2e:debug`.

**Historical note (stale as of the action-console cut, corrected here):** this section once read
"Currently RED on `A5'`-`A9'`: a queued shell defect trips a spurious ceiling refusal early in
every run (`DECISIONS-PENDING.md` entry 0)." That entry resolved 2026-08-13 (`DECISIONS-PENDING.md`'s
own Resolved section) and `A5'`-`A8'` have been green in every run since -- only `A9'` went red
later, for an unrelated reason (candidate-selection during hover-pick, its own saga below, entries
20/21 and P8-P11). Read a fresh run's own output, not this file, for current status.

**RELEASE-0.1 item 7 (2026-09-07, MUST-FIX 1, reviewer gate):** this suite now runs on the SHIPPED
DEFAULT residency arm (candidate), unpinned -- `OVERCEIL'`/`REOPEN'` (rider 1's baseline-arm-only
ceiling-refusal acceptance test) moved to their own script, `e2e/refusal-contract-baseline.mjs`
(below), because `.canvas-refusal` is structurally unreachable from candidate-arm ingest and the
whole-suite baseline pin an earlier version of this piece added here over-applied the human's
ruling. See that section's own text for why a separate PROCESS, not an in-suite pin.

## Refusal-contract baseline spec (RELEASE-0.1 item 7, 2026-09-07)

```
npm run e2e:refusal-contract-baseline
```

`e2e/refusal-contract-baseline.mjs` -- carries `OVERCEIL'`/`REOPEN'` (moved from `regression.mjs`) and
`SLOW'`/`CANCEL'` (moved from `filter-panel.mjs`): every step whose own assertion is a baseline-arm-only
mechanic (the `.canvas-refusal` ceiling-refusal banner, or a declared precondition asserting it),
unreachable under the shipped candidate default. Launched as its OWN process, separate from
`regression.mjs` and `filter-panel.mjs` -- the same choice `residency-harness.mjs`'s own S4 doc comment
records elsewhere in this suite (a `page.reload()` mid-script to force a close-without-reopen has "no
precedent anywhere in this harness suite" and was judged riskier than a fresh launch). The residency arm
is pinned to `"baseline"` ONCE, before the first `openPath` this process ever issues -- on a fresh
launch no dataset has ever opened yet, so the pin cannot be refused there; on an ATTACH to an app a
prior run left with a dataset open it CAN be refused (the arm/`datasetOpen` state lives in the app
process, not this script's own -- `residencyArm.ts`'s own "refused while a dataset is open"
contract), and that refusal fails the run loudly (a thrown error, non-zero exit) rather than silently
proceeding under the wrong arm (post-PASS sweep, 2026-09-08: "guaranteed" corrected to this truthful,
fail-loud statement). A `getResidencyArm()` readback is asserted afterward too, never trusting
`setResidencyArm`'s own `{ok:true}` alone. Same **E2E-verified** evidence class; same
watchdog/deadline discipline; leaves the app running afterward.

## Filter spec (sql-filter cut, P5)

```
npm run e2e:filter
```

`e2e/filter.mjs` -- a sibling to `regression.mjs`, not folded into it, so a real filter defect is
never entangled with the unrelated `A5'`-`A9'` flakiness noted above. Opens
`target/fixtures/manual-walkthrough/filter-zoned.parquet` (regenerate: `cargo test -p spatial-kernel
--test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`), then
drives `window.__SPATIAL_E2E__.queryWithFilter` (registered only once a dataset is admitted, mirrors
`capturePixels`) -- the same `ViewportStreamManager.requestViewport` seam a future filter panel would
call, per NEXT-CUT.md P5. `FILTER'` asserts a valid predicate (`zone = 'residential'`) renders
measurably fewer non-background pixels than the unfiltered load, over the same fixed camera viewport,
without going blank. `REFUSED'` asserts an invalid predicate (an unknown column) surfaces a typed
`skp.filter_*` code/message with no crash or hang. Same **E2E-verified** evidence class as
`regression.mjs`; same watchdog/deadline discipline; leaves the app running afterward.

## Filter panel spec (filter-panel cut, P5)

```
npm run e2e:filter-panel
```

`e2e/filter-panel.mjs` -- a further sibling, this one driving the actual rendered `.filter-panel` DOM
(`input.filter-predicate`, `button.filter-apply`, `button.filter-clear`, `button.filter-cancel`,
`.filter-refusal`, `.scan-liveness`, `.scan-incomplete`) rather than the `queryWithFilter` hook
`filter.mjs` uses -- P3/P4 of the filter-panel cut built the panel `filter.mjs` predates. `PANEL'`
types `zone = 'residential'` into the input and clicks Apply, reusing `filter.mjs`'s own 60%-margin
pixel-fraction check. `PANELREFUSE'` types an unknown column, asserts `.filter-refusal` shows
`skp.filter_unknown_column` verbatim, and that the canvas still shows the PREVIOUS filtered view (the
typo-blanks-canvas recovery re-issue). `CLEAR'` asserts the unfiltered fraction is restored. `FIND'`
(the operator's exact Part E, E5 scenario) applies the same late-matching predicate via the real
panel DOM, lets the scan run to completion (unlike the cancelled step below), and asserts the camera
lands on the matching features. Same **E2E-verified** evidence class; same watchdog/deadline
discipline; leaves the app running afterward. This file now runs on the SHIPPED DEFAULT residency
arm (candidate), unpinned (RELEASE-0.1 item 7, MUST-FIX 1) -- none of its own steps assert anything
arm-conditional.

**`SLOW'`/`CANCEL'` moved out (RELEASE-0.1 item 7, MUST-FIX 1, 2026-09-07)**, to
`e2e/refusal-contract-baseline.mjs` (above): ADR-021's own acceptance condition, asserted literally --
opens a new ~4,000,000-feature fixture (regenerate: `cargo test -p spatial-kernel --test
manual_walkthrough_fixtures generate_the_slow_filter_fixture -- --ignored --nocapture` -- see that
generator's own doc comment for why it is sized the way it is), asserts the OVERCEIL' pattern openly
first (this fixture's declared precondition: it overflows `MAX_RESIDENT_VERTICES` on its own
unfiltered first look -- a baseline-arm-only mechanic, the reason this step moved), then applies a
late-matching predicate (`id > <features - 100>`) and asserts `button.filter-cancel` +
`.scan-liveness` are BOTH present while GENUINELY ZERO `[render-trace] batch` lines exist yet for the
issued stream handle, then clicks Cancel and asserts `.scan-incomplete` appears with no further batch
lines for that handle over a settle window. That step applies its predicate via
`window.__SPATIAL_E2E__.queryWithFilter` rather than the DOM input/Apply pair -- disclosed in its own
doc comment now -- because obtaining the issued stream handle needs a return value a DOM click cannot
give; `queryWithFilter` reaches the identical `applyFilter` seam the real Apply button calls, so the
resulting DOM state is exactly what a real Apply click would produce. No timing assertion anywhere in
this step (ADR-018).

## Style spec (style-panel cut, P6)

```
npm run e2e:style
```

`e2e/style.mjs` -- a further sibling, driving the real rendered `.style-panel` DOM (`input.style-
fill-color`, `input.style-fill-opacity`, `input.style-outline-color`, `input.style-outline-width`,
`button.style-reset`, `pre.style-document`) rather than any hook. `STYLE'` sets fill colour + opacity
1.0 through the real inputs (plain `page.fill()` -- verified empirically to fire React's `onChange`
correctly for both `type="color"` and `type="range"` on this app's installed playwright-core@1.62.1 +
React 18.3.1, per this script's own top comment; a native-setter-bypass fallback was tested and
confirmed to also work but is not needed) and asserts `capturePixels`' dominant non-background
`topColors` bin is an EXACT match for the set colour -- opacity 1.0 means no blending, the one case
this suite claims bit-for-bit. `OPACITY'` lowers opacity to 0.4 and asserts only that the dominant bin
CHANGED (never a literal -- the buffer blends over transparent black). `OUTLINE'` sets a distinctive
outline colour/width and asserts that exact colour family appears in `topColors`, then sets width back
to 0 and asserts it disappears. `DOC'` parses `pre.style-document`'s own `textContent` and asserts it
matches the current controls field for field. `RESET'` clicks `button.style-reset` and asserts the
document returns to `DEFAULT_STYLE_STATE` exactly and pixels return to `STYLE''s` own baseline colour
family (a small per-channel tolerance, not bit-for-bit -- only the opacity-1.0 case is claimed exact).
Every `capturePixels` call in this suite happens with the panel EXPANDED, once, and never collapsed
again (reviewer gate, style-panel cut P7 fixes, S4) -- `StylePanel` now renders BELOW
`.canvas-container` (`App.tsx`), so `.canvas-container`'s own top/height no longer depend on whether
the panel is collapsed or expanded (CUT-STATE.md's own re-measurement); the collapse-before-capture
dance this suite originally needed, from when the panel sat above the canvas and expanding pushed it
toward and past the 200px floor, is gone. Expanding still narrows `.canvas-container` by ~15px
(`.app-main`'s own vertical scrollbar appearing once the expanded panel's content exceeds the 800px
viewport), so this suite expands exactly once, before its first capture, and stays expanded for every
later one -- comparable widths throughout, never a collapsed-vs-expanded mismatch within one run. Same
**E2E-verified** evidence class; same watchdog/deadline discipline; leaves the app running afterward.

## Publish spec (publish cut, P4)

```
npm run e2e:publish
```

`e2e/publish.mjs` -- a further sibling, driving `window.__SPATIAL_E2E__.publishSummary` (the page's own read-only
summary) and `window.__SPATIAL_E2E__.publishExportWithDestination` (a **dev-only test seam**,
`commands.rs::binding_publish_export_e2e_destination`, `#[cfg(debug_assertions)]`, compiled out of a release build).
The export is one click: the Save picker opens, and accepting it is the approval (no dialog, no typed phrase, no
waiting attempt). The picker's own native OS dialog has no CDP-reachable automation path at all, so reaching anything
past it needs this host-side seam: it supplies a destination and the summary's digest and otherwise runs the identical
`publish::export_with_progress` the real command runs, minting the grant host-side from that supplied path exactly as
the real command does (F-5 holds through it) -- **this suite therefore does not exercise the native picker itself, only
the operator's manual walkthrough (MANUAL-WALKTHROUGH.md Part G) does.**

Opens `target/fixtures/manual-walkthrough/filter-zoned.parquet` (regenerate:
`cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture --
--ignored --nocapture`). `APPROVED'` takes the summary and asserts the data reaching JS: `source_content_hash` null
or `sha256:`-prefixed (the summary never pins), `style_hash` present, `row_scope` reading whole-file, `filter_scope`
null, `published_columns` equal to `Columns published: id and the geometry only.` (the shell's style names no attribute
column), and `outcome_summary` (ADR-017's Exposure review, 2026-08-17, condition 1 -- G3) pattern-matching its stable
skeleton (folder/data partition/viewer/manifest, no row or partition count: none is known before the export runs, and it
names no destination, which the picker has not answered yet). It then exports to a fresh `target/e2e-publish-out/...`
destination with the summary's digest, asserts a success whose hashes follow the summary and a manifest `schema` of
exactly two entries, the first `id`, verifies the bundle with the conforming reader (`kernel/examples/verify-bundle.rs`,
ADR-017 §14), and reads back the two `spatial-audit/1` lines for that export (`approval_route` `"shell-picker"`, a
normalized destination, no credential-looking content). `TAKEN'` exports into a folder that already exists and asserts
`name-taken`, no audit line added, and the existing folder's file unchanged. `CHANGED'` takes the summary, changes the
style through the Style tab's own controls, and exports with the kept digest: `summary-changed`, no destination, no
`.staging-*` debris, and an audit pair `refused`/`ApprovalRefused`/`shell-picker`. The old `REFUSED'` (wrong phrase) and
`EXPIRED'` (the pending attempt's TTL) steps are gone with the phrase and the waiting attempt.
`FILTERED'` applies `zone = 'residential'` through `queryWithFilter` (the same seam a real
`FilterPanel` Apply click uses), asserts the summary's `filter_scope` equals `WHOLE_FILE_FILTER_SENTENCE`, read from `publish.rs` at the run's start, under the whole-file
scope with the filter on (the host carries that sentence under the whole file with a filter active), then exports whole-file and asserts the manifest's `operation.filter` says
`{"kind":"whole-file"}` and the bundle's row count is the FULL fixture's 2 000 rows -- both by the
manifest's own claim and by the reader's independent decode -- proving the active filter never
leaked into the published stream (P0's own guarantee, exercised end to end through the real
boundary). **Audit-log determinism**: reads `SPATIAL_IDE_AUDIT_LOG` if the invoking environment set
one, else `spatial-ide\audit\publish.jsonl` under `LOCALAPPDATA` (the user's own store unless the command sets that variable), the file a fresh launch names to the app ("The store of a launched app"); `main()` refuses to proceed if `attachOrLaunch` attached to an already-running instance rather than launching fresh, since only a fresh launch is known to resolve its audit log from this process's environment. Same **E2E-verified** evidence class; longer default
deadline (900s, matching `filter-panel.mjs`'s own heavier-suite precedent -- this suite also builds
and runs a Rust example as a subprocess); leaves the app running afterward.

**Two environment findings from `source-changed.mjs`'s P5 round-2 real-app runs, worth knowing
before the next one.** A worktree's very first `tauri dev` launch can leave the webview connected to
a Vite dev server whose `.vite/deps` optimize cache is still mid-rebuild -- the symptom is a
dynamically-imported module 404, the HMR WebSocket refusing to connect, and every deck.gl
`capturePixels` call throwing on a null `layerManager` that never gets constructed; a kill-and-relaunch
of the app (not the Vite process) cleared it every time it was tried. Separately, reusing ONE running
app instance across two consecutive `source-changed.mjs` route runs leaves the first run's camera and
session-ended state in place for the second (`openPath` on the same path does not remount the canvas),
so each scenario needs its own fresh launch -- observed as a zoom ladder producing zero motion at
every notch on a second run against the same instance, silent otherwise.

**`source-changed.mjs`'s routes, and the change each makes.** Every route opens a copy of the 100k fixture through a directory junction (`e2e/out/source-changed-link`, made once by the layout with Node's `symlinkSync(.., "junction")`, no elevation) that points at copy `a`. It changes the source only by repointing the junction to copy `b`, which holds the same bytes with an mtime 120 s later. Each repoint rewrites the existing junction's mount-point reparse data in place (`FSCTL_SET_REPARSE_POINT`; the junction's name is never deleted, and no Windows document states that the rewrite is atomic, though no probe stat or open through it failed and no run's check reported that the source could not be re-read) from one Windows PowerShell 5.1 child that the driver spawns once after the layout and that compiles a small P/Invoke class with Add-Type; the driver sends it a target per line and awaits its one-line answer. Windows PowerShell 5.1 and Add-Type are therefore a runtime requirement of this driver; nothing is elevated and no other link type is used. The advisory source watcher cannot see that change (KNOWN-LIMITATIONS item 26), so only a query's pre-check or a stream's post-check can find it.

- The default route repoints while the app is idle (S3). S4's query is then refused by the pre-check, and the session log's `tile-stream-mint-refused` line carrying `engine.source_changed` is asserted.
- `SPATIAL_E2E_SOURCE_CHANGED_ROUTE=post` lets a tile's mint succeed against `a` and repoints on the first new `stream-issued` line, so the post-check can find the change when that tile's stream drains. Its S5d needs a session-ended line since its baseline and reads each `tile-stream-mint-refused` line by its code and detail (`e2e/s5dVerdict.mjs`): with none it passes; when at least one is a sibling tile's own pre-check finding (`engine.source_changed` with its descriptor detail) and none has another code or the could-not-re-read detail, it reads INCONCLUSIVE, never a pass (exit code 3, unless a step failed or the suite's deadline passed); otherwise a refusal fails it. It does not read which kernel route ended the session: that evidence is the count in the kernel's stderr line, in the custodian's run records.
- `SPATIAL_E2E_SOURCE_CHANGED_ROUTE=reopen` runs the default route through S5c, then reopens through the junction. R4 repoints the junction back to `a`: the session must stay up while the app idles, and the next query's pre-check line must follow.

## Action console spec (action-console cut, P5)

```
npm run e2e:console
```

`e2e/console.mjs` -- a further sibling, proving NEXT-CUT.md's display-truth claim ("the console
composes no command text") **at the UI seam**: every assertion reads the real rendered
`.console-panel` DOM (`.console-entry-class-a/-b/-c`, `.console-request-text`, `.console-refusal`,
`.console-group-header`, …), never the `consoleRecorder` module directly -- this file imports
nothing from `src/console/`. Opens `filter-zoned.parquet` exactly once (NEXT-CUT.md's
"one-click-two-commands" truth is about ONE `openPath` call). `HEADER'` expands the drawer and
asserts `.console-standing-header` carries all three required phrases, then collapses and asserts
the header (and `.console-entries`) is absent from the DOM entirely (I9). `ECHO'` asserts the
`open_dataset` entry's request parses to exactly `{skp, path, cancel_key, crs_assertion, identity}`
with the last two explicit `null`, and that the entry's OWN label version equals the entry's OWN
parsed `skp` field (self-consistent, no hard-coded version anywhere in this suite). `TWOCMD'`
re-reads that SAME open to assert `describe` also appears, parsing to exactly `{skp, dataset}`.
`HEXLIM'` drives a real pan and asserts the resulting `viewport_query` entry's request carries exactly the
`skp/0.23` key set (`skp, dataset, bbox, bbox_crs, filter, limit, columns, unplaced_rows`; the values of `columns` and
`unplaced_rows` are not asserted), its bbox members are
16-lowercase-hex strings surviving quoted verbatim in the raw text (I5), and `limit` is
digits-or-null. `REFUSAL'` drives an invalid predicate through `queryWithFilter`, polls (a declared
5 s bound, every 100 ms) for the refused entry with its refusal block, which reaches the DOM after the
hook returns on the shipped candidate arm, and asserts
`.console-outcome` reads "refused" with `.console-refusal` showing the SAME typed code/message the
call's own returned outcome carries. The suite pins no arm: it reads the arm back and stops unless it
is the shipped `candidate`. `CLASSB'` drives `publishExportWithDestination` (the dev-only
seam) and asserts the resulting class-B entry names `binding_publish_export_e2e_destination` with
no copy button, no `{` anywhere in its row, a citation containing "not callable", and the
destination path string absent from the WHOLE `.console-panel` DOM (ADR-024's fence, proven at the
UI). `CLASSC'` sets the fill colour through the real `.style-fill-color` input. It polls, within the same
declared bound, for a new class-A `record_step` row for that `style.set` edit at `ok`, and asserts that
no class-C entry with an owner containing `ADR-022` remains. `GROUP'` makes three fill-colour edits and
polls (the same declared bound) for their class-A `record_step` rows (`style.set`), never by counting
every new `.console-group-header`. It then asserts the grouping rule inside their window (the rows from
the first to the last, with every item that holds them or lies between): each group's header reads `×N`
for its N >= 2 rows of one key; no two adjacent items share a key (a run of consecutive identical
entries forms one item, and a session-log line between the rows ends the run and passes); some group
shows 2+ rows inside the window, else it fails as `GROUP': grouping not exercised` (round 71); each
class-A row there parses on its own, never a merged/synthetic one (I8); and the label's total may grow
by at most one ring's 128, or else each kind's drops since the baseline must be at most the baseline's held count less 128, so none of its own rows can have been evicted. It reports the window's
items. After the group is found, one click on its header must write exactly one entry: the class-C row
for `console.toggleGroupExpanded`, its owner naming docs/03 and its statement containing
`no API equivalent`. `COPYTRUNC'`
drives a NEAR-CAP (exactly `MAX_CRS_DEFINITION_BYTES` = 65 536 bytes) `crsAssertion.definitionJson`
-- built from the REAL pinned catalog definition padded with low-quote-density filler, so the
double-JSON-encoding a naive arithmetic check would miss (the field is a STRING holding already-
serialized JSON text, so its own `"` characters double to `\"` under the OUTER request's
`JSON.stringify`) cannot silently invalidate the result -- and confirms EMPIRICALLY, not just by
arithmetic, that the largest `definition_json` any real, UI-reachable request could ever carry (the
real `CrsAssertionForm` disables Submit past this same 65 536-byte bound, per
`admission-remediation.mjs`'s OVERBOUND' step) renders UNTRUNCATED, well under
`MAX_ENTRY_RENDER_BYTES` = 80 000; recorded `NOT-REACHABLE` with the measured byte margin, not
skipped. `UNCLASS'` asserts `.console-entry-unclassified` count is 0 across the whole run, every
group expanded first. `REGRESS'` spawns `npm run e2e:regression` and `npm run e2e:admission` from
THIS process -- both attach to the already-launched app rather than relaunching, so this is
genuinely the same fresh session, not three separate app instances -- and requires both exit 0.
Same **E2E-verified** evidence class; longer default deadline (2400s, since `REGRESS'` alone can
spend up to ~25 minutes across its two sub-suites' own worst-case deadlines); leaves the app running
afterward.

**EXPECTED-FAIL, `REGRESS'` (action-console cut, P5b diagnosis, 2026-08-18):** `e2e:regression`'s own
`A9'` (canvas hover-pick) currently fails deterministically -- same buffer candidates, same CSS
coordinates, same non-background sample colour (`12,23,43,45`) across repeated fresh runs -- so
`REGRESS'` fails too via its own `e2e:regression` sub-invocation, expected until that separate defect
is fixed. **Diagnosed NOT to be this drawer's own layout**: the isolation experiment (the identical
A1'-A8' sequence, then `.console-panel { display: none }` injected via CDP immediately before A9's
own hover sequence, re-run against the SAME session/camera/dataset state) still misses with the same
signature -- `.working-canvas`'s `getBoundingClientRect()` and the GL drawing buffer's own
`width`/`height` agree with each other in BOTH the shown (1265x200) and hidden (1280x212.25) states,
the canvas stays fully inside the 800px viewport with `.app-main`'s `scrollTop` at 0 in both (no
scroll-driven miss), and hiding the drawer removes it from `.app-main`'s flex flow entirely yet the
hover still lands nowhere. The cause is elsewhere (deck.gl pick-layer vs fill-rendering divergence,
per `regression.mjs`'s own `stepA9` comment on this failure shape) -- not re-diagnosed further here;
see the action-console P5b piece's own state file/report for the full evidence.

**P5c (2026-08-18), two bounded fixes attempted, STOPPED per custodian rule 7 -- still
EXPECTED-FAIL, unchanged.** Fix 1 (`.app-rail-top`/`.app-rail-bottom`, `styles.css`/`App.tsx`):
`.app-main` no longer grows its own scrollbar at all -- mechanically verified against a live
session at the 1280x800 reference, `.app-main` `scrollHeight === clientHeight` (762 === 762) and
`.working-canvas` `getBoundingClientRect().width === 1280` (never 1265). Fix 2 (`regression.mjs`'s
own `verifyInteriorCandidate`): `stepA9` now requires a candidate's 5x5 pixel neighbourhood to be
entirely non-background AND the frame's own densest non-background `topColors` bin to clear a
150/255 alpha floor (picked from `DEFAULT_STYLE_STATE.fillOpacity` = 180/255, the actual interior
alpha this suite renders at) before preferring it, falling back to the old heuristic with a loud
`console.error` when no candidate qualifies. **With BOTH fixes live, `A9'` still fails
deterministically, byte-identical across two fresh runs** -- same `12,23,43,45` recapture colour,
and NONE of the 3 candidates now interior-verify at all (10/25, 13/25, 16/25 of each candidate's own
5x5 neighbourhood touch background) even with the canvas confirmed full-width. This independently
reproduces P5b's own isolation-experiment conclusion from a different angle: the miss is not a
layout/width artifact and does not correlate with proximity to a rendered edge either -- something
about deck.gl's own pick buffer at this camera state does not agree with the fill buffer at ANY of
the candidate points tried. Per this piece's own scope, no further attempt was made (WorkingCanvas.tsx
and the deck.gl layer/pick configuration are out of scope for an e2e-only piece); the defect now
escalates per custodian rule 7. Both fixes are otherwise real, independently-verified corrections
(the layout one in particular is unconditionally worth keeping) -- both committed (`720b6a1`,
`2e345d4`); see that piece's own final report for the full run transcripts.

**Entry 20 (2026-08-19), bounded third attempt, escalated again:** rule 7's precedent (two failed
attempts stop, a third needs the human's word) held `A9'` for the human; authorized option (a) --
a bounded, test-side-only third attempt, `stepA9` zooming in a FIXED `[3, 2]`-notch budget before
hovering, interior-verification kept unchanged. Committed as `54526d5` (the step red and loud by
design, an evidence instrument, not a claimed fix). Ran same day: escalation trigger hit --
**zero interior-verified candidates at both +3 and +5 cumulative notches**, several candidates
sitting at buffer row `y=0` (the 200px-tall frame's own top edge -- features look CLIPPED at the
canvas boundary, not merely small). Queued as entry 21: authorize one instrumented
render-diagnosis session (the entry-0 pattern) -- diagnose only, any fix through the normal gates
after.

**Entry 21 (2026-08-19), P9 instrumented session -- DECISIVE diagnosis, none of the named
mechanisms confirmed except a new one:** the human authorized the session ("start it"); it ran
against A9's exact post-A1'-A8' camera state, capturing view-state, fit-anchor, layer draw params,
and full-frame read-backs at several camera states. Findings: content is **not** clipped (rows
20-179 of the buffer are populated pre-zoom, ruling out the entry-21-named "features clipped at
the canvas boundary" reading of entry 20's own evidence); the fill layer is **healthy** (two
independent baselines each showed 22,000+ px sitting at the EXACT configured fill alpha, 180/255 --
this suite's own `ALPHA_INTERIOR_THRESHOLD` = 150 sits comfortably below that); that alpha-180
population is strongly **zoom-dependent** -- A9's own starting camera (post-A7' "Zoom to layer",
a whole-dataset fit of the fixture's 100,000 features onto a 1280x200 canvas) sits roughly **11.6x**
further out than the zoom level P9's baselines showed as interior-rich. **The one-line diagnosis:
feature-scale-vs-canvas-scale at the whole-dataset-fit zoom** -- at that scale, individual features
are near-sub-pixel, so no 5x5 interior patch (`INTERIOR_PATCH_RADIUS`) can exist for ANY feature,
regardless of which pixel a heuristic picks; entry 20's own fixed 2-4-notch budget was simply far
too small for a camera this far out, not itself evidence of a render defect. No product trace line
was needed to reach this; the product-UX question this raises (hover-pick at whole-dataset zoom
with individually sub-pixel features) is a real one, but is **not this suite's to own or fix** --
see the NOTE at the end of this section.

**P10 (2026-08-19), the fix authorized by entries 20/21 together -- bounded evidence-driven zoom
search, interior-verification retained verbatim:** `stepA9`'s fixed `[3, 2]`-notch budget (entry
20) is gone; the current `stepA9` instead searches for the zoom the interior check itself needs,
one wheel-in notch at a time (`doWheel`, canvas centre, unchanged), up to `MAX_ZOOM_NOTCHES` = 15,
re-capturing and re-running the UNCHANGED `verifyInteriorCandidate` (interior 5x5 + alpha >= 150,
untouched by this fix) after every single notch, settling between notches, stopping at the first
notch that yields a verified candidate. **Empirical result, run twice, fresh sessions, byte-
identical per-notch evidence both times: still RED -- but with a signature DIFFERENT from entry
20's, and one that CONTRADICTS P9's own diagnosis rather than confirming it.** The frame's
frame-wide non-background pixel count does not climb monotonically toward an interior-rich state
as the search zooms in: it rises for the first two notches (peaking at 90,250 of the buffer's
256,000 px, notch 2 of 15), then falls -- 63,400 / 44,433 / 27,707 / 7,557 px at notches 3-6 --
reaching **exactly 0 non-background pixels at notch 7 and staying there through notch 15**. Every
candidate through notch 6 sits at buffer row `y=0` -- the same top-edge row entry 20's own evidence
named -- so its own neighbourhood is edge-clipped to 15 pixels (3 of the full 5x5 patch's 5 rows),
of which 1-8 touch background each time; none ever reaches full interior coverage at any notch
tried. Since P9's own diagnosis predicts a camera only ~11.6x out needs a search well inside a 15-notch budget at
this `doWheel` magnitude, a full-budget miss is new evidence, not a confirmation -- surfaced here
per this piece's own instruction, not absorbed. A plausible mechanism, named but **not diagnosed
further here** (out of this test-side-only piece's own scope; `WorkingCanvas.tsx` and the deck.gl
camera/pick configuration are untouched): the zoom search anchors every notch on the CANVAS
CENTRE, not on the data's own densest region: the rise-then-fall-to-zero curve above is consistent
with the canvas-centre world point, at this exact post-A1'-A8' camera state, sitting nearer a gap
or edge of the dataset's density than its interior, so zooming in around it walks the visible frame
away from data rather than into more of it. **`A9'` therefore remains EXPECTED-FAIL** -- entries
20 and 21 are both resolved (their own recommendations were followed exactly, and the fill-layer/
scale diagnosis they produced is not contradicted, only entry 21's implicit "a modest zoom-in
resolves it" corollary is), but the step itself has not gone green; this is a NEW, undiagnosed
result, not a restatement of the entry-20/P5c evidence above. `npm run e2e:console`'s own
`REGRESS'` step (which re-runs `e2e:regression` as a subprocess) fails for the same reason; `npm
run e2e:admission` is unaffected and independently green (11/11).

**P11 (2026-08-19), GREEN -- the custodian's code-verified re-synthesis of the P9+P10 evidence,
fixing candidate SELECTION rather than the zoom search:** P10's own contradiction (a full 15-notch
evidence-driven search finding nothing, despite 90,250 non-background px existing at notch 2) sent
the investigation back to the code rather than another zoom attempt. Reading
`WorkingCanvas.tsx::summarizePixels` directly settled it: every `samplePoint` this suite has ever
used -- per-region AND frame-wide alike -- is documented BY ITS OWN TESTS as "the first
non-background pixel encountered in that region's row-major scan," i.e. structurally the TOP EDGE
of whatever content a region contains, at ANY zoom. `verifyInteriorCandidate` (P5c, unchanged
throughout P8-P11) demands a full 5x5-interior patch; a structurally-top-edge point can only ever
supply one by accident. The **complete three-part mechanism**, all three now consistent with every
prior run's evidence: (1) P9's scale diagnosis holds exactly as stated, at A9's original zoom (only
~3 alpha-180 px exist frame-wide there); (2) at P10's own notch 2-3, genuine interior fill exists
in abundance (90k+ non-background px) but the top-edge-biased `samplePoint` never once offers one
of those interior pixels as a candidate, regardless of notch; (3) the pre-P5c green (before the
interior-hardening verifier existed) worked anyway, through deck.gl's own pick tolerance around an
edge pixel -- never through an actually-sampled interior pixel, which is why hardening the
verifier (P5c) surfaced a defect that had been latent, not newly introduced, since.

**The fix, entirely e2e-side, `WorkingCanvas.tsx` and `verifyInteriorCandidate` both untouched:**
`findInteriorCandidate` (`regression.mjs`) replaces `samplePoint`-based selection with
densest-PATCH bisection over the ALREADY-exposed `capturePixels(regions)` hook -- a coarse 8x5
grid over the whole buffer picks its densest region; that region is subdivided 4x4 and the densest
sub-region kept; repeated once more only if the patch is still bigger than ~12x12px; the FINAL
patch's own CENTER pixel is the candidate, interior by construction whenever the patch's own
non-background fraction is high. The densest grid region's own (still top-edge-biased) `samplePoint`
rides along as a second, fallback candidate -- `verifyInteriorCandidate` decides between the two,
unchanged, so a wrong bisection guess can never silently pass. The zoom search keeps P10's shape
(one notch at a time, re-verifying after each, `MAX_ZOOM_NOTCHES` = 15 unchanged) but now tries
notch 0 -- the CURRENT camera, no zoom at all -- FIRST (P10 never tried pre-zoom), and adds an
early-stop: two consecutive notch-over-notch decreases in frame-wide non-background pixel count
stops the search (P10's own rise-then-fall-to-zero curve is exactly that signature).

**Empirical result, run twice, fresh sessions, byte-identical: GREEN at notch 0/15 both times**,
densest-patch bisection final fraction **100.0%** -- the very first coarse-to-fine bisection at the
UNCHANGED starting camera (no zoom-in needed at all) already lands a fully non-background 5x5
patch. This does not contradict P9's own per-FEATURE scale diagnosis (individually near-sub-pixel
at this zoom, never re-tested or refuted here): a 100%-dense small patch at this zoom is consistent
with a locally dense CLUSTER of many adjacent tiny features whose combined fill covers every pixel
in that patch contiguously, which is exactly what a real hover there would correctly pick -- not
with any single feature suddenly being large enough to fill a 5x5 area on its own. The fix bisects
toward wherever the DATA is densest, not toward a bigger single feature; on this fixture, at this
camera, that was enough on its own, with zero notches spent. `npm run e2e:regression` GREEN 2/2
fresh runs (12/12 steps each); `npm run e2e:console` GREEN 10/10 -- the first time `REGRESS'`
(which re-runs `e2e:regression` AND `e2e:admission` as subprocesses) has ever passed; `npm run
e2e:admission` independently GREEN 11/11. See DECISIONS-PENDING.md entries 20/21 (both RESOLVED,
neither's own diagnosis contradicted by this outcome) for the full authorization trail this fix
completes.

**NOTE, flagged for the architect at the next consult, not a decision made here:** hover-pick UX
at whole-dataset zoom with individually sub-pixel features (P9's own diagnosis, restated above,
never re-tested by P11's own fix -- P11 fixed candidate SELECTION, not the underlying per-feature
scale question) is a real product question, but this suite is not the place to answer it -- it is
owned by ADR-011's tiled render batches / GPU cache lifecycle direction (its own LOD slice, gate
8's territory: pick targets at a scale where individual features cannot resolve to a distinct
screen pixel need a tiling/LOD answer, not a bigger E2E zoom budget or a smarter E2E candidate
picker). This note records the question for that slice's own eventual work, not an attempt to
answer it here -- P11's own green result is an E2E-harness fix, not evidence the product-UX
question is closed.

## Residency measurement harness (viewport-residency cut, P1/P1b)

```
npm run e2e:residency-harness -- [--smoke] [--control] [--wire-identity] [--attest "<text>"] [--cold|--warm] [--arm baseline|candidate] [--tile-size coarse|medium|fine] [--fixture <path>] [--per-stream-trace] [--per-step-watchdog-ms <n>] [--require-pool-poll]
```

`e2e/residency-harness.mjs` -- `RESIDENCY-PREREGISTRATION.md` is this suite's ENTIRE spec (§4b the
camera trace, §6 instruments/quantities, §7 watchdogs, §8 standing rules). **This piece MEASURES, it
does not SCORE** -- no G1-G7 verdict anywhere in this file; every evidence file (`e2e/out/residency-
harness-*.json`, gitignored) is a flat record for a later piece (P2 baseline / P6 tester) to score.

Real synthetic pointer/wheel gestures over `.working-canvas` drive the exact deck.gl controller code
path a real operator's drag/scroll would (two disclosed approximations: zoom's wheel-delta-to-factor
mapping is not empirically calibrated to exactly x2, and pan's screen-to-world mapping assumes
north-is-up in this fixture's stored CRS -- both named in the script's own top comment).

**Modes:** default (instrument-on baseline trial) · `--smoke` (first 3 steps only) · `--control`
(instrument-off, the §6/§8 control cell -- asserts off-ness unconditionally at run start, M10) ·
`--wire-identity` (the render-trace field-sequence identity proxy, below). `--attest`/`--cold`/
`--warm`/`--arm` declare M9's own cell-metadata fields (machine attestation, cache state, baseline vs
candidate); every evidence file also carries `buildCommit` (git rev-parse at run start),
`fixtureSha256` (hashed at start AND end, mismatch recorded), `traceVersion`
(`residencyTrace.mjs`'s own literal), and `buildClass` (a constant: `"vite-dev (tauri dev; DEV-gated
hooks; unminified client)"`, M13).

**`--tile-size coarse|medium|fine`** (viewport-residency cut P7, "the tile-size sweep selector -- the
campaign's last missing wire"): selects one of the three LOCKED grid resolutions
(`tileGridConstants.ts`'s own `TILE_GRID_LEVELS`, Amendment 11) for a candidate-arm run's own
`TileViewportStreamManager`, set pre-open via `__SPATIAL_E2E__.setResidencyTileSizeLevel`. Candidate
arm only -- given without `--arm candidate` it is WARNED loudly and NOT applied (a baseline session
never constructs a tile grid); an unrecognized value is REFUSED loudly (non-zero exit) before any
browser launch. Omitted entirely, a candidate-arm run keeps today's implicit default
(`DEFAULT_TILE_GRID_LEVEL`, currently `"medium"`) unchanged. `evidence.cell.tileSize` records the
ACTUAL level the run established (`evidence.gridFrame.level`, `TileViewportStreamManager.activeLevel`)
-- not merely what was requested -- `null` for the baseline arm or a run whose grid frame never
established.

**`--per-step-watchdog-ms <n>`** (entry-40 empirical producer pass -- paraphrase of
`spikes/entry40-producer-hang-diagnosis/PASS-PREREGISTRATION.md` §2's own "a harness flag to let a
stalled step run far past the watchdog," not a verbatim quote of it): replaces
`settleTimeoutForFixture`'s fixture-scaled default everywhere the per-step settle watchdog is computed
on the **measured camera-trace path only** (`applyStep`'s pre-gesture calm wait, `measureOneStep`'s
own `effectiveTimeoutMs`, and the outer trial watchdog's own `resolvedPerStepBoundMs` input -- all
three now route through `residency-harness.mjs`'s own `effectiveSettleTimeoutMs`, which wraps
`residencyTrace.mjs`'s pure, unit-tested `resolvedPerStepSettleTimeoutMs`), for this run only. The
overall trial watchdog scales with it (`trialWatchdogMsForStepBound`, `residencyTrace.mjs`), so it is
always at least `(step count + 1) * n` and cannot fire before a step given the full `n` allowance does.
**Refused combined with `--wire-identity`** (reviewer S1): that mode's own outer watchdog is a
hard-coded `600_000`ms regardless of any per-step override, so a large override (e.g. this pass's own
one-hour value) could silently outrun it -- `parseCellArgs` throws loudly rather than accept the
combination; `--control` has no such problem and is unaffected. `evidence.cell.perStepWatchdogOverrideMs`
records the raw request (`null` unless given) at the cell's own top level, the same way
`--arm`/`--tile-size`/`--attest` are. Diagnosis-only, not part of the preregistered protocol -- never
use a cell run with this flag for a scored measurement.

**`--require-pool-poll`** (entry-40 empirical producer pass, reviewer M2(b); path source updated by
Amendment 2, below): adds a pre-flight, run once at cell start right after the `open-drain` step and
strictly before any trace step -- waits at least 3000ms past the dataset's own open, then reads the
running process's own session log (via `evidence.cell.sessionLogPath`'s own app-log-dir resolution,
below) and asserts it contains at least one `producer-pool-poll` line. **Refused combined with
`--wire-identity`** (reviewer nit iii): that mode returns before `open-drain` ever runs, so the
pre-flight would silently never execute -- `parseCellArgs` throws loudly rather than accept the
combination, the same way `--per-step-watchdog-ms` + `--wire-identity` is refused above.

If the log was actually READ and genuinely lacks the line, the cell is INVALIDATED with
`evidence.invalidationReason = "pool-poll instrument emitted nothing"`. **Reviewer S-a; reviewer
fix batch MUST-FIX 2 (on ffb688f) corrected the keying:** if the session log's own path could not
be resolved at all (even after a fresh re-read of the app's log directory at pre-flight time -- a
fresh directory listing is only ever more complete by then, an earlier attach-time attempt is never
trusted alone), OR if it resolved but `readFileSync` itself failed (permission denied, deleted
between resolution and read, ...) -- so the log's content was never actually inspected -- the cell
is instead invalidated with the DISTINCT reason `"pool-poll pre-flight could not be evaluated"` --
never the "emitted nothing" reason, which would assert something never actually established. Either
way this happens before any trace step ever runs, rather than burning a full trial on a cell this
pre-flight could not vouch for. Both reasons are selected by one pure, unit-tested function,
`poolPollPreflightInvalidationReason` (`residencyTrace.mjs`), keyed on whether the read itself
succeeded -- never on the path's own truthiness (an earlier version of this selection keyed on the
latter, which let a resolved-but-unreadable path be misreported as "emitted nothing"; MUST-FIX 2
closed that gap) -- so the selection logic itself is directly testable outside a harness or a page.
The pre-flight's own result -- `{ required, ok, reason, invalidationReason,
sessionLogPathAtPreflight, thresholdSeconds, candidates, checkedAt }` -- is recorded at
`evidence.cell.poolPollPreflight` (`null` when the flag was not given). `thresholdSeconds` and
`candidates` (reviewer fix batch SHOULD-FIX 3/7) are the exact launch-tolerance cutoff this run
computed and every `session-<digits>.log`-shaped file actually seen in the app's log directory
(name + mtime, diagnostic only, mtime recorded as evidence rather than dropped -- SHOULD-FIX 7's own
resolved choice -- never itself consulted by selection), so a false invalidation is diagnosable
straight from the evidence file, without another run; `candidates` is `null` iff the directory
itself was never successfully listed. Ordinary harness runs are entirely unaffected without this
flag; the entry-40 run itself passes it.

**`evidence.cell.sessionLogPath`/`sessionLogPathSource`/`sessionLogPathReason`** (reviewer M2(a);
PRIMARY source changed by **entry-40 pass, PASS-PREREGISTRATION.md Amendment 2**, paraphrased here,
not quoted -- `spikes/entry40-producer-hang-diagnosis/PASS-PREREGISTRATION.md` is outside this
suite's own citation-integrity scan): the running shell process's own session-log path is now
resolved PRIMARILY from **the app's own log directory** --
`%LOCALAPPDATA%\dev.spatialide.shell\logs` (Tauri's own `app_log_dir()`, called in `lib.rs`'s `setup()`; the
identifier is `src-tauri/tauri.conf.json`'s own `"identifier"` field, verified there as
`"dev.spatialide.shell"`) -- listed with `fs.readdirSync`/`fs.statSync` and narrowed, by
`residencyTrace.mjs`'s pure `newestSessionLogSinceLaunch`, to the newest `session-<epoch>.log`
whose embedded epoch is at or after `sessionLogThresholdSeconds(launchEpochMs)` (5s tolerance,
`residencyTrace.mjs`). `sessionLogPath` is `null`, with `sessionLogPathReason` stating why, if that
resolution failed (`LOCALAPPDATA` unset, the directory unlistable, or no qualifying file present);
`sessionLogPathSource` is `"app-log-dir"` when resolved, `null` otherwise. The field's own declared
type is `"app-log-dir" | "app.log" | null`, but this driver never assigns `"app.log"` -- the app-log
parse is kept strictly as the cross-check below, never promoted to the source even when the primary
resolution fails.

**Reviewer fix batch SHOULD-FIX 4 (on ffb688f): `sessionLogPath`/`sessionLogPathSource`/
`sessionLogPathReason` are PROMOTABLE, not frozen at the attach-time snapshot.** If the attach-time
resolution came back `null`, the `--require-pool-poll` pre-flight's own retry (below) may resolve a
path the attach-time read missed (the session log may simply not have existed yet at that early
point) -- when it does, that fresher resolution is promoted straight into these three top-level
cell fields, since the whole point of recording a "resolved path" is to report the best one this run
actually found. The ORIGINAL attach-time snapshot is never lost: it stays available, unchanged, at
`evidence.cell.sessionLogPathAtAttach`/`sessionLogPathAtAttachSource`/`sessionLogPathAtAttachReason`.
A retry that ALSO fails leaves the top-level fields exactly as they were.

**Why not the app-log file (`e2e/out/app.log`/`measure-app.log`) as the primary source.** A real
2026-09-07 run's own pre-flight invalidated a cell whose instrument had genuinely emitted 71
`producer-pool-poll` lines: the app-log-file resolution (`lastSessionLogPathFromAppLog`, reading
`lib.rs`'s own `[spatial-ide-shell] session log: <path>` stderr line back out of that file) returned
a session-log path from a month-old prior launch, because the current launch's own stderr was never
appended to `app.log` at all. `lib.mjs`'s own doc comment on `attachOrLaunch`'s spawn states the
design intent for that raw-fd redirect in these words (quoted verbatim): *"app.log keeps receiving
output for as long as the app runs, and the parent can exit (natural or forced) without any risk of
severing the app's own stdout/stderr"* -- but the detached, `shell: true` spawn this repository uses
did not honor that intent for this launch's own stderr on this platform, empirically. The
app-log-file parse is kept as a secondary **cross-check only**,
`evidence.cell.sessionLogPathAppLogCrossCheck` (the unchanged `resolveSessionLogPath` result) -- it
may be `null` or stale, and is never consulted to produce `sessionLogPath` itself, nor re-attempted
at the pre-flight's own later checkpoint (which now re-attempts the app-log-dir resolution instead).

**`launchEpochMs` is captured PRE-SPAWN, not post-resolve (reviewer fix batch MUST-FIX 1, on
ffb688f).** `newestSessionLogSinceLaunch`'s own threshold only accepts a session log whose embedded
epoch is at or after this instant (minus the 5s tolerance) -- an earlier version of this harness
captured it AFTER `attachOrLaunch(Exe)` resolved, which is always LATER than the real session-log
creation instant on the measure-build route (`SessionLog::open`, in `lib.rs`'s `setup()`, runs before that
route's own webview-window build that opens the CDP port, the `#[cfg(feature = "measure-build")]` block in the same `setup()` -- and
`attachOrLaunch(Exe)` only resolves once that port is up and a matching page is found, both
open-ended waits, `lib.mjs`'s `waitForCdpUp` and `findAppPage`) and a RACE on plain `tauri dev`. A too-late instant could
reject the correct, just-created file twice (the attach-time read, then the pre-flight's own retry
reusing the same instant), ending the whole pass on a false "could not be evaluated" invalidation.
Captured pre-spawn instead, the real session log's epoch is always at or after this instant by
construction, so the 5s tolerance is generous margin on either launch route, never a rejection
hazard. (The attach-to-existing, `launched: false` branch never reaches a point where this instant
matters -- the fresh-launch invariant hard-fails first.)

**Reviewer S-a** (a DIFFERENT question from the pre-spawn timing above -- about whether the FIRST
read already finds a file that EXISTS, not about the threshold's own safety): the app-log-dir
resolution above is read once, right after attach -- proven to postdate the Rust `setup()` closure
that creates the session log for the measure build only, NOT proven for plain `tauri dev`
(`residency-harness.mjs`'s own doc comment at this read site has the full account of why), so a
`null` here is expected in some `tauri dev` runs and does not by itself mean anything failed --
`--require-pool-poll`'s own pre-flight (above) re-attempts this same app-log-dir resolution at its
own, later checkpoint before treating it as unresolved.

**Entry 31 (2026-09-03, post-campaign) -- three additions with three different protocol
standings, split deliberately (this change's own reviewer gate, should-fix 7):**

- **Always-on, passive, Amendment 24:** every run now persists `wireTraceLines` (the
  wire-relevant `viewport_query`/`stream-issued`/`batch` console lines the harness already
  captured, with `at` stamps -- copied at write time, zero run-time effect) plus
  `wireTraceTimestampBasis` declaring `at` as a driver-receipt-time PROXY (Playwright delivery,
  not page emit -- fine at seconds scale, never a wire timing), so an offline pass can join
  per-stream lifecycles against the Rust session log's `candidate-tile-terminal` lines: the
  cross-step attribution the per-step segments structurally cannot express (the P12 finding, the
  attribution pass §6). Size note: a P12-shaped run carries ~2-3k wire lines, growing the
  evidence file by roughly half a MB; the captured `batch` text is Chromium's console preview
  (drops `cumulativeVertices`; `streamHandle` survives, which is all the join needs). Recorded as
  `RESIDENCY-PREREGISTRATION.md` Amendment 24, the Amendment-21 evidence-shape class.
- **Always-on, value-affecting, Amendment 24:** the instrument's segment clamp is tightened
  (entry 31 fixes 1-2): `queryToFirstByteMs` clamps at `<= 0` (a 0 is the IN-CHAIN
  arrival-then-issue delivery stamping both marks in one clock quantum -- within one step, not a
  step-boundary straddle -- never a measurement; reason `"issue-arrival-same-quantum"`, distinct
  from the negative case); `decodedToPaintedMs` is nulled iff the step's issue record POSTDATES
  its decode record (only then does the span measure decode -> issue-wait -> frame -- P12's
  13.6s/16.4s mislabels -- while the in-chain quantum rows' 15-501ms paint values are genuine
  and KEPT); and `firstPixelCrossStepSuspect: true` flags such a row's `firstPixelMs` as NOT
  query->paint (its baseline is the late/at-arrival issue stamp), flagged not nulled, and only
  when a `firstPixelMs` exists to suspect. **This is NOT diagnosis-only: it changes the segment
  values every future run reports**, disclosed via Amendments 24-25 (25 corrects 24's own
  mechanism wording, append-only); past evidence files are unchanged.
- **Opt-in, measurement-conditions-changing:** `--per-stream-trace` enables a ~1s queue-depth
  sampler (`queueDepthSamples`: `{at, inFlight, queued}` via the existing E2E hooks, awaited --
  they are async -- with a runtime type guard so a serialization regression counts as
  `queueDepthSampleErrors`, never an impostor sample) -- an extra `page.evaluate` per tick, so it
  is opt-in and declared in `cell.perStreamTraceEnabled` (the EFFECTIVE value; gated off in
  `--control`/`--wire-identity`, with `cell.perStreamTraceRequested` beside it); never use such
  a cell for scored protocol readings.

**M7 -- the `open-drain` pre-step.** Before step 1 ("fit") ever runs, this driver measures the
dataset OPEN's own natural query + first-batch paint (G7's real "cold first view" subject) as its own
row, then drains (waits for in-flight===0 + settle) before continuing. **Reported observation, not
resolved here (for the custodian's amendment):** §4b step 1's own text describes fitting "from a
cold, empty resident set" -- by the time step 1 actually runs, `open-drain` has already populated the
resident set once, so step 1's own precondition is not literally met by this trace as currently
sequenced.

Since open-first-look-fills-fit-view the open plans the view it shows when its first look ends, so the quiet and in-flight===0 that end the `open-drain` row also wait for the fill's tile streams, and that row's figures cover the first look and the fill together (by reading `residency-harness.mjs`, no figure named).

**M6 -- settle requires BOTH console quiescence AND in-flight===0**, §4b's own letter
(`waitForSettleWithInFlight`), not console quiescence alone. **Disclosed limitation:** the in-flight
counter is gated by the residency instrument's own `enabled` flag (S3, no-op when off) -- in
`--control` mode it always reads 0, so a control-arm step's settle still rests on console quiescence
alone.

**M1/M3 -- first-pixel and frame-time series.** The old `requestAnimationFrame` loop is gone; a
persistent per-step `onAfterRender` hook (`WorkingCanvasHandle.armFirstPixelRenderHook`/
`disarmFirstPixelRenderHook`, proxied through a retrying `App.tsx`-level E2E hook so it can find
whichever `WorkingCanvas` instance is CURRENTLY mounted -- or none yet, for `open-drain` -- rather
than a stale one) feeds both the real frame-time series and the first-pixel stamp, which only fires
once a step's first ACCEPTED batch has ALSO arrived (never a bare gesture repaint). S7: explicit
disarm, boolean recorded (`armDisarmedCleanly`); the self-restore watchdog is scaled to the calling
step's own `settle.timeoutMs` (P1d B5 fix -- a fixed 5s previously capped `open-drain`'s 60s-settle
measurement at 5s regardless).

**M8 -- the diagonal pan's realized magnitude.** `pan-northeast`'s declared total is `distance =
width * sqrt(2)` (Amendment 1's width basis); each SCREEN-axis component is `distance / sqrt(2)` (NOT
`distance` on both axes, which would realize `distance * sqrt(2)` -- doubly diagonal). See
`applyStep`'s own doc comment in `residency-harness.mjs`.

**S1 -- pre/post view-state + realized displacement**, captured from the always-on `traceViewState`
render-trace line (world units, origin-corrected across any recenter) per step, with a genuine
assertion (not just a recording): a settled `pan` step realizing exactly zero displacement is flagged
`"FAIL: zero realized displacement for a settled pan step"`. A pan whose declared screen distance
would exceed the canvas's own footprint splits into multiple MOVE LEGS within a single continuous
mousedown -> mouseup (never released mid-pan -- releasing between legs was found, live, to risk an
extra premature debounced query; see the field-sequence identity note below).

### Render-trace field-sequence identity (proxy) -- `--wire-identity` (M11, renamed from P1's
"wire-bytes-identity assertion")

`RESIDENCY-PREREGISTRATION.md` §6/§8 asks for the bytes ACTUALLY ON THE WIRE to be identical
instrument-on vs instrument-off. This harness has no raw-byte capture (a disclosed upgrade path, not
built here) -- what it actually proves is narrower, named for exactly that: a PROXY over the ordered
sequence of typed values three always-on render-trace lines carry (`viewport_query`, `stream-issued`
-- folded in per S6, `dataset`/`streamHandle` normalized out -- and `batch`), run **OFF-ON-ON-OFF,
interleaved (S4)**, every pairwise comparison recorded, not just one ON-vs-OFF pair. **Explicitly
excluded** (named, not silently absorbed): the `residency` push/clear lines (canvas-side bookkeeping,
not wire content), and two REQUEST fields render-trace never logs at all -- `limit` and `filter`.

The fixture-open of `identity-open` carries the fill's tile streams in the ON and the OFF runs alike, so every pairwise comparison covers them (by reading the identity check's tile-traffic guard, `residency-harness.mjs`; no step of the check changed).

**Camera control: a deterministic literal camera SCRIPT, not a synthetic gesture (P1c,
`RESIDENCY-PREREGISTRATION.md` §12 Amendment 6).** `IDENTITY_VIEW_STATE_STEPS` (`residencyTrace.mjs`)
-- 3 declared literal world-space (authoritative-CRS) target/zoom poses, applied programmatically via
the DEV-gated `e2eSetViewState` seam (`WorkingCanvas.tsx`), never a real pointer/wheel gesture. Every
MEASURED cell (`--smoke`/`--control`/plain instrument-on runs) still drives real synthetic gestures
unchanged -- `e2eSetViewState` is reachable ONLY from `--wire-identity`, and the driver asserts a call
count of exactly 0 from every other mode (`measuredModeViewStateSeamAssertion` in the evidence file,
now ALSO re-checked from a `finally` block if the try block exited early, P1d suggestion 9).

**Per-step machinery, genuinely armed on every run, ON and OFF alike (P1d B3 fix).** Both an ON run
and an OFF run call the identical sequence -- `residencyBeginStep` -> `residencyArmFirstPixel` ->
settle -> `residencyDisarmFirstPixel` -> `residencyEndStep` -- for the fixture-open (`identity-open`)
and each of the 3 camera-pose steps, via `measureOneStep`'s `alwaysCallHooks: true` path. It is each
hook's OWN internal `enabled` check that no-ops on an OFF run, never a driver-side skip -- that is the
comparison this mode exists to make (an OFF run whose driver never even CALLED the instrument's own
functions would not be comparable to an ON run that did).

**Attempt history (kept as dated records in the committed gate artifact below, never overwritten):**
- **P1b** -- real synthetic pointer/wheel gestures drove the identity check. FAIL: 2 `on` runs
  disagreed with EACH OTHER (proof of a timing artifact, not an instrument effect) -- traced to CDP
  pointer-drag interpolation racing the shell's own 120ms pan/zoom debounce.
- **P1c** -- Amendment 6's deterministic camera script replaced the gesture, removing the race's own
  precondition. PASS, all 6 pairwise comparisons identical -- but the driver never called
  `residencyBeginStep`/`residencyArmFirstPixel`/`residencyDisarmFirstPixel`/`residencyEndStep` at all,
  so the PASS was later found (P1d re-review, finding B3) to be vacuous: ON differed from OFF only by
  a flag gating no code this driver ever reached.
- **P1d** -- B3's fix (above) arms the real per-step machinery on every run. Re-run live, fresh
  session (seven stale `spatial-ide-shell.exe` process trees found holding CDP port 9223 from prior
  work sessions, killed first). PASS, all 6 pairwise comparisons identical, this time with the
  instrument's own code genuinely exercised on both ON and OFF runs.

**Committed gate artifact (S11):** `e2e/residency-field-sequence-identity-gate-evidence.json` -- a
small, committed (NOT gitignored `out/`) JSON capturing each of the three attempts above verbatim (an
array of dated attempts, oldest first, none ever deleted), each with its own `_honest_result` block.
`_current_status` at the top of the file always names which attempt is authoritative and why.

## Layout spec (shell-migration-milestone-1)

```
npm run e2e:layout
```

`e2e/layout.mjs` drives the Map Studio frame on real WebView2 with `filter-zoned.parquet`, and `100k-happy-path.parquet` for the reopen and `FILL` steps, and records each fixture's sha256 before and after. Asserted: `E-KEYS` (each of Ctrl+B, Ctrl+I and Ctrl+J, pressed twice, flips only its own region's `hidden`; the stored `.working-canvas` node stays connected and identical; `.canvas-container` is at least 480 x 320), `E-FIELD` (the filter text survives Ctrl+I twice, and focus is on the map while the Inspector is hidden), `E-LANDMARKS` (the landmark roles and names, from the DOM and, where the connection allows, the accessibility tree), `E-FOCUS` (a Tab walk visits the top bar, Layers, map, Inspector and Activity in that order), `E-FIT` (with every region open: no page scrollbar and the map at least 480 x 320, natively and at 1366 x 768 by `page.setViewportSize`; the exact pixels are recorded), `E-FLOOR` (at 1024 x 640, set by `page.setViewportSize`, with Activity open and both the attention strip and the status bar filled past their caps by 40 probe rows each that the step adds, un-hiding the strip, because the product has no path that fills them: the map region is visible, `.working-canvas` is the same connected node, and `.canvas-container` is at least 480 x 320; the step fails if the viewport cannot be set to that size or the inner size differs, and the probe rows and the strip's `hidden` flag are put back afterwards) and `E-REOPEN` (a second fixture replaces the canvas node and the layout is unchanged). `RESIZEQ` and `FILL` are asserted too. `RESIZEQ`, on `filter-zoned.parquet`: after a real Zoom to layer click and a settled trace, closing the Inspector gives at least one new `viewport_query` line within 3 s, the trace settles, and reopening it gives none; the number of newly covered cells it predicts from the grid frame, the last view-state line and the DOM sizes is recorded beside the observed count, and a prediction below one stops the step. `FILL`, on the 100k fixture, after the open's own fill, one declared wheel notch at the canvas centre (the session's first reported view) and one declared drag from the canvas centre, 160 CSS px to the left in 16 steps, which moves the view about 150 px east: once the status is the complete within-budget sentence and at least one grid cell inside the fixture's declared parcel area is covered by the grown map and by no earlier ask (the views the tile queries before the notch were made for, which include the open's planned box, and every view-state line since, the notch's and the drag's among them; counted before the toggle and confirmed at the size measured after it, both recorded; below one stops the step), closing the Inspector issues at least one stream and at least one `batch` line with rows on those streams within 10 s, and the trace settles. It proves that a growth uncovering a cell no earlier ask covered issues a stream that delivers rows. It does not test the growth at the centred one-notch view: there the open's fill has already loaded the uncovered cells, no stream is due, and FILL asserts nothing about that case. `BURST` is recorded and never asserted: the times of the `viewport_query` lines during a continuous drag of the map | Inspector splitter, relative to the first move, the last move and the release.

**E-SCALE (shell-scale-display), the layout suite's last step before its fixtures check.** It runs on the 100k dataset open at the end of the suite, then on compat-corpus file #8. Asserted: `Z1` to `Z5` (the camera set through `e2eSetViewState` to zooms 0, -3, 2.5, -10 and 10: the item reads `100 m`, `500 m`, `20 m`, `100,000 m` and `0.1 m` in the label's own form, its bar is within 1 CSS px of 100, 62.5, 113.137, 97.656 and 102.4, the item's rect lies inside `.status-bar`'s, and its `title` and `aria-label` attributes are both S-2 at that length), `Z6` (zoom -30: S-4 and no bar), `W` (Z1 again, then one wheel notch: the zoom `e2eReadWorkspace` returns is not 0, and the label and width are `scaleReading`'s at that zoom, loaded through `loadShellModule`) and `D` (corpus file #8, whose sha256 must equal `MANIFEST.json`'s, else the step stops on invalidator I5: S-3 and no bar). It records `devicePixelRatio` in its note and asserts the same CSS widths whatever that ratio is. It does not measure the map: that a bar of that CSS width spans its length on the map rests on the reading in `src/canvas/viewportBbox.ts`, measured at a ratio of 1.0 only (KNOWN-LIMITATIONS item 80; Part AJ's row AJ5 is the human's check at their own display scaling). Windows only; its runs are the tester's.

**What CDP key injection proves.** `page.keyboard.press` reaches the page's own `keydown` listener. It does not cross WebView2's accelerator-key layer, so this suite cannot say that real keys do. That is row U3 of the walkthrough's Part U (the form's H2).

**The layout is session state.** An attached app keeps its layout across suites. `e2e:style` selects the Inspector's Style tab and leaves it selected, so run the next suite on a fresh launch (`e2e:layout` itself clicks the Layer tab first). The sections above that speak of `.app-main`, `.app-rail-top`, `.app-rail-bottom` or `.canvas-status-stack`, or give measurements of the stacked layout, describe the layout before this piece and are history. The suites now select `.attention-strip`, and `.zoom-to-layer` lives in the Layers row.

## Selection spec (shell-migration-milestone-2)

```
npm run e2e:selection
```

*Draft for the human's sight (the form's §9 and item 2e): the entry follows `SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md` §2.8 and §4, and its sentences are not the human's wording.*

`e2e/selection.mjs` drives the Select tool, the selection, the inspection and the export's scope on real WebView2. Fixtures: `filter-zoned.parquet` (and a scratch copy of it, touched by mtime only for `E-GEN`'s source change), `100k-happy-path.parquet` for the reopen and the export, and `multipolygon-f1.parquet`, `point-p1.parquet` and `line-l1.parquet` for `E-KINDS`. Every oracle id is taken through `hoverIdAfterBarrier` from `lib.mjs`; the file has no barrier of its own and never takes a first poll. The Feature tab, the tool switch and the status bar are read from the real DOM; the highlight is read from the drawing buffer with `capturePixels`.

Asserted, each as a named step: `E-CLICK` (Navigate: the Feature tab's id equals the oracle id at that pointer, and the selection is unchanged), `E-CLICK-FAST` (with the hover standing on one feature, a press and release sent at another with no move between selects the other's id; if that send fails the step falls back to a move and says so, and `UB8` is the deterministic proof), `E-SELECT` (a Select click gives Selected 1 and the highlight's pixels appear), `E-NODRAG` (a drag pan in Select changes no selection and does change the view box), `E-ZOOMSEL`, `E-SEL-PAN`, `E-SEL-FILTER` (Apply `zone = 'residential'`: the count is unchanged and the hidden count is at least 1; Clear: 0), `E-REFUSED` (below the pick resolution a click changes nothing and the state is shown), `E-GEN` (a reopen and a source change each end the selection with a notice naming the count), `E-KINDS`, `E-EXPORT` (the summary's row scope and digest and the bundle's row count equal the run without a selection), `E-SCOPE` (take the summary, close the section, change the filter, export: refused, nothing written), `E-ASK` (opening a dataset during an export shows the ask; both choices) `E-ASK-STATEMENT` (the late-cancel statement after the export finishes, with the outcome's `bundle_path` and the manifest on disk), `E-STATUS-HEIGHT` (run after `E-ASK-TWO` and before `E-DBLCLICK`, at a window of 880 x 800 set over CDP with `Browser.setWindowBounds` and restored after: with a selection standing, a reopen ends it and shows the ended-selection notice on a second line of the status bar, and a Select click clears the notice; the canvas's width and height are the same before the notice, while it stands and after it clears, and the status bar is 48 px tall in all three; the step is inconclusive, never a pass, when the window cannot be set, when the notice is not on a second line or when the attention strip's height changes), `E-DBLCLICK` (on a fresh open a real double-click inspects nothing in Navigate, selects nothing in Select and zooms the view; a single click still inspects after the tap delay; it runs last: while the status bar grew with its content, before `shell-status-bar-one-height`, run earlier its reopen ended the selection the steps before it made, the ended-selection notice took a second line in the status bar, and the next click cleared it, so the map grew under the following step's points (run 5's E-SEL-FILTER diagnosis); the status bar now has one height, 48 px, and `E-STATUS-HEIGHT` asserts that the notice coming and going leaves the canvas's size unchanged) and `E-ASK-TWO` (two bundles finished under one ask, the second export started while it stands: Cancel the export and go on shows a statement for each, in the order the runs ended, with both manifests on disk). If the export had ended before the ask was read, `E-ASK`, `E-ASK-STATEMENT` and `E-ASK-TWO` fail with a line carrying the word inconclusive (class 2), never a pass; `E-ASK`'s Cancel half does not assert the outcome's status, so it can pass there, which needs the export to end inside one request round trip after the ask showed (the form's §1.6). Also inconclusive, never a pass, is `E-ASK-TWO` when the ask or the open is not standing before its choice. The export steps take the summary through the `publishSummary` hook and export through `publishExportWithDestination` with its digest (no dialog, no phrase); `E-SCOPE` closes the Export section before the filter changes, so that the panel's own effect does not take the summary again and the page's staged-scope check is the one that refuses.

Recorded, not asserted, and skipped since B3: `EXPORT-TODAY`, phase A's observation of a reopen during an export. Its reopen now meets the ask, which `E-ASK` and `E-ASK-STATEMENT` assert; the suite prints a SKIP line, and the body runs only with `SELECTION_EXPORT_TODAY=1`.

**What it proves not.** The suite's pointer is CDP input, not a real mouse: that a real mouse's tap reaches the map's click is the walkthrough's `W2` (the form's H7). Its hover points are whole CSS pixels, except `E-KINDS`' point step, which hovers and clicks at the unrounded position and fails unless that is fractional on both axes; that step runs at the machine's own display scale. `E-ASK`'s check that the old dataset closes only after the export's outcome cannot fail in a run, because the cancel stops the export almost at once; `RB12b` proves it. The millisecond figures in the file bound waiting, none is a measurement. Each step's recorded mutation is in the file's header, and each other one is applied alone and observed in a run.

## Export view spec (export-current-view-after-unreported-fit)

```
npm run e2e:export-view
```

`e2e/export-view.mjs` drives the Export panel's Current view on real WebView2 with `filter-zoned.parquet`, and records the fixture's sha256 before and after. Every box it reads is parsed from the row scope line of the host's real summary (taken through `publishSummary("current")`; no export is run and no bundle is written), and each of the two sentences is matched whole: the row scope line against the pattern the suite holds for it, and the filter sentence against the literal the suite reads from `publish.rs`. Asserted, each as a named step: `E-CV-OPEN` (after the first pixels and before any input, the Current view radio is not disabled), `E-CV` (a corner view set through `e2eSetViewState` gives box A; after Apply `zone = 'residential'`, once at least one feature is resident after it and the render has settled, Current view gives F and F differs from A) and `E-CV-RESIZE` (Clear through the same seam and the refit give F'; after `page.setViewportSize` shrinks the window, Current view gives R and R differs from F'). Recorded, not asserted: `EV5`, whether the box after a Zoom to layer click equals F.

**What it proves not.** Two boxes "differ" when a side moves by more than a thousandth of the larger extent, a bound for telling them apart and not a tolerance on any area. The shrink uses the window sizes the harness bounds it with (85% of the inner size, not below 1024 x 640); a window already at that floor makes `E-CV-RESIZE` fail as inconclusive. That Current view sends what the map shows at a map size of 0 is not exercised, and the source comment of `getViewBox` says it does not hold there. Each step's recorded mutation is in the file's header, with the commit and the run that observed it.

## Recording spec (b2-piece-1b-recording)

```
npm run e2e:recording
```

*Draft for the human's sight (the form's §9 and item 2e): the entry follows `kernel/B2-1B-RECORDING-PREREGISTRATION.md` §4 (E1) and §2.5, and its sentences are not the human's wording.*

`e2e/recording.mjs` drives a filter and the style panel on real WebView2 with `filter-zoned.parquet`, and reads what the kernel wrote. The suite sets `LOCALAPPDATA` to a fresh scratch folder in its own environment before it launches the app (`lib.mjs` spawns it with that environment), so the session history lands in `<scratch>\spatial-ide\sessions` and nowhere else. It therefore launches its own app and refuses one already listening on the CDP port. The scratch folder is removed after a passing run and kept after a failing one.

Asserted, in order: `OPEN`; `APPLY` (the real Apply of `zone = 'residential'`, then one `record_step` console row at `ok`); `STYLE` (a `0.37` fill opacity and a `#112233` fill colour, each a commit, each followed by its row at `ok`); `RESET` (the Reset button, which commits the default style: two more rows); and `RECORD` (E1: the process tree is killed, the history is read once the operating system has freed the kernel's lock, and it is a header and five steps, in order and chained, the header naming one dataset that every step names, the filter's `dependencies` naming the field `zone`, `locations.json` naming the same dataset). The suite waits on the console's rows because a live history is locked and cannot be read; a row at `ok` means the kernel replied, which it does only after its flush.

**H6.** Each recorded opacity (the committed `0.37` and the default `180 / 255` that Reset sends, a 16-digit double) is compared with the value the shell applied, bit for bit. A difference fails `RECORD` with both bit patterns and the distance in units in the last place; it is a finding for the form (its class 2), not a tolerance to widen.

**What it proves not.** E2 (a normal close removes that run's record) is not a step: this harness stops an app only with `taskkill /T /F` and cannot close it normally (the form's H5), so row AA4 of the walkthrough's Part AA carries it. The kill proves that a line the kernel replied to survives the process ending; it does not prove it survives a power loss, which the form does not claim.

E2 is row AA4. `page.fill` dispatches the native `change` event itself, so what a real colour picker's close and a real range release do in WebView2 (H2) is row AA2's to prove. Each step's recorded mutation is in the file's header, with its commit and run.

## Command bar spec (shell-migration-milestone-3)

```
npm run e2e:command-bar
```

*Draft for the human's sight (the form's §9 and item 2e): the entry follows `SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md` §4 and Amendment 1 item 9, and its sentences are not the human's wording.*

`e2e/command-bar.mjs` drives the command bar on real WebView2 with `filter-zoned.parquet`, and records the fixture's sha256 before and after. Asserted, each as a named step: `E-CTRLK` (Ctrl+K focuses the bar; `/lay`, Tab and Enter flip the Layers region's `hidden`; exactly one more class-C row carries the registry's own text for `layout.toggleLayers`; the stored `.working-canvas` node is unchanged), `E-SEARCH` (with the plain text `inspector` listed, `document.elementFromPoint` at the first option's centre returns that option and its top is not above the top bar's bottom; ArrowDown then Enter flips the Inspector; the upper-case text `TO LAY`, which only the label of Zoom to layer contains, lists that one entry), `E-HELP` (`?` lists every registry entry, with every word and every chord label read from `src/layout/actionRegistry.ts`), `E-BARFOCUS` (focus alone opens no list; from an empty bar with no list open, Tab and Shift+Tab leave in one press; Escape closes an open list and keeps the focus, and a second Escape returns it to the element held before), `E-REVEAL` (with the Inspector closed and its Style tab selected, `/export` shows the Inspector and its Layer tab, expands Export and puts the focus on `.publish-open`; an export has started, `.publish-preparing` showing) and `E-SLASH` (a `/` key pressed with the map focused puts the focus in the bar with `/` in it; a `/` pressed in the Filter section's input stays in that input and not in the bar). PR B adds seven steps, each but `E-FIELD` starting from the Filter section's Clear and setting its own cards through the bar (`/filter <condition>`, set in one fill and sent with Enter): `E-FIELD` (`/filter @zo` lists the field names and Tab puts `"zone"` in, double-quoted, with the `@` gone and the list closed), `E-AND` (card A `"zone" = 'residential'` leaves under 60% of the unfiltered map and not a blank one; adding card B `"zone" <> 'residential'` makes `.filter-active` read exactly `Applied: ("zone" = 'residential') AND ("zone" <> 'residential')` over an empty map and adds exactly one `record_step` row that reaches `ok` and carries that text; switching B off returns A's map within 2 points of A's and `.filter-active` to A's text alone), `E-REFUSE` (`/filter "nope" = 1` shows `skp.filter_unknown_column` by name in the bar, which keeps its text; the cards and `.filter-active` are unchanged and the map is within 2 points of what it was), `E-TOOLONG` (a card of 2,098 bytes is admitted; a second of 2,102 bytes, 4,209 bytes combined, is refused `skp.filter_too_long` by name and the first stays), `E-ADV` (an expression, an `OR`, beside a card that is on is not sent: the shell's line shows in the bar and the cards and `.filter-active` are unchanged), `E-PANEL` (with two cards, the Filter section's Apply leaves exactly one card holding its text, and its Clear leaves none) and `E-SEL` (one feature selected with a Select click at a point whose hover reads a confirmed id, through `hoverIdAfterBarrier`; the card switched off; the selection count is still 1).

**What CDP key injection proves.** `page.keyboard.press` reaches the page's own `keydown` listener. It does not cross WebView2's accelerator-key layer, so this suite cannot say that a real Ctrl+K, or a `/` that needs Shift on some layouts, does. Row AB1 of the walkthrough's Part AB is the real-key check for Ctrl+K (H2); no row checks a real `/`.

**The layout is session state.** The suite closes what it opens (Layers, the Inspector, Activity, the Export disclosure); it leaves the Inspector open on its Layer tab and the Console expanded. Each mutation is in the file's header, with the exact text it replaces and the step it fails; the custodian ran all eight of PR A's alone at 2fa7c8d0, and each failed that step (state/consults/2026-10-19-shell-migration-milestone-3-pr-a-round-2-e2e-custodian-runs.md). The header also states that the E-REVEAL mutation fails E-SLASH as well. PR B's eight mutations are in the header the same way. The custodian ran each alone, seven at 4b9f7c89 and E-SEL at 95bd9747, and each failed the step its entry names; E-REFUSE's also failed E-TOOLONG (state/consults/2026-10-20-shell-migration-milestone-3-pr-b-e2e-custodian-runs.md).

## Attributes spec (shell-migration-milestone-4, PR A)

```
npm run e2e:attributes
```

*Draft for the human's sight (the form's section 9 and Amendment 2 item 3): the entry follows `SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` section 4 (PA-E1, PA-E3) and its sentences are not the human's wording.*

`e2e/attributes.mjs` drives the Feature tab's Attributes section on real WebView2 with two fixtures, and records each fixture's sha256 before and after. `attributes-multitype.parquet` and its oracle `attributes-multitype.oracle.json` come from `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_attributes_multitype_fixture -- --ignored --nocapture` (500 polygons, seven columns; the oracle holds five ids at the middle of the grid, read out of the file through DuckDB); `filter-zoned.parquet` is the filter suite's. Asserted, each as a named step: `PA-E1` (a Navigate click at a point whose id `hoverIdAfterBarrier` took, on an oracle id, shows `zone`, `area`, `f32`, `i64`, `flag`, `d32` and `text` in that order with the oracle's text for each, `i64` to the last digit and `d32` as the oracle's year-month-day text; a NULL `zone` shows the marker; the not-projected line names `bbox`, the covering box column, and not `d32`; at least two oracle ids are reached, one with a NULL zone) and `PA-E3` (six features clicked unfiltered show at least two different zones; each of them, clicked again at the same point under the filter `id = N`, shows the same id and zone; under `zone = 'residential'` three features clicked all show `residential`).

**What it proves not.** It takes no timing and makes no performance claim. It reaches the oracle ids by finding features first (`capturePixels` pixels, each confirmed through `hoverIdAfterBarrier`), fitting the screen position of a grid cell from them, aiming at the oracle cells' predicted centres and confirming each id before the click, zooming in a notch at a time if nothing answers; a camera that puts the oracle cells off the canvas, or below the pick resolution, can still fail `PA-E1` for want of a hit, which the step's message says with each camera's fit. It does not reach the resident attribute limit (`RESIDENT_ATTRIBUTE_MAX_BYTES` is 268,435,456 bytes; PA-U6 proves the limit at unit level). Each step's recorded mutation is in the file's header.

## Table spec (shell-migration-milestone-4, PR C)

```
npm run e2e:table
```

*Draft for the human's sight (the form's section 9 and Amendment 7 item 6): the entry follows `SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` section 4 (PC-E1 to PC-E4) and its sentences are not the human's wording.*

`e2e/table.mjs` drives the Table tab in Activity on real WebView2 with three fixtures, and records each fixture's sha256 before and after: `filter-zoned.parquet`, `100k-happy-path.parquet` and `slow-filter-scan.parquet`, all from the manual-walkthrough fixtures the other suites use. `PC-E1` needs the oracle count: run `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture` into your own folder, check that its `filter-zoned.parquet` has the same sha256 as the shared copy, and give the printed `zone_counts` array as `SPATIAL_E2E_FILTER_ZONE_COUNTS` (for example `[517, 498, 480, 505]`, `residential` first); without it `PC-E1` fails and says why. Asserted, each as a named step: `PC-E1` (under `zone = 'residential'` the first scope's line says all N, with N the oracle's count; the grid has N rows; every row, read by scrolling the windowed grid through its whole height, shows `residential`, with N distinct ids), `PC-E2` (O-07 step 6: three features selected with the Select tool, the third scope lists the three; the filter `id <> <the third id>` hides one; the second scope lists the other two and its line names 2 of 3 selected features; the third scope still lists three), `PC-E3` (on `100k-happy-path.parquet` the first scope reaches the limit: its line names the first 1,000 features returned, in no declared order, and says more may be there; the grid has 1,000 rows) and `PC-E4` (on `slow-filter-scan.parquet` with `id > 3999900`, the liveness line shows with Cancel; the table's handle is the one the `stream-issued` render-trace line names after the table's class-A `viewport_query` row (bbox null, limit "1000"); after Cancel a class-A `cancel` row with that handle shows with outcome ok; the liveness line and Cancel are gone, and no further table `viewport_query` row appears within three seconds).

**What it proves not.** It takes no timing and makes no performance claim. It does not show the engine releasing the stream after the cancel: no SKP reply or operator surface shows that, so `PC-E4` shows only that the table's one stream was cancelled through the client, that the kernel accepted the cancel, and that the table issued no other. It does not reach the first scope's held-bytes ceiling (`TABLE_MAX_ATTRIBUTE_BYTES` is 67,108,864 bytes; PC-U13 proves the stop at unit level from real decoded batches), and a stopped line in any step is a prediction miss. It reads the Console's rows from the rendered panel, which it expands once and leaves expanded. Each step's recorded mutation is in the file's header.

## Project spec (b2-piece-1c-save-and-reopen)

```
npm run e2e:project
```

*Draft for the human's sight (the form's section 9 and item 2e): the entry follows `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` section 4 (E-SAVE), Amendment 1 item 5, Amendment 12 item 2 and Amendment 14 item 5, and its sentences are not the human's wording.*

`e2e/project.mjs` saves a project from the real app on real WebView2 with `filter-zoned.parquet`, and reads the file the kernel wrote. It records the fixture's sha256 before and after. The suite sets `LOCALAPPDATA` to a fresh scratch folder before it launches the app, as the Recording spec does, so the machine store lands there; it therefore launches its own app and refuses one already listening on the CDP port. It makes the scratch store and three empty project folders and a fourth for `E-1` with `mkdtempSync` under the OS temp folder, and removes all five at the end of every run; a folder the operating system will not free while the app still runs is named in the output.

Every save goes through the DEV-only hook `e2eSaveProjectToFolder` (`src/e2e-test-surface.ts`), which supplies the folder to the save that `handleSaveProject` runs, the save the Save control and the command bar's entry also call, and answers `"asked"` when the saver took the folder from the hook and `"not-asked"` when it did not. The driver reads `project.spatial` from disk and lists the folder; nothing but that answer comes back over CDP.

Asserted, each as a named step: `OPEN` (the fixture is admitted, the Save control is present, the `e2eSetViewState` hook is registered and the first pixels are drawn), `CLAUSES` (three clauses are made: `"zone" = 'residential'` through the Filter section's Apply, then `"zone" <> 'residential'` and `"zone" IS NOT NULL` through the bar's `/filter`, with the second switched off before the third is added; the cards, their switches and the Applied line are read at each change, which ends with `Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL)`, and the `record_step` rows reach `ok`), `STYLE` (a `0.37` fill opacity and a `#112233` fill colour, each followed by its row at `ok`), `POSE` (the camera is set through `e2eSetViewState` to a centre of 2600900 + 1/3 and 1200900 + 2/7 and a zoom of -1 + 1/7, none of which has a spelling of 15 significant digits or fewer, and the render trace is quiet), `SAVE` (the first hook save answers `"asked"`; the folder lists `project.spatial` alone; the file starts as the line-oriented layout does and ends with `}` and a line feed, its members read `format`, `version`, `project`, `datasets`, `lineage`, `workspace` in that order, and its identity is `spatial://project/` and 32 lowercase hex digits), `READBACK-FILTER` (the file's clauses are the three, in order, the second with `enabled` false, and its `filter` is the predicate `("zone" = 'residential') AND ("zone" IS NOT NULL)`, which is the shell's own join of the enabled clauses), `READBACK-STYLE` (the file's fill colour literal is `#112233` and its fill opacity literal equals the value the control applied), `READBACK-VIEW` (the file's `view.centre` and `view.zoom` are the HexF64 patterns of the three pose numbers, and `view.crs` is an object), `SECOND-SAVE` (a second hook save, given the second folder, answers `"not-asked"`; the second folder stays empty; the first folder still lists `project.spatial` alone and its identity and workspace read as they did), `INSIDE-OPEN` (the suite's fixture is copied into a third folder under a name that holds U+007F, which ADR-036 section 5's canonical form refuses and Windows allows, and the copy is admitted through `openPath`), `INSIDE-SAVE` (a hook save into that third folder answers `"asked"`, and the folder lists `project.spatial` and the copy) and `NOTICE-S18` (the page's save notices hold S18's text once, read by the driver from the exported constant `NO_CANONICAL_SPELLING_NOTICE` in `src/project/saveProject.ts` by its name, and the file's dataset entry holds the `machine-recorded` locator alone). The last three run the real `judge` and the real reply to the notice, with no mock.

**What it proves not.** The native folder picker: every save here is supplied its folder by the hook, so only the operator's Part (the form's section 9, OP1) shows the picker opening and answering. Two reopens are driven (`E-1`): after the last save step the suite opens the fixture again, saves it into a fourth folder through the hook, reloads the page with `page.reload()`, and asks the new page to open that folder through `e2eOpenProjectFolder`; it must answer `admitted`, which the old page's still-held lock would refuse without the reload ending the old page's opens (ADR-037). It then reloads once more and asks for the same folder again: the open that must end this time is a reopened project's, and the answer must be `admitted` again. Reopen after a save in the same page is `reopen.mjs`'s. That the machine store holds what the form says of it is the kernel's tests', and the suite does not read it. No save notice is asserted by its words, because they are placeholders; `NOTICE-S18` reads S18's text from its constant. Every wait is a harness bound on a condition (a state, a row at `ok`, a quiet render trace), none is a measurement or a performance claim, and a bound that runs out fails the step naming what it waited for. The recorded mutations are in the file's header, each with its commit and run.

## Open fills the fit view spec (open-first-look-fills-fit-view)

```
npm run e2e:open-fills-fit-view -- --measure-build <path to the measure build's exe>
```

`e2e/open-fills-fit-view.mjs` (E-FL) opens `100k-happy-path.parquet` through `window.__SPATIAL_E2E__.openPath` once, sends no input after the open and calls no arm or level hook, and checks: (a) after the first look's last batch a further `stream-issued` line arrives; (b) then no `viewport_query`, `stream-issued` or `batch` render-trace line arrives for 3 s, within 180 s; (c) `.residency-status` reads the complete-in-view sentence; (d) a screenshot clipped to `.working-canvas`, cut into an 8x8 grid, holds a pixel unlike the ring background in every cell lying wholly inside the fixture's parcel area. It runs on the measure build only (`npm run build:measure`; the flag takes the exe's path), launches the exe itself and refuses an app already listening on the CDP port; with no `--measure-build` argument it says why and exits 2. It is operator-run, and it is not in CI or in `npm run verify`. Exit 0 when (a) to (d) pass, 1 when one fails, 2 when the run is VOID (a precondition unmet, or (d) failing with no blank cell outside the first look's rows) or ends on a fatal error. The fixture must be `target/fixtures/manual-walkthrough/100k-happy-path.parquet` with sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 (the form's Amendment 2, item 2); any other file is VOID.

**What it proves not.** Any docs/08 figure, macOS or Linux, another file, the complete-in-view claim for any view but the fit, or that a pixel unlike the ring background is a feature.

## Recentre crossing spec (recentre-crossing-view-displaced-fix)

```
npm run e2e:recentre-crossing -- --measure-build <path to the measure build's exe>
```

`e2e/recentre-crossing.mjs` checks that a drag whose settled tick finds the target past the re-centring bound moves the frame's origin and does not move the view; that a double-click which carries the target past the bound moves no origin until its settle, and its zoom completes; and that a wheel notch after it then moves the origin without moving the view. It runs on the measure build only (`npm run build:measure`; the exe is `release/spatial-ide-shell.exe` under that build's target folder) and calls no DEV-only hook: it opens `100k-happy-path.parquet` through `window.__SPATIAL_E2E__.openPath`, drives Playwright's mouse over `.working-canvas`, and reads the view only from the shipped `[render-trace] view-state` lines (W is target plus origin, per axis) and two devtools screenshots. It launches the exe itself and refuses an app already listening on the CDP port; with no `--measure-build` argument it says why and exits 2. It is operator-run, and it is not in CI or in `npm run verify`.

Asserted, each as a named step: `case 1 (a)` (from the fit, n1 drags out and n1 back, then a closing pair: across each origin change W jumps by at most 4.0 drawing-buffer px per axis), `case 1 (b)` (the end W is within one drag's net length d of the start W, per axis), `case 1 (d)` (the edges of the drawn data that lie inside both the start image and the end image, meaning not on an image's outer edge, move by at most 4.0 drawing-buffer px; it fails if the end image has no drawn data), `case 2 (i)` (from the fit again, a drag out to just below the bound and then a double-click off centre: no origin change from the double-click to its settle), `case 2 (ii)` (the zoom after that settle is the zoom before plus 1) and `case 2 (iii)` (one wheel notch out and one in: W is continuous across the origin change at the wheel tick). Reported and not asserted, each on a line marked `REPORT`: `case 1 (c)` (the start and end images by the reproducer's image rule, N and the marked pixels' mean position; at the head's build the start image held less of the fixture than the end image at the same view, so (c) can differ with no displacement) and case 1's first and last `view-state` lines (target, origin and zoom, at full precision). Exit 0 when all six asserted steps pass, 1 when one or more fails and the run ends neither VOID nor on a fatal error, 2 when the run is VOID — among others when the fit line never arrives, case 1 has no origin change in a leg, case 2's drag-out cannot land inside its window, or an app is already listening on the CDP port — or ends on a fatal error, even after a step has failed; a VOID run is never a PASS. The images are written under `e2e/out/` (gitignored).

**Observe mode.** `--stall-observe <tag>` (RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 2.4) turns `e2e/stallObserver.mjs` on. It installs a 50 ms page heartbeat after each reload, runs its controls (a 2,000 ms idle, a 300 ms busy loop that must give one kept gap, the timer's resolution, one tick's cost, a clock check) and writes every `[stall-obs]`, `[render-trace] layers` and `view-state` line and each step's marks, in arrival order, to `e2e/out/stall-<tag>.jsonl` (opened with `wx`, never overwritten). It adds case 3 after case 2: "Zoom to layer" by a DOM click, observer only: it checks nothing about the map and records no PASS or FAIL, and the run ends VOID if the button is not found. `e2e/stallObserverRead.mjs` computes the readings from that file; its test is run by hand (`node e2e/stallObserverRead.test.mjs`) and is not in `npm run verify`. The measure build is the build the runs use. The sentence below that the suite takes no timing holds for the default path.

**What it proves not.** It takes no timing and makes no performance claim. It says nothing about a gesture ended by `pointercancel`, a dev build, or macOS and Linux. The 4.0 px tolerance is the file's own constant. Case 1 (d) reads only edges that lie inside both images, so it does not show why the start image held less of the fixture than the end image.

## Colour spec (shell-migration-milestone-4, PR B)

```
npm run e2e:colour
```

*Draft for the human's sight (the form's section 9 and Amendment 7 item 6): the entry follows `SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` section 4 (PB-E1 to PB-E5) and its sentences are not the human's wording.*

`e2e/colour.mjs` colours `filter-zoned.parquet` by `zone` through the Style tab's own controls on real WebView2, and records the fixture's sha256 before and after. It sets `LOCALAPPDATA` to a scratch folder, as `recording.mjs` does, and refuses an app that is already listening on the CDP port. The steps run in the order `PB-E1`, `PB-E5`, `PB-E2`, `PB-E3`, `PB-E4` and each is reported on its own; `PB-E4` is last because it stops the app. Asserted, each as a named step: `PB-E1` (the legend lists the zone cases, then No value, then Other; under one filter per zone and under `zone IS NULL`, the frame's dominant non-background colour is that entry's legend swatch, within 3 per channel, at fill opacity 1), `PB-E5` (a project saved through `e2eSaveProjectToFolder` holds the match in `workspace.style.layer.fill_color`, equal to the style document the page shows), `PB-E2` (the export through the dev seam `publishExportWithDestination`, as five independent checks: (i) the summary's `published_columns` is `Columns published: id, the geometry, and zone.`; (ii) the section's `.publish-columns` shows the summary's value; (iii) the manifest's schema names after `id` and the geometry are `["zone"]`; (iv) `style.json` carries the match the page shows; (v) the viewer's own resolver, `renderer/style-ts/src/style.ts` bundled in memory, draws each case in the legend's swatch colour and a NULL in the No value colour; a failure names the checks that failed and the ones that passed), `PB-E3` (One colour returns the style document to the literal `#4285f4`, removes the legend, disables the button, and, once a `[render-trace] layers` line has followed the click (a wait bounded at 10 seconds, which fails the step with the count before the click and the count it ended on), the frame's dominant colour is that fill) and `PB-E4` (after the app's process tree is stopped, the session history holds a `style.set` of `fillColor` whose value is the match the page showed, with a dependency naming `zone` and a type, followed as the last step by the One colour literal).

**What it proves not.** It takes no timing and makes no performance claim. `capturePixels` returns frame-wide colour bins, not a colour per feature, so `PB-E1` shows one zone at a time under a filter and reads the dominant bin; it does not show a single feature's pixel. It does not show the Other colour on screen: no value outside the cases is drawn. `PB-E2` drives the dev seam, not the native save dialog, and its check (v) shows the viewer's resolver, not the viewer drawing in a browser. `PB-E4` reads the history after the app is stopped, so it needs the process tree to end with the suite (the harness's waiting `npx` shim does that); it finds the colour by step as the first of exactly two `fillColor` steps and does not show it is the history's last step, because the One colour step (`PB-E3`) follows it. The fixture must be the shared copy; regenerate it only as `generate_the_filter_fixture` says. Each step's recorded mutation is in the file, above the assertion it fails.

## Reopen spec (b2-piece-1c-save-and-reopen)

```
npm run e2e:reopen
```

*Draft for the human's sight (the form's section 9 and item 2e): the entry follows `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 54 item 9 (E-REOPEN R1 to R9 and E-CHANGED), its E-REFUSED step follows `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` §3 and §4, and its sentences are not the human's wording. R10 follows `governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md` section 4, and its sentence is not the human's wording either.*

`e2e/reopen.mjs` saves a project from the real app on real WebView2 with `filter-zoned.parquet` (read only), then reopens it in the same window through the real `open_project` command, and reads the applied workspace from the page. As the Project spec does, it sets `LOCALAPPDATA` to a fresh scratch folder before it launches the app, launches its own app and refuses one already listening on the CDP port, and removes the scratch store and every folder it made (under the OS temp folder) at the end of every run.

The folders and files come through three DEV-only hooks (`src/e2e-test-surface.ts`): `e2eOpenProjectFolder` and `e2eRelinkFile` supply the picker's answer once to the click's own handler and return the outcome (`admitted`, `question`, `not_found`, a refusal's code, `dropped`, or `not-asked`), and `e2eReadWorkspace` returns the applied filter, clauses, style and view. `e2eRelinkFile` answers `not-asked` when the panel offers no re-link choice (`relinkOffer` in `src/admission/AdmissionPanel.tsx`): it offers one after `not_found` and after a reopen's refusal as `skp.project_target_unresolvable` with a `locator`, while no call is in flight.

Asserted, each as a named step: `R1` (the fixture is admitted from a project folder), `R2` (two clauses with the second off, a `#112233` fill and a camera pose), `R3` (the save through the hook; the file's locators include `project-relative` and its clauses read on, off), `R4` (reopening the open project is refused as `skp.project_open_elsewhere` with S9's own-window place; the open and its clauses are kept), `R5` (opening another file shows the first handle's `close_dataset` row at `ok`, read right after the call), `R6` (the reopen's `open_project` request carries answer and relink null at `ok`; filter, clauses, fill colour, opacity and the view equal the file's, the view bit for bit), `R7` (a save with no slot answers `not-asked` and leaves the file unchanged), `R8` (another file is opened first and P's `close_dataset` row read; a hand copy of the project then gives S8, whose text is read from its constant; the `same` choice opens it and `folders.json` lists both folders), `R9` (the data file moved: S11 names it, and the re-link slot's file opens the project), `R10` (data saved inside its project folder is renamed there: the reopen is refused as `skp.project_target_unresolvable`, the refused block shows the re-link choice, and the re-link slot's file opens the project) and `E-CHANGED` (the data file's mtime moved 60 s: the notice names `mtime` alone) and `E-REFUSED` (the saved clause is edited by bytes to name a column the data lacks, in its own folder; the reopen is admitted, the first look is refused as `skp.filter_unknown_column`, the panel shows the not-applied line and no Applied line, and Clear then shows neither and the map draws). A close row is known by its request text, not by a count, and the suite prints the Console's label and the entries newer than the row at each read.

`E-UNANSWERED` follows section 10 of `governance/forms/kernel/A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT-FULL-PREREGISTRATION.md` and runs after `E-REFUSED`, in a folder of its own: a copy of the fixture is filtered, coloured by `zone` and saved, and its mtime is moved 60 s; the reopen shows the new line with the line about the data; a save then writes `modified_ns` as the state `not-reported` and leaves the other members of `observed` as they were; the next open shows the line again; the real button sends the filter's step and the match's, both `ok`, and the line goes; after one more save the next open shows no notice. It takes no picture.

**What it proves not.** The native folder and file pickers: the hooks supply the answers, so only the operator's Part (the form's section 9) shows them. It takes no timing and makes no performance claim; every wait is a harness bound on a condition. The Console keeps 128 entries of each kind, so a row missing at its read right after its call fails the step by name rather than being searched for later. The recorded mutations are in the file's header. `E-REFUSED` records the card's text and switch after the refused reopen and does not assert them, and it does not claim that the map shows data before Clear.

## Second-open spec (b2-piece-1c-save-and-reopen, P4b)

```
npm run e2e:second-open
```

`e2e/second-open.mjs` runs two app processes at once on one machine store (a scratch `LOCALAPPDATA`, removed at the end). App A is the suites' own launch (`npx tauri dev`, the dev server on 5180). App B is the debug exe that A's launch built, started by `attachSecondApp` in `lib.mjs` while A is up, with a WebView2 data folder of its own and no dev server of its own: its page comes from A's. Asserted: `E-SECOND` (A saves a project into P; B's reopen of P is refused as `skp.project_open_elsewhere` with S9's other-window place and its run ended; after A opens another file, B reopens P for at most 40 tries, with 250 ms after each refused try, until `admitted`, and at the bound the step fails with the last code and says of `e2e/out/app.log`, read from the byte where this run's launch began, one of three things: how many bytes it read and whether the release thread's failure line is in them; that it read 0 bytes, that the log is empty and that the suite cannot tell from it whether the line was written; or that no log could be read) and `E-CRASH-UNLOCK` (B opens another file, A reopens P, A's process tree is killed with `taskkill /T /F`, and B's reopen of P is `admitted` within the same bound). The tries and elapsed milliseconds are printed as evidence, not a measurement.

**What the launch rests on.** A is started first. B cannot be given a debug port of its own (the exe carries the overlay's port, and the browser-arguments variable is ignored); when A holds the port on 127.0.0.1, B's browser takes the same port on the IPv6 loopback. That needs the machine's IPv6 loopback on. This was observed on this machine; it is not called documented. The launcher refuses, by name, if A does not answer on 127.0.0.1 or something already answers on the IPv6 loopback before B starts, and if B does not answer there or the two `webSocketDebuggerUrl` browser ids are the same; such a run is a failed run, never a skip.

**What it proves not.** The native pickers, any timing, or a second process on another machine's store. B's page comes from A's dev server and stays loaded after A's process tree is killed: E-CRASH-UNLOCK runs B's reopen after that kill and asserts nothing else of B after it. In the runs of this piece where the file was looked at, `e2e/out/app.log` stayed at 0 bytes; with such a log the step cannot tell at the bound whether the release thread's failure line was written.

## Colour by refill keeps the view spec (colour-by-refill-keeps-the-view)

```
node e2e/colour-refill.mjs [--fixture <path>]
```

`e2e/colour-refill.mjs` (E-RK1) opens `colour-refill-300k.parquet` (300,000 features, made by `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture` into this checkout's `target/fixtures/manual-walkthrough`; `--fixture` names another copy) through `window.__SPATIAL_E2E__.openPath`, waits for the open's first look to plan, zooms out by the mouse wheel until the status bar says that attributes were not held, pans by pointer, then applies Colour by `zone` through the Style tab. It asserts (a) that the first `candidate-first-look-view-planned` session-log line after the Colour by has a box equal, within a pixel's world span, to the view shown before it (computed from the last `view-state` render-trace line at the canvas's client size), (b) that the resident feature count (`residentCounts`) then exceeds the first look's 10,000, and (c) that the not-held status still stands. It records the zoom steps taken, the generator's feature count (300,000, restated in the script, not read from the file) and the fixture's sha256, before and after the run. Exit 0 when (a) to (c) pass, 1 when one fails, 2 when the run is VOID, with its reason printed: among others, when the fixture is missing, the open is not admitted, a wait or a settle runs out, the not-held status never stands, the pre-view is not away from the fit, input reaches the canvas after the Colour by, the client size changes, or the fixture's sha256 changes during the run. When an app already listens on the debug port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2. It is operator-run and not in CI or in `npm run verify`.

**What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, or the refill's view on the baseline arm.

## The store of a launched app (scratch store)

*Draft for the human's sight (the node e2e-suites-run-on-a-scratch-store-by-their-own-code, ADV-2026-11-30-19 items 3 and 5): its sentences are not the human's or the advisor's wording.*

A suite that launches the app (`attachOrLaunch`, `attachOrLaunchExe` in `lib.mjs`) runs it on a store of its own: a fresh, empty `LOCALAPPDATA` made with `mkdtemp` under the run's temporary folder (`os.tmpdir()`), named `spatial-store-<random>`, one per launch; the line `e2e: the launched app's store is <folder>` says which. The launched app is given that folder as `LOCALAPPDATA` in its own environment only (the suite's `process.env` is not changed), and its store under it (the session history, the projects) follows. On Windows the publish audit log stays where it is without this piece (under the `LOCALAPPDATA` the suite inherited, the user's own store when the command does not set that variable, when no `SPATIAL_IDE_AUDIT_LOG` is inherited and that `LOCALAPPDATA` is an absolute path), for each form of path `scratchStore.test.mjs` tests: the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` as follows. An absolute path here is a drive letter and a colon followed by `\` or `/`, or two backslashes followed by a character that is not a separator (a UNC path, the long-path prefix included); an empty value, a root without a drive and a drive without a root are not. A non-empty `SPATIAL_IDE_AUDIT_LOG` that the suite inherited is passed through as it is, on each kind of store. An empty one is replaced, on each kind of store, by the relative name `spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty`. With none inherited and a fresh store, the app is given `spatial-ide\audit\publish.jsonl` under the inherited `LOCALAPPDATA` when that is an absolute path, and the relative name `spatial-e2e-inherited-LOCALAPPDATA-not-usable` when it is not, unset included; with none inherited, a kept folder or the own store changes nothing here. The kernel refuses a relative override, so the launched app refuses a publish on either name (read from the code, not observed in an app run). On any other platform the launcher sets no `SPATIAL_IDE_AUDIT_LOG` (the app carries the one the suite inherited, if any), and the fresh folder is not the app's store there, since the app's data directory does not come from `LOCALAPPDATA` off Windows (`engine/src/app_dirs.rs`). `resolveAuditLogPath`, through which `publish` and `selection` read the log's path from the suite's own environment, throws, naming `SPATIAL_IDE_AUDIT_LOG`, for one that is present and not absolute, empty included, and, with none present, naming the variables it read when none of them is an absolute path; `selection` reports its message where it reports a missing log. A second app (`attachSecondApp`) is given the store and the `SPATIAL_IDE_AUDIT_LOG` that this process's launch gave the first app, none where the first was given none; after an attach, with no launch by this process, its `LOCALAPPDATA` and `SPATIAL_IDE_AUDIT_LOG` are the suite's own. The app's session log does not move: Tauri's `app_log_dir()` resolves the local application-data folder through `SHGetKnownFolderPath`, which does not read the variable, and the suites that read the session log (`regression`, `residency-harness`, `source-changed`, `source-watch-idle`, `colour-refill`, `conditions-baseline`) build its folder from the `LOCALAPPDATA` they inherited, so they find it, under `<the user's local application-data folder>\dev.spatialide.shell\logs`, only while that variable is the user's own folder, as it is when the command does not set it. A `LOCALAPPDATA` whose last name begins `spatial-` (the suites that make their own folder, or a tester's folder so named) is kept as it is (the app's store is that folder). A `LOCALAPPDATA` that the command sets to any other folder is replaced, not kept: the line names the folder the app was given. A command that sets `LOCALAPPDATA` to a folder other than the user's own, kept or replaced, leaves the suites that build the session log's folder from it looking for it under that folder, where the app does not write it; a command needs no store line, since a launch makes its own store. With `SPATIAL_E2E_OWN_STORE=1` and no `LOCALAPPDATA` set, the app is given none. The user's own store is used only when the command sets `SPATIAL_E2E_OWN_STORE=1`. A suite does not attach to an app already listening on the CDP port, whose store it cannot know, unless the same word is set; without it the launch stops with a line that names the word. Test: `npm run test:scratch-store`.

A suite that another suite starts attaches to the app listening on the CDP port, without checking that app's store, when the starting suite names to it the store its own launch gave that app (in `console`'s run that app is `console`'s own, which holds the port while it runs; if it has exited before `REGRESS'`, `regression` finds no app, launches one as the last sentence below says and leaves it running, and `admission`, if `regression` passed, attaches to that app while its line names `console`'s store, not that app's): `console` sets `SPATIAL_E2E_STARTER_STORE=<that folder>` in the environment of the two suites it starts (`regression`, `admission`), and only when it launched the app (when it attached under `SPATIAL_E2E_OWN_STORE=1`, the started suites inherit that word, as before). A started suite that has the name attaches without `SPATIAL_E2E_OWN_STORE` and prints one line that says so and names the store; without the name the refusal above stands. `SPATIAL_E2E_STARTER_STORE` is a variable of its own and `SPATIAL_E2E_OWN_STORE` keeps its one meaning, the user's own store. A suite that has the name and finds no app listening makes a store of its own as any launch does, and does not use the user's own store, even if it inherited `SPATIAL_E2E_OWN_STORE=1`.

## Conditions spec (shell-migration-milestone-5, PR A)

```
node e2e/conditions.mjs [--fixture <path>]
node e2e/conditions-baseline.mjs [--fixture <path>]
```

<!-- Drafted by the build worker of PR A, not the advisor's or the human's words; the P6 sight of the sitting reads it. Neither suite was run by the build that added it: the run is the tester's. -->

`e2e/conditions.mjs` (C-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It opens a scratch copy of `100k-happy-path.parquet` (made by the manual-walkthrough fixture generator into this checkout's `target/fixtures/manual-walkthrough`; `--fixture` names another copy), saves the project through `e2eSaveProjectToFolder` into a new folder, and checks that the strip's top is a `.save-notice` and the save notices are two: a first line that begins with the owner's saved notice and ends with a time in brackets as `HH:MM:SS` (matched by its form, never by a literal time), then the owner's withheld-mark notice; and S-3 at 1. Step 1b then saves again once the page's clock has passed into a later second than its reading after step 1, and checks that the first save's element is no longer connected, that the strip's top `.save-notice` carries the alert role and shows text that differs from the first save's line, and that no `.condition-occurrences` stands; it does not check what a screen reader announces. It then touches the copy's mtime (its sha256 unchanged) and pans, and checks that the top is session ended with S-3 at 2, that S-3 opens Activity on the Problems tab, that Problems lists the top row (S-10) and the two `.save-notice` rows, that `.canvas-session-ended` and each `.save-notice` are in the DOM once, and that no viewport-refusal or stream-terminal condition stands. It reopens the copy; once the reopen is admitted it waits, within the suite's bound, for session ended and the save notices to go, fails if any still stands at that bound, and then checks that Problems shows S-4, failing on any other reading.

`e2e/conditions-baseline.mjs` (C-E1) pins the baseline arm once before the first open, with a readback, and opens a scratch copy of `over-ceiling-refused.parquet`. It checks that the canvas refusal is the strip's top with no S-3 and no S-5 line, clicks the Filter panel's Clear, which asks for the open's unrestricted look again, and checks that the same refusal is raised again as one condition (S-5 with {n} 2, no record notice, Problems with one row), touches the copy's mtime and pans, and checks that session ended is the top with S-3 at 1 (or at 2 only when this launch's session log, in the app's own log folder, holds after the write a `stream-terminal-failure` line opening `engine.source_changed`). It clicks S-3, dismisses the canvas refusal and reopens the copy. Once the reopen is admitted it waits, within the suite's bound, for the old session's block to go, and fails if the block still stands at that bound; it then passes when Problems shows S-4, or when the new open's canvas refusal is the strip's top with no S-5 line and Problems lists only the top's row, and fails on any other reading. The run is VOID when no session log of this launch holds its own canvas-refusal line, or when the log read after the settle is not the file read at the write.

Each exits 0 when all checks pass, 1 when one fails (step 4's wait for the old conditions to go included), and 2 when the run is VOID: the arm, the fixture, any other wait that timed out, any other `throw new Void` in the suite, or a fatal error while the steps run. When an app already listens on the CDP port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2. A launch that fails also ends the run with exit 1, before any check. Neither is in CI or in `npm run verify`.

**What they prove not.** Any docs/08 figure, macOS or Linux, another file, a timing, or a viewport refusal that is not a session-ended refusal on the shipped arm (no step or hook produces one on demand; the real App unit tests C-A1 and C-A3 prove its raise).

## Declare-session spec (identity-declaration-route-for-session-tier)

```
npm run e2e:admission
```

<!-- Drafted by the build worker of identity-declaration-route-for-session-tier, not the advisor's or the human's words. The step was not run by the build that added it: the run is the tester's. -->

`e2e/admission-remediation.mjs` gains the step `DECLARE-SESSION'` (E-1), after `MAP'`. It opens `no-id-column.parquet` (the manual-walkthrough fixture the suite already uses) through `window.__SPATIAL_E2E__.openPath` and checks that the open is on the session tier, as `MAP'` does. It then drives the real DOM and not `openPath`: it clicks the summary of `.admission-declare-identity`, checks that the candidates are exactly `parcel_key` with none checked, clicks that radio and then "Declare this column", and polls, with a declared bound of 120 s, for the summary's Identity row reading `mapped:parcel_key — verified-at-open-full-file` with no "Session identity" row left.

It exits as the suite does: 0 when every step passes, 1 when one fails. It is operator-run and not in CI or in `npm run verify`.

**What it proves not.** The words of the control (they are the advisor's words as the words commit set them), any timing, macOS or Linux, a project saved and reopened after the declaration (the operator Part's rows do that), or a file whose key is narrower than 64 bits (the kernel test K-2 does that, and no walkthrough fixture holds one).

## Row-position spec (text-id-opens-for-the-session-by-row-position)

```
npm run e2e:admission
```

<!-- Drafted by the build worker of text-id-opens-for-the-session-by-row-position, not the advisor's or the human's words. The step was not run by the build that added it: the run is the tester's. -->

`e2e/admission-remediation.mjs` gains the step `TEXTID'` (E-1), after `DECLARE-SESSION'`. It drives the real DOM: every choice is a click on the page's own button, never `openPath` with an option. (a) `text-id-no-integer-refused.parquet` (a text `id` and no other integer column; regenerate it with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_text_id_no_integer_refusing_fixture -- --ignored --nocapture`) refuses as `engine.identity_unusable` with no candidate listed; the choice's button is offered with its label; a click opens the file, the summary shows the choice's line and the engine's session statement, features draw, and the filter `id = 'key-1'` is refused as `skp.filter_identity_alias_ambiguous`. (d) The project is saved to a scratch folder through `e2eSaveProjectToFolder`; the step reads `project.spatial` from disk and requires `"identity": null` and no `set_aside`. The saved open of (a) is still in the window and the kernel holds the project it wrote, which makes a reopen of the folder refused as open elsewhere before the engine is asked; so the step then opens `no-id-column.parquet` (it admits) and waits for the close of (a)'s open, which is a new `close_dataset` row at `ok` in the app's Console whose request is not among those read before the open (as `e2e/reopen.mjs` waits at its R5), polled to a harness bound of 30 s that fails the step by name; the reopen is not retried. `e2eOpenProjectFolder` then reopens the folder, the reopen is refused for the same `id` with only the choice offered and no declaration form, and a click opens it with the choice's line. (b) `dupkey-refused.parquet` is offered the choice and, chosen, opens. (c) `no-id-column.parquet` opens on the session tier with no choice offered and no choice line. The suite sets `LOCALAPPDATA` to a scratch folder before it launches the app. At the end it tries to remove that folder, names it if it cannot, and leaves the app running, so stop that app before you run another suite: its store may be gone. A run that attaches to a running app uses that app's own store, and the save in (d) adds a project to it.

It exits as the suite does: 0 when every step passes, 1 when one fails. It is operator-run and not in CI or in `npm run verify`.

**What it proves not.** The words of the choice and its lines (they are the advisor's words as the words commit set them; the step compares the two it needs with copies of them), any timing, macOS or Linux, the native folder picker (the operator's Part), or that no step defaults the choice (the unit tests S-T1 and S-T2 and the code do that). M-25, the choice not rendered, is the step's own mutation. The build did not run the step; the tester's series at 8acd4015 ran it, and under M-25 the step failed at (a), the choice not offered (`state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-2-at-8acd4015-tester-report.md`).

## Recorded-declaration spec (text-id-reopen-with-a-recorded-declaration)

```
npm run e2e:admission
```

<!-- Drafted by the build worker of text-id-reopen-with-a-recorded-declaration and corrected by the advisor (ADV-2026-11-27-30 item 3; ADV-2026-11-27-31 item 6; ADV-2026-12-10-32 item 5); not the human's words. The step was not run by the build that added it: the run is the tester's. -->

`e2e/admission-remediation.mjs` gains the step `TEXTID-C1` (E-R1), after `TEXTID'` and before `DUPKEY'`. Its opens and its save go through the suite's hooks (`openPath`, `e2eSaveProjectToFolder`, `e2eOpenProjectFolder`), and the refusals' codes are the hooks' answers; each choice is a click on the page's own button, and the field rows and the owner line are read from the refusal block under the panel, once it shows. Each wait for a close is for a `close_dataset` row at `ok` in the Console, as `e2e/reopen.mjs` waits at its R5: at (3) a new one, and at (4) the one whose request text is that of the `describe` row of the control's open. (1) `text-id-no-integer-refused.parquet` is refused as `engine.identity_unusable`, the choice is clicked, and the open is saved to a scratch folder. (2) That folder is copied, and in the copy's `project.spatial` the one line `"identity": null` is replaced by the three lines that record `{"column": "id"}`, in the layout the project file's writer gives them; the reader refuses a file whose bytes are not that layout. (3) The control. `no-id-column.parquet` is opened first, and the step waits for the close of step (1)'s open: the project a first save wrote stays held while the saved open is in the window, and its reopen is then refused as `skp.project_open_elsewhere`. After the wait, the reopen of the first folder is refused as `engine.identity_unusable` with a field row `identity_source` reading `file:id` and the choice offered, and a click on the choice opens it with the choice's line. (4) `no-id-column.parquet` is opened again to replace the project in the window, the step waits for the close of the control's open, and the first folder is removed, so that step (5) reaches the engine: a reopen of a project that another open holds is refused as `skp.project_open_elsewhere`, and the kernel asks about a folder while the project's first folder still holds the project. (5) The copy is opened through `e2eOpenProjectFolder`, which must answer `engine.identity_unusable` at its first call; an answer of `question` or `skp.project_open_elsewhere` fails the step by name. The refusal block must show the field row `column` reading `id`, the field row `identity_source` reading `mapped:id` and the owner line R-ENG, and the page must hold no button of the choice.

It exits as the suite does: 0 when every step passes, 1 when one fails. It is operator-run and not in CI or in `npm run verify`.

**What it proves not.** The words of R-ENG (the step compares the line with a copy of it), any timing, macOS or Linux, the native folder picker or a project file edited in place (row AH8 of the operator's Part AH), a project that a save wrote with a declaration of `id` (the kernel test K-R1 does that), that no form shows beside the refusal, or a recorded declaration of a column other than `id`. M-RD8, `rowPositionOffer` without its check of `identity_source`, is the step's own mutation. The build did not run the step; the tester's run at f7770e1a did, and under M-RD8 the step failed at (5), the choice offered (`state/consults/gates/2026-12-01-text-id-reopen-with-a-recorded-declaration-e-r1-at-f7770e1a-tester-report.md`). After that run the step's waits were corrected and its reads of the refusal were put under the panel; what it asserts did not change.

## Recovery offer spec (b2-piece-1c-step-3-recovery-offer)

```
node e2e/recover.mjs
```

`e2e/recover.mjs` is E-RECOVER: a killed run's session is offered at the next start, Recover brings it back, and Discard removes it once its question is answered, on real WebView2 with `filter-zoned.parquet`. It sets `LOCALAPPDATA` to a scratch folder before `lib.mjs` loads, launches its own app eight times on that store when every step passes (each after the earlier app's CDP port is free) and refuses an app already listening. Steps: `RUN-1` (open, apply `zone = 'residential'`, commit a `#112233` fill colour, kill the process tree, read two chained steps from `history.jsonl`); `RECOVER` (the offer has one entry naming `filter-zoned.parquet` and a time; Recover; `e2eReadWorkspace` shows the filter and the fill colour; the entry leaves the list; no reopen notice; one more fill-opacity step is recorded and, after a kill, its `parent` is the last kept id); `DISCARD` (a third start offers the record; Discard asks, and the folder is still in the store; the answer Discard; the folder is gone from the store); `A1` (two records, Layers at 260 px: the first entry's Discard is pressed twice at one point, and each press only asks; the question is answered with Discard, and once the page shows the answer the same point is pressed again and brings no question; the Console has one `discard_recoverable` row and no `recover_session` row, and one record's folder is left); `A2` (two records, Layers at 200 px and a file open before: the first entry's Recover is pressed, and once the page shows the answer the same point is pressed again; one `recover_session` row and no `discard_recoverable` row).

Run it from `frontends/shell`. It needs `target/fixtures/manual-walkthrough/filter-zoned.parquet` (regenerate: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`). It exits 0 when every step passes, 1 when one fails (a missing fixture or an app already listening among them) and 2 when its deadline passes; it is operator-run, not in CI. **What it proves not.** The recover's check against changed data, the native pickers, any timing, and the operator's reading of the offer's words.

## Open over changes spec (an-open-over-changes-not-saved-in-a-project-asks-first)

```
node e2e/open-over-changes.mjs [E9a] [E9b] [E1] ... [E8]
```

E1, E2, E9a (the window made lower) and E9b (a press on the panel's ground): where the question of an open during an export stands, for a real press on Open (through the dev slot `e2eSupplyOpenFile`) and on each Recover of a start's list, on its own scratch store. E9a and E9b run first, since each needs exactly one entry in the start's list. It needs `filter-zoned.parquet`, `100k-happy-path.parquet` and `slow-filter-scan.parquet` under `target/fixtures/manual-walkthrough/` of `C:\dev\spatial-ide`. A step whose export had ended at the reading is inconclusive, never a pass.

E3 to E8 are the question before an open over changes that may not be saved, and one open at a time, each answered by a real click:

- E3: after a Recover, a second Recover asks, and Keep sends no `recover_session`.
- E4: going on keeps the outline width that the second session did not set.
- E5: an open over an applied filter asks, and Keep sends no `open_dataset`.
- E6: Recover is disabled while a slow open runs, and enabled at its Cancel. A slow open that had ended at the reading is inconclusive.
- E7: after a recovered filter is saved, the next open does not ask.
- E8: with an export running, the export's question that follows comes off and under the pointer, and a second click does not answer it. It has two cells: Open (the bottom end), where its buttons stand at the same place before and after they go live, and the first Recover with Layers at 200 px (the top end), where the block that follows is as high as the answered one. A cell in which the least height plays no part is inconclusive, never a pass.

## Jobs spec (shell-migration-milestone-5, PR B)

```
node e2e/jobs.mjs [--slow <path>] [--fixture <path>]
```

<!-- Drafted by the build worker of PR B, not the advisor's or the human's words; the P6 sight of the sitting reads it. The suite was not run by the build that added it: the run is the tester's. -->

`e2e/jobs.mjs` (J-E1, J-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It reads the Jobs words by name from `src/jobs/jobs.ts`, and checks that Activity lists the Jobs tab. J-E1 opens `slow-filter-scan.parquet`, waits for the first look to settle and applies the slow predicate through the Filter panel (as `filter-panel.mjs`'s FIND' does), then checks, on the reading where `button.filter-cancel` first stands, that the Jobs scan row stands with its Cancel; it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone, that `.residency-status` is the owner's relinquished statement, and that `.scan-incomplete` stays absent over a bounded window. J-E2 opens `100k-happy-path.parquet`, opens the Export section, takes the summary through `publishSummary` and starts the export through `publishExportWithDestination` without waiting for it; on the reading where the Export section's own Cancel first stands (it is shown only once the export's first progress event has arrived), it checks that the export row stands; it clicks Cancel in the row and checks that `Nothing was cancelled.` does not show while the export runs, that the Console gains one `binding_publish_cancel` row, that the export's outcome is `cancelled`, and that the row leaves when the export ends. It exits 0 when all checks pass, 1 when one fails, and 2 when the run is VOID (the arm, a fixture, a hook, a scan never seen in flight, an export that ended before its Cancel could be pressed, an export that ended before the cancel took effect, or any other wait that timed out) and no check has failed; a Jobs tab or row that never appears while its job runs, a wait after a Cancel click that times out, and a check that failed before a VOID, is a failure, exit 1.

**What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, the native Save picker, or a Cancel pressed while the Save picker is open (the run has no cancel token then, so the row shows `Nothing was cancelled.`). J-E1's check that the row and `button.filter-cancel` are gone also passes when the scan ends by itself before the Cancel takes effect: both endings leave the same page, and J-E1's next check, the relinquished statement, which only a scan Cancel produces, tells them apart. J-E1's FAIL on a failed Cancel click while `button.filter-cancel` still stands is unmutated: it has no recorded mutation and can turn a VOID into a FAIL, never a FAIL into a PASS. A Cancel that reaches the host after the export's token is removed answers false, so S-11 shows on a row that stands until the export ends, and the suite records that as a FAIL at the check that S-11 does not show together with a VOID at the check of the outcome and does not turn the FAIL into a VOID, because a Cancel that asks with a wrong key would show the same two lines.

## Webview chrome line (the reload keys, Parts A and B, E-1)

`e2e/source-watch-idle.mjs` carries one step for this piece, `E1-webview-chrome-line` (the suite has no other entry here; there is no npm script for it, so it is run as `node e2e/source-watch-idle.mjs` from `frontends/shell`). The step runs straight after the mount-readiness gate, before `W1-open`, asserts `launched: true`, reads the newest `session-*.log` in the folder `newestSessionLog` resolves, and fails unless the stamp in that file's name is at or after the second the suite took before its launch; a log another process opens there after the launch is not told apart. Asserted: exactly one line there holds `webview-chrome`, it is written at `info`, and its text is exactly `webview-chrome context_menus=on accelerator_keys=on`. In the dev build the decision is on for both settings, and both read back on. The expected text is one fixed string in the suite's source, `unread` in the commit that lands Part A alone and `on` in the commit that adds Part B; the step never accepts both. It waits for nothing and retries nothing, and, as the rest of the suite does, it returns early when the 100k fixture is missing.

**What it proves not.** It runs on the dev build only: the installed build's off arm (`context_menus=off accelerator_keys=off`) has no automated test, and the step says nothing about whether a key or a menu item still reloads that build, which is owed to the human's press. It reads the log file, not the webview's settings.

## Webview chrome line, the off arm (the reload keys, Amendment 22 item 1)

`node e2e/webview-chrome-off.mjs --measure-build <path>`, run from `frontends/shell`. It takes its launch second before it launches the measure exe it is given, refuses an app already on the CDP port, waits for `.app-header`, and then reads three things. O-1: the newest `session-*.log` in the folder `newestSessionLog` resolves, and fails unless the stamp in that file's name is at or after the launch second, checked from the name before the file is opened. O-2: exactly one line there holds `webview-chrome`, it is written at `info`, and its text is exactly `webview-chrome context_menus=off accelerator_keys=off`; it waits for nothing and retries nothing. O-3: with the focus on `#region-map`, Control+KeyK sent by `page.keyboard.press` leaves the focus on `.command-input`, and the step records where the focus is. It stops the app it launched once the launch has returned (a launch that fails after the exe has started, while connecting or finding its page, leaves it running), prints one PASS or FAIL line for each step it runs (O-2 runs only when O-1 passes), and exits non-zero on any FAIL. It writes into the installed app's own session-log folder (the identifier `dev.spatialide.shell`), so it runs only while the human's app is closed; list the folder before and after each launch, and remove nothing from it.

**What it proves.** That the newest `session-*.log` in that folder, stamped at or after the launch second, holds the off line exactly once, at `info`, and that Control+KeyK sent through the harness to the measure build it launched moves the focus from `#region-map` to `.command-input`. A log that another process opens in that folder after the launch is not told apart from the run's own; the run rules above cover that, the script does not.
<!-- What it proves: a log another process opens in the folder after the launch is not told apart; the case arises only under the instrumented measure build this script launches, so it does not block (row 1107, F1; AUTONOMY §31). -->

**What it proves not.**
- what any key or a right-click does;
- the first-document question: O-3's press lands on the first document;
- anything of the installed build itself: the measure build carries the CDP port and the instrumented page, is built `--no-bundle` and is not installed;
- that a key sent through the harness passes the same handling as a key pressed by hand (the repository's own record is `e2e/command-bar.mjs`, its header).

The human's press stays owed.

## Wide-decimal spec (wide-decimal-above-precision-38-read-as-a-number)

```
npm run e2e:wide-decimal
```

`e2e/wide-decimal.mjs` opens `wide-decimal.parquet` (fixture W: five polygons, `k` an integer, `zone` text and `d` a decimal of precision 39) on real WebView2 and reads the page. The fixture is written by `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_wide_decimal_fixture -- --ignored --nocapture` and copied by the suite, which never writes it; `SPATIAL_E2E_WIDE_DECIMAL_FIXTURE` names another place for it. As `reopen.mjs` does, it sets `LOCALAPPDATA` to a fresh scratch folder, launches its own app and refuses one already listening, and removes its folders at the end.

Asserted, each as a named step: `E-OPEN` (the field list after `@` shows `d` with `Decimal256(39, 0)`; a feature inspected on the map gives a Feature tab line that names `d` among the fields not shown; the Table has `k` and no `d`; Colour by offers `zone` and not `d`), `E-FILTER` (the condition `"d" = 1` is refused with `skp.filter_column_not_filterable` in the bar; `"k" = 3` applies) and `E-REOPEN` (the project saved with `"k" = 3` is edited by bytes to `"d" = 1` and reopened through the window: the reopen is admitted, the strip shows the same code and the filter panel's line says the saved filter was not applied; the strip, the filter panel's line and the Feature tab are each recorded whole in the step's note and the Feature tab's text is not asserted). The fixture's sha256 is read before and after and must be equal.

**What it proves not.** Values, a nested decimal's own type, and any timing: every wait is a harness bound on a condition and the suite makes no performance claim. What the Recover path does with a recorded filter step that names such a column is not run and not claimed. The native pickers are not exercised: the hooks supply the folder.

## A tile whose stream failed part-way is asked for again (a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan)

```
npm run e2e:broken-row [-- --fixture <path>] [--strip none|shown]
```

`e2e/broken-row.mjs` opens `broken-last-row.parquet` (50,001 points; the last row's WKB is cut short; made by `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_last_row_fixture -- --ignored --nocapture` into this checkout's `target/fixtures/manual-walkthrough`) through `window.__SPATIAL_E2E__.openPath`, waits for a `candidate-tile-terminal` session-log line whose kind is not `Completed` (its tile is K) and for the render trace to be quiet, drags a small distance with the 20 m square still in view, and reads the status line (`.residency-status`) every 100 ms until the trace is quiet again. It asserts (a) that line is `ProducerFailed` with a detail beginning `engine.wkb: `, (b) the status line before the drag is the failure sentence, (c) a second terminal line names K from another stream after the drag, (d) no reading after the drag is the complete sentence and the one at quiet is the failure sentence, (e) the fixture's sha256 is the same before and after. Exit 0 when (a) to (e) pass, 1 when one fails, 2 when the run is VOID (no failed tile within the wait, no batch line for its stream, the square out of view after the drag, the open not admitted, a settle that runs out, or another error that ends the run after the app is up). When an app already listens on the debug port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2. It is operator-run and not in CI or in `npm run verify`.

With `--strip none|shown` (a-failed-load-says-its-cause) it also reads the attention strip (`.canvas-refusal[role="alert"]`) twice: E-B4 at quiet before the drag and E-B5 at quiet after the second failure. `none` expects nothing on the strip at each (the base); `shown` expects one report each time (the lead LF-1, the code `engine.wkb`, a message beginning `wkb: `) and, at E-B5, no `Raised` line. Without the option they are not read. Both count in the exit code.

**What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, or a first look that fails.

## What the status bar says after a first load that failed (a-failed-first-look-the-three-untrue-sentences)

```
npm run e2e:failed-first-look -- --at base|head [--fixture <path>] [--strip none|shown]
```

`e2e/failed-first-look.mjs` opens a scratch copy of `broken-first-row.parquet` (5,000 points; row 0 is a point cut short, its box 1 km west of the other 4,999; made by `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken_first_row_fixture -- --ignored --nocapture` into this checkout's `target/fixtures/manual-walkthrough`) and reads the status bar's line (`.residency-status`) at five steps, comparing each with the column of the form's section 5 that `--at` names: `base` for the sentences before the change, `head` for the ones after it. E1 opens the copy (the first look fails at row 0, nothing is drawn). E2 applies `id > 0` (the look leaves row 0 out and reads whole). E3 clears the filter (the look fails again, now with a grid). E4 saves the project into the folder that holds the copy, opens a scratch copy of `filter-zoned.parquet`, opens the project, opens the other file again, opens the project again, then clears; each open waits for the close of the one before it (a `close_dataset` row at `ok` in the Console, as `reopen.mjs` waits at its R5), and both opens of the project must be admitted. E5 touches the modification time of the copy while the map is idle, as `source-watch-idle.mjs` does, and waits for `.canvas-session-ended`. The suite never writes the fixture or `filter-zoned.parquet` (read from the main checkout's fixtures folder, copied into the run folder); it prints the sha256 of the fixture and of the scratch copy before and after the try, and they must be equal. As `reopen.mjs` does, it sets `LOCALAPPDATA` to a fresh folder under the run's folder, launches its own app and refuses one already listening; when the environment sets no `SPATIAL_IDE_AUDIT_LOG` it puts one under the run's folder. The run folder is kept. Exit 0 when all five steps meet their column, 1 when one does not, 2 when the run is VOID (an open refused, a save not asked, a bound that ran out before a step could read), 3 when the app did not come up. It is operator-run and not in CI or in `npm run verify`.

With `--strip none|shown` (a-failed-load-says-its-cause) it also reads the attention strip (`.canvas-refusal[role="alert"]`) at the end of E1, E2 and E3 as E-B1, E-B2 and E-B3. `none` expects nothing on the strip at each (the base); `shown` expects one report after E1 (the lead LF-1, the code `engine.wkb`, a message beginning `wkb: `), an empty strip after E2 and one report again after E3. Without the option they are not read. Both count in the exit code.

**What it proves not.** The first look failing after its tiles (it would need a first load that outlasts a zoom and then fails; that rests on the session's unit tests), any docs/08 figure, macOS or Linux, any timing (every wait is a harness bound on a condition), or that trying again works.

## Unplaced-rows spec (covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown)

```
npm run e2e:unplaced-rows [-- --only clean|counted|view]
```

`e2e/unplaced-rows.mjs` drives the real app and kernel over two files made by `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures -- --ignored --nocapture generate_the_unplaced_` (under `target/fixtures/manual-walkthrough/`; the third file that command writes, `unplaced-share.parquet`, is for the timed runs):

- `unplaced-clean.parquet`, sha256 `c93a1cae2706a400ddc867aa68709a45f5bf9005d75f8c333d8b12bf81303cfd`: 11,000 sound squares, and 1,000 whose covering box is missing or broken, in one cluster 8 km east.
- `unplaced-counted.parquet`, sha256 `e1fb5c81c27aeb957aa54dd62c2cf12cddb7e15009be6fbd3c5f72596a1deee1`: the same and 3 rows the polygon decoder refuses.

E1 and E2 (`clean`): a row whose box is NULL is drawn and read by hover, again after a move away and back, from one query. E3 and E4 (`counted`): the status line never says every feature is shown, and gives the count, then the count under a filter. E5 (`view`): the statement's rows do not move the view; Zoom to layer takes them in. The files' sha256 is read before and after. `e2e/unplaced-rows-timing.mjs` holds the timed runs Q1 to Q5 and the receive split Q6 on a measure build (its own head comment).

**What it proves not.** The row limit, the vertex share and a refused or cancelled statement (the unit tests), any docs/08 figure, macOS or Linux, or any timing.

## A stream whose connection failed (the-page-cancels-a-stream-whose-connection-failed)

```
npm run e2e:failed-connection -- --at base|head --file <path> --out <folder> --e1|--e2|--e3|--e4|--e5
```

`e2e/failed-connection.mjs` makes data channel connections fail in real WebView2: `page.evaluate` replaces `window.WebSocket` before the file is opened, and sends the next n connections of the data channel to a loopback port the suite opened and closed. `--file` is the file BA of the form's section 6, whose sha256 the suite checks. E1 (one failure, at the open) reads the status line, the Console's `cancel` rows and this launch's own session log, copied into `--out`. E2 (four failures, by the open and three Applies, then a fifth request over a working connection, within 25 s of the open) reads whether the fifth is refused with `engine.connections_exhausted`. Exit 0 as the column `--at` names has it (the close line only where the log was read; the last line says when it was not), 1 not, 2 VOID, 3 the app did not come up. It is operator-run and not in CI or in `npm run verify`.

E3 (four connections that are never answered, by the open and three Applies, then a fourth change): at `--at base` that change is refused, and the panel is pictured; at `--at head` it is not refused, and each of the four replaced looks has a `cancel` at ok. E4 holds the four stream connections itself, with four tickets it asks for and does not redeem, applies `id >= 1` over a filled map, waits 5 s, gives the tickets back and pans once: at the head the status line says the view was not loaded, inside the window, and the pan brings the map back; at the base no sentence stands. E5 does the same on a map whose first connection failed, so that it never drew: at the head the pan sends one request with no area; at the base it sends none.

**What it proves not.** That a connection fails in ordinary use (the suite makes the failures itself), why one would, any docs/08 figure, macOS or Linux, or any timing.

## Complete sentence on a move spec (a-complete-sentence-does-not-outlive-a-camera-change)

`node e2e/complete-sentence-on-a-move.mjs --at base|head --file <100k-happy-path.parquet> --out <folder>` records the order of the status line's changes, the view-state lines and the tile requests over five steps (a drag onto new ground, a wheel turn in, a drag back, ten wheel turns out, a double click and an arrow key), judges that order alone and takes one picture for the human that is not judged; its header says what each step reads and when it is VOID. It is operator-run, makes no claim about time, and is not in CI or in `npm run verify`.

## Click that finds nothing spec (a-click-that-finds-nothing-while-the-view-is-still-filling)

`node e2e/a-click-that-finds-nothing.mjs --at base|head --parcels <100k-happy-path.parquet> --no-box <12000.parquet> --line <line-l1.parquet> --point <point-p1.parquet> --out <folder>` reads what a click that finds nothing says and does on whole ground, on a file with no box column, under a filter, while the view fills, after Cancel and around a line and a point; its header says what each step reads and when it is VOID or not shown. The file with no box column is made by `cargo run -p spatial-engine --features fixture --example make-fixture -- --out <path> --features 12000 --no-covering`, the other three are walkthrough fixtures. It is operator-run, makes no claim about time, and is not in CI or in `npm run verify`.
