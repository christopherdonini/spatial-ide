# G3 (cut/g3-export-of-a-new-local-folder): the architect's addendum at 8312a597 after the page-check round, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), G3's addendum after the page-check round, the words commit and the claims commit, under ADV-2026-12-12-02 item 7; by the facts script its first call was at 2026-12-12T02:39:17.199Z and its last at 2026-12-12T02:44:36.533Z, on claude-opus-5-5 alone, its calls Read 52, Grep 26, SubagentHandback 1. Received before 2026-12-12T02:45:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16309 bytes, sha256 7992cc2e84295507accf3c4da220e2bb522de9b1968116c17497ab64577ecacc). Nothing is changed. Its F1 went to the advisor before any word changes (ADV-2026-12-12-03 item 5), with the reviewer's finding 2 on the same case.*

---

G3 PAGE-CHECK ADDENDUM AT 8312a5973e98448761d2c795fcc897dba4a2c36e, ARCHITECT: PASS WITH NOTES; shape and order as ruled: yes; texts true at H: 18 of 18 clauses; gap carried by ADR-037 for opens: yes; claims commit documents alone: yes; posture in those points and effects alone: yes; F1 closed: yes; findings: 2, of which before the merge: 2; read cut/g3-export-of-a-new-local-folder @ 8312a5973e98448761d2c795fcc897dba4a2c36e

**Verdicts under AUTONOMY §22:**
- **Correctness: pass.** The round builds the ruled shape in the ruled order. Both texts are true at H.
- **Evidence: pass,** on the runs the round's worker reports (red PE-1 at its destination assertion; green; M-PE and M-PE2 red; the shell suite 115 of 115). I ran nothing, and the logs were not in my reading set. Still owed by the order (ADV-2026-12-12-02 item 7): the suites that start no app and the e2e series once, at the final head.
- **Documentation: two must-fix findings** (F1 new, F2 carried from e42549bd). Neither blocks.

## 1. The round against Amendment 13 and ADV-2026-12-12-02 item 3

**The shape is as ruled.**
- **Where the page's number is taken.**
  - In `binding_publish_export` (commands.rs), the first statement is the `Pages::current_page` read. It comes before `export_inputs` and before the `app.dialog()…set_parent(&window).save_file` chain.
  - `binding_publish_export_e2e_destination` takes it the same way.
  - `Pages` is the managed `Arc<Pages>`, injected as `State`. The page's arguments are unchanged.
  - `Pages::current_page` (page.rs) is one read of `page` under the mutex. Nothing else of `Pages` changed.
- **Where the comparison stands.**
  - Both commands pass `run_export` the closure `move || pages.current_page() == page`.
  - `run_export` (publish.rs) calls it as the first statement of the body that `run_exclusive` runs.
  - `run_exclusive` calls `RunningPublishes::try_insert` and only then awaits `body(cancel)`. So the comparison comes after the registration.
  - It also comes before `tokio::task::spawn_blocking(… export_with_progress …)`, so before the `NameTaken` check, `compose_summary`, `ensure_pinned_with_progress`, `preflight`, the grant, `AuditLog::open_for` and `boundary::execute`.
- **What it answers.**
  - It returns `Ok(ExportOutcome::Cancelled)`, and `run_exclusive` then removes the key it inserted.
  - It stands before `export_with_progress`'s `None` arm, so a dismissed picker on an ended page also answers `Cancelled`.
  - A key already held answers `ExportRunning`, and the comparison is never reached (see F1).
