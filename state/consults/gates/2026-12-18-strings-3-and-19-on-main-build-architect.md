VERDICT: PASS WITH NOTES — strings 3 and 19 at c4c2b9e1; clauses hold 6 of 6; the case of 2026-12-06 holds; comments true; landed as planned yes; literals the approved words yes; places that stay out, true; form-gate readings stand; D-1 stands; constitution agrees; rules untouched, kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Reviewed: cut/strings-3-and-19-on-main @ c4c2b9e132054d80cc94ca0b1eecb037833f645b (code read in D:/wt/s319main). Records read at main 93712a3d3999e4fc105d06a4ddc0f75dece87dc8 (D:/wt/read-main-1218n). Diff: D:/wt-data/s319main-gate-1218/ref/pr446.diff and pr446.numstat.

There are no Correctness, Evidence, Architecture or Documentation findings. Two notes for the custodian follow the checks. Neither blocks, and neither needs a fix in this pull request.

## Check 1. The clauses of each New, against the code at c4c2b9e1 (§2.1 with Amendments 1 to 3)

The landed literals, byte-copied from `frontends/shell/src/project/reopenNotices.ts` at the head (verbatim):
```text
const RELINKED_FILE = "The project opened with the file you chose, and it records that file's place when you save it. That file differs from what the project recorded when it was saved.{parts}";
const WORKSPACE_TEXT = "Saved text in {members} contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains.";
```

**String 3**
- **"The project opened with the file you chose": holds on route N and route R.**
  - `reopenApply` (openProject.ts) pushes `relinkedFileNotice` only when `reopened.relinked` is set and the check is not empty.
  - `admitProject` sets `relinked: relink !== null`.
  - `handleRelink` (AdmissionPanel.tsx) sends the picked file through `reopenRetryOptions(options, { relink: file })`, which keeps the relink across a later answer.
  - `relinkOffer` offers the choice in `not_found`. It also offers it in a reopen's `refused` state that is not in flight and whose owner place is `REOPEN_LOCATOR_REFUSAL_NOTICE`.
  - In the kernel, `Projects::open_project` takes `relink` as the path (`Some(at) => at.to_path_buf()`) before `data_at`, and `host.open_under` opens that path. This holds whatever the answer was, a copy included.
- **"and it records that file's place when you save it": holds on N and R.**
  - `open_project` pushes the reopened handle into `saved`.
  - `Projects::save` builds `DatasetRef::linked(uri, ds)` and calls `judge(&reference, ds.path(), &folder)`, where `ds.path()` is the chosen file.
  - It writes `locations.json` from `absolute(ds.path())` and replaces `project.spatial` whole or not at all (`replace`).
  - `judge` (resolver.rs) adds project-relative only for a file inside the folder, reached without a link and spelled canonically. Otherwise it keeps machine-recorded only. This agrees with KNOWN-LIMITATIONS item 73.
  - On a re-link, the open has already written `locations.json` (`relinked`). The clause does not deny that.
- **"That file differs from what the project recorded when it was saved": holds.**
  - `check = file.dataset.check(&ds)` runs over the dataset opened from the relink.
  - `reopenApply` shows S12 only when `observed` or `admission` is not empty.
- **`{parts}`:** held once, at the end. `partsOf` puts a space before each part.

**String 19**
- **"Saved text in {members} contains invisible characters or characters that change the direction of text": holds.**
  - `hiddenTextMembers` adds `filter`, `filter clauses` or `style` only when `holdsHiddenText` is true.
  - `HIDDEN` (shownText.ts) is Cc plus U+061C, U+200E, U+200F, U+202A to U+202E and U+2066 to U+2069.
