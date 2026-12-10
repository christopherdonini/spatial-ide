*The architect's recommendation on the confirming read of PR 370 at 9bb5f557. Its dispatch is noted at 2026-12-05T20:21:45Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T20:32:33Z (date -u, the hold note), with the harness's two-space indent removed (19846 bytes, sha256 10e66c5f1e1725904d0dc78166994b064e347d398d6b53c158ad301378b89d28); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:21:24.513Z to 2026-12-05T20:30:55.550Z, the model claude-opus-5-5 only (103 records); tool_use items Glob 6, Read 68, Grep 66 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a read for the advisor, not a gate verdict.*

---

RECOMMENDATION PR 370 at 9bb5f557: C2 Part 1; E2 words, posture a nothing, b nothing, c nothing; E1 show; D1 words; F1 now · cut/b2-piece-1c-step-3-recovery-offer @ 9bb5f55729408e67536bf1c8e320b0ab515e67a5

I only read files. I ran nothing: no shell, no hashes, no HEAD check. I read D:/wt/recov as the brief gives it. In this report, "verbatim" means text I copied from the read tool's output, not text copied by a script. I counted each Old once by search, and each occurs once. The custodian's filing script should re-check each Old byte for byte. Everything not marked verbatim is paraphrase.

## 1. C2: a project's open after the data moved

**What the listing should give (paraphrase).** At a project's open, an offered record should be `found`, with no look at the file system.
- A handle reaches the at-open arm only after `open_project` replied `opened`, so the data is open in this run. `open_project` opens a relink first, then the project-relative locator, then the machine store's place, and writes only the machine store's `locations.json` (`kernel/src/project/mod.rs`, `Projects::open_project`).
- `recover_session` with a handle opens and reads nothing. `adopt_bound` never uses `Adopt.place`, and `bindable` checks only the open's project, its dataset URI, its binding and its record (`kernel/src/recovery.rs`).
- So at an open, `not-found` is never a true reason to withhold Recover. The record's own place answers nothing that Recover with the handle depends on.
- The record's `locations.json` must not be rewritten. Amendment 4 item 3's twin rule, and the start's dedupe, rest on its bytes never changing after creation.

**Smallest change (paraphrase).** No shell file changes, and no wire state is added. `entryOf` already maps `found` to the R-S6 offer with Recover. `kernel/src/project/mod.rs` stays unedited (§8 item 6, §5 I8).
- `kernel/src/recovery.rs`: the at-open arm of `StepRecorder::list_recoverable` marks its judged record as an open's. `entry` then gives `RecoverableData::Found` for `Say::Offer` at an open, with no `metadata` call. The start arm is unchanged, and so is `entry`'s doc comment except for one clause.
- `kernel/tests/recovery_crash.rs`: one new test, its row id the form's to give. It reuses K-C19's harness:
  - crash in `project` mode;
  - move `data/parcels.parquet` to another folder;
  - reopen through `open_project_command` with `relink` set to the new path;
  - assert that `list(Some(&handle))` gives one entry with `RecoverableData::Found {}`;
  - assert that `recover(&hex, Some(&handle))` is accepted with `opened` null.
  - It is red at H1 by behaviour (`NotFound`). Mutation: the at-open entry's state taken from the record's own place again. Expected failure: at the entry's state.
  - It drives the real seam `open_project` → `reopened()` → `list_recoverable(handle)` → `recover_session`.
  - No existing test changes. The two `NotFound` assertions in `kernel/tests/recovery.rs` are both start-arm.
- `protocol/skp/SKP-V0.md` §13.3, the bullet on what listing does. This is not the human's wording.
  - Old (verbatim): `- **Listing removes nothing and never opens the data.** `found` and `not-found` come from the file system's `metadata` of the place `locations.json` holds, taken after every lock is released. They are facts of the moment: the open at `recover_session` is the check.`
  - New: `- **Listing removes nothing and never opens the data.** At a start, `found` and `not-found` come from the file system's `metadata` of the place `locations.json` holds, taken after every lock is released. They are facts of the moment: the open at `recover_session` is the check. At an open, a record that is offered is `found`, with no look at the file system: the reopen that gave the handle opened the data, wherever it found it, and `recover_session` with that handle opens nothing.`
  - Clause check:
    - "Listing removes nothing" and "never opens the data": true of Part 1.
    - Metadata at a start, after the locks: `drop(gate)` and `drop(taken)` both come before `entry`.
    - "Offered … `found`": the proposed `entry`.
    - "Wherever it found it": `open_project`'s step 5.
    - "Opens nothing": `adopt_bound`.