- **The session-log line.**
  - `PAGE_ENDED_BEFORE_PICKER_LINE` (publish.rs), at level `"info"` (the level of `run_end`'s own line), is passed to the `log` closure.
  - The commands build that closure over `crate::log_fixed_line` (lib.rs, appended after `run()`). It takes `&'static str` twice and calls the managed `SessionLog`'s `append` through `try_state`.
  - The line is written only on the false branch.
  - `SessionLog::append` (state.rs) puts its unix-ms stamp before every line. That stamp is the log's form for all lines, as on `run_end`'s line, and not a number in the new line's words.

**The order of item 3's third point and Amendment 13 item 4 holds in the code.**
- `Pages::page_started` raises `s.page` inside `self.change` (under the mutex). Only after that does it spawn the "page-end" thread.
- That thread runs `run_end`, which cancels the in-flight keys and then calls `parts.publishes.cancel_all()`.
- In `run_exclusive`, `try_insert` comes before the body's first poll in the same task, and the comparison reads the same `Pages` mutex.
- Case one: the raise comes before the comparison in that mutex's order. The comparison then sees it.
- Case two: the raise comes after the comparison. Then `try_insert`, the comparison, the raise and `cancel_all` follow one another, through program order, the `Pages` mutex and the thread spawn. So `cancel_all` takes the `RunningPublishes` mutex after `try_insert` released it, finds the token and cancels it.
- No moment between the two is left.

**Block-on-sight (a) to (g): none occurs.**
- (a) and (b): the comparison stands inside the body, after `try_insert` and before any work.
- (c): the token is registered only in `run_exclusive`, after `rx.await`.
- (d): there is no hunk in `on_exit_requested`, `EXIT_DRAIN_CEILING`, `cancel_all`, `page_started` or `run_end`.
- (e): no file under `frontends/shell/src` is in stat.txt, and `Cancelled` is an existing outcome.
- (f): the line is a fixed `const`.
- (g): commands.rs gains no `.append(`, its scan test is not in the diff, and `log_fixed_line` takes `&'static str` only.

**Declared unchanged, and unchanged.**
- The stat names four code files only: `page.rs` +6, `lib.rs` +9 (the one function), `commands.rs` +13 and `publish.rs` +152/-1. That is 181 lines against the ceiling of 200.
- No manifest, lockfile, capability, conf or handler-list line changed.
- The two existing `run_export` call sites in the tests gained only `|| true` and `recording_log().0`, and every assertion is kept.
- PE-1 and PE-2 exist under Amendment 13's names. PE-1's assertions are in the amendment's order, destination first. It uses a real `Pages`, `page_started` with its end's thread joined, and a check over that same `Pages`.

## 2. The two texts against the code at H (ADV-2026-12-12-03 item 5)

The ADR-037 note's text, and KNOWN-LIMITATIONS item 87 with its comment, are as the ruling fences them. I compared them by reading; I cannot hash.

**ADR-037, Note 2026-12-12**
- **Header: true.**
  - Nothing above the heading is edited: the hunk adds lines only, after "Open" item 1.
  - The note carries no `path:line`.
  - "Implementation: … Amendment 13" holds at the merge, not in H's own tree. G3's form at H ends at Amendment 12; Amendment 13 is on main (am13.md). The merge brings it, since the branch's copy of the form is main's as it was at the main-in.
- **Item 1: true.** A search of `src-tauri/src` for `binding_publish_prepare`, `PendingAttempt` and `prepare_with_query` finds nothing. The `600` that remains is the `EXPORT_GRANT_LIFETIME` doc ("replaces the 600 s pending attempt") and one mutation note. `binding_publish_export` is one command: picker, then `run_export`.
- **Item 2: true.**
  - The number is taken at entry (`Pages::current_page`).
  - Nothing is registered while `rx` is awaited, and no `dialog()` call closes a dialog.
  - Registration, then the comparison, then `Cancelled` with nothing done, as in item 1 above. "Whatever the picker answered" holds, because the comparison precedes the `None` arm.
  - `Cancelled`'s doc and its one producer, the `EnsurePinnedOutcome::Cancelled` arm, make it "the answer of an export cancelled while it pins".
  - The fixed line is written only on that branch.
  - No progress event is emitted before the return, so the new page shows nothing.
  - The script-only case of F1 is not in the note's words.
- **Item 3: true.** `page_started` raises the number, then the thread runs `cancel_all`. Both cases are as in item 1 above. No test shows the order.
- **Item 4: true.**
  - `set_parent(&window)` is in the chain.
  - The window's input is stated as not shown by any run (Amendment 11 item 4's declared gap). The sentence about the keys is conditional.
  - Which navigations raise `Started` is ADR-037 §1's.
- **Item 5: true.** A command that enters after the `Started` arm's raise reads the new number at its first statement.
- **Item 6: true.** See `binding_publish_export_e2e_destination`.