- **"The text was not changed": holds in cases (i) to (vi) and in the kernel half.**
  - **(i)** `workspace` (kernel file.rs) refuses a file whose filter is not `combine(&clauses)`.
    - `handleReopened` (App.tsx) sets `activeFilterRef.current = combineClauses(clauses)` and copies each `clause.text` as read.
    - `combineClauses` (filterClauses.ts) is the same rule as `combine`: none gives null, one gives its text byte for byte, several are each in brackets joined by ` AND `.
    - So the reachable arm gives the saved predicate byte for byte, as Amendment 2 item 1 says.
  - **(ii)** App.tsx writes `activeFilterRef.current` in exactly five places: `commitFilterChange`, the `setActiveFilter` reset in `handleAdmitted`, the two arms of `handleReopened`, and `handleRecovered`.
    - Every route to `commitActiveFilter` passes through `applyFilter`'s `outcome.kind === "issued"` branch.
    - A refused first look therefore commits nothing. `FilterPanel` shows "Saved with the project, not applied to the map: {appliedFilter.predicate}".
  - **(iii)** `text: clause.text` is copied unchanged.
  - **(iv) to (vi)** `readStyleDocument` (style/document.ts) returns values as they stand.
    - For O-18 it drops the match and returns `match.column`. For W-STYLE it returns `null`.
    - Nothing writes the saved file at the open, except a Copy answer. In that case `open_project` rewrites `project.spatial` with a new identity through `write_project`, and the workspace's strings are unchanged.
  - **Kernel half.**
    - `filter` and `clauses` (file.rs) move the decoded `text(...)` strings.
    - `style_document` accepts only a style equal to its canonical form.
    - `opened_of` (mod.rs) moves `predicate` and `c.text` into the reply unchanged and re-emits the accepted canonical style.
- **The case of 2026-12-06** (ADV-2026-12-14-07 item 3: the saved style, or its Colour by, not applied): **holds.** In (v) and (vi) the saved text is not altered at the open. A later save replaces it, which O-18 and W-STYLE say on the same screen.
- **"so what you see may not show everything it contains": holds, hedged by "may".**
  - `FilterPanel` renders `appliedFilter.predicate` raw on all three lines.
  - O-18's column passes through `shownText` (hidden characters replaced) in `reopenApply`. Only that shown copy is bounded (Amendment 1 item 3; Amendment 2 item 2).
- **`{members}`:** held once, joined by `", "`.

No clause is untrue, so nothing goes to the advisor under invalidator 1.