- The form, as one amendment. The Old is Amendment 2 C-5's New text.
  - Old (verbatim): `the data's state, from metadata alone (OPEN-1 (C)): `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`.`
  - New: `the data's state (OPEN-1 (C)): at a start, from metadata alone, `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`; at an open, an offered record is `found` with no look at the file system, because the reopen that gave the handle opened the data and `recover_session` with that handle opens nothing.`
  - The amendment also adds the new §4 row.
- Ceilings: Part 1's kernel product (950) and kernel tests (1,510) are counted before the commit. A pass is class 8 (Amendment 10 item 6). I could not count them.

**Part 1 or Part 2: Part 1.**
- By Amendment 10 item 2, Part 1 builds §2.3 to §2.8 as amended, and that includes the entry's data state (C-5).
- Item 2's "open's step" is Amendment 4 item 2's step 1: the folder and history metadata, the 0-byte rule and `try_lock`. The data state is not part of it.
- Item 3's rules for Part 2 are the clear, step 5's Discard-only case, the §2.4 addition and the twin search. Part 2 has no shell surface.
- Item 5's list names lines Part 2 may change. It does not give Part 2 this rule, and `entry` serves both arms.
- Carrying the change in Part 2 would be a scope addition, class 9. So it is a correction on Part 1's line, merged forward (item 5).

**What becomes of OPEN-1 (C) as ADV-2026-11-23-16 item 1 ruled it.**
- It stands for a start.
- At an open it is narrowed: the "is the data file there" question is answered by the reopen that opened the data, and no metadata call is made.
- Item 1's reasons hold more strongly: no byte is read, nothing is downloaded, nothing is waited on.
- The human's sentence ("If the data has changed or cannot be found, the app says so") is still met at an open, by the reopen itself. A reopen that cannot find the data replies `not_found` and gives no handle, and a changed file is shown in the reopen's check notices.
- This is the advisor's to rule under the delegation, as item 1 was. No human draft is needed unless the advisor reads it otherwise.