**KNOWN-LIMITATIONS item 87**
- **Bold sentence: true.** No folder and no audit record are made (`run_export`'s early return), and no string is shown.
- **"An export opens a Save picker.": true.** `save_file`.
- **"…the picker is not closed.": true.** No command closes a dialog.
- **"…nothing is exported: no folder … no audit record …": true.** The picker opens after the number is taken, so any `Started` while it is open is seen by the comparison.
- **"The window says nothing about it.": true.** Nothing is emitted, and the answer goes to the gone page's call.
- **"The app's session log gets one line …": true in any use the shipped page allows.** `log_fixed_line` and `SessionLog` are managed in `setup()`. The script-only exception is F1.
- **"This is read from the code and pinned by a test of the host; no run …": true** on the records given to me. PE-1 is a host test, and no input names such a run.

**Its comment**
- **The authority sentence: true** as to the rulings. "G3's Amendment 13" resolves at the merge (as for the header above). I did not open the directive path it names.
- **The by-symbol sentence: true.**
  - `binding_publish_export` takes `Pages::current_page` at entry and calls `set_parent`.
  - `run_export` makes the comparison first inside the body `run_exclusive` runs, answers `Cancelled`, and writes `PAGE_ENDED_BEFORE_PICKER_LINE` through the closure over `log_fixed_line`.
- **"Pinned by …": true.** The test exists in publish.rs's test module and asserts the clauses.
- **"The declared gap … is G3's Amendment 11 item 4": true.** That item's "Declared gap" bullet says no run shows the window takes no input.

## 3. The declared gap

**Yes. ADR-037 carries it for opens** under Consequences, "Other consequences", in the bullet "Residual, named.": a command of the old page that the host begins handling after `Started` counts as the new page's, and this needs timing inside one request round trip.
- The note's item 5 extends it to exports.
- With the fix, the reviewer's ordinary-use window at e42549bd (F5 between the click and the picker) closes, except for that one round trip.

## 4. The constitution, e42549bd..H

- **docs/09: changes nothing.**
  - The file is not in the stat.
  - No command, capability, conf, CSP or dependency is added.
  - The one new log line is a fixed `&'static str`, so no page text or path reaches the log.
- **ADR-019: changes nothing.** The file is unchanged, and the diff has no ticket or data-plane line.
- **ADR-020: changes nothing.** The `on_page_load` closure and its `Started` arm are not in the diff. lib.rs only gains `log_fixed_line` after `run()`.
- **ADR-037: changes.**
  - The Note 2026-12-12 is appended, with nothing above it edited.
  - The code now makes an export run only for its page, as the note states.
  - §3, §5 and §4's other rows are untouched, and its residual is extended to exports (the note's item 5).
- **The page's calls to the host: their surface changes nothing.**
  - The handler list and the page's arguments are unchanged: `Pages` is Tauri-injected.
  - One answer changes: an ended page's export now answers `Cancelled` instead of running to a write.

## 5. The claims commit

**It changes documents alone.**
- 8312a597 appends superseded pins to eight `.md` files: ADR-024, which is Proposed, and seven forms. Each is an addition at the end of its file.
- The words commit 0b9c3709 touches only ADR-037 and KNOWN-LIMITATIONS.md.
- Each pin is at 6ae28e782e09bcb0b73f4a0a3f9ef7b7458c0d6a, a main commit that the citing commit does not create, and is written on one line. I did not recompute the hashes.
- ADR-024's line names `an_export_records_the_picker_route`. That test exists at H and asserts two `Success` exports, each with its own two-line audit pair.

## 6. The posture sentence

At 8312a5973e98448761d2c795fcc897dba4a2c36e the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.
- **The change takes away and adds nothing.** It removes one write path: an ended page's export no longer reaches the name check, pin, grant, audit record or write. It adds no command, argument, capability, grant path or write path.
- **Point 1's four conditions are unchanged.**
- **A page navigation now ends a picker-phase export with nothing written. That is a cancel, inside item 2's first effect** (cancelling is all it can do).
- **The new line carries fixed words only.**

## 7. What carries forward

