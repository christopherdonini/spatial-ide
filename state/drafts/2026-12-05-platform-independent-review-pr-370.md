**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/INDEPENDENT-REVIEW-PR-370-2026-12-05.md` (12959 bytes, sha256 76338f63405d39e281fda48ea41f57f6968cdd26dee88f70ad1786ae40f03083; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 1: session sesn_01J46mUVg5ZfgLCgsz4NGpho, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 7.98, 763 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it, and the advisor is told; the size and sha256 above are of the file as received. It is a review of an open piece: by the human's item 6 and ADV-2026-12-05-31 item 2, the advisor reads it before that piece's merge check and rules what becomes a correction or a node. It is filed under state/drafts/, not state/consults/: of its 9 rooted path:line cites, 7 do not hold on main as written (5 into files absent from main, 2 past a file's end, by my script's count), cites into a branch's files; state/drafts/ is where such cites stay advisory, as for the 2026-11-11 filing `state/drafts/2026-11-11-platform-independent-review-pr-307.md`.*

---

# Independent review of open #370 (the recovery offer), 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01J46mUVg5ZfgLCgsz4NGpho) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$7.98 of a US$30.00 limit, 763 active seconds. The request is in `REQUESTS.md` (run 1). The report below the rule: 11958 bytes, sha256 0ccec744b3335ac7ca953c996bc94632352c2248291fc2496588c726de059195. It is a reading and a lead, not a gate and not a ruling.

---

**<owner>/spatial-ide · PR #370 · reviewed 9bb5f55729408e67536bf1c8e320b0ab515e67a5 (this is the PR's head) · base f533fadc (the piece's own 27 first-parent non-merge commits; merges e164b31a and 2b18cdad read by `--cc`)**

The piece adds the kernel's listing, Recover and Discard under one process gate, their handlers and the shell's offer. Three Correctness and three Evidence findings block; nothing was built or run.

## Correctness

**C1. The head named for the merge request holds Part 1 only; the form says nothing between the parts reaches main.** Confirmed by reading.
- Where: form Amendment 10 items 2, 3, 5 and 7 and ADV-2026-11-28-12 item 3 ("What merges is H2"), against Amendment 71 items 1 and 10, which name 9bb5f557 for the merge request and close the node.
- What is wrong: no commit of the piece touches `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` or ADR-036, and `kernel/src/recovery.rs` has no clear at an open and no twin removal. I found no amendment or ruling on main that lets Part 1 merge alone; "Part 2" is not mentioned after Amendment 30.
- Cases if this head merges:
  - `KNOWN-LIMITATIONS.md:444` (item 43) still says "nothing offers them back yet … neither offers to recover it nor removes it"; `:81` says "Nothing restores them from the session record"; `:138` says "Nothing reads them back"; `:539` (item 70) says opening the project "does not read it … does not say that it is there". All four are untrue with this code.
  - A project's record with nothing after its last mark stays and shows item 70's sign at every save.
  - A twin stays after its project's record is recovered or discarded, and a later start lists it.
  - A `<hex>` folder with no history stays and refuses every later save's move.
  - The sentences owed "at Part 2's words" are absent: a refused list shows nothing (ADV-2026-11-28-17 item 8), and a record recovered and then closed by a reload or a failed `describe` is cleared at normal end (ADV-2026-11-27-41 item 6, ADV-2026-11-28-01 item 4).
- If Part 2 is still to land on this pull request before the merge, this is a record finding against Amendment 71's wording only.

**C2. At a project's open, a record whose data has moved is shown as unrecoverable, though the data is open and the kernel would accept Recover.** Confirmed by reading; not run.
- Where: `kernel/src/recovery.rs:316-333` (`entry`, used by both arms), `frontends/shell/src/project/RecoveryOffer.tsx:122`.
- What is wrong: the listing takes `found` or `not-found` from the path in the session record's own `locations.json`. `open_project` can open the data elsewhere, by `relink` or by the project-relative locator (`kernel/src/project/mod.rs:808-814`), and writes only the machine store's `locations.json`. The shell then shows R-S5 with Discard only.
- Case: crash with unsaved steps on a saved project; rename the project folder with its data inside, or move the data and relink; reopen. The offer says "{file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer." `recover_session(hex, key, handle)` would succeed, because `adopt_bound` never touches the place. The user either discards recoverable work or keeps the record and gets item 70's sign at every save.
- The code follows §2.3 and §2.7 as written; the rule is wrong for this arm. K-C5 and S-3 cover the start arm only.
- I would run: a kernel test that crashes a saved project, moves the data, reopens with `relink`, then asserts the entry's state and that Recover with the handle is accepted.

**C3. A list with no entries and `more: true` shows nothing.** Confirmed by reading.
- Where: `frontends/shell/src/project/RecoveryOffer.tsx:217` returns `null` before the R-S7 line at `:239`.
- What is wrong: the kernel returns exactly this reply when every taken record is withheld (`recovery.rs:592`). K-C23 asserts `(0, true)`.
- Case: one crashed unsaved session whose twin another running instance holds, or a 257th `<hex>` folder with a `locations.json`, or one such file's `metadata` failing. The start shows no offer and no "More unsaved sessions are kept" line, and nothing is logged.
- S-1 asserts R-S7 only beside an entry, so every test passes.
- I would run: `RecoveryOffer.test.tsx` with `listing([], true)` and expect `MORE_TEXT`.

## Evidence

**E1. No test above the kernel exercises Recover of a project's record.** Confirmed by reading.
- Where: `RecoveryOffer.tsx:178-188` and the `next === null` branches of `handleRecovered` (`App.tsx:1283-1312`).
- What is wrong: S-4, S-6, S-7, S-9 and E-RECOVER all use a null dataset and an `opened` reply. S-5 asserts only the list call and the entry's text. No test sends or receives `opened: null`. K-C19 proves the kernel half only, so the reviewer checklist's seam rule (item 8) is unmet for this seam.
- Broken behaviour that passes: the project branch applies no step, or records each step again (block-on-sight item 3).
- Suspected, not confirmed: `App.tsx:1303` discards `applyFilterWith`'s outcome. A recovered filter that the viewport query refuses would then be dropped silently while the kernel's `reached` holds it and the entry leaves the list.
- I would run: an App test that reopens, lists a project record, clicks Recover with a reply `{opened: null, steps: [filter, style]}`, and asserts the request filter, the style and `mocks.recorded` equal to `[]`.

**E2. "No reply carries a path" is not supported for `recover_session`.** Confirmed by reading.
- Where: `protocol/skp/SKP-V0.md:1599` (§14.3) and `kernel/src/recovery.rs:20-21` ("only its last name crosses").
- What is wrong: a refused open returns the engine's message unedited. `engine/src/dataset.rs:372-376` formats "`<absolute path>` is not a readable file". The page never supplied that path; it comes from `locations.json`.
- Case: K-C22's own scenario (data removed, then Recover) replies `engine.source` with the full path. K-C22 asserts only the code's prefix. The shell shows the message and writes it to the session log as `recover-refused`.
- The form allows this (Amendment 2: the engine's message "may name the path the engine was given"), and §12.3 at `:1504` says so. §14.3 and the module header dropped that clause.
- Replacement for §14.3's bullet, after "keeps the engine's own message (§5)": ", and that message may name the path the engine was given, which is the place the record's `locations.json` holds." In the header: "…only its last name crosses, except in an engine refusal's own message."

**E3. K-C8 does not provoke the refusal its name and the writer's doc comment claim.** Confirmed by reading.
- Where: `kernel/src/session_history.rs:2463` (test) and `:539-545` (`locations_file`).
- What is wrong: `the_records_locations_writer_refuses_a_path_the_store_cannot_hold` asserts that a relative path is written absolute and reads back. No test drives `locations_file`'s refusal as `skp.session_history_unwritable` naming `locations.json` (§2.5).
- Broken behaviour that passes: a non-Unicode or over-bound path written altered.

## Documentation

**D1. §14.3 step (3) says "the same judgement as the list's", but Recover judges with `at_open` false.** Confirmed by reading; Amendment 4 item 5 not read in full.
- Where: `protocol/skp/SKP-V0.md` §14.3 against `kernel/src/recovery.rs:699`.
- Case: a project's record with no step after its last `saved-here` mark is left unlisted at an open, yet `recover_session(hex, key, handle)` accepts it. The shell never offers it.

**D2. The doc comment of `folder_names` states a Windows fact with no test.**
- Where: `kernel/src/recovery.rs`, the comment above `folder_names` ("a file at the store's path makes `read_dir` fail with OS error 267").
- K-C43 on Windows holds the folder open with share mode 0 (OS error 32). No test plants a file at the store's path.

## Notes — the five points

**(a) Locks.**
- Gate, then state lock, everywhere. The gate is never held across the open, and the state lock is never held across a probe, a read or `metadata`.
- A record held by another process is skipped at the list and refused `locked` at Recover and Discard. One held or reserved by this run is skipped by name and refused `unknown`.
- I found no path that recovers twice or deletes a live run's record, apart from the declared way-1 case (a twin this run holds is listed again after a reload).
- The gate does not reach other processes. Two instances listing at once each skip what the other's walk holds, with `more` false (`recovery.rs:387`), so one instance can show no offer while the other shows it.
- A 0-byte history or an absent folder at an open lists nothing and locks nothing (`:602`). The 0-byte one then refuses every save's move, as the form names.

**(b) Crash points.**
- Save's move: before the rename, the `unsaved-` record is offered and the `<hex>` remnant stays; after the rename, the twin rule applies.
- Recover: the record is listed again, cut or not.
- Discard removes `history.jsonl` first (`:655`). A kill after that leaves `locations.json`, which holds the data's absolute path, in a folder that is never listed and that Discard refuses as `unknown`.
- Never listed and never cleared at this head: an `unsaved-` folder with no history or an empty one; a `<hex>` folder the same; a project's record with nothing after its mark; and the empty folder left when Discard's `remove_dir` fails (`:670`).
- No test kills between two filesystem steps; these states are planted (K-C7, K-C24, K-C38, K-C41).

**(c) Windows.**
- Tests drop the run before reading a history by path. The tests' own handles use std's default share mode. `remove_file` under the record's own lock is followed by dropping the handle before `remove_dir`.
- K-C43 uses a different mechanism on each platform, and both assert.
- E-RECOVER is Windows-only, hard-codes `C:\dev\spatial-ide\target\fixtures\…` with no `--fixture` flag, and is not in CI.
- T-1 is a text scan. It passes if a handler calls the recorder outside its `spawn_blocking` closure.

**(d) What the user is shown.**
- Unreadable store at a start: nothing is shown, and one `recover-list-refused` line goes to the session log. A failure that is not a typed refusal shows and logs nothing.
- Unreadable store at a project's open: `probe` fails and a Discard-only "cannot be read" entry is listed for a record that may not exist (`:603`). Discard is then refused. SKP §13.3's bullet on an unreadable store speaks of a start only. This is by reading; the form declares the mapping ("any other failure gives `cannot-be-offered`").
- Data removed without Discard: after a successful Recover, a reload or a failed `describe` leaves the record with this run. It is not offered again and is cleared at normal end (ADR-037 Amendment 1 item 2). The words for this are Part 2's (C1).

**(e) The page's reach.**
- `discard_recoverable` removes any unlocked record of either shape by name alone, including a project's record with no open of that project.
- `recover_session` with a null dataset opens whatever file a record's `locations.json` names, and on refusal can return that path (E2).
- This is what SKP §13–§15 and ADR-037 Amendment 1 say. I found nothing reachable beyond them. `docs/09` was only searched, not read whole.

## Checked without finding

- Version-literal edits in existing tests (literal only), `surfaceCompleteness`' eleven commands (D9), and the two `page.rs` request literals.
- b5161d1b's change to K-C3's assertion is recorded in Amendment 22 item 4.
- Both merges' conflict resolutions (the README only).
- The P6 marks on every new string.
- Block-on-sight items 3, 4, 5, 6 and 9, and the declared-unchanged list (visibility widenings only).

## Not checked

- Amendments 2–9, 17, 20, 31 and 35 were read by search, not whole.
- The 1c form's §8 items 1–15.
- The conformance JSON rows, P-1's body and `types.ts`.
- Line-count ceilings, quote hashes and CI results.