**R-S5 for that case (draft, mine; not the human's and not the advisor's):** none. In that case the entry shows R-S6 with Recover and Discard.
- R-S5 is then shown at a start only. Its present words (`NOT_FOUND_TEXT`, which the file says is the advisor's under ADV-2026-11-23-39 item 1) hold there: at a start, Recover opens only the place the record holds, and the shell offers Discard only.
- No P6 string changes.

**Could not tell from reading:**
- Whether a record's header dataset URI can differ from the reopen's in ordinary use. One possible case is an older `project.spatial` put back, as in Amendment 4 item 2's replaced-file case. Such an entry would show as `found`, and Recover would then refuse it `…_not_for_this_open`. The fix neither adds nor removes that case.
- The line counts.

## 2. E2: a path in a `recover_session` refusal

**Words, not code.**
- The reply is what SKP-V0 §5 requires of every engine refusal: the engine's own message, unedited. `adopt_new` passes `open_under`'s error through, and remaps only a cancel. `engine/src/dataset.rs` formats `path.display()`.
- SKP-V0 §12.3 already states this exception for `open_project`. There too the path can come from the machine store and not from the page, through `data_at`'s machine-store fallback.
- The form carries the same exception in §2.4, §2.9 and §8 item 1 (Amendment 2 C-3).
- Code that edits the message would make one command's engine refusals depart from §5 and from `open_project`'s.
- This is a guarantee claim the code does not support, so it falls under Correctness, and words fix it. Neither passage is the human's wording, and neither is red-line text.
- Both changes go on Part 1's line. The sentence is untrue at H1, and the new words do not depend on Part 2.

The words:
- `protocol/skp/SKP-V0.md` §14.3.
  - Old (verbatim): `- **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is), a file by its fixed name, and an engine refusal keeps the engine's own message (§5).`
  - New: `- **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is) and a file by its fixed name. One exception: an engine refusal keeps the engine's own message, unedited (§5), and that message may name the path the engine was given, which for a null `dataset` is the place the record's `locations.json` holds.`
  - Clause check:
    - Record names: `unknown` and `refused` use `bounded`. `…_locked` and `…_not_for_this_open` are given names that already passed `shape_of`.
    - Fixed file names: `HISTORY` and `LOCATIONS`.
    - The `cut` and `set_len` details carry `io::Error` text with no path.
    - The handle arm makes no open, so it has no engine message.
    - In `adopt_new`, the engine's path is `a.place`, taken from `locations.json`.
- `kernel/src/recovery.rs`, module doc.
  - Old (verbatim, two lines):
    `//! - **No reply carries a path.** The data's place is read from `locations.json`, and only its last`
    `//!   name crosses, cut and marked as `open_project`'s `not_found` is.`
  - New (four lines, each 100 columns or fewer):
    `//! - **No reply carries a path, but for an engine refusal's own message.** The data's place is`
    `//!   read from `locations.json`, and only its last name crosses, cut and marked as`
    `//!   `open_project`'s `not_found` is. A refused open at Recover keeps the engine's message`
    `//!   unedited (SKP-V0 §5), and that message may name that place.`

My three posture sentences:
- **(a) Changes nothing.** I read docs/09 whole. It covers the local-first posture, scoped grants, four threats (prompt injection from data, plugin escape, credential leakage, irreversible actions), the loopback data-plane socket, predicate admission and telemetry. An engine message naming a local data path, returned to the app's own page and written to its local session log, is none of these. It is not a network access, a grant, a credential or an export. The same kind of message already reaches the page and the log from `open_dataset` and `open_project`.
- **(b) Changes nothing.** By ADR-019's Decision, a stream starts only when a control-plane ticket is redeemed once, and ADR-020 admits the consumer by the session token plus an exact origin. `recover_session` opens no stream and mints no ticket (SKP-V0 §14.5). A path in a control-plane refusal changes neither admission.
- **(c) Changes nothing.**
  - `capabilities/default.json` holds `core:default`, `opener:default` and `dialog:default`, and the piece does not change it.
  - The piece adds three commands to `generate_handler!` in `src-tauri/src/lib.rs`.
  - The page could already call `open_dataset` with any path, and gets its engine refusal back. It already receives an open's full path through `describe`'s `source.path_display` (`kernel/src/skp.rs`).
  - `recover_session` lets the page name only a record folder of the two shapes. It cannot name a path to be opened.
  - By search, no MCP adapter file names the three commands.

None of the three says "changes" or "cannot say", so no draft goes to the human.

## 3. E1's question: a refused recovered filter

**Show it.** Ordinary use can reach it rarely: for example, a relink to a changed file whose columns no longer admit the recorded predicate, a path the C2 fix makes Recover reachable on.

Where the app shows such a refusal today (paraphrase, read):
- **An applied filter (Apply in the filter panel).** `applyFilter` returns `{kind:"refused"}` after re-issuing the last admitted filter. `FilterPanel` shows the refusal in its own `.filter-refusal` `RefusalBlock`, from `onApply`'s outcome.
- **A reopened project's saved filter.**
  - `handleReopened` makes the saved filter active before the first look.
  - The `[admitted]` effect's first look runs `reportViewportOutcome(issueViewportQuery(null, null, activeFilterRef.current), …)`. Its rejected arm raises a `viewport-refusal` condition: the banner, whose Dismiss `surfaceRegistry.ts` names, and the Problems tab. The saved filter stays active.
  - A Recover of an `unsaved-` record (`next !== null`) goes the same way: the filter is committed, then the first look reports.
  - Only the project's-record arm (`next === null`, `void applyFilterWith(...)`) drops the outcome.

Recommendation (paraphrase; the advisor rules, because this changes the code):
- The project's-record arm should do what the reopen and the unsaved arm do. The recovered filter becomes the view's active filter (no step recorded), and its query is reported through the same route, so a refusal is a `viewport-refusal` condition.
- This keeps the view equal to the record's `reached`. Today, after a refusal, the view reverts to the reopen's filter while the record holds the recovered one.
- The alternative is to keep `applyFilterWith`'s canvas restore and raise only its `refused` outcome as that condition. That also shows the refusal, but leaves the divergence.
- The fix is Part 1's, in `frontends/shell/src/App.tsx` `handleRecovered`, with a test in `App.recover.test.tsx`. Mutation: the refusal not raised. No new P6 string is needed.
- Could not tell from reading: what the next save shows when `mark_saved_here` finds the view and the record differing.

## 4. D1: SKP-V0 §14.3 "the same judgement as the list's"

**Words.** A Documentation finding, must-fix before the merge.
- Code that matched §2.3's literal re-check would need a refusal for `Say::Quiet` (a project's record with nothing after its last mark). The only codes that fit are `…_refused` and `…_unknown`, both shown as R-S9, "These changes can no longer be read." That is untrue of such a record, so the change would bring a P6 string with it, for a case ordinary use cannot reach: the shell recovers listed entries only.
- Adopting such a record loses nothing. Its steps reach the file its mark followed (Amendment 4 item 2's reasoning), and Part 2 clears it at the open.
- Part 2 note: once Part 2 lists some of these records as Discard-only (Amendment 4 item 2 step 5), `judge(.., false)` at Recover still accepts them. Part 2 must keep §14.3's words true when it rewrites the open's judgement.
- The words go on Part 1's line. Neither text is the human's.

The words:
- `protocol/skp/SKP-V0.md` §14.3, part of a line.
  - Old (verbatim): `the read of the history and the same judgement as the list's, refused as`
  - New: `the read of the history and the judgement a start's list makes of a record (so a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused), refused as`
  - Clause check: a start calls `judge(t.seen.as_ref(), false)`, and `recover_session` calls `judge(Some(&seen), false)`. `Say::Quiet` arises only when `at_open` is true. Only `Say::Only` is refused, by `refusal_of`, as `…_refused`.
- The form's §2.3, part of a line.
  - Old (verbatim): `validates the record name and re-checks the listing conditions;`
  - New: `validates the record name and judges the record as a start's list does, so a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused (SKP-V0 §14.3);`

## 5. F1: Discard's "re-check the listing conditions"

**Now. Part 2's rewrite does not settle it.**
- Part 2 adds step 3a only: the twin search for a project's record (Amendment 10 item 3).
- Read literally, step 3's "re-check the listing conditions" cannot be built. Discard carries no dataset, and a start's list never lists a project's record, so a literal re-check would refuse every Discard of a project's record and break Discard at an open (§2.7).
- Part 2's worker builds step 3a beside this sentence. It should be corrected before Part 2's dispatch, in the message of ADV-2026-12-05-41 item 4.
- The code already does what SKP-V0 §15.3 says. Words only, a Documentation finding, and neither text is the human's.

The words, in the form:
- Amendment 4 item 5, part of a line.
  - Old (verbatim): `3. lock and read, and re-check the listing conditions;`
  - New: `3. take the lock without waiting; the listing's conditions are not re-checked (SKP-V0 §15.3), and the record is read only for 3a;`
- §2.3, part of a line.
  - Old (verbatim): `validates and re-checks the record, takes the lock,`
  - New: `validates the name, refuses a record this run holds or is working on, takes the lock without waiting (the listing's conditions are not re-checked, SKP-V0 §15.3),`
- Clause check:
  - `discard_recoverable` runs `shape_of`, then `reserve` (`unknown` for a record this run holds or is working on), then `probe`, which gives `unknown` for Gone, `locked` for Busy and a history refusal for Failed.
  - It never calls `judge`.
  - In Part 1, nothing reads the record. Part 2's 3a reads R (Amendment 4 item 3).

## Files read, with the part read

**D:/wt-data/recov-rec-1205/ref/:**
- confirming-read-9bb5f557-reviewer.md, whole.
- ADV-2026-12-05-48.md, ADV-2026-12-05-40.md and ADV-2026-12-05-41.md, each whole.
- independent-review-pr-370-owner-masked.md, whole.
- recovery-form-at-main-4c949646.md:
  - §2.1 to §2.14, §3 to §9, the OPEN items and §10's head;
  - Amendment 2: its head, items 1 to 3, and item 4 to the §2.8 rows, plus item 5 and item 6's N-1 to N-7;
  - Amendment 4: its head and items 1 to 7 (N-14, N-15);
  - Amendment 10, whole;
  - searches for "re-check", "listing conditions" and the Old texts.
- SIZES.txt: not read. Sizes and hashes were not checked (no shell).

**D:/wt/read-1205m:** `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-16-the-recovery-offer-open-1-c-open-4-b-open-3-a-open-2-not-as-drafted-the-unsaved-twin-removed-op6-moves.md`, whole.

**D:/wt/recov:**
- kernel/src/recovery.rs:
  - from the module doc through `folder_names`'s doc;
  - `held_names` through the end of the second `impl StepRecorder`: `list_recoverable`, `reserve`, `discard_recoverable`, `recover_session`, `twin_check`, `adopt_new`, `adopt_bound`, `bindable`, `push`.
  - Not read: `walk`, `dedupe`, `hex_folders`, `candidate`, tests.
- kernel/src/session_history.rs: `Holder`, `Open`, `Record`, `State`; and `record_step` through `with_project`'s head.
- kernel/src/project/mod.rs: `open_project` and the head of `open_project_command`.
- kernel/src/skp.rs: search for `path_display`.
- kernel/tests/recovery_crash.rs: `opacity` to K-C19.
- kernel/tests/recovery.rs: K-C22, and a search for `NotFound`.
- engine/src/dataset.rs: the "not a readable file" refusal.
- protocol/skp/SKP-V0.md: §13 to §15, and §12.3's path bullet by search.
- frontends/shell/src/project/RecoveryOffer.tsx: whole.
- frontends/shell/src/App.tsx: `ApplyFilterOutcome` and `applyFilter`; `commitActiveFilter` through `handleRecovered`; `reportViewportOutcome`; `issueViewportQuery`; the first look.
- frontends/shell/src/filter/FilterPanel.tsx and console/surfaceRegistry.ts: by search.
- frontends/shell/src-tauri/src/lib.rs: `generate_handler!`.
- frontends/shell/src-tauri/capabilities/default.json: whole.
- docs/09_Security_and_Privacy.md: whole.
- docs/adr/ADR-019: Status through Consequences.
- docs/adr/ADR-020: Status through Consequences.
- docs/adr/ADR-036: §9.

REPORT PATH: state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md

No call was refused.
