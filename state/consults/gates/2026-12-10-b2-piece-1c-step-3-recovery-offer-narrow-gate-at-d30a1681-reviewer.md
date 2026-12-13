# PR 370, the recovery offer: the reviewer's narrow gate at d30a1681 (ADV-2026-12-10-05 item 12): PASS WITH NOTES

*Filed by the custodian. The final message of the reviewer (Opus) on the words commit of PR 370; by the facts script its first call was at 2026-12-10T03:56:04.196Z and its last at 2026-12-10T04:06:00.970Z, on claude-opus-5-5 alone, its calls Bash 62, Read 6, SubagentHandback 1; the 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T04:06:53Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13568 bytes, sha256 cae038ce268059140461c011fab4b4b99dfe571dedc42a7146e45dcf6937dcfe). Nothing is changed. This script read the PASS line of each of its three record checks in its output files. Its one finding is the N-1 of the architect, in other words; both went to the advisor (ADV-2026-11-27-10 item 2).*

---

**PASS WITH NOTES**. `cut/b2-piece-1c-step-3-recovery-offer @ d30a168175eda789547da835f7547c7a45507477`

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-d30a1681-reviewer.md

My FAIL of 2026-12-10 is closed. Findings 1 to 6 are fixed, and every text landed as ruled. Correctness and Evidence have no finding. There is one Documentation finding, TO THE ADVISOR: bullet 3 of item 76 is true but says nothing about one case (section 7).

This was a read only: no build, no test, no app. Text in code marks from a tool's output is byte-copied; the rest is paraphrase.

**State.** Before and after: HEAD was H, the branch was right and the porcelain was empty. Free disk at the end: C: 47,867 MB, D: 86,077 MB.

## 1. The texts landed as ruled

Script `v-04-texts.mjs`, output `v-05-texts.txt`. It took the four files at fa063c1c, applied Amendment 83's 28 fences and the one blank line, and compared the result with H.

- **All four files rebuilt this way equal H byte for byte.** So they differ by those replacements and nothing else.
- **Each Old** stood once at fa063c1c. For bullets 2 and 3 the Old is the bullet in Amendment 82's fence.
- **Each New** stands once at H and stood nowhere before.
- **Each Old is gone at H, with one expected exception.** The Old for bullet 7's comment is contained in its own New, so it still stands once, inside it.
- **Part AI** is 14960 bytes, sha256 `8d32cb2daadf77cd873f87e894552b0d1223c8e42b5de8eb9fe6fe74bf5e9977`, as item 11 gives it (`v-06-partai.txt`). The cut runs from the Part's heading to the end of the file, with the result log.
- **The two source files** change only in comment lines (`v-10-comments.txt`).
- **Where the fences come from** (`v-08-origin.txt`): each one stands in ADV-2026-12-10-05 or in a gate's report. The exception is the pair naming the rulings, which the custodian worded, as item 6 says.

## 2. My findings 1 to 6

| Finding | State |
|---|---|
| 1. Bullet 3, after a Recover at the project's open | Closed by bullet 3's last sentence |
| 2. Bullet 3, a changed filter comes back whole | Closed by bullet 3's fifth sentence |
| 3. Bullet 7, first condition | Closed, my words |
| 4. Item 76's comment | Closed by the advisor's joined words and the architect's pair |
| 5. Item 70's comment, part (7) | Closed, my words |
| 6. Blank line | Closed |

**Bullet 3 from the code.** I had seen the words before I traced the code, so this is a check against the code and not a blind view.

- A reopened open is bound only if this run holds the project's record. Otherwise its first step makes an `unsaved-` record, which a start lists.
- A save moves that record under the project only if the project's folder in the store is not there.
- A Recover at the open binds the open. Its later steps then go to the project's record, which a start never lists.
- A filter step holds the whole combined filter. A style step holds one property.

The advisor's words cover both findings. They also cover the case of a save made while the earlier history is still there.

## 3. Clause by clause

RR = `kernel/src/recovery.rs`, SH = `kernel/src/session_history.rs`, PM = `kernel/src/project/mod.rs`, RO = `frontends/shell/src/project/RecoveryOffer.tsx`, App = `frontends/shell/src/App.tsx`.

**Item 76, bullet 2**
- File not found, so Discard only and no re-link: HOLDS. `entry` (RR), `entryOf` and the rendered controls (RO), K-C5.
- File found, so listed with Recover: HOLDS. `entry`, `entryOf`. A history that cannot be read, or that a later version made, has Discard only, as item 70 says.
- Recover is refused if the file cannot be opened: HOLDS. `adopt_new` (RR) returns the open's error.
- Always refused for a file opened by row position because its id column cannot serve: HOLDS by reading.
  - `DatasetRef::linked` in `kernel/src/dataset_ref.rs` records no declaration for such an open.
  - `adopt_new` sends `set_aside_file_id: false`.
  - `admit_identity` in `engine/src/dataset.rs` then refuses the same column.