## Check 2. The comments (§2.2), as landed
- **Header line** ("S12's words are named in its own doc comment, and W-TEXT's in its own"): true. Each doc comment names its source, and "Every other text" no longer covers W-TEXT.
- **`RELINKED_FILE`'s doc comment:**
  - "those of ADV-2026-12-14-02 item 2, which the human approved": true (the approval file of 2026-12-15).
  - "copied by script from that filed draft": the bytes agree by my reading. That the copy was made by script rests on the worker's report (`w-02-change`), which I did not open because it is off limits. The reviewer runs the byte check.
  - "which the form … names": true (the Header's Authority).
  - "Its first sentence is true for both routes … (`relinkOffer` …)": true (check 1).
  - "The open is on the file chosen, and its place is recorded when the project is saved": true (`open_project`, `save`, `judge`).
  - "a save that is refused records nothing (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71)": true. That refusal comes before any write.
    - After a re-link, every other refused save also leaves `project.spatial` as it was.
    - `locations.json` is at most rewritten with the same path the open already wrote, and a reopen is never a first save, so `folders.json` is not written.
- **W-TEXT's doc comment:**
  - "`members` are one or more of …": true (`hiddenTextMembers`; the notice is built only when the list is not empty).
  - "only tests it": true (`holdsHiddenText` is `HIDDEN.test`).
  - "gives the saved filter and the clauses' texts to the view as they are": true (case (i)).
  - "a refused first look commits no filter change": true (case (ii)).
  - "`readStyleDocument` … re-normalises no value …, whether it applies the style whole, without its Colour by (O-18) or not at all (W-STYLE)": true. "it applies" is read in the sense `readStyleDocument`'s own doc uses ("the rest is applied").

No words are proposed.

## Check 3. Landed against planned
- The diff has 3 hunks in one file. Numstat is `8 7 frontends/shell/src/project/reopenNotices.ts`: 15 lines, within §7's 40.
- **§2.2 item 5:** the header line is 1 out and 1 in. The added line equals item 5's New by my line-for-line reading.
- **§2.2 item 3:** 3 out and 4 in. The fourth line, "(`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71).", stays as context. The four added lines equal item 3's New lines.
- **§2.2 items 1 and 2:** each declaration is 1 out and 1 in. Each stays one line holding one double-quoted literal.
- **§2.2 item 4:** 1 out and 1 in. It equals item 4's New.
- **No other line changed.** Every builder, `partsOf`, the `relinkedFileNotice` doc and every other constant are untouched (§2.2 item 6; §8 item 3).
- **The literals:** by my reading, each is the same words as the paragraph under item 2 of its approved draft, without the three-space indent (draft 14-02, "String 3 becomes"; draft 14-07, "String 19 becomes"). The reviewer runs the byte check.

## Check 4. The places that stay (§2.3)
- The diff holds none of `frontends/shell/e2e/README.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` or `KNOWN-LIMITATIONS.md`, so all three are out of the piece.
- I searched the three for both Olds, both News and the strings' key words. The only hit is KNOWN-LIMITATIONS item 74's sentence on the refusal block's replaced characters, which is a different text. Item 4's comment says "applied as saved". The walkthrough's hits are R-S12 (`LATER_VERSION_TEXT`), a different string.
- Item 73 agrees with New 3, and item 71 is D-1.
- No sentence of the three is made untrue. Item 4's "applied as saved" is the S3 ledger lead of ADV-2026-12-18-02 item 6, already outside the piece and not made newly untrue by it.

## Check 5. The form gates' readings
- **Amendment 1 item 2 (D-2 and D-3 closed):** stands. The kernel symbols read at c4c2b9e1 are as described (check 1).
- **Amendment 1 item 3 and Amendment 2 item 2 (the `shownText` row):** stand. `reopenApply` is unchanged.
- **Amendment 1 item 4 and Amendment 2 item 1 (case (i)):** stand. `handleReopened`, `combineClauses`, `workspace` and `combine` are unchanged.
- **D-1 stands.**
  - `SaveFailure::LineageNotKept` is returned before any write, and only a later version's file or a hand-edited one reaches it (KNOWN-LIMITATIONS item 71).
  - S17 says on the same screen that the project cannot be saved.
  - Any refused save is shown as refused, so the clause's condition "when you save it" is not met.

## Check 6. Design and constitution
- New 3's "records … when you save it" claims no undo. The save is a transactional workspace mutation (`replace`, whole or not at all), as ADR-006 and docs/01's derived rule "Auditable beyond revertible" require.
- New 19's "The text was not changed" states that no conversion happened, which is true (docs/01 principle 8). "may not show" is a hedge, not a guarantee.
- The landed comments claim nothing beyond checks 1 and 2.
- **§1:** the may-claims are within what landed. The mutations rest on the worker's report; the reviewer checks them. Every may-not holds: there is no builder, routing, command, capability, e2e, release/v0.2, performance or ADR change, and no "typed words" claim. The comments say "which the human approved".

## Check 7. The three rules (§10; lines 20 to 22 of the message of 2026-12-17)
- **Line 20 (an operation states its records beside its button):** not touched. The diff changes no operation or button. Kept.
- **Line 21 (scrolling changes no control that is not open):** not touched. No control or scroll code is in the diff. Kept.
- **Line 22 (opening a tool never moves the map):** not touched. No tool or view code is in the diff. Kept.

## Check 8. Posture
Posture (a) changes nothing: two shown literals and three comment spans in one TypeScript file; no capability grant, socket, predicate admission or telemetry path (docs/09 headings).
Posture (b) changes nothing: no data-plane origin, ticket or admission code is touched (ADR-019, Proposed; ADR-020, Accepted).
Posture (c) changes nothing: no Tauri command and no file under `frontends/shell/src-tauri/capabilities/` is in the diff.
Posture (d) reaches none: no Rust file changes. The one integration test, `src-tauri/tests/sole_caller_scan.rs`, uses only `std` and reads `.rs` files. The literals reach the built page (`frontendDist` "../dist"), which the packaged app, not an integration test binary, embeds through `tauri::generate_context!` in `lib.rs`.

## Findings
- **Correctness:** none.
- **Evidence:** none.
- **Architecture:** none.
- **Documentation:** none.

**Notes (not findings; nothing to fix in this pull request):**
1. **The merge result's kernel.** My clause readings are at c4c2b9e1, whose kernel is BASE's. Main has since taken pull request 444, which changes kernel files, and I did not read main's code. The clauses rest on `Projects::open_project`, `Projects::save` and `opened_of` (kernel/src/project/mod.rs), `judge` (resolver.rs), and `workspace`, `combine`, `filter`, `clauses` and `style_document` (file.rs). If the path check before the merge request (ADV-2026-12-15-10 item 7) finds that pull request 444 changed any of these, a narrow read of those symbols should follow before the merge.
2. **The sign-off line.** The worker's report, under Departures, says the commit carries the `-s` sign-off line git adds. I did not read the commit message. The custodian checks it against the standing practice on sign-off lines and email.

## Files read
- governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md, whole, with Amendments 1 to 4 and the custodian's line (records checkout).
- ADV-2026-12-18-02 and ADV-2026-12-18-04, whole. ADV-2026-12-18-08, whole (it is short).
- state/consults/gates/2026-12-18-strings-3-and-19-on-main-build-worker-report.md and its interim report, whole.
- The architect's and the reviewer's form gates for this piece, whole.
- The approval of 2026-12-15, and the drafts for ADV-2026-12-14-02 and ADV-2026-12-14-07, whole.
- The human's message of 2026-12-17, lines 20 to 22.
- pr446.diff and pr446.numstat, whole.
- At the head:
  - `frontends/shell/src/project/reopenNotices.ts`, whole.
  - `openProject.ts`, lines 1 to 155 (header, `admitProject`, `reopenRefusalPlace`, `lineagePlaces`, `hiddenTextMembers`, `reopenApply`).
  - `shownText.ts`: `HIDDEN`, `holdsHiddenText` and `shownText`, by Grep.
  - `App.tsx`: lines 395 to 424, 1120 to 1149 and 1240 to 1349, and the Grep of the `activeFilterRef` writers and `commitActiveFilter`.
  - `AdmissionPanel.tsx`: lines 155 to 179, 245 to 256 and 515 to 539, and a Grep of the buttons.
  - `FilterPanel.tsx`, by Grep.
  - `style/document.ts`: `matchOf` and `readStyleDocument`, by Grep with context.
  - `workspace/filterClauses.ts`: `combineClauses`, by Grep.
  - `reopenNotices.test.ts`, lines 1 to 70. The `relinkedFileNotice` and `workspaceTextNotice` Grep across the tests.
- Kernel, at the head:
  - `kernel/src/project/mod.rs`: lines 280 to 429 (`save`), 690 to 904 (`open_project`) and 1019 to 1058 (`opened_of`).
  - `resolver.rs`: `judge`, with context.
  - `file.rs`: lines 150 to 244 and 385 to 459.
- Places that stay:
  - `frontends/shell/e2e/README.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md`, by Grep. `KNOWN-LIMITATIONS.md` lines 553 to 564 (items 71 to 73). A Grep of item headings 70 to 79.
  - One heading Grep over `KNOWN-LIMITATIONS.md` returned more than the tool shows, and the tool saved a copy. I did not open the copy; I cut the Grep and ran it again.
- `frontends/shell/src-tauri`: the tests folder listing; Greps of `tests/sole_caller_scan.rs`, of `tauri.conf.json`, and for `generate_context` and `cfg(test)`.
- The constitution:
  - `docs/01_Principles.md`, lines 1 to 25.
  - `docs/09_Security_and_Privacy.md`, headings.
  - ADR-019 and ADR-020, Status lines.
  - ADR-006, its auditable sentence, by Grep.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-on-main-build-architect.md

No call was refused.
