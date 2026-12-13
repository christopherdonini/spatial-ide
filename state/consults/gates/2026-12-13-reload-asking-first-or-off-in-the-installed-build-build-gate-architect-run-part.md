# The reload keys at cec23ae5: the architect's build-gate run part

*Filed by the custodian. The report of the architect (Opus, by its agent definition), the run part of its build gate that ADV-2026-12-13-25 item 6 orders (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-25-the-reload-keys-both-e-1-runs-owed-clippy-run-once-each-build-gate-ends-with-its-run-part-and-a-verdict.md`). It read a reference set the custodian made by git under the keys' data folder on D: and named in its brief. By the facts script its first call was at 2026-12-13T19:39:36.261Z and its last at 2026-12-13T19:43:08.385Z, on claude-opus-5-5 alone, its calls Read 50, Glob 6, Grep 16, SubagentHandback 1; the 36 reads the script lists under the main checkout are of the form, the rulings and the gate records its brief names, and its Glob there is the prefix search the brief gives. Received before 2026-12-13T19:44:00Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12541 bytes, sha256 54865f892bd48874cb38a95d82b900bf3487e5b6ed5a68f19b4ea222937a11ae). Nothing is changed. Its row in `state/gate-log.json` is row 1110 (node `reload-asking-first-or-off-in-the-installed-build`, architect, attempt 3).*

---

KEYS ARCHITECT RUN PART AT cec23ae5: PASS; read-part findings open at the head none; E-1 no-panic shown yes; posture of the code after the approval: docs/09 changes nothing, data plane changes nothing, page calls changes nothing — cut/reload-asking-first-or-off-in-the-installed-build @ cec23ae57b273419b2700da8782b880a4a651f6e

Under the three verdicts of AUTONOMY §22: Correctness none, Evidence none, Documentation none. Nothing here goes to the advisor as a FAIL or as a line that runs. Nothing is a wording block, so I give no replacement words.

The brief and ADV-2026-12-13-25 item 6 do not differ in substance. The brief adds the "Not repeated" item, which is item 6's fifth bullet, and it supplies diffs and a commit list where the item says "which the brief lists by git". I read the item as governing.

Everything below is paraphrase unless it is marked verbatim. I cite code by symbol. Lines in the refs are lines read now.

## 1. The read part's findings (section 7 of the 2026-11-29 read part), at X

- **P-1** (the posture (a) "cannot say"; the gates' words differ) is closed by the human's ruling.
  - ADV-2026-11-29-16 items 1 and 2 sent the piece to the human with the draft ADV-2026-11-29-15.
  - The human approved that draft in their message of 2026-12-05 (state/directives/2026-12-05-the-humans-message-adv-2026-11-30-07-adv-2026-11-29-09-adv-2026-11-29-15-and-adv-2026-12-01-07-approved.md, line 9). Its item 4 accepts the piece's posture.
  - ADV-2026-12-05-34 item 8 confines the remaining question to the code written after that approval. Item 4 below answers it.
- **EV-1** (the dependency lines for every target) is closed in the code at bed1709a, by ruling.
  - In ref 02, the `Cargo.toml` hunk puts `webview2-com` and `windows-core` under `[target.'cfg(windows)'.dependencies]` (ADV-2026-11-29-15 item 1, approved; ADV-2026-11-29-16 item 4).
  - The record half (the form's §0 item 3 and F-7 sentences on the graph) belongs to the closing amendment: ADV-2026-12-05-34 item 9, ADV-2026-12-06-12 item 7 (KD-2), and ADV-2026-12-13-25 item 7 ("KD-2 with EV-1"). It is not open as a code finding.
- **DOC-1** is closed at 1726a584 (ADV-2026-12-05-34 item 6).
  - The doc comment of `webview_chrome::reach` now says that the binding calls are `unsafe` and that `controller()` and `cast` are safe. Compare ref 02's `reach` doc with ref 01's.
  - Row 1107 (check 6) found `webview_chrome.rs` equal to DOC-1's New, with a numstat of 1 1 from 3ae03526 to 1726a584.
  - At X the sentence is true of the code: `unsafe { controller.CoreWebView2() }`, `unsafe { core.Settings() }` and the four setter and getter calls are each in an `unsafe` block, while `webview.controller()` and `settings.cast::<ICoreWebView2Settings3>()` are called outside one.
- **DOC-2** fell away with the Windows-only form (ADV-2026-11-29-16 item 4, fourth bullet; ADV-2026-12-05-34 item 1).
  - My addition under that form, that the three comment lines move with the two lines, is met at bed1709a. In ref 02 the three comment lines sit directly above the two dependencies under the target table. No other hunk of `Cargo.toml` is the piece's, so nothing was left above `spatial-kernel`.
- **D-A** fell away with the Windows-only form, under the same two rulings.
  - Its premise, `webview2-com-sys` linking for every target, no longer holds, because the crates are now Windows-only.
  - The stub `reach` under `#[cfg(not(windows))]` and its doc are unchanged, and the finding is no longer live against them.
- **Clauses in ruled texts:**
  - ADR-037 Amendment 1 items 2 and 4 are now read beside the keys' amendment. That amendment is Amendment 2 on main, and the pending one is Amendment 3 (ADV-2026-12-13-13 item 3). Amendment 3 was ruled in ADV-2026-12-05-34 item 2 with ADV-2026-12-13-15 item 3 and landed at 1726a584.
  - The comment fence of ADV-2026-11-28-16 was superseded by ADV-2026-12-05-34 item 4 and ADV-2026-12-13-15 item 4. It landed at 1726a584.
  - ADV-2026-11-27-44 item 12 (R-2) stands, and nothing was owed on it.
  - Rows 1107 and 1108 checked these texts. Under ADV-2026-12-13-25 item 6 I do not repeat that check.
- **"Not a finding, for the run part"** (the dev-build sentence that both values read back on, which rests on E-1's series) is closed by the series at X. The step passed with `context_menus=on accelerator_keys=on` (item 2 below).

## 2. E-1's line (Amendment 13 item 4)

Shown: yes.

The line I rest on, byte-copied and marked verbatim (a sub-line span of D:/wt-data/keys-arch-runpart-1213/ref/07-e2e-series-at-cec23ae5-tester-report.md, line 414):

verbatim: `[E1-webview-chrome-line] PASS: one line at info: webview-chrome context_menus=on accelerator_keys=on`

Why this shows that the settings call made inline from `setup()` runs without a panic:
- In `setup()` (lib.rs), the closure given to `with_webview` writes the line through `note` only after `webview_chrome::reach` has returned. A panic in `reach` (the cast and the four calls) leaves no line, and a panic in `setup()` ends the app.
- The step passed, and it asserts `launched` (ref 06, lines 367 to 381). Since KE-2 it also asserts a log stamped at or after the suite's launch second. So the line is this launch's.
- In the same launch, W1 to W4, F0 to F3 and fixture-integrity then passed (ref 07, lines 363 to 371). The app stayed up after `setup()`.
- The off arm also ran on a measure build, which is a release build: R-0's O-2 passed with `context_menus=off accelerator_keys=off` (ref 08, line 47).

The report never uses the word "panic". The conclusion is this inference from the line and the steps after it.

## 3. The piece's own lines under `src-tauri`: ref 01 (24c8d76b) against ref 02 (X)

Two differences are the piece's:

- **D1, `Cargo.toml`, bed1709a** (ref 03, line 7).
  - At 24c8d76b, five lines (three comment lines and the two dependencies) were added under `[dependencies]` after `hex = "0.4"`.
  - At X, seven lines are added at the file's end: a blank line, the table header `[target.'cfg(windows)'.dependencies]`, and the same three comment lines and two dependencies, byte-identical.
- **D2, `webview_chrome.rs`, 1726a584** (ref 03, line 2). One line of `reach`'s doc comment changed (DOC-1). The file stays at 420 lines.
  - The attribution rests on the commit message and on row 1107's numstat.
  - I ran no git myself.

The rest is main's drift and is not the piece's:
- `Cargo.lock` adds the same two lines, with its hunk at 4228 instead of 4230.
- `lib.rs` adds `mod webview_chrome;` and the 37-line block in `setup()`, byte-identical, with its hunk at 630 instead of 606.
- Both offsets come from main through the merge c8c163d2 (ADV-2026-12-13-13 item 5).

D1 and D2 against §10's architect list:
- **§2 against ADR-037's first not-decided bullet:** neither touches it. The cast route and the key closures in `reach` are unchanged.
- **docs/01, never block:** neither touches it. No executable line changed, and on Windows the same code compiles.
- **ADR-006:** neither touches it. There is still no class.
- **docs/02:**
  - D1 narrows where the two crates are linked to Windows. That matches the `#[cfg(windows)]` gate on `reach`, the only user of the crates.
  - No module boundary moves.
  - D2 is a comment.
  - It is not touched.
- **The caller rule:** neither touches it. No item and no `pub` item is added.
- **The named check of OPEN-5** (now the three posture sentences, ADV-2026-11-29-06 item 3): neither touches it.
  - No command and no capability are added.
  - `tauri.conf.json` and `capabilities/` are absent from ref 02.
- **The docs/ search:** neither touches it. D1 and D2 change no file under docs/. The ADR-037 and docs/README changes at X are the words commits, which rows 1107 and 1108 checked.

## 4. The code after the human's approval: `webview-chrome-off.mjs` with its README entry, and KE-2

The human's approval of ADV-2026-11-29-15 item 4 (filed 2026-12-05) stands for the piece as it was. I do not judge it again.

The scope here:
- The new script (ref 05; it was added in 5a68d2d3).
- Its README entry and KE-2's changes to `webviewChromeLines` and the `launchSecond` line in `source-watch-idle.mjs` (ref 04, 3ae03526).
- The two words commits that follow them.

The piece's paths are the eleven of ADV-2026-12-13-25's preamble (Amendment 22 item 1; ADV-2026-12-13-19 item 3). None is under `frontends/shell/src` or `capabilities/`.

- **docs/09: changes nothing.**
  - The scripts are operator-run test code under `e2e/`, and the shipped build does not contain them.
  - They add no listener. They connect as a client to the CDP port 9223 of a measure build they launch, through the existing `attachOrLaunchExe`, and that port is the measure build's existing feature.
  - They grant no network access and touch no capability grant, CSP, credential or telemetry text.
  - They write no log. The app's own launch writes its session log as every suite's launch does (ADV-2026-12-13-15 item 8).
  - They open a log only after its name's stamp is found at or after the launch second (ref 05, `readNewestLog`; ref 06, `webviewChromeLines`). KE-2 narrows which file the test opens.
  - Attribution and logging of actions are unchanged.
- **The data plane admitting a consumer (ADR-019, ADR-020): changes nothing.**
  - Neither the script nor KE-2 opens or configures the data plane.
  - KE-2's hunks are limited to `webviewChromeLines` and the `launchSecond` line (ref 04). The suite's W1 to F3 steps are unchanged.
  - `DataPlaneConfig`, `PinnedOrigin` and the `on_page_load` closure are absent from ref 02.
- **What the page may call (the app's commands and `capabilities/`): changes nothing.**
  - Nothing under `capabilities/` changes, nor `tauri.conf.json`, and `generate_handler!` is untouched (ref 02's `lib.rs` hunks are the `mod` line and the block).
  - The script calls no app command. It uses only `page.focus`, `page.keyboard.press` and a `page.evaluate` that reads `document.activeElement` (ref 05, lines 121 to 127).
  - KE-2 changes no page call.

For completeness, bed1709a (the approval's own item 1) and DOC-1 (a comment) add nothing to these three answers.

## 5. Not repeated

Rows 1107 and 1108 made the comparison of the three texts with their fences and the clause checks. Under ADV-2026-12-13-25 item 6 I do not repeat them.

## 6. Verdict: PASS

- No Architecture, Correctness, Evidence or Documentation finding at X.
- Nothing is marked for the advisor.
- Owed elsewhere by ruling, not findings of this part:
  - M-E1 and E-1 at the base (ADV-2026-12-13-25 items 2 and 3; Amendment 13 item 4's "at the base");
  - clippy (item 5);
  - the reviewer's run part (item 6);
  - the closing amendment's list (item 7), with EV-1's record half among it.

## Files read

D:/wt-data/keys-arch-runpart-1213/ref/:
- 09-ADV-2026-12-13-25.md, whole
- 01- and 02- (the diffs), whole
- 03- (the commit list), whole
- 04- (the e2e diff), whole
- 05-webview-chrome-off-at-cec23ae5.mjs, whole
- 06-source-watch-idle-at-cec23ae5.mjs, lines 305 to 389 and a Grep
- 07-e2e-series-at-cec23ae5-tester-report.md, lines 1 to 50 and 355 to 454, and Greps
- 08-off-read-and-mutations-at-cec23ae5-tester-report.md, whole

D:/wt/read-keys-1213:
- docs/09_Security_and_Privacy.md, whole
- a Glob for ADR-019, ADR-020 and ADR-037
- a Grep of frontends/shell/src-tauri/src/state.rs for the `session-{stamp}.log` name

C:/dev/spatial-ide:
- The form: §10 (lines 249 to 276), Amendment 13, and Amendments 20 to 22, plus a Grep of its headings.
- state/consults/gates/2026-11-29-reload-asking-first-or-off-in-the-installed-build-part-b-architect-read-part.md, whole.
- state/directives/2026-12-05-the-humans-message-adv-2026-11-30-07-adv-2026-11-29-09-adv-2026-11-29-15-and-adv-2026-12-01-07-approved.md, by Grep.
- state/consults/2026-11-29-advisor-draft-adv-2026-11-29-15-for-the-humans-approval-the-reload-keys-lines-in-the-windows-only-table-and-the-posture-not-the-humans-words.md, lines 17 to 25 and a Grep.
- The rulings ADV-2026-11-29-06, -11-29-16, -12-05-34, -12-06-12, -12-13-13, -12-13-15, -12-13-19 and -12-13-22, each whole, found by Glob.
- state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-round-narrow-read-reviewer.md, lines 55 to 79 and a Grep.

I did not read the follow-up read of row 1108, because nothing in my items needed it. I ran nothing and wrote nothing. I opened no transcript.

REPORT PATH: state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-run-part.md

No call was refused.