- Recover does not offer that choice: HOLDS. RO shows only `RefusalBlock`, which has no button. `rowPositionOffer` is the admission panel's.
- A saved session's changes are offered at its project's open, also after a re-link: HOLDS. `at_open`, `bindable` (RR), K-C49.

**Item 76, bullet 3**
- Opened in a later run and changed, not saved there: counts as never saved. HOLDS. `reopened`, `record_step`, `create` (SH); the first runs of K-C47.
- Also after a save there, while the earlier offer is unanswered or another window holds the history: HOLDS. `adopt_project`, `copy_under` (SH), `Projects::history` (PM); K-O16, K-O18, K-O19. The words say nothing about what follows: finding 1.
- Offered at a start under the data file's name: HOLDS. `walk`, `judge` (RR), `entryOf`.
- Recover opens the data file, not the project, and brings only the later changes: HOLDS. `adopt_new`, `read_kept_intents` (RR).
- An unchanged filter or style value does not come: HOLDS. `handleReopened` records no step. `handleStyleCommit` records only the properties that differ.
- A changed filter comes back whole: HOLDS. `changeClauses`, `commitFilterChange` (App).
- The project file is not changed: HOLDS. `recover_session`, `adopt_new` (RR).
- After a Recover at the open, later changes are kept with the recovered ones, are not listed at a start, and are offered at the next open: HOLDS. `adopt_bound`, `push`, `walk`, `at_open` (RR); K-C19, K-C4.

**Item 76, bullet 7**
- The project that session had open: HOLDS. `reopened` takes the dataset identity from the project file, so the two locations files are equal. `candidate` then gives `Verdict::Locked`.
- Or a copy of that project: HOLDS. `Place::Copy` (PM) gives a new project identity and keeps the dataset's.
- With the data at the same place: HOLDS. `locations_to_bytes` in `kernel/src/project/store.rs` writes the path too. K-C26 shows that another session of the same file is still listed.
- The start says more are kept: HOLDS. `list_recoverable` (RR), `MORE_TEXT` (RO).
- Unreadable histories, the 256 limit, the 64 places, and how each leaves: HOLDS. `hex_folders`, `dedupe`, `walk`, `at_open`, `clearable`, `discard_recoverable`.

**Item 4, changed sentence:** HOLDS.
- The filter comes back as one card: `applyViewTransition`.
- The style values that were set come back: `read_kept_intents`, `handleRecovered`.
- The view does not: `handleRecovered` sets none.

**Item 10, changed sentence:** HOLDS. `adopt_new` opens at the record's place with the header's CRS assertion and identity declaration, and asks for neither.

**The changed comments of items 4, 10, 70 and 76:** each symbol named does what the comment says.
- Item 70, part (7): its five causes match `judge`, `clearable` and `at_open`.
- Item 76, bullet 7: the byte-for-byte condition is `candidate`'s first match.

## 4. The two source comments and row AI7

- **`session_history.rs`, module doc: true.** `read_seen` reads the locations file, and reads the history through the locked handle and `recover_bytes`. `recover` has no caller in product code. The named test exists and reads back what an aborted writer left. The text meets the rule for an accessor that only tests call.
- **`style/document.ts`, module doc: true.** `handleStyleCommit` queues one step for each changed property, and `handleRecovered` applies them.
- **Row AI7: true.** `StylePanel` starts closed, and its control reads `▸ Style` while closed.

## 5. Free checks

- `verify-cites.mjs`: exit 0 (`v-01-cites.txt`). `verify:cites PASS — every rooted (in-tree) path:line reference across 4328 file(s) resolves. (320 loose reference(s) advised above.)`
- `verify-quotes.mjs`: exit 0 (`v-02-quotes.txt`). `verify:quotes PASS — 184 checked, 152 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 955 ruling cites resolved, 0 ruling-cite errors.`
- `verify-test-claims.mjs`: exit 0 (`v-03-claims.txt`). `verify:test-claims PASS — all 1069 claimed test(s) across 311 file(s) exist or are planned, superseded or withdrawn (27 planned, 16 superseded, 17 withdrawn, advisory).`
- `diff --numstat` from fa063c1c to HEAD, added / removed (`v-11-numstat.txt`):
  - KNOWN-LIMITATIONS.md 9/10
  - frontends/shell/MANUAL-WALKTHROUGH.md 1/1
  - frontends/shell/src/style/document.ts 2/1
  - kernel/src/session_history.rs 4/2

## 6. Posture

- (a) docs/09: **changes nothing**, because the commit holds only documents and comment lines.
- (b) ADR-019 and ADR-020: **changes nothing**, because no ticket, origin or data-plane code is in the commit.
- (c) The app's commands and capabilities (page calls): **changes nothing**, because no command, capability file or client call is in the commit.