- **F1 at e42549bd is closed at H.** The code ends an ended page's export before any work, and ADR-037 carries the advisor's Note in place of the untrue prepare row. The only remainder is the declared one-round-trip residual (section 3).
- **The rest of my e42549bd verdict carries:**
  - the arms and `try_insert` reads: page.rs's test `a_page_end_cancels_registered_publishes` is not in the diff;
  - the constitution answers, except ADR-037 as in section 4;
  - the posture, said again above.
- **F2 there (the 60 and the 61) is still owed** in the closing amendment (ADV-2026-12-12-02 item 8; Amendment 13 item 11). It is carried as F2 below.

## 8. Findings

**F1. A case where the comparison is not reached.**
- **Place:** KNOWN-LIMITATIONS item 87, its comment; ADR-037 Note 2026-12-12 item 2; against `run_exclusive`'s `try_insert` miss in publish.rs.
- **The case:**
  - The old page's export B of a dataset is accepted while export A of the same dataset still holds its key. A was cancelled by the end but has not yet unwound.
  - B then answers `ExportRunning`: nothing runs and no line is written. That is unlike item 87's sentence "The app's session log gets one line".
  - It needs two concurrent exports of one dataset from one page. `PublishPanel` disables Export while `busy`, and the owned picker blocks a second click, so only a script calling the command directly reaches it. Ordinary use does not, and nothing is written either way.
- **Class:** Documentation. **Blocking:** no. **Before the merge:** yes. **Words only:** yes.
- Under §31 the case is named. Recording it in item 87's comment changes the advisor's words, so it goes to the advisor first (ADV-2026-12-12-03 item 5). I propose no words.

**F2 (carried from e42549bd). The 60 and the 61 are not yet in the record.**
- **Place:** G3's closing amendment (ADV-2026-12-11-30 item 5; ADV-2026-12-12-02 item 8; Amendment 13 item 11).
- **Class:** Documentation. **Blocking:** no. **Before the merge:** yes. **Words only:** yes.

## Files read

- **D:/wt-data/g3-gates-1212/ref:**
  - whole: `SIZES.txt`, `adv-12-01.md`, `adv-12-02.md`, `adv-12-03.md`, `am13.md`, `round.patch`, `words-claims.patch`, `stat.txt`, `round-worker-report.md`, `words-claims-worker-report.md`, `addendum-e42549bd-architect.md`;
  - `narrow-read-e42549bd-reviewer.md`: the first 120 lines and the second half (items 3 to 8 and the start of its files-read list), plus a search for its findings.
- **D:/wt-data/g3-r11g-1211/ref:** whole: `human-2026-12-06.md`, `adv-06-11-draft.md`, `human-2026-12-11.md`, `adv-10-42-draft.md`.
- **D:/wt/g3 at H:**
  - ADR-037: whole.
  - page.rs: its module doc through `run_end`, plus a search.
  - publish.rs:
    - `ExportOutcome` through `run_export`;
    - `prepare_cancel_key` through `run_exclusive`;
    - `logged_workspace` and `unpinned_fixture`;
    - `an_export_records_the_picker_route` (its head);
    - searches for the two new tests and for `600`/prepare.
  - commands.rs: the doc of `binding_publish_export` through `binding_publish_export_e2e_destination`, plus a search for `.append(`, `set_parent` and `current_page`.
  - lib.rs: `start_page_end` and the `on_page_load` arm, the `.run` exit arm, `log_fixed_line`, plus a search.
  - state.rs: `SessionLog`, `append` and `append_redacted`.
  - G3's form: the amendment headings by search, and Amendment 11 whole.
  - `frontends/shell/src/publish/PublishPanel.tsx`: a search for `export-running`, `exporting` and `disabled=`.
  - docs/09: its title, by a search filtered to `09_*` under `docs/`.

## Paths needed and not given

- **The round worker's logs** (D:/wt-data/g3-pe-1212/w): the red, green and mutation results rest on its report.
- **Main's copy of G3's form:** Amendment 13 was read through `am13.md` only. That it was committed before d49be292 is taken from the brief.
- **The directive file named in item 87's comment:** its existence is not checked by me.

## Departures

None. Both searches outside the named files are within D:/wt/g3's files: PublishPanel.tsx and the `09_*`-filtered search of `docs/`. I used no Glob.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-addendum-at-8312a597-architect.md

No call was refused.