## 7. Verdict and findings

**PASS WITH NOTES.** Correctness: none. Evidence: none. Documentation: one.

### Finding 1. TO THE ADVISOR. Documentation.
**Fix before the merge, unless the advisor accepts the sentence as it stands.** No re-gate is needed either way.

**Place:** KNOWN-LIMITATIONS item 76, bullet 3, second sentence.

- **The text says** that the project also counts as a never-saved session after a save there, while the earlier offer is unanswered or another window holds its history. That is true. It does not say what happens once that ends.
- **The code** keeps the open's own record until the next save. `discard_recoverable` removes the project's old record and binds nothing. `record_step` goes on in the open's own `unsaved-` record. Only the next save's `adopt_project` moves it.
- **The path is ordinary use:** open a project that has an offer, change something, save, click Discard on the offer, change more, crash before another save.
- **Could a user be misled? Slightly.** They may expect those last changes at the project's open. The app lists them earlier, at the start, under the data file's name. Nothing is lost, and the entry is in view.
- **Why this does not block:** no clause is false. The text is silent on a case, where my findings 1 to 3 of the last gate were untrue statements.

Old:
```text
or another window of the app holds its history (item 70). Its changes are offered at a start
```
New:
```text
or another window of the app holds its history (item 70), and, once that offer is discarded or that window is closed, until the project is saved again. Its changes are offered at a start
```

The Old stands once in KNOWN-LIMITATIONS.md at H, counted by `v-07-origin.mjs` (`v-08-origin.txt`).

Clause check of the New, by reading; I found no test that takes a step after such a Discard:
- offer discarded: `discard_recoverable` removes the project's record and leaves the open unbound
- window closed: `end_session` removes that run's records
- until saved again: `adopt_project` and `copy_under` then find no folder, move the record and bind the open

**Named only, no change asked.** If a project is opened twice in one later run, with another file opened between, the first open's unsaved changes keep a record of their own. A start can list it even if the second open was saved. Each open has its own record, and nothing is lost.

## Files read

**In D:/wt/recov at H**
- `kernel/src/recovery.rs`: from the start to the first helpers of its test module
- `kernel/src/session_history.rs`: the start to `style_params`, and `recover` to part of `recover_bytes`
- `kernel/src/project/mod.rs`: `release_ended`, `save`, `save_project`, `history`, `open_project`, `differs`
- `kernel/src/project/store.rs`: `locations_to_bytes`
- `kernel/src/dataset_ref.rs`: `linked`, `check`
- `kernel/src/skp.rs`: the part of the open that carries the row position choice
- `engine/src/dataset.rs`: `admit_identity` in part, `set_aside_outcome`
- `kernel/tests/recovery.rs`: K-C4, K-C5, K-C20, K-C26, K-C30, K-C47, the start of K-C48, and the discard rows by grep
- `kernel/tests/recovery_crash.rs`: K-C19, and the start of K-C49
- `kernel/tests/project_reopen.rs`: K-O16, K-O18, K-O19, K-O20
- `kernel/tests/session_history_crash.rs`: whole
- `frontends/shell/src/App.tsx`: `commitFilterChange` to `answerOpenAsk`, `handleStyleCommit`, `changeClauses`, `handleSaveProject`, and the offer's two mounts
- `frontends/shell/src/project/RecoveryOffer.tsx`: whole
- `frontends/shell/src/admission`: `RefusalBlock.tsx` in most part; `formatRefusal.ts`, the recovery codes; `AdmissionPanel.tsx`, `rowPositionOffer` and part of `runAdmitPath`
- `frontends/shell/src/style`: `document.ts`, the module doc; `StylePanel.tsx`, the disclosure
- `frontends/shell/src/workspace/viewTransitions.ts`: the start, and the filter cases of `applyViewTransition`
- `KNOWN-LIMITATIONS.md`: items 3, 4, 10, 70, 73, 76 and 77 with their comments
- `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AI's opening lines and row AI7; the whole Part by script

**In D:/wt-data/recov-nr2-1210/read**
- Whole: `amendments-82-83.md`, my gate report of 2026-12-10, ADV-2026-12-10-05
- ADV-2026-12-10-01: its items 1 to 16; ADV-2026-12-10-03: its items 1 to 20
- The architect's report: its lines on W-1 to W-6, S-1 and S-2, and searched by script
- ADV-2026-12-07-18 and ADV-2026-12-10-04: searched by script only
- Not opened: the two patch files. I read the commit's source changes through git and compared all four files whole by script.

**My files, in D:/wt-data/recov-nr2-1210/rv:** `v-01-cites.txt` to `v-11-numstat.txt`. I changed nothing in the checkout.

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-d30a1681-reviewer.md

No call was refused.
