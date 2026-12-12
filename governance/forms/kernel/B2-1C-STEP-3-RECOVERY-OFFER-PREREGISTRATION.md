# B2 piece 1c step 3: the recovery offer after a crash, preregistration

*Committed by the custodian on 2026-11-23 from lead-data's draft (`state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-lead-data-draft.md`; the hand-back 33883 bytes, sha256 9fdeaf01b50a7324bd3ce8e04b59c1d81d8e7ec643bdfcaae183b7fb24a679cd): its text from the title to the line before its end mark, byte for byte, with this note put after the title. One cite is corrected, class 3: in §0, the cite of `engine/README.md` that starts at line 533 ends at line 567, that file's last line at 0bcf5434, where the draft wrote 568. The note after the end mark stays in the consult. Read the last amendment first.*

- **Path:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`. PLAN node `b2-piece-1c-step-3-recovery-offer`.
- **Authority:**
  - The human's message of 2026-11-23, item 3 (b), which the custodian quotes in the brief. It is not yet on main. The custodian pins it at filing.
  - The human's ruling of 2026-10-07: `state/directives/2026-10-07-b2-brief-and-evening-rulings.md:16-18` (item 2, first bullet; item 2's lead line is :15).
  - Round 70, OPEN-3 (A): `state/directives/2026-10-08-round-70-rulings.md:16-20`.
  - ADV-2026-11-23-15 item 7 (b) (not on main) and item 4.
  - The 1c form's step 3: `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`, §2.6, §2.11 (step 3 rows), §2.12 S13–S15, §4 (step 3), §9, OPEN-13. Also its Amendment 32 (items 1–3) and Amendment 30 item 4 (a).
  - The node summary's two notes: ADV-2026-11-19-05 item 9 note 4 (`state/directives/2026-11-19-advisor-ruling-adv-2026-11-19-05-the-reopens-p3a-1-amendment-37-as-drafted-with-item-9-p-10-option-ii-with-i-as-its-fallback.md:29`), and ADV-2026-11-16-20 item 7 carrying ADV-2026-11-16-16 item 2 (b).
  - **Reuse index**, run by the custodian in the reuse clone at 89bbac37 on 2026-11-23. Its output, byte for byte: `No prior art recorded for "crash recovery offer after an unclean exit". Research it before planning an implementation.` This is a **miss**. The draft researched no outside prior art; §0 says so.
- **Drafted by** lead-data on the custodian's brief of 2026-11-23, using the strongest model on the ground of architecture (ADV-2026-11-18-02 item 2). It was read at main `0bcf543452af79df6251cc7d86ab9f2cf644fcc2` in a detached read worktree. Every `path:line` below is at that commit. The drafter has no hashing tool, so the custodian adds each span's sha256 at filing.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Form and gating:** a full form with architect and reviewer gates (template §21a: wire, guarantee, ADR-adjacent). This form replaces the 1c form as the node's gate, per ADV-2026-11-23-15 item 7 (b). The PLAN edit is the custodian's.

## §0. Disclosure

- **Inputs read:**
  - the owner's indexes (`kernel/README.md:357-402`, `engine/README.md:533-567`);
  - the 1c form's step 3 text and Amendments 30–32, 37, 38 and 72–77;
  - ADR-036 §7, §9 and Amendments 1–4;
  - the directives named above;
  - `kernel/src/session_history.rs`, `kernel/src/project/store.rs`, `kernel/src/project/mod.rs`, `kernel/src/dataset_ref.rs`, `engine/src/descriptor.rs`;
  - `protocol/skp/SKP-V0.md` §8, §10–§12, and `protocol/skp/src/v0/commands.rs`;
  - the shell's `App.tsx`, `AdmissionPanel.tsx`, `project/`, `skp/` and `console/surfaceRegistry.ts`, and the src-tauri `commands.rs` and `lib.rs`;
  - `KNOWN-LIMITATIONS.md` items 43, 62 and 70.
- **Prior art.** No prior art was researched (the reuse miss above). The mechanism follows the 1c form's §2.6 and the kernel's own reader.
- **Hypotheses**, each with its discriminator:
  - **H1** (the drafter's reading of std's Windows implementation): on Windows, `File::try_lock` takes a mandatory lock over the whole file. While a handle holds it, a read through any other handle fails, even in the same process. That is why §2.3 reads a held history only through the handle that holds the lock. Discriminator: K-C3 and K-C6 on Windows CI.
  - **H2:** a file removed while its own locking handle is still open is deleted when that handle closes (std opens with share-delete on Windows). Discriminator: K-C2 on Windows.
- **No measurement.** Nothing reads the 5 GB fixture, so no drive confound arises.

## §1. What this form may and may not claim

- **May claim:** the three commands of §2.4; the reader and adopt paths of §2.3; the declared item of §2.5; the offer of §2.7, as asserted by §4's tests.
- **May not claim:**
  - any performance number or `docs/08` row;
  - that recovery "undoes" or "replays" anything. Accepting restores workspace state to the last kept step (ADR-036 §7; ADR-006 workspace class; the 1c form §2.1, OPEN-13 (A));
  - any wording the app shows. Every string here is a draft for the advisor at P6 (§2.8).
- **Wire change:** `skp/0.14` → `skp/0.15`, three new commands (the 1c form's OPEN-3 (A): one version per step).
- **ADRs:** none is amended. ADR-036 §9 and the 2026-10-07 ruling are applied as read. The architect checks the reading in §2.2.

## §2. The change

### 2.1 What step 3 does

Paraphrase of the rulings:
- After a crash, a session that never saved is offered back when the app next starts (round 70 OPEN-3 (A); ADR-036 §9).
- A project's history is offered at that project's next open (2026-10-07 item 2, first bullet).
- The offer names the dataset and the time. Declining clears it. The app says so if the data changed or cannot be found.
- Accepting adopts the record in place: take its lock, truncate it to the kept prefix, continue it (OPEN-13 (A)).
- The recovered steps enter the lineage only at Save project.

### 2.2 When an offer is made (the 1c form §2.6, kept)

- `unsaved-` records are listed at start.
- A project's record is listed at its open.
- The 2026-10-07 text says "next open". Round 70 and ADR-036 §9:206 say "when the application next starts" for a session that never saved. The 1c form reconciled the two this way, and this form keeps it.
- §9 asks the architect to confirm that ADR-036 §9 needs no amendment for the at-open case. If it does need one, that is the human's, as a question.

### 2.3 Kernel (`kernel/src/recovery.rs` new, `kernel/src/session_history.rs`, `kernel/src/lib.rs`)

- **Listing** (`recovery::list`, called through `StepRecorder`):
  - Reads `default_root()` in folder-name order and considers at most `MAX_RECOVERABLE_RECORDS` entries (§7). If more exist, the reply sets `more: true`.
  - A folder is considered only if its name matches `unsaved-` plus 32 lowercase hex, or 32 lowercase hex.
  - It skips the records this run holds, and any record whose `history.jsonl` `try_lock` gives `WouldBlock`: a live run's record is never offered (the 1c form §2.6).
  - Under its own lock it reads the history through the same handle, up to `MAX_SESSION_HISTORY_BYTES` + 1, then runs the existing `recover_bytes`. It never calls `recover(dir)`, which opens a second handle (H1). The lock is released after the read.
  - **Listed:** a record with at least one kept step and a header `actions` ≤ `ACTIONS`.
  - **Not listed, left in place:** a record with no kept step, a newer `actions`, or a refused `locations.json` (OPEN-4).
  - **At start:** only `unsaved-` records. An `unsaved-` record whose first kept step id equals the first kept step id of a `<hex>` record is skipped (ADR-036 Amendment 1 item 5; the 1c form §2.3). This reads only the header line and the first step line of each record, bounded by `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES`.
  - **At an open:** only `<hex>` for the project that `reopened()` bound to the given handle, and only if it holds a step after its last `saved-here` mark (OPEN-2).
  - **Each entry:**
    - the dataset's file name, from the record's `locations.json`, read by `store::read_locations` under its limits;
    - the last kept step's `at`;
    - the number of kept steps;
    - the data's state. `engine::SourceDescriptor::of(path)` is compared by `observed.components_differing_from(&descriptor)` (`engine/src/descriptor.rs:407`) against the header's reference. Any failure to read the descriptor gives `not-found` (OPEN-1).
- **`recover_session`:**
  - validates the record name and re-checks the listing conditions;
  - takes the lock and keeps it;
  - reads through that handle, `set_len`s to the kept prefix's byte length (the offset after the last kept line's LF), and syncs.
  - If `dataset` is null (an unsaved record): it opens the data at the `locations.json` path with the header's reference, through `host.begin_open(cancel_key)` and `host.open_under(..)` as `open_project` builds the request (`kernel/src/project/mod.rs:819-832`, read, not edited). Then it runs `DatasetRef::check`. No path crosses.
  - If `dataset` is a handle: the open must be bound by `reopened()` to the record's project, and must have no step and no record. Otherwise it refuses `skp.recoverable_record_not_for_this_open`.
  - It then pushes a `Record` into the recorder's state with:
    - `last_step` = the chain's parent;
    - `reached` computed from the kept lines;
    - holder `Open(name)` for an unsaved record, or `Project` with the open bound (as `reopened` binds).
  - Later steps chain to it. A normal end clears it (round 70, last bullet; `end_session`).
  - It returns the last `StepIntent` for each key, in the order filter, fillColor, outlineColor, fillOpacity, outlineWidth.
- **`discard_recoverable`:** validates and re-checks the record, takes the lock, removes `history.jsonl` and `locations.json` (H2), drops the handle and removes the folder. This mirrors `end_session`'s removal (`kernel/src/session_history.rs:439-448`).
- **`Open` gains its bound project**, set in `reopened()` (`kernel/src/session_history.rs:392-401`). No `pub` signature of `recover`, `Recovered`, `Header`, `Failure` or the existing `StepRecorder` methods changes.
- **Not touched:** `kernel/src/project/mod.rs`. If it must change, that is a stop (§5 I8).

### 2.4 Wire, `skp/0.15` (SKP-V0.md new §13–§15; §8 change log; §10.3)

**SKP-V0 text (draft):**
```
list_recoverable    { skp, dataset: DatasetHandle | null }
  → { records: [ { record, file_name, last_step_at, steps,
                   data: {state:"unchanged"} | {state:"not-found"}
                       | {state:"changed", components:[ObservedChange…]} } ],
      more: bool }
recover_session     { skp, record, cancel_key, dataset: DatasetHandle | null }
  → { dataset: DatasetHandle,
      opened: null | { session: SessionRef, check: ReopenCheck },
      steps: [StepIntent…] }
discard_recoverable { skp, record } → {}
```
- No reply carries a path. `file_name` is a file name only. It is cut and marked as `ReopenView`'s identifiers are (`protocol/skp/src/v0/commands.rs:831-834`).
- `opened` is present exactly when the kernel opened the data.
- **New codes:**
  - `skp.recoverable_record_locked` {record};
  - `skp.recoverable_record_unknown` {record};
  - `skp.recoverable_record_refused` {record, file, rule};
  - `skp.recoverable_record_not_for_this_open` {record}.
- **Reused codes:** the engine open refusals, the cancel codes and `skp.session_history_unwritable`.
- **§10.3 draft:** "Outside §14, nothing in SKP restores a step; nothing in SKP undoes or replays one." This is a draft sentence for the gates; it replaces `protocol/skp/SKP-V0.md:1305`'s.
- **Types in `protocol/skp/src/v0/commands.rs`:**
  - `ListRecoverableRequest`, `RecoverableRecord`, `RecoverableData`, `ListRecoverableResponse`;
  - `RecoverSessionRequest`, `RecoveredOpen`, `RecoverSessionResponse`;
  - `DiscardRecoverableRequest`.
  - All use `deny_unknown_fields`. Null members are required present (`key_present`, as `OpenProjectRequest` does, :790-793).
  - They reuse `DatasetHandle`, `SessionRef`, `ReopenCheck`, `ObservedChange` and `StepIntent`.
- **Codes in `error.rs`.** `SKP_VERSION` becomes `"skp/0.15"` (`protocol/skp/src/v0/mod.rs:136`).
- The literal moves in the 29 files that `git grep -l 'skp/0\.14' -- . ':!state' ':!governance' ':!docs' ':!site'` lists (125 occurrences at 0bcf5434).

### 2.5 The declared item (Amendment 30 item 4 (a); ADV-2026-11-16-16 item 2 (b); ADV-2026-11-16-20 item 7)

- `write_record`'s inline `locations.json` writer (`kernel/src/session_history.rs:503-513`: `to_string_lossy`, no bound) is replaced by `store::locations_to_bytes(reference.uri(), &std::path::absolute(ds.path())?)` (`kernel/src/project/store.rs:462-478`).
- The writer is a pure function under test. A refusal is `skp.session_history_unwritable` naming `locations.json`. The reader is `store::read_locations` (:483-502).

### 2.6 Note 4 (ADV-2026-11-19-05 item 9; the node summary)

- Step 3 reads only `sessions/`. It does nothing with an identity's folder in the machine store (`projects/<hex>/`, `open.lock`) that no project file names, and it removes none of them.
- `KNOWN-LIMITATIONS.md` item 62 (:510-512) already says the app removes none of these folders, and it stays as it is.
- Pruning would need a reader of project files across the disk. ADR-036 Amendment 1 item 3 says the end of a session clears none of them (paraphrase).

### 2.7 Shell

- **`frontends/shell/src/project/RecoveryOffer.tsx` (new):**
  - a non-modal list from `listRecoverable(null)` at mount, and an offer from `listRecoverable(handle)` after an `opened` reopen;
  - **Recover** runs through `runAdmitPath` (imported from `admission/AdmissionPanel.tsx`; that file is not edited), with an `admit` that calls `recover_session` and then `describe`;
  - `handleRecovered` (in `App.tsx`) applies the returned intents through the same transitions `handleReopened` uses (`frontends/shell/src/App.tsx:1215-1241`), with no `recordStep`;
  - **Discard** calls `discard_recoverable`;
  - a `not-found` entry offers Discard only;
  - an unanswered entry leaves the record;
  - a project's offer at its open shows after the reopen's notices.
- **`skp/client.ts` and `skp/types.ts`:** three wrappers and their types.
- **`console/surfaceRegistry.ts`:** three class-A rows (the 1c form §2.8).
- **`admission/formatRefusal.ts`:** the four codes.
- **The filter is restored as `filter.apply`.** Whether the filter editor's clauses are restored is for the worker to establish against `App.tsx` before code. If they are not, item 76 (§2.10) says so.

### 2.8 Strings: drafts for the advisor at P6

None of these is the human's or the advisor's wording. Each ships with the P6 placeholder marking until it is worded.

| Id | Draft | Where |
|---|---|---|
| R-S1 (the 1c form's S13) | "Unsaved changes from a session that did not close normally" | RecoveryOffer.tsx, list heading |
| R-S2 | "{file}, last change {time}" | each entry |
| R-S3 | "Recover" / "Discard" | each entry |
| R-S4 (S14) | "{file} has changed since then: {components}." | entry, `changed` |
| R-S5 (S15) | "{file} cannot be found, so these changes cannot be recovered. Discard removes them from this computer." | entry, `not-found` |
| R-S6 | "This project has changes that were not saved when the app last closed, last at {time}." | the offer at a project's open |
| R-S7 | "More unsaved sessions are kept than are shown here." | list footer, `more` |
| R-S8 | "These changes are open in another window of the app." | formatRefusal.ts, `…_locked` |
| R-S9 | "These changes can no longer be read." | formatRefusal.ts, `…_unknown` and `…_refused` |
| R-S10 | "These changes belong to another open of this project." | formatRefusal.ts, `…_not_for_this_open` |

`{components}` reuses the reopen's component words, which are merged at PR 346 under P6.

### 2.9 Seams and guarantees touched

- **Seams:**
  - `recover_bytes` → listing and adopt;
  - `StepRecorder` state → `recover_session`;
  - `Host::begin_open`/`open_under` → `recover_session` (null dataset);
  - `reopened()` → `list_recoverable(handle)`;
  - `SourceDescriptor::of` + `components_differing_from` → listing;
  - `store::locations_to_bytes`/`read_locations` → writer and reader;
  - SKP → src-tauri → client → `runAdmitPath`/`RecoveryOffer`.
- **Guarantees:**
  - ADR-036 §9: offered at next start; declining clears; a normal end clears; held under an exclusive lock while live; a record name authorises nothing;
  - §7: a restore is of workspace state;
  - Amendment 1 item 5;
  - Amendment 3 item 1 (no history replaced; unchanged by OPEN-2 (A));
  - SKP §12.3: no reply carries a path.

### 2.10 KNOWN-LIMITATIONS (drafts for the advisor; the custodian says which are the human's)

- **Item 43 (`KNOWN-LIMITATIONS.md:442`).** Its title and the clause "this version neither offers to recover it nor removes it" stop being true.
  - **Draft title:** "After a crash, the app offers the session's unsaved filter and style changes back the next time it starts, or when that project is next opened."
  - **Draft clause:** "the app offers it back, and Discard removes it; until you answer, it stays."
  - The title and that sentence are the human's approved text (the comment at :443). Whether the advisor may word them is a question (note).
- **Item 70 (:537).** **Draft:** "A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes made after its last save; otherwise, or while the offer is unanswered, the later run's save shows the withheld mark until that folder is removed."
- **New item 76 (draft):**
  - A recovered session restores the applied filter and each style value, not the filter editor's clauses or the view (subject to §2.7's check).
  - A session whose data cannot be found can only be discarded, and no re-link is offered.
  - Sessions beyond the first 64 are offered at later starts.
- **Item 62:** unchanged (§2.6).

### 2.11 Scope and line budget

**Counting:** the counting command of the 1c form §2.11 (`governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:437` @ 0bcf5434). It runs against the held branch's head until that branch merges, then against `origin/main`. An overrun is class 8, and §7 is never edited.

| Group | Files | Ceiling |
|---|---|---|
| protocol | `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/{commands,error,mod}.rs` | 300 |
| conformance + fixtures | `protocol/skp/tests/conformance/fixtures/{requests-accept,refusals-at-deserialize,refusals-any-layer}.json` (new rows) | 200 |
| literal | the 29 files of §2.4 | 260 |
| kernel product | `kernel/src/recovery.rs` (new), `kernel/src/session_history.rs`, `kernel/src/lib.rs` | 650 |
| kernel tests | `kernel/tests/recovery.rs` (new), `kernel/tests/recovery_crash.rs` (new) | 700 |
| src-tauri | `frontends/shell/src-tauri/src/{commands,lib}.rs` | 100 |
| shell product | `frontends/shell/src/project/RecoveryOffer.tsx` (new), `src/App.tsx`, `src/skp/{client,types}.ts`, `src/console/surfaceRegistry.ts`, `src/admission/formatRefusal.ts` | 450 |
| shell tests | `src/project/RecoveryOffer.test.tsx` (new), `src/App.recover.test.tsx` (new), `src/skp/client.test.ts`, `src/console/surfaceCompleteness.test.ts` | 400 |
| e2e | `frontends/shell/e2e/recover.mjs` (new), `frontends/shell/e2e/README.md` (its entry) | 300 |
| records | `KNOWN-LIMITATIONS.md` (items 43, 70, 76), `frontends/shell/MANUAL-WALKTHROUGH.md` (one new Part) | 120 |
| **Total** | | **≤ 3,480, ≤ 50 files** |

**Paths shared with held pieces** (the custodian builds on the held branch, ADV-2026-11-23-15 item 4):

| Held piece | Shared paths |
|---|---|
| PR 356 | `frontends/shell/src-tauri/src/commands.rs` |
| PR 359 | `frontends/shell/src/console/surfaceRegistry.ts`, `frontends/shell/e2e/README.md` |
| PR 360 | `frontends/shell/src/admission/admitDataset.test.ts` (literal) |
| The relink branch | `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/commands.rs`, `KNOWN-LIMITATIONS.md` (other items), `frontends/shell/MANUAL-WALKTHROUGH.md` (other Parts) |

- `protocol/`: this piece follows the relink branch, at most one in flight.
- Avoided: `kernel/src/project/mod.rs` (PR 361), `kernel/README.md` (PR 350; the index comes after the merge), and `Cargo.lock` (PR 353).

### 2.12 Departures from the 1c form's step 3 (§2.6, §2.11, §2.12, §4, §9; Amendment 32 item 3 says "No section, ceiling, test or rule of step 3 changes": every row below is a change and is named here)

| # | What | 1c form | Here | Why |
|---|---|---|---|---|
| D1 | file | kernel product `session_history.rs`, `project/mod.rs` | `recovery.rs` (new), `session_history.rs`, `lib.rs`; not `project/mod.rs` | PR 361 holds `mod.rs`; the recorder owns the state |
| D2 | budget | protocol 260, literal 130, kernel 600/600, src-tauri 80, shell 350/350, records 100; ≤ 2,970, ≤ 60 files | §2.11; ≤ 3,480, ≤ 50 files | the literal is now in 29 files (125 occurrences); there are six more kernel tests, the declared item, and four shell files not listed in the 1c form |
| D3 | rule | the data's state "under `check`" at the list | descriptor comparison at the list, full `check` at accept | `DatasetRef::check` needs an opened `Dataset` (`kernel/src/dataset_ref.rs:321`); the list opens nothing (OPEN-1) |
| D4 | wire | `list_recoverable` takes the project at its open | takes a `DatasetHandle`; the kernel finds the bound project | no project id from the client; "a record name authorises nothing" (ADR-036 §9, paraphrase) |
| D5 | rule | (none) | a held history is read only through its own locked handle (`recover_bytes`, not `recover`) | H1 |
| D6 | rule | (none) | `MAX_RECOVERABLE_RECORDS` = 64 and `more` | an unbounded folder walk at start |
| D7 | rule | (none) | a project's record is offered only with a step after its last `saved-here` mark; records that cannot be offered are left in place | OPEN-2, OPEN-4 |
| D8 | test | §4's seven K-C tests | K-C1 to K-C7 kept with their mutations; K-C8 to K-C13 added | the declared item, D5 to D7, the end-clear rule |
| D9 | test | "no existing test is edited except for the version literal" | `surfaceCompleteness.test.ts`'s `expectedEight` (:203) becomes eleven commands | the registry test pins the command list |
| D10 | test | E-RECOVER's mutation: "the offer applied without the check" | the shell applies no returned steps | the e2e uses unchanged data, so that mutation would not fail it; the check's mutation is K-C5's |
| D11 | string | S13 to S15 | R-S1 to R-S10 (§2.8) | the offer at an open, the refusals and `more` |
| D12 | gate | the 1c form | this form (both gates) | ADV-2026-11-23-15 item 7 (b) |
| D13 | operator | OP6 in the 1c form's §9 Part | OP-R1 to OP-R4 here; OP6's move is the custodian's to record | OP6 needs step 3's code; the 1c form's Amendment 72 has step 2 waiting on OP1–OP6 |
| D14 | declared item | not in §2.6 (Amendment 30 item 4 (a)) | §2.5 | Amendment 32 item 3; ADV-2026-11-16-20 item 7 |

### 2.13 What step 3 needs from step 2

- **Merged and used:** `open_project`, `reopened()`, `handleReopened`, the reopen's P6 strings (PR 346). The code can be written against main today.
- **Unmerged:** P6's remaining strings, and step 2's operator Part (P0, OP1–OP5). Step 3 reads neither.
- The merge waits for step 2's node to be done (`depends_on`).

### 2.14 Portability (R3)

- **Owning boundary:** the kernel's session store.
- **Windows:** mandatory file locks (H1, H2). Built and tested on Windows CI.
- **macOS/Linux:** advisory `flock`, the same API. Tested where CI runs them. Hardware grades stay as the second-open form recorded them.
- No deferral beyond that.

## §3. Fixtures

No fixture file. Histories are written by each test under its own temp folder.

## §4. Tests (each committed and run red at a named commit before its code, then green; mutation, then the set it fails)

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C1 | `a_crashed_unsaved_record_is_listed_with_its_dataset_and_time` (recovery_crash.rs) | list this run's records | K-C1 |
| K-C2 | `declining_removes_the_record` | removal skipped | K-C2 |
| K-C3 | `accepting_truncates_to_the_kept_prefix_and_later_steps_chain` (recovery_crash.rs) | `parent` null after adopt | K-C3 |
| K-C4 | `a_projects_record_is_offered_at_its_open_not_at_start` | listed at start | K-C4 |
| K-C5 | `the_offer_states_changed_or_not_found_data` | state always `unchanged` | K-C5 |
| K-C6 | `a_locked_record_is_never_offered` | no lock probe | K-C6 |
| K-C7 | `an_unsaved_record_moved_to_a_project_record_is_not_offered_twice` | no dedupe | K-C7 |
| K-C8 | `the_records_locations_writer_refuses_a_path_the_store_cannot_hold` (session_history.rs unit) | the inline lossy writer restored | K-C8 |
| K-C9 | `a_project_record_with_nothing_after_its_saved_mark_is_not_offered` | mark not considered | K-C9 |
| K-C10 | `a_record_that_cannot_be_offered_is_left_in_place` | such a record removed | K-C10 |
| K-C11 | `a_record_name_outside_the_two_shapes_is_refused` | validation skipped (`..\x`) | K-C11 |
| K-C12 | `recovering_into_an_open_that_has_a_step_is_refused` | step check skipped | K-C12 |
| K-C13 | `a_normal_end_after_recovery_clears_the_record` | adopted record not pushed to state | K-C13, K-C3 |
| P-1 | `recovery_commands_round_trip_and_refuse_unknown_or_missing_members` (protocol) | `deny_unknown_fields` dropped on `RecoverSessionRequest` | P-1 |
| T-1 | `the_three_recovery_commands_are_registered_and_run_off_the_main_thread` (src-tauri) | `discard_recoverable` not in `generate_handler!` | T-1 |
| S-1 | `the_offer_names_the_file_and_the_time` | time omitted | S-1 |
| S-2 | `discard_calls_the_kernel_and_drops_the_entry` | discard not called | S-2 |
| S-3 | `a_not_found_entry_offers_discard_only` | Recover shown | S-3 |
| S-4 | `recover_applies_the_steps_and_records_none` | intents sent through `recordStep` | S-4 |
| S-5 | `a_reopen_asks_for_its_projects_record` (App.recover.test.tsx) | no call after `opened` | S-5 |
| E-RECOVER | `e2e/recover.mjs`: the suite's own launch; open the fixture, apply a filter and a fill style; kill the process tree; start; the offer names the file name and a time; Recover; the filter and style read back through the existing test surface; one more style step's `parent` is the last kept id in `history.jsonl`; a second case, Discard, then the folder is gone | the shell applies no returned steps | E-RECOVER (S-4 too) |

- **Edited existing tests:** the version literal only, plus D9.
- Each mutation is applied, run, recorded by name with its commit, and reverted (template, mutation-observation wording).

## §5. Predictions · declared unchanged · invalidators

- **Predicted:** every §4 test is red before its code and green after. K-C3 and K-C6 pass on Windows (H1); K-C2 passes on Windows (H2).
- **Declared unchanged:**
  - the wire and behaviour of `open_project`, `save_project` and `record_step` (other than the version);
  - `recover`/`recover_bytes`'s results;
  - the ceilings `MAX_STEP_LINE_BYTES`, `MAX_HEADER_LINE_BYTES`, `MAX_SESSION_HISTORY_BYTES` and `LOCATIONS_LIMITS`;
  - ADR-036's text; items 62, 71, 72 and 73.
- **Invalidators:**
  - **I1:** a `pub` item named unchanged in §2.3 changes.
  - **I3:** an existing test is edited outside §4.
  - **I6:** a lockfile change or a new dependency.
  - **I7:** a shared path not in §2.11's table, or a second `protocol/` piece in flight.
  - **I8:** `kernel/src/project/mod.rs` or `admission/AdmissionPanel.tsx` needs an edit.
  - **I9:** H1 is false and the design must read through a second handle.
- **Falsified if** an offer can be made for a record another live run holds.

## §6. Instruments

Assertions only: typed outcomes, file presence and byte lengths, `parent` ids. No measurement.

## §7. Declared values and ceilings

- **`MAX_RECOVERABLE_RECORDS = 64`**, at its site in `recovery.rs`. It bounds the records considered per listing (a draft value; the gates check it).
- **Unchanged:** `MAX_HEADER_LINE_BYTES`, `MAX_STEP_LINE_BYTES` (the bound on the dedupe read), `MAX_SESSION_HISTORY_BYTES` (the bound on the adopt read), `LOCATIONS_LIMITS` (the reader and the writer), `FOOTER_DESCRIPTOR_MAX_BYTES` (the bound on the descriptor read).
- **Budgets:** §2.11.

## §8. Block-on-sight

The 1c form's §8 items 1–15 apply, by reference, and in addition:

1. a path in any reply;
2. a record offered or adopted while another run holds its lock;
3. the restore recording a step, or writing a mark;
4. "undo", "undoable" or "replay" said of recovery anywhere;
5. a held history read through a second handle;
6. any edit to `project/mod.rs`, `AdmissionPanel.tsx`, a manifest or `Cargo.lock`;
7. an R-S string without the P6 marking;
8. a store-module message stating a shell consequence (the operator-visible text rule);
9. a removal of anything under `projects/`.

## §9. Gates

- **Architect.**
  - §1 and §8 one by one.
  - The seam rule for each §2.9 seam against its real interface, with the e2e test (E-RECOVER); the caller rule for each new `pub` item.
  - ADR-006 class and ADR-036 §7/§9/Amendments 1 and 3 against §2.
  - §2.2's reading (no ADR-036 amendment); the departures of §2.12; the quote rules.
- **Reviewer.**
  - The full diff: `origin/<held branch>...HEAD` until that branch merges, then `origin/main...HEAD`.
  - Each wire change on its own.
  - Each §4 mutation observed; the lock diff empty; §2.11's counts.
- **Suites** (the 1c form's §9 list, by reference):
  - `cargo test --locked --features spatial-engine/fixture`, fmt and clippy;
  - the shell's `npm run verify`; the src-tauri tests; every e2e suite including `recover.mjs`;
  - the scripts, hooks and evidence node tests; the verify scripts; CI.
- **Operator:** a new walkthrough Part, with the letter after the last on the base. The logs start blank.
  - OP-R1: crash, start, offer, Recover.
  - OP-R2: Decline, then the next start offers nothing.
  - OP-R3: crash with a saved project, then reopen and the offer.
  - OP-R4: data moved, then not found, Discard only.
  - The felt verdicts are the human's.
- **Merge:** after the v0.2 tag; after step 2's node is done; after the held branch and PRs 356, 359, 360 and 361. A merge commit, never a squash.

## OPEN items (to the advisor in one message, ADV-2026-11-23-15 item 8; the gate does not wait)

- **OPEN-1. Where the data's state is computed.**
  - (A) The descriptor at the list, the full `check` at accept. The list reads up to the footer of each listed record's file, which can start an online-only file's download (item 75's kind; disclosed in item 76).
  - (B) No state at the list; the state at accept only.
  - **Recommend (A):** round 70 places "the app says so" in the offer.
- **OPEN-2. A project's record with no step after its last `saved-here` mark.**
  - (A) Not offered; item 70 stays for that case.
  - (B) Offered with Discard only.
  - **Recommend (A):** (B) clears a history another run left, which touches ADR-036 Amendment 3 item 1, the human's words, and would then be the human's.
- **OPEN-3. How the time is shown.**
  - (A) Local date and time, formatted by the OS, from the step's UTC `at`.
  - (B) UTC.
  - **Recommend (A).**
- **OPEN-4. Records that cannot be offered** (no kept step, a newer `actions`, a refused `locations.json`).
  - (A) Not listed, left in place, disclosed in item 76.
  - (B) Listed with Discard only.
  - **Recommend (A):** nothing can be named for them.

## §10. Amendments

*Opens empty; append-only.*

## Amendment 1 — 2026-11-23 — at the first commit: the authority on main, the node's gate, the span hashes, the OPEN items

*Written by the custodian at the form's first commit, before any code and before any gate. References and hashes only.*

1. **Authority on main.** The human's message of 2026-11-23 is filed at `state/directives/2026-11-23-the-humans-message-never-idle-product-first-what-to-build-now-the-pauses-lifted-for-product-pieces-what-does-not-change.md`, and the advisor's ruling ADV-2026-11-23-15 at `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-15-the-humans-message-filed-the-relink-built-now-on-three-held-heads-two-forms-now-the-gap-pieces-the-sitting-hour.md`, both in commit 181e8894670c6bac49e3df78e659d63005c2b736. The draft is filed at `state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-lead-data-draft.md`.
2. **The node's gate.** In the same commit the PLAN node `b2-piece-1c-step-3-recovery-offer` names this form as its gate, in place of `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` (ADV-2026-11-23-15 item 7 (b)). The node stays blocked by its dependency on `b2-piece-1c-save-and-reopen`; the form and its gates do not wait for it.
3. **Span hashes.** Every `path:line` cite above is read at 0bcf543452af79df6251cc7d86ab9f2cf644fcc2. Each entry below names the file and lines a cite is read as, the sha256 of those lines at that commit (each line with its LF, computed by script), and the sections that cite it. A short name is read as the one tracked file it names; a bare `:n` as the file named before it in the same passage; an entry marked (r) was read by the custodian against the file its sentence names.

- `state/directives/2026-10-07-b2-brief-and-evening-rulings.md:16-18` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:bab465769aecf0a0cb64c01ebd9d47853bb3958f558659af03256fe8d5548a2e — the header
- `state/directives/2026-10-07-b2-brief-and-evening-rulings.md:15` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:7dbd34d5189e88dcfbdb8fb931ba01642eafac3e98117c46715dba315022d608 — the header; as written `:15`
- `state/directives/2026-10-08-round-70-rulings.md:16-20` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:c473dc92a82159a1ed8c527be10ae96ceec49de3cc745a47ed9c7591fef7c1a4 — the header
- `state/directives/2026-11-19-advisor-ruling-adv-2026-11-19-05-the-reopens-p3a-1-amendment-37-as-drafted-with-item-9-p-10-option-ii-with-i-as-its-fallback.md:29` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:318fe5d5fcb9b0fb03b330d9af6c169beb8fb54c3181f3317381dfe74bc0143a — the header
- `kernel/README.md:357-402` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:53bd3757c0d518199d51e2849da68d7a19f1a588000643894a2bfad7dd88432f — §0
- `engine/README.md:533-567` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:898f6c3ca6e0ba867a1a6e4c26d29a229ccb2c5c64e1dba4dfa67779db2f5c97 — §0 (r)
- `engine/src/descriptor.rs:407` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:a38c5c293ab65fc20bbb509a42947b6fcf12a35bc3cceffc78d09c7f5455d38c — §2.3
- `kernel/src/project/mod.rs:819-832` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:38cfbb05faebcda36b959171e43ecaa9b58f53edbf78449249048c6240749041 — §2.3
- `kernel/src/session_history.rs:439-448` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:482d927f1974e8a11d09bc34b56b8143da61b5341739c9203193e14e72dfcdba — §2.3
- `kernel/src/session_history.rs:392-401` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:5fdbaaa56926a6618c7c94e9f9b84489c8e2f0dc6521de097d1fcab85baa8f92 — §2.3
- `protocol/skp/src/v0/commands.rs:831-834` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:66963733ecee3ac6e34e0719c8ba25812e1578ef2016fb14ddffb7164027d5c6 — §2.4
- `protocol/skp/SKP-V0.md:1305` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:2f8dbe73f0ffd08fee5cb230d871511cbdc787c42d2e3fe25d50a09604d58560 — §2.4
- `protocol/skp/src/v0/commands.rs:790-793` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:5c929128af2c0db9c5a9977318f396762d83f98519b01b69282d5ff0454fa722 — §2.4; as written `:790-793` (r)
- `protocol/skp/src/v0/mod.rs:136` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:882a5865fce789fe6efebc9b9ae98c9c0436eea3cd8c78f6137e8b0e6b4112fc — §2.4
- `kernel/src/session_history.rs:503-513` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:8d2de56c1da36141a3563a70b76eadf30183e73ed96987eaa2c36e73055c9b64 — §2.5
- `kernel/src/project/store.rs:462-478` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:c4a4de7b31ff26a59e31efe85f5f84b0d604053b225d3b966eb978436967579f — §2.5
- `kernel/src/project/store.rs:483-502` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:db0afb1edd47818dbcfbb4984d25b4c98ac85452c2730b05d371f85ca8603057 — §2.5; as written `:483-502`
- `KNOWN-LIMITATIONS.md:510-512` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:ff9974b573dc290243bf1564c71c6c5d0f3a5d56036c015ecb54ade06be9be61 — §2.6; as written `:510-512` (r)
- `frontends/shell/src/App.tsx:1215-1241` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:1e6e5ed0ce11ea4779ed3a5760c2e613834a78ccf41369dfc5c06944014c3268 — §2.7
- `KNOWN-LIMITATIONS.md:442` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:96df2ec43e72d89699ec1eaae18425623e0a0359ffa14c09c58185d517ff4805 — §2.10
- `KNOWN-LIMITATIONS.md:443` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:974cc0c5a91e63bb69f9407a034d1cf5aeeab58cb491e9074c444e228ffe926c — §2.10; as written `:443`
- `KNOWN-LIMITATIONS.md:537` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:c192d2327f260e48a997c33c5f96cffffe54485bd2e7ec09226f86f780606dc7 — §2.10; as written `:537`
- `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:437` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:1ae5e7abc6007cc1de381f529c15b4cf62b9442f286ac96b40cf742d3d181f6d — §2.11
- `kernel/src/dataset_ref.rs:321` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:17d2198b9d2d046404cc7f15186d2161c9cf2a0fa7752b6a21c7314b77b0ff35 — §2.12
- `frontends/shell/src/console/surfaceCompleteness.test.ts:203` @ 0bcf543452af79df6251cc7d86ab9f2cf644fcc2 sha256:2249b5b561f0bda957e6b57b73c03ec5b670ab743ea09d0164fd5d9747eec804 — §2.12; as written `:203` (r)

4. **OPEN items.** OPEN-1 to OPEN-4, and the note's three questions (an ADR-036 amendment for the offer at an open; who words item 43; OP6 moved here, D13) go to the advisor in one message (ADV-2026-11-23-15 item 8). Their answers come as later amendments; the gates do not wait for them.

Read the last amendment first.

Nothing above is edited.

## Amendment 2 — 2026-11-23 — post-result amendment after the architect's form gate, attempt 1 (FAIL): C-1 to C-7, E-1, E-2 and the documentation findings

*Post-result amendment: written after the outcome of the architect's form gate, attempt 1 (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect.md`, FAIL), was seen. Lead-data drafted it before any code. Finding ids (C-, E-, N-) are that report's. Every `path:line` in this amendment is read at 96f56d28206e74d6992156f3f7735483d8063fa8. The drafter has no hashing tool, so the custodian adds each span's sha256 at filing, as Amendment 1 item 3 does. Each Old text below occurs once in the form above this amendment. Where an Old text is part of a line, only that part is replaced. Nothing is ruled here: OPEN items and strings go to the advisor (ADV-2026-11-23-15 item 8).*

1. **The drafter's recommendations on OPEN-1 (C-7) and OPEN-4 (C-4). They are not rulings.** The form below is sound under them.
   - **OPEN-1: recommend (C), the gate's middle way, added below as an option.** At the list, the kernel checks only that the data path exists, by metadata. The full `check` runs at accept and is shown (C-6). `SourceDescriptor::of` takes no cancel token and reads the file's tail (`engine/src/descriptor.rs:102-134`), so a `cancel_key` on the list could act only between records, never inside the read that waits. Under (C) the list waits on no byte of the data, and accept is already cancellable through `begin_open`/`open_under`.
     - *Under (A):* the gate's C-5 text and `kernel/src/dataset_ref.rs` replace item 2's C-5 text; `list_recoverable` gains `cancel_key` and the cancel codes; D3, K-C5 and R-S4's place stay as filed; the gate's N-10 download bullet replaces item 6's; K-C17 drops.
     - *Under (B):* entries carry no `data`, and K-C5 and K-C17 drop.
   - **OPEN-4: recommend (B).** Under (A), a record that cannot be offered never leaves, so any bound over records can starve (C-4 (ii)). Under (B), each record can leave by the user's Discard, and nothing is removed unasked.
     - *Under (A):* these drop: the `cannot-be-offered` state, the nullable members, R-S11, R-S12, K-C15 and S-8. Such records are skipped uncounted, under a second read bound whose starvation case item 76 names. K-C6's and K-C24's mutations then pass on Windows: each is observed on a macOS or Linux runner, with its Windows pass case named in its row (E-2).

2. **Correctness.**

**C-1** (the gate's texts).
````text
- **`Open` gains its bound project**, set in `reopened()` (`kernel/src/session_history.rs:392-401`). No `pub` signature of `recover`, `Recovered`, `Header`, `Failure` or the existing `StepRecorder` methods changes.
````
````text
- **`Open` gains `reopened_as: Option<ProjectUri>`**, set in `reopened()` (`kernel/src/session_history.rs:392-401`) on every reopen. `bound`, `holder()`, `adopt_project` and `reopened()`'s binding rule do not change. An open whose project's record another run left therefore stays unbound until `recover_session` binds it, and its steps before that go to a record of its own (item 70). No `pub` signature of `recover`, `Recovered`, `Header`, `Failure` or the existing `StepRecorder` methods changes.
````
````text
**At an open:** only `<hex>` for the project that `reopened()` bound to the given handle, and only if it holds a step after its last `saved-here` mark (OPEN-2).
````
````text
**At an open:** only `<root>/<project hex>`, read by name and not by walking, for the project whose reopen gave the handle (`reopened_as`), and only if it holds a step after its last `saved-here` mark, or holds steps and no mark (OPEN-2).
````
````text
If `dataset` is a handle: the open must be bound by `reopened()` to the record's project, and must have no step and no record. Otherwise it refuses `skp.recoverable_record_not_for_this_open`.
````
````text
If `dataset` is a handle: the open's `reopened_as` must be the record's project, the header's dataset URI must equal the open's, and the open must have no step, no record and no binding. Otherwise it refuses `skp.recoverable_record_not_for_this_open`.
````
Checked against the code: `bound` is set only when this run holds the record (`kernel/src/session_history.rs:394-400`). `holder()` follows `bound` (:147-152). `adopt_project` returns early on a bound open (:357). In the handle arm the header's URI is the project file's, which `reopened()` gives the open (:397), so the equality holds for the project's own record.

**C-2** (the gate's text).
````text
holder `Open(name)` for an unsaved record, or `Project` with the open bound (as `reopened` binds).
````
````text
holder `Open(name)` for an unsaved record, or `Project` with the open bound (as `reopened` binds). In both cases the open's dataset identity is set to the header's dataset URI before the reply, as `reopened()` sets it, so every later step's `data.dataset` and a later save carry the header's (ADR-036 Amendment 2). A header that does not name exactly one dataset is refused as `skp.recoverable_record_refused`.
````
Checked against the code: `State::open` mints a fresh URI (`kernel/src/session_history.rs:176-184`), and `record_step` writes the open's URI into each step (:307-308, :325-326).

**C-3** (the gate's texts).
````text
No reply carries a path. `file_name` is a file name only. It is cut and marked as `ReopenView`'s identifiers are (`protocol/skp/src/v0/commands.rs:831-834`).
````
````text
No reply carries a path, under SKP §12.3's rule and its one exception (`protocol/skp/SKP-V0.md:1434`): a reused engine open refusal keeps the engine's own message, which may name the path the engine was given. `file_name` is a file name only. It is cut and marked as `ReopenView`'s identifiers are (`protocol/skp/src/v0/commands.rs:831-834`).
````
````text
SKP §12.3: no reply carries a path.
````
````text
SKP §12.3: no reply carries a path, but for its engine-message exception.
````
````text
1. a path in any reply;
````
````text
1. a path in any reply other than an engine refusal's own message (SKP §12.3);
````

**C-4** (C-4 (i), and (ii) through OPEN-4 (B); the walk's rules are in item 4).
````text
Reads `default_root()` in folder-name order and considers at most `MAX_RECOVERABLE_RECORDS` entries (§7). If more exist, the reply sets `more: true`.
````
````text
Reads the folder names under `default_root()` in name order. At a start, only `unsaved-` records count toward `MAX_RECOVERABLE_RECORDS` (§7). A record counts when it is listed, in any state, and a folder skipped under Amendment 2 item 4 does not count. `more` is `true` when an `unsaved-` folder is left unexamined at the bound, or is not listed because the dedupe could not be completed. At an open, one folder is read by name and none is walked.
````
````text
**Not listed, left in place:** a record with no kept step, a newer `actions`, or a refused `locations.json` (OPEN-4).
````
````text
**Listed with Discard only** (`cannot-be-offered`, OPEN-4 (B)): a record with no kept step (`no-step`), a header `actions` over `ACTIONS` (`later-version`), or a refused `locations.json` (`locations-refused`). A history that cannot be locked or read, for any reason but `WouldBlock`, is `no-step`. Listing removes nothing: such a record stays until Discard, and `recover_session` refuses it as `skp.recoverable_record_refused`.
````
````text
This reads only the header line and the first step line of each record, bounded by `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES`.
````
````text
This reads only the header line and the first step line of each `<hex>` record, bounded by `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES`, and of at most `MAX_DEDUPE_RECORDS` such records (§7, Amendment 2 item 4). A `<hex>` folder with no history, or an empty one, is not read and does not count. Past that bound the dedupe cannot be completed, and no `unsaved-` record is listed at that start. This fails closed, because ADR-036 Amendment 1 item 5 offers the project's record only.
````
Item 76 (the gate's text):
````text
Sessions beyond the first 64 are offered at later starts.
````
````text
At most 64 unsaved sessions are listed at a start; the others are listed at a later start, as listed ones are recovered or discarded.
````

**C-5** (under OPEN-1 (C) the listing reads no observation, so no accessor and no `kernel/src/dataset_ref.rs` edit is needed).
````text
the data's state. `engine::SourceDescriptor::of(path)` is compared by `observed.components_differing_from(&descriptor)` (`engine/src/descriptor.rs:407`) against the header's reference. Any failure to read the descriptor gives `not-found` (OPEN-1).
````
````text
the data's state, from metadata alone (OPEN-1 (C)): `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`. No byte of the data file is read at the list (`SourceDescriptor::of` opens and reads the file's tail, `engine/src/descriptor.rs:122-134`, so it is not called there). The reference's observation is not read at the list either: the comparison runs only inside `DatasetRef::check` at accept (`kernel/src/dataset_ref.rs:321-322`), and its result reaches the user through §2.7.
````
Also, in §2.12's D3 row:
````text
descriptor comparison at the list, full `check` at accept
````
````text
existence by metadata at the list, full `check` at accept, shown (§2.7)
````
````text
the list opens nothing (OPEN-1)
````
````text
the list opens and reads nothing of the data (OPEN-1 (C); C-7)
````
And in §2.9:
````text
`SourceDescriptor::of` + `components_differing_from` → listing;
````
````text
`std::fs::metadata` → listing; `DatasetRef::check` → `recover_session`'s `opened.check` → `handleRecovered`;
````

**C-6.**
````text
applies the returned intents through the same transitions `handleReopened` uses (`frontends/shell/src/App.tsx:1215-1241`), with no `recordStep`;
````
````text
applies the returned intents through the same transitions `handleReopened` uses (`frontends/shell/src/App.tsx:1215-1241`), with no `recordStep`. When `opened.check` names a difference, it shows R-S4 where the reopen's notices show (`setReopenNotices`, `frontends/shell/src/App.tsx:1238`). R-S4's `{components}` are the check's `observed` words, then its `admission` words, joined as the reopen's `partsOf` joins them (`frontends/shell/src/project/reopenNotices.ts:45-50`). That file is not edited;
````
In §2.8, R-S4's place:
````text
| entry, `changed` |
````
````text
| after Recover, when `opened.check` names a difference (§2.7) |
````

**C-7: the wire and OPEN-1.**
````text
{ record, file_name, last_step_at, steps,
````
````text
{ record, file_name: string | null, last_step_at: string | null, steps,
````
````text
data: {state:"unchanged"} | {state:"not-found"}
````
````text
data: {state:"found"} | {state:"not-found"}
````
````text
| {state:"changed", components:[ObservedChange…]} } ],
````
````text
| {state:"cannot-be-offered", reason:"no-step"|"later-version"|"locations-refused"} } ],
````
Added to §2.4 after the bullet that begins "`opened` is present":
- `file_name` is null only for a `cannot-be-offered` record whose `locations.json` is refused. For `cannot-be-offered`, `last_step_at` is null and `steps` is 0.
- `list_recoverable` is not cancellable and does not report progress, like `record_step` (`protocol/skp/SKP-V0.md:1309`). It reads no byte of a data file, only the machine's own store, within §7's and Amendment 2 item 4's bounds, and it calls `metadata` once on each listed record's data path.

OPEN-1:
````text
(B) No state at the list; the state at accept only.
````
````text
(B) No state at the list; the state at accept only.
  - (C) At the list, only whether the data path exists, by metadata, with no byte of the data read; the full `check` at accept, shown (§2.7).
````
````text
**Recommend (A):** round 70 places "the app says so" in the offer.
````
````text
**Recommend (C)** (Amendment 2 item 1): the list waits on no byte of the data, and every change is still said, at accept.
````
OPEN-4:
````text
**Recommend (A):** nothing can be named for them.
````
````text
**Recommend (B)** (Amendment 2 item 1): under (A) such records never leave and can starve the bound (C-4).
````

3. **Evidence.**
   - **E-1.** K-C14 and S-6 are added as the gate names them (item 5). In D10:
````text
the check's mutation is K-C5's
````
````text
the check at accept is pinned by K-C14 and its showing by S-6
````
   - **E-2.** The new mutation fails on Windows: under OPEN-4 (B), a history the listing cannot read is listed `cannot-be-offered`. K-C6's lock is held by a `File` the test opens and locks itself, so the rule that skips this run's own records cannot hide the mutation.
````text
| no lock probe | K-C6 |
````
````text
| the lock probe removed: the listing reads the history through its own handle with no `try_lock` (Windows: the read fails, H1, and the record is listed `cannot-be-offered`; if H1 is false, it is listed with its steps; macOS/Linux: listed with its steps); K-C6 asserts the record absent in every state | K-C6 |
````

4. **The walk and the locks** (C-4, C-7, E-2, N-11, N-13). This is added to §2.3 after N-13's list (item 6).
   - **At a start, each `unsaved-` folder in name order:**
     - A record this run holds is skipped before any lock is tried.
     - A folder whose `history.jsonl` is absent or 0 bytes by its metadata is skipped and not locked. A history is created empty and locked before its header is written (`kernel/src/session_history.rs:516-532`), so an empty one may be another run's between those two steps.
     - `WouldBlock` skips the folder.
     - Any other failure to lock or read gives `cannot-be-offered` (`no-step`).
     - Then the dedupe runs, then the bounded read. The record is then listed, and it counts. Skipped folders do not count.
   - **The dedupe** reads at most `MAX_DEDUPE_RECORDS` `<hex>` histories that exist and are not empty. Past that bound, or when a `<hex>` history is held by a lock (N-13), no `unsaved-` record is listed at that start, and `more` is `true`.
   - **`recover_session`, in order:**
     1. validate the record name;
     2. refuse a record this run holds as `…_unknown` (N-11);
     3. lock and read;
     4. for a null `dataset`: open the data and run `check`; for a handle: check the C-1 conditions;
     5. `set_len` to the kept prefix, seek to its end, sync;
     6. set the identity (C-2), bind, and push.
     - A refusal or cancel before step 5 drops the handle and leaves the history byte for byte.
   - **`discard_recoverable`** refuses a record this run holds as `…_unknown`, and a `WouldBlock` as `…_locked`.
   - **§7, added before any code** (no §7 line is edited): **`MAX_DEDUPE_RECORDS = 256`**, at its site in `recovery.rs`. It bounds the `<hex>` histories a start's dedupe reads, each to its header and first step line. The value is a draft; the gates check it.
   - **§0, added after H2:** "**H3:** on macOS and Linux, std's `File::try_lock` is an advisory `flock` held per open file description, so a second open of the same file in the same process meets `WouldBlock`. Discriminator: K-C21 and K-C22 on a macOS or Linux runner."
   - **§5, added after "Predicted":** K-C6, K-C21 and K-C22 fail under their mutations on Windows and on macOS/Linux (H3).
   - **§8, added:**
     - 10\. a byte of a data file read by `list_recoverable`;
     - 11\. an `unsaved-` record listed at a start whose dedupe was not completed;
     - 12\. a lock taken by the listing on an empty history.
   - **§2.7:**
````text
a `not-found` entry offers Discard only;
````
````text
a `not-found` or `cannot-be-offered` entry offers Discard only;
````
   - **§2.8, rows added at the end of its table** (P6 drafts):
     - | R-S11 | "These unsaved changes can no longer be read. Discard removes them from this computer." | entry, `cannot-be-offered` (`no-step`, `locations-refused`) |
     - | R-S12 | "These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer." | entry, `cannot-be-offered` (`later-version`) |

5. **Tests.**

**Renamed row, K-C5:**
````text
| `the_offer_states_changed_or_not_found_data` | state always `unchanged` | K-C5 |
````
````text
| `the_offer_states_found_or_not_found_data` | state always `found` | K-C5 |
````

**E-RECOVER** (the restart the gate names):
````text
kill the process tree; start;
````
````text
kill the process tree; start again on the killed run's data folder, once its port is free;
````

**Rows added at the end of §4's table.** The file is `kernel/tests/recovery.rs` unless a row names another.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C14 | `accepting_runs_the_full_check_and_returns_its_differences` | `check` skipped at accept | K-C14 |
| K-C15 | `a_record_that_cannot_be_offered_is_listed_with_discard_only_and_refused_at_recover` | such a record not listed | K-C15 |
| K-C16 | `unsaved_records_are_listed_beside_more_than_64_project_records` (65 `<hex>` histories, each a header and a step) | every examined folder, `<hex>` included, counted toward `MAX_RECOVERABLE_RECORDS` | K-C16 |
| K-C17 | `the_listing_reads_no_byte_of_the_data_file` (data replaced by a 0-byte file: `found`) | the state taken from `SourceDescriptor::of` (it refuses a file under 8 bytes, `engine/src/descriptor.rs:124-129`) | K-C17 |
| K-C18 | `a_step_after_recovery_carries_the_headers_dataset_identity` | the open's identity not set at adopt | K-C18 |
| K-C19 | `recovering_at_a_projects_open_binds_the_open_and_its_next_step_continues_that_record` (`recovery_crash.rs`) | the open not bound at adopt | K-C19 |
| K-C20 | `recovering_a_projects_record_into_an_open_of_another_project_is_refused` | `reopened_as` not compared | K-C20 |
| K-C21 | `a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown` | the held check moved after the lock probe | K-C21 |
| K-C22 | `a_refused_open_at_accept_leaves_the_record_byte_for_byte_and_listed` | the history handle kept after the refused open | K-C22 |
| K-C23 | `past_the_dedupe_bound_no_unsaved_record_is_listed_and_more_is_set` (257 `<hex>` histories) | the dedupe bound not applied | K-C23 |
| K-C24 | `a_folder_with_no_or_an_empty_history_is_not_listed` | the empty-history check removed (the empty one is listed `cannot-be-offered`) | K-C24 |
| S-6 | `recover_shows_the_check_it_returns` (`App.recover.test.tsx`) | check not shown | S-6 |
| S-7 | `an_entry_leaves_the_list_once_recover_succeeds` | the entry kept after Recover | S-7 |
| S-8 | `a_cannot_be_offered_entry_offers_discard_only` | Recover shown for `cannot-be-offered` | S-8 |

- **Red before the fix.** Each K-C row calls `list_recoverable`, `recover_session` or `discard_recoverable`, and none of these exists at the red commit. S-6 to S-8 render `RecoveryOffer` or `handleRecovered`, and neither exists. P-1 also round-trips the `cannot-be-offered` state and the null members; its mutation is unchanged.
- **Known pass cases.** None is known for any of these mutations. K-C21 and K-C22 rest on H1 or H3 only for the lock, and LockFileEx refuses a second handle on Windows.

6. **Documentation.**
   - **N-1** (the gate's words):
````text
This mirrors `end_session`'s removal (`kernel/src/session_history.rs:439-448`).
````
````text
It removes what `end_session` removes (`kernel/src/session_history.rs:439-448`), in another order: `end_session` drops the handle first, and here the files are removed while the handle holds the lock (H2), so no other run can take it in between.
````
   - **N-2.** The gate's words assume OPEN-1 (A), so they are adapted to (C):
````text
K-C1 to K-C7 kept with their mutations; K-C8 to K-C13 added | the declared item, D5 to D7, the end-clear rule
````
````text
K-C1 to K-C7 kept; K-C5 renamed `the_offer_states_found_or_not_found_data`, its mutation changed from "`check` skipped" to "state always `found`", because the list no longer runs `check` (D3), and "`check` skipped" moves to K-C14 at accept; K-C8 to K-C24 and S-6 to S-8 added | the declared item, D3, D5 to D7, the end-clear rule, Amendment 2
````
   - **N-3:**
````text
"no existing test is edited except for the version literal"
````
````text
"No existing test is edited, except for the version literal."
````
   - **N-4:** rows added after D14:
     - | D15 | wire | §2.2 names one new code for step 3, `recoverable_record_locked` | four new codes (§2.4) | the unknown, refused and not-for-this-open cases of §2.3 |
     - | D16 | rule | (none) | the walk's order, the empty-history rule and `MAX_DEDUPE_RECORDS`, failing closed | C-4, N-13; Amendment 2 item 4 |
   - **N-5:**
````text
the wire and behaviour of `open_project`, `save_project` and `record_step` (other than the version);
````
````text
the wire and behaviour of `open_project` and `save_project` (other than the version), and of `record_step` other than the version and §2.5: a first step whose dataset path the store's writer refuses (not absolute, not valid Unicode, or over 4,096 bytes) is now refused as `skp.session_history_unwritable` naming `locations.json`, where the inline writer wrote it before, lossily and with no bound;
````
   - **N-6** (the gate's words; the conformance row carries item 7's ceiling):
````text
The literal moves in the 29 files that `git grep -l 'skp/0\.14' -- . ':!state' ':!governance' ':!docs' ':!site'` lists (125 occurrences at 0bcf5434).
````
````text
The literal moves in the 29 files that `git grep -l 'skp/0\.14' -- . ':!state' ':!governance' ':!docs' ':!site'` lists (125 occurrences at 0bcf5434 and at 96f56d28). `skp/0.15` is the next unused literal at 96f56d28; the worker re-checks it against main and every base head before the bump's commit, and takes the next unused one if it has moved. In the same commit: SKP-V0 §1 and §4 count eleven commands; §8 gains the new version's entry with its full field set; and the version-refusal row that names the next version as unsupported (`protocol/skp/tests/conformance/fixtures/refusals-any-layer.json` and the sentence on it in `protocol/skp/tests/conformance/README.md`) moves to the literal after the new one.
````
````text
`protocol/skp/tests/conformance/fixtures/{requests-accept,refusals-at-deserialize,refusals-any-layer}.json` (new rows) | 200 |
````
````text
`protocol/skp/tests/conformance/fixtures/{requests-accept,refusals-at-deserialize,refusals-any-layer}.json` (new rows, and the version-refusal row's literal, §2.4), `protocol/skp/tests/conformance/README.md` | 220 |
````
````text
**Edited existing tests:** the version literal only, plus D9.
````
````text
**Edited existing tests:** the version literal only, plus D9, plus the version-refusal row's unsupported literal (§2.4).
````
   - **N-7** (the gate's words; the base follows ADV-2026-11-23-15 items 4 and 5):
````text
**Paths shared with held pieces** (the custodian builds on the held branch, ADV-2026-11-23-15 item 4):
````
````text
**Paths shared with held pieces** (ADV-2026-11-23-15 item 4: the branch starts at main's tip and takes in by merge commits, in item 5's order, the heads of PR 356, PR 359 and PR 360 and the relink branch's head, which holds PR 353's, PR 358's and PR 359's; the commit after the last merge is the recorded base B, named in an amendment and in the PR body):
````
````text
| PR 356 | `frontends/shell/src-tauri/src/commands.rs` |
````
````text
| PR 353 | `protocol/` (rule (00); taken in through the relink branch) |
| PR 356 | `frontends/shell/src-tauri/src/commands.rs` |
| PR 358 | `KNOWN-LIMITATIONS.md` (taken in through the relink branch) |
````
````text
The full diff: `origin/<held branch>...HEAD` until that branch merges, then `origin/main...HEAD`.
````
````text
The full diff: `B..HEAD`, with B the recorded base (§2.11); a base head that moves is taken in by a merge commit and gets ADV-2026-11-23-15 item 4's narrow read.
````
````text
**Merge:** after the v0.2 tag; after step 2's node is done; after the held branch and PRs 356, 359, 360 and 361. A merge commit, never a squash.
````
````text
**Merge:** after the v0.2 tag; after step 2's node is done; after every base (PRs 353, 356, 358, 359 and 360, and the relink branch) and after PR 361, in ADV-2026-11-23-15 item 5's order. A merge commit, never a squash.
````
   - **N-8** (the gate's words):
````text
It runs against the held branch's head until that branch merges, then against `origin/main`.
````
````text
B is the recorded base, and its exclusions are read at the present paths: this form's path, `governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.md` and `governance/CUSTODIAN-QUEUE.json`, in place of the 1c form's own path, `PLAN.yaml` and the two `CUSTODIAN-QUEUE` files.
````
   - **N-9.** Not adopted. The gate's four texts (R-S10, R-S6, R-S5 and item 70's draft) go to the advisor at P6 as P6 drafts, with R-S11 and R-S12.
   - **N-10.** The second bullet is adapted to OPEN-1 (C), the third to OPEN-4 (B), and the fourth is new (item 4):
````text
A session whose data cannot be found can only be discarded, and no re-link is offered.
````
````text
A session whose data cannot be found can only be discarded, and no re-link is offered.
  - Listing the sessions at a start reads none of their data, so a change to the data is found, and said, only when a session is recovered.
  - A session the app cannot offer (one with no change it can read, one written by a later version, or one whose record of the data's place is refused) is listed with Discard only, and stays on this computer until it is discarded.
  - While another window of the app holds a saved project's unsaved changes, or while more than 256 saved projects' unsaved changes are kept on this computer, a start offers no session that never saved, and says that more are kept.
````
   - **N-11** (the gate's words):
````text
an unanswered entry leaves the record;
````
````text
an unanswered entry leaves the record; an entry leaves the list once Recover or Discard succeeds, and `recover_session` or `discard_recoverable` on a record this run holds refuses `skp.recoverable_record_unknown`, never `…_locked`;
````
     Named, after the gate (a paraphrase): R-S8 can show briefly while another instance holds the record only to list it. That window is one listing read, inside one request round trip, and it does not block.
   - **N-12** (the gate's words):
````text
it replaces `protocol/skp/SKP-V0.md:1305`'s.
````
````text
it replaces the last clause of `protocol/skp/SKP-V0.md:1305`, from "nothing in SKP restores" to the end of that bullet, and leaves the rest of that bullet as it is.
````
   - **N-13.** These are the gate's words, with one change: the gate's bare `(:1264)` would be read against `kernel/src/project/mod.rs`, so it is written with its path. The bound is exposed in `kernel/src/project/store.rs` (item 7).
````text
**Not touched:** `kernel/src/project/mod.rs`. If it must change, that is a stop (§5 I8).
````
````text
**Not touched:** `kernel/src/project/mod.rs`. If it must change, that is a stop (§5 I8).
- **Also specified:**
  - `recover_bytes` (`kernel/src/session_history.rs:1264`) becomes `pub(crate)`;
  - after `set_len`, the handle seeks to the new end and `History.bytes` is the prefix length, so the next append leaves no gap;
  - an open refused or cancelled at accept drops the handle and leaves the record;
  - a folder with no `history.jsonl` is not listed and is left in place;
  - a `<hex>` record whose dedupe read is refused by a lock makes the `unsaved-` record be skipped at that start;
  - `locations.json` is read bounded to `LOCATIONS_LIMITS.max_bytes` + 1, and since that constant is private to `kernel/src/project/store.rs`, the bound is exposed there (added to Scope) or restated with a test that pins the two equal;
  - a `restored` mark, which no product code writes today, is named as not read by the last-value computation.
````

7. **Scope and budget.** These changes are declared before any code, so this is not an overrun.
   - **Files added:**
     - `protocol/skp/tests/conformance/README.md` (N-6), about 4 lines.
     - `kernel/src/project/store.rs` (N-13): `LOCATIONS_LIMITS.max_bytes` exposed `pub(crate)` (`kernel/src/project/store.rs:54-58`), about 4 lines. Before code, the custodian compares this file with every held PR's file list (ADV-2026-11-23-15 item 4).
     - `kernel/src/dataset_ref.rs` is not added under OPEN-1 (C).
   - **Files:** the ≤ 50 total holds (47 by the gate's union count, with these two files).
   - **Lines:** the old total does not hold. It is now ≤ 4,330:
````text
`protocol/skp/src/v0/{commands,error,mod}.rs` | 300 |
````
````text
`protocol/skp/src/v0/{commands,error,mod}.rs` | 330 |
````
````text
`kernel/src/recovery.rs` (new), `kernel/src/session_history.rs`, `kernel/src/lib.rs` | 650 |
````
````text
`kernel/src/recovery.rs` (new), `kernel/src/session_history.rs`, `kernel/src/lib.rs`, `kernel/src/project/store.rs` (the bound, N-13) | 780 |
````
````text
`kernel/tests/recovery_crash.rs` (new) | 700 |
````
````text
`kernel/tests/recovery_crash.rs` (new) | 1,200 |
````
````text
`src/admission/formatRefusal.ts` | 450 |
````
````text
`src/admission/formatRefusal.ts` | 500 |
````
````text
`src/console/surfaceCompleteness.test.ts` | 400 |
````
````text
`src/console/surfaceCompleteness.test.ts` | 500 |
````
````text
(one new Part) | 120 |
````
````text
(one new Part) | 140 |
````
````text
**≤ 3,480, ≤ 50 files**
````
````text
**≤ 4,330, ≤ 50 files**
````
````text
§2.11; ≤ 3,480, ≤ 50 files
````
````text
§2.11 as Amendment 2 revises it; ≤ 4,330, ≤ 50 files
````

8. **Questions.** These go to the advisor with OPEN-1 to OPEN-4. (a) goes to the custodian.
   - (a) **Guarantee, to the custodian.** The dedupe skips an `unsaved-` twin but never removes it. Once its project's record is recovered and then cleared, or discarded, the twin is listed at a later start as a session that never saved. Whether recovering or discarding a project's record should also remove its twin touches ADR-036 Amendment 1 item 5. This amendment does not draft it.
   - (b) **The gate's note on OPEN-2.** Its stated reason applies to Discard on every offer made at an open (the gate report, "OPEN items").
   - (c) **The list's bound under docs/01 principle 7.** Under OPEN-1 (C) the list is declared not cancellable. Its bound is 64 histories of at most `MAX_SESSION_HISTORY_BYTES` + 1 bytes each, read from the machine's own store, plus 256 dedupe reads and one metadata call per listed record. A metadata call on a network path waits as long as the operating system makes it wait. The architect judges whether that holds.
   - (d) **P6 drafts:** item 76's bullets, R-S11 and R-S12.

9. **Superseded by this amendment, by section:** §0 (H3 added); §2.3; §2.4; §2.7; §2.8 (R-S4's place; R-S11 and R-S12 added); §2.9; §2.10 (item 76); §2.11; §2.12 (D2, D3, D8, D9, D10; D15 and D16 added); §4 (K-C5, K-C6, E-RECOVER; rows added); §5; §7 (added); §8 (item 1; items 10 to 12 added); §9 (the diff range and the merge); OPEN-1; OPEN-4.

Read the last amendment first.

Nothing above is edited.

## Amendment 3 — 2026-11-23 — the custodian's, at the commit that files Amendment 2: references only

*Written by the custodian at the commit that files Amendment 2, before any code. References only.*

1. Amendment 2 is lead-data's draft, appended byte for byte from its consult, `state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-amendment-2-lead-data-draft.md` (the hand-back's sha256 91e1e3cb080d8fc3f60ccf776ee2c95c95afd7b6aeca088bbf1f05092fe2d390): the text between its two marker lines.
2. Its evidence is the architect's form gate, attempt 1, FAIL: `state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect.md` (gate-log row 863).
3. Its cites are read at 96f56d28206e74d6992156f3f7735483d8063fa8. Its sentence that the custodian adds span hashes by script is not acted on: no hashes are added here. The architect's attempt 2 reads each cite at its own commit, and the form's re-sweep binds before code.
4. The points it could not settle (the consult's note after its end mark) go to the architect's attempt 2, and those that are rulings go to the advisor.
5. Next: the architect's form gate, attempt 2, on Amendment 2. No code is written before it ends PASS or PASS WITH NOTES.

Read the last amendment first.

Nothing above is edited.

## Amendment 4 — 2026-11-23 — post-result amendment after the architect's form gate, attempt 2 (FAIL), and ADV-2026-11-23-16: C-8, E-3, E-4, the documentation findings and the rulings

*Post-result amendment. It was written after two outcomes were seen: the architect's form gate, attempt 2 (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-2.md`, FAIL), and the advisor's ruling ADV-2026-11-23-16. Lead-data drafted it before any code. Finding ids (C-8, E-3, E-4, N-14 to N-18) are that report's, and ruling items are ADV-2026-11-23-16's. Every `path:line` in this amendment is read at caea224a6cb081edc4577e978e408692c0c1172c. The drafter has no hashing tool, so the custodian adds each span's sha256 at filing. Each Old text below occurs once in the form above this amendment. An Old text inside one of Amendment 2's New fences replaces that New text in place, and where an Old text is part of a line, only that part is replaced. Items are this amendment's unless another amendment is named. No string, KNOWN-LIMITATIONS text or ADR word is ruled here.*

1. **The rulings, recorded.**
   - OPEN-1 is ruled (C) (ADV-2026-11-23-16 item 1), OPEN-4 (B) (item 2) and OPEN-3 (A) (item 3). Amendment 2's text under (C) and (B) stands, as this amendment revises it.
   - OPEN-2 is ruled "not (A) as drafted" (item 4). Discard on an offer at an open is in order. A project's record that another run left, that no live run holds, and that holds no step after its last `saved-here` mark must not leave item 70's sign for good. Item 2 below says how. Until this amendment passes, no code is written for that case.
   - The unsaved twin is removed (item 5). Item 3 below drafts it.
   - ADR-036 §9 gets no amendment for the offer at an open (item 6). If item 2 or 3 needs words in ADR-036, lead-data drafts a note, the architect checks it, and the advisor words it. Item 9 below has the note.
   - Item 43 is the advisor's to word, with items 70 and 76, from the filed text once the form's gate has passed (item 7).
   - OP6 moves to this form's operator Part (item 8). It is recorded here in item 10. The custodian records the move by an amendment to the 1c form.
   - Whether the list's bound holds under docs/01 principle 7 is the architect's to judge (item 9).
   - The strings and the limitation drafts are drafts. The build uses them under the placeholder mark (item 10).
   - The ceiling of 4,330 lines was accepted as declared (item 11). Item 11 below moves it, and the new one goes to the advisor (item 12 (d)).
   - Under OPEN-3 (A) a test pins what is given to the formatter (item 3). S-1's row says so:
````text
| S-1 | `the_offer_names_the_file_and_the_time` | time omitted | S-1 |
````
````text
| S-1 | `the_offer_names_the_file_and_the_time` (it asserts the instant taken from the last step's UTC `at` and the local date-and-time options handed to the formatter, not the text the operating system returns; OPEN-3 (A), ADV-2026-11-23-16 item 3) | time omitted | S-1 |
````

2. **OPEN-2, under ADV-2026-11-23-16 item 4: such a record is cleared at its project's open, with no question.**
   - **The rule.** At an open, `list_recoverable(handle)` reads `<root>/<project hex>` by name (Amendment 2 C-1). In order:
     1. It runs `try_lock` on the history. `WouldBlock` means a live run holds it: nothing is cleared and nothing is listed. Any other failure gives `cannot-be-offered` (`no-step`), as Amendment 2's C-4 text says.
     2. It reads through that handle, bounded to `MAX_SESSION_HISTORY_BYTES` + 1, and runs `recover_bytes`.
     3. The record is **cleared** only when all of these hold:
        - the header's `actions` is ≤ `ACTIONS`;
        - the kept lines hold at least one `saved-here` mark and no `step` line after the last one;
        - they hold no `restored` mark;
        - the reader found no failing line, or the failing line is the file's last segment and ends in no LF. That is a torn last write, which `History::append` never acknowledged: its `Ok` follows one `write_all` and one sync of the whole line (`kernel/src/session_history.rs:109-119`).
     4. **Clearing, in order:**
        - its twins are removed (item 3);
        - `history.jsonl` and `locations.json` are removed while the handle holds the lock (H2);
        - the handle is dropped;
        - the folder is removed.
        The reply lists nothing for it, and no string is shown.
     5. A record with no step after its last `saved-here` mark that fails step 3 only through a failing line with bytes after it is listed with Discard only (`cannot-be-offered`, `no-step`). A record that holds a `restored` mark is `later-version` (item 7, the N-13 bullet).
     6. Every other case is as filed. A step after the last mark, or steps and no mark, is offered (Amendment 2 C-1). The OPEN-4 (B) cases are listed with Discard only.
   - **After the clear,** the open stays unbound, as `reopened()`'s rule says (`kernel/src/session_history.rs:392-401`, unchanged). Its first step makes a record of its own. Its first save moves that record to `<project hex>`, which is now free (`adopt_project`, :366-378), and writes its mark, so item 70's sign does not show.
   - **Why clearing, from the code:**
     - A `saved-here` mark is written only after the save has replaced the project file (`kernel/src/project/mod.rs:406`; the history's moves follow at :418). It is also written only when the steps reach the workspace that save wrote (`kernel/src/session_history.rs:423-425`). So a record with no step after its last mark holds no change that the file its mark followed lacks.
     - What the clear removes is the step lines up to that mark. This version keeps no lineage: the save writes `lineage: Lineage::NotKept` (`kernel/src/project/mod.rs:355`). So no lineage holds those lines. But a normal end removes the same lines from every record its run made (`end_session`, `kernel/src/session_history.rs:437-448`; ADR-036 §9, "When it is cleared"). The clear removes what a normal end would have removed.
   - **The case where clearing loses something the lineage does not hold** (item 4 asks for it):
     - The case: the project file opened is not the one the last mark followed. For example, after that save the folder's `project.spatial` was replaced by an older copy, such as an earlier version of the plain-text file under version control. Then the record's steps reach a workspace the opened file does not hold, and the record is the app's only copy of it.
     - The kernel cannot tell at the list. It would need the workspace the reopen read, and `reopened()` is not given it. Its caller is in `kernel/src/project/mod.rs`, which §5 I8 keeps unedited.
     - The drafter recommends the clear anyway: the user replaced a file they had saved, and a normal end would have removed the record.
     - If the advisor finds the case material, the fallback is to offer such a record with Recover and Discard, as a record with a step after its mark is offered. Recover restores the last kept values. A question is then asked in the ordinary case too (item 12 (a)).
   - **Not "continued by the reopen".** Binding an open to a record another run left changes `reopened()`'s binding rule, which Amendment 2's C-1 text keeps. It also changes `open_project`'s behaviour, which §5 declares unchanged. And this run's normal end would clear the record anyway.
   - **Not "offered with Discard only".** That asks a question where nothing unsaved is at stake, which the advisor prefers to avoid.
   - **Concurrency.** The clear's removals are made under the record's lock, as `discard_recoverable`'s are (Amendment 2 N-1). An instance whose dedupe probes this history for its own read makes this open meet `WouldBlock`. Then nothing is cleared, and this run's save shows item 70's sign until the project is next opened. That window is one listing, and it does not block.
   - Text changes:
````text
and only if it holds a step after its last `saved-here` mark, or holds steps and no mark (OPEN-2).
````
````text
and only if it holds a step after its last `saved-here` mark, or holds steps and no mark (OPEN-2). A record with no step after its last `saved-here` mark is cleared at that open with no question, or listed with Discard only, as Amendment 4 item 2 says.
````
````text
Listing removes nothing: such a record stays until Discard
````
````text
A listing at a start removes nothing, and a listing at an open removes only Amendment 4 item 2's record and its twins: such a record stays until Discard
````
````text
At an open, one folder is read by name and none is walked.
````
````text
At an open, one folder is read by name, and the `unsaved-` folders are walked only for its twins when it is cleared (Amendment 4 items 2 and 3).
````
````text
a project's record is offered only with a step after its last `saved-here` mark; records that cannot be offered are left in place
````
````text
a project's record is offered only with a step after its last `saved-here` mark, or with steps and no mark; one with no step after its last mark is cleared at its open (Amendment 4 item 2); records that cannot be offered are listed with Discard only (OPEN-4 (B))
````
   - **§2.4, added after the bullet that begins "`list_recoverable` is not cancellable":** At an open, `list_recoverable` clears the project's record that Amendment 4 item 2 names, with its twins, before it replies. `recover_session` and `discard_recoverable` on a project's record remove its twins in the same act (Amendment 4 item 3). The new §13 and §15 of SKP-V0 say so.

3. **The unsaved twin, under ADV-2026-11-23-16 item 5.**
   - **What a twin is.** An `unsaved-` record U is the twin of a project's record R when both of these hold:
     - U's `locations.json` bytes equal R's. A move copies that file byte for byte (`kernel/src/session_history.rs:553`), and nothing rewrites a session record's `locations.json`.
     - U's kept step ids, in order, are the first kept step ids of R, or neither holds a step.
     This rule requires more than the start's test (item 4), which compares the first step only, so a twin found at a start is removed only if its whole kept prefix is in R.
   - **When it is removed.** In the same act as R's recover (`recover_session` on R, step 4a, item 5), R's discard (`discard_recoverable` on R, step 3a, item 5) and R's clear (item 2). That act already holds R's lock and has read R. Twins are removed after the act's last check and before its first change to R. A crash in between leaves R whole, and R holds every line its twin held.
   - **The search, in order:**
     1. The folder names under the root are read, after R's lock.
     2. Each `unsaved-` folder is examined, at most `MAX_DEDUPE_RECORDS` of them (§7, as item 4 revises it):
        - `metadata` of its `locations.json`; a length other than R's is not a twin;
        - an equal length is read, bounded to that length + 1, and compared byte for byte;
        - on equal bytes, `try_lock` on its history. `WouldBlock` leaves it, because a live run holds it, this run included (H1, H3), and any other failure leaves it too;
        - once locked, it is read through that handle. First its header and first step line, bounded to `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES` + 2 bytes. In full, bounded to `MAX_SESSION_HISTORY_BYTES` + 1, only when that first step's id is R's first kept step id;
        - a twin's `history.jsonl` and `locations.json` are removed while its handle holds the lock (H2), the handle is dropped, and its folder is removed.
     3. Every handle that is not a twin's is dropped without a change.
   - **The state lock.** No step of the search holds the recorder's state lock (item 7, N-16).
   - **Past the bound,** twins that were not examined stay. Each is listed at a later start once R is gone, and holds only steps R held. Item 76 says so (item 10).
   - **Why the full read.** It keeps a twin whose lines R cannot read in full, after damage in R, from being removed. Such a twin is listed at a later start, once R is gone.

4. **C-8: the start's dedupe, redesigned.** The gate's points (1) to (4) are taken.
   - **The walk.** One `unsaved-` record is "taken" when the walk has locked and read it. The first of these Old texts sits in Amendment 2's C-4 New text; the other two are bullets of Amendment 2's item 4:
````text
whose first kept step id equals the first kept step id of a `<hex>` record is skipped
````
````text
whose `locations.json` bytes equal a `<hex>` record's and whose first kept step id equals that record's (Amendment 4 item 4) is skipped
````
````text
     - Then the dedupe runs, then the bounded read. The record is then listed, and it counts. Skipped folders do not count.
````
````text
     - Then the bounded read, through that handle, and the read of its `locations.json`, bounded to `LOCATIONS_LIMITS.max_bytes` + 1. The record is then taken, and it counts toward `MAX_RECOVERABLE_RECORDS`, whether it is then listed, found to be a twin, or withheld. Its handle, and so its lock, is kept until the dedupe ends. Of its bytes, only what its entry and the dedupe need is kept. Skipped folders do not count.
````
````text
   - **The dedupe** reads at most `MAX_DEDUPE_RECORDS` `<hex>` histories that exist and are not empty. Past that bound, or when a `<hex>` history is held by a lock (N-13), no `unsaved-` record is listed at that start, and `more` is `true`.
````
````text
   - **The dedupe** runs once per start, after the walk has taken its records and while it still holds each one's lock (Amendment 4 item 4):
     1. The folder names under the root are read again. The names read before the locks are not used for it (C-8 (3)).
     2. For each `<hex>` folder that holds a `locations.json`, at most `MAX_DEDUPE_RECORDS` of them: `metadata` of that file. Its length is compared with each taken record's `locations.json` length. On an equal length it is read, bounded to that length + 1, and compared byte for byte. A `<hex>` folder whose bytes equal a taken record's is a candidate for that record alone.
     3. For each candidate, its history is locked with `try_lock`. Once it is locked, its header and first step line are read through that handle, bounded to `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES` + 2 bytes, and the lock is released. The taken record is a twin, and is not listed, when that first step's id is its own first kept step id, or when neither holds a step. On `WouldBlock`, any other failure, or a header the reader refuses, the taken record is withheld.
     4. The dedupe is incomplete when a `<hex>` folder's `locations.json` gives a `metadata` failure other than `NotFound`, or when more `<hex>` folders hold one than the bound. Then every taken record that was locked is withheld.
     5. Every taken record's lock is then released. Only after that is `metadata` called on each listed record's data path.
     - `more` is `true` when an `unsaved-` folder is left unexamined at `MAX_RECOVERABLE_RECORDS`, or when a taken record is withheld.
````
````text
This reads only the header line and the first step line of each `<hex>` record, bounded by `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES`, and of at most `MAX_DEDUPE_RECORDS` such records (§7, Amendment 2 item 4). A `<hex>` folder with no history, or an empty one, is not read and does not count. Past that bound the dedupe cannot be completed, and no `unsaved-` record is listed at that start. This fails closed, because ADR-036 Amendment 1 item 5 offers the project's record only.
````
````text
The dedupe is Amendment 4 item 4's. It fails closed for one taken record whose candidate it cannot read, and for every taken record only when it cannot be completed, because ADR-036 Amendment 1 item 5 offers the project's record only.
````
````text
`more` is `true` when an `unsaved-` folder is left unexamined at the bound, or is not listed because the dedupe could not be completed.
````
````text
`more` is `true` when an `unsaved-` folder is left unexamined at the bound, or when a taken record is withheld (Amendment 4 item 4).
````
````text
  - a `<hex>` record whose dedupe read is refused by a lock makes the `unsaved-` record be skipped at that start;
````
````text
  - a `<hex>` record whose `locations.json` bytes equal an `unsaved-` record's, and whose history a lock refuses, makes that `unsaved-` record alone be withheld at that start (Amendment 4 item 4);
````
   - **Point (1): a held record for an unrelated project suppresses nothing.**
     - Only a `<hex>` folder whose `locations.json` equals the taken record's byte for byte is a candidate, and it can withhold that record only.
     - A `<hex>` record made for an unrelated project names its own dataset identity (`State::open` mints one, :176-184), so its bytes differ. Its lock is never probed.
     - Two cases can give equal bytes without a twin:
       - an open reopened from a project whose record another run left. It takes the project file's identity (`reopened()`, :397) and, unbound, makes an `unsaved-` record of its own (Amendment 2 C-1);
       - a project made by the reopen's answer `copy`, which keeps the dataset entry (`kernel/src/project/mod.rs:759-766`).
     - The first-step test separates both, and a held candidate withholds only that one record.
   - **Point (2): the reads are bounded.** Per start:
     - two reads of the folder names;
     - at most 64 histories, each at most `MAX_SESSION_HISTORY_BYTES` + 1 bytes, and their `locations.json`, each at most `LOCATIONS_LIMITS.max_bytes` + 1;
     - at most `MAX_DEDUPE_RECORDS` `metadata` calls on `<hex>` `locations.json` files;
     - a byte read only on an equal length, each at most the matching taken record's length + 1;
     - per candidate, one lock probe and at most `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES` + 2 bytes.
     The worst case is large, but every read is in the machine's own store. A `locations.json` the store's writer writes holds one entry with strings of at most 4,096 bytes (`kernel/src/project/store.rs:462-478`). What the start still cannot offer is stated in item 76 and in §2.9 (both below).
   - **Point (3): the reads come after the lock, and that is binding.**
     - A save's move renames the project's history in (`kernel/src/session_history.rs:562`) before it drops the `unsaved-` handle (:374). The walk holds each taken record's lock from before the dedupe's own read of the names until the dedupe ends.
     - So a move that freed a lock the walk then took has already renamed its history in, and the dedupe finds it, renamed and locked. No move of a taken record can begin while the walk holds its lock.
     - A set of `<hex>` names read before the locks is never used.
   - **Point (4): departures.** The departure from ADR-036 §9 that remains goes to the advisor (item 12 (b)).
   - **§2.9's guarantee line:**
````text
ADR-036 §9: offered at next start;
````
````text
ADR-036 §9: offered at next start, but not the sessions a start withholds or finds to be twins (Amendment 4 item 4; item 76), a departure sent to the advisor; a project's record with nothing after its last save is cleared at that project's open (Amendment 4 item 2);
````
   - **OPEN-4's stated reason** (Amendment 2 item 1, which the gate names as one of C-8's places):
````text
Under (B), each record can leave by the user's Discard, and nothing is removed unasked.
````
````text
Under (B), each record that is listed can leave by the user's Discard. Amendment 4 items 2 to 4 name what is removed unasked (a project's record with nothing after its last save, and the twins), the records a start does not list, and how each of them leaves.
````
   - **`recover_session` on an `unsaved-` record** runs the same dedupe for that record alone, after its own lock is taken and kept (item 5, step 3a).

5. **`recover_session` and `discard_recoverable`, in order** (items 3 and 4; item 7's N-16 words apply to every step here):
````text
     3. lock and read;
````
````text
     3. lock and read;
     3a. for an `unsaved-` record: Amendment 4 item 4's dedupe, for this record alone, with the names read after this lock. A twin refuses `…_unknown`. A candidate a lock refuses gives `…_locked`. Any other withheld case, or an incomplete dedupe, gives `…_unknown`;
````
````text
     5. `set_len` to the kept prefix, seek to its end, sync;
````
````text
     4a. for a project's record: its twins are removed (Amendment 4 item 3). This step refuses nothing;
     5. `set_len` to the kept prefix, seek to its end, sync;
````
````text
   - **`discard_recoverable`** refuses a record this run holds as `…_unknown`, and a `WouldBlock` as `…_locked`.
````
````text
   - **`discard_recoverable`** refuses a record this run holds as `…_unknown`, and a `WouldBlock` as `…_locked`. In order: 1. validate the name; 2. refuse a record this run holds; 3. lock and read, and re-check the listing conditions; 3a. for a project's record, remove its twins (Amendment 4 item 3); 4. remove `history.jsonl` and `locations.json` under the lock (H2), drop the handle, remove the folder. An `unsaved-` record gets no twin search, because removing it is what the move would have done.
````

6. **E-3 and E-4** (the gate's texts):
````text
| K-C20 | `recovering_a_projects_record_into_an_open_of_another_project_is_refused` | `reopened_as` not compared | K-C20 |
````
````text
| K-C20 | `recovering_a_projects_record_into_an_open_of_another_project_is_refused` (the other project is a copy of the record's project, made by the reopen's answer `copy`, so its dataset URI is the header's and only `reopened_as` differs) | `reopened_as` not compared | K-C20 |
````
````text
and the open must have no step, no record and no binding.
````
````text
and the open must hold no record (a first step makes one, so this one check also refuses an open with a step) and no binding.
````
````text
| K-C12 | `recovering_into_an_open_that_has_a_step_is_refused` | step check skipped | K-C12 |
````
````text
| K-C12 | `recovering_into_an_open_that_has_a_step_is_refused` | the check that the open holds no record removed | K-C12 |
````
   - The gate's grounds were checked against the code. A step creates the open's record (`kernel/src/session_history.rs:316-321`). A copy keeps the dataset entry (`kernel/src/project/mod.rs:759-766`).

7. **N-14 to N-18.** These are the gate's words. Each Old text was checked against the form first. N-18 has one change, named after it.
   - **N-14:**
````text
| S-7 | `an_entry_leaves_the_list_once_recover_succeeds` | the entry kept after Recover | S-7 |
````
````text
| S-7 | `an_entry_leaves_the_list_once_recover_succeeds` (`RecoveryOffer.test.tsx`) | the entry kept after Recover | S-7 |
````
````text
| S-8 | `a_cannot_be_offered_entry_offers_discard_only` | Recover shown for `cannot-be-offered` | S-8 |
````
````text
| S-8 | `a_cannot_be_offered_entry_offers_discard_only` (`RecoveryOffer.test.tsx`) | Recover shown for `cannot-be-offered` | S-8 |
````
   - **N-15:**
````text
The form below is sound under them.
````
````text
The form below is sound under them. The accounts below of the other options are not complete (under OPEN-4 (A), K-C24's mutation passes on every system, not only on Windows), so a ruling of another option returns the form to its drafter and to this gate before any code.
````
   - **N-16:**
````text
     - A refusal or cancel before step 5 drops the handle and leaves the history byte for byte.
````
````text
     - A refusal or cancel before step 5 drops the handle and leaves the history byte for byte. The header's one-dataset check (C-2) is made at step 3, so no refusal follows step 5.
     - The recorder's state lock is taken only to read or change `state`, at steps 2 and 6, and never across a lock probe, a file read, `metadata` or the data's open; the listing takes it the same way. Step 2 reserves the record name until step 6 or the refusal, so a second `recover_session` of it in this run meets the held check and refuses `…_unknown` (N-11).
````
````text
and it calls `metadata` once on each listed record's data path.
````
````text
and it calls `metadata` once on each listed record's data path, holding no history lock and not the recorder's state lock; on a path the operating system cannot reach at once, such as an unreachable network share, that call waits as long as the operating system makes it, and only the list's reply waits with it.
````
   - **The bounds named in the same bullet:**
````text
within §7's and Amendment 2 item 4's bounds
````
````text
within §7's, Amendment 2 item 4's and Amendment 4 item 4's bounds
````
   - **N-17:**
````text
| K-C17 | `the_listing_reads_no_byte_of_the_data_file` (data replaced by a 0-byte file: `found`) |
````
````text
| K-C17 | `the_listing_states_found_from_metadata_alone` (data replaced by a 0-byte file: `found`; §8 item 10 holds the rest by review) |
````
   - **N-18.** These are the gate's words with one change. The gate's "That window is one listing read" becomes "That window is one start's listing", because item 4 keeps each taken record's lock until the dedupe ends. Item 4 also finds a save's moved record, so a session in that gap is withheld rather than listed; the gate's words for that gap still name its effect on Windows.
````text
     Named, after the gate (a paraphrase): R-S8 can show briefly while another instance holds the record only to list it. That window is one listing read, inside one request round trip, and it does not block.
````
````text
     Named, after the gate (a paraphrase): R-S8 can show briefly while another instance holds the record only to list it. That window is one start's listing (Amendment 4 item 4 keeps each taken record's lock until its dedupe ends), inside one request round trip, and it does not block. Named too: `end_session` (`kernel/src/session_history.rs:443-446`) and a save's move (:374-378) drop a history's lock before removing its files, so a listing in another instance in that gap can list a session that is then gone, and its Recover or Discard is refused; on Windows its folder can stay empty, unlisted and unremoved. Each gap is one removal, inside one request round trip, and does not block. For a save's move, Amendment 4 item 4 finds the moved record, so that session is withheld, not listed.
````
   - **The `restored` mark** (the gate's attempt-2 recommendation under "The drafter's unsettled points", adopted; item 2 needs a rule for it):
````text
  - a `restored` mark, which no product code writes today, is named as not read by the last-value computation.
````
````text
  - a record whose kept lines hold a `restored` mark, which no product code writes today, is `cannot-be-offered` (`later-version`), at a start and at an open, and is never cleared: a `restored` mark moves the chain's parent (`kernel/src/session_history.rs:1345-1353`), which the last-value computation does not follow, so offering such a record would restore wrong values silently.
````

8. **Tests.**
   - **Rows changed:**
````text
| K-C9 | `a_project_record_with_nothing_after_its_saved_mark_is_not_offered` | mark not considered | K-C9 |
````
````text
| K-C9 | `a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer` (the record another recorder left, dropped without `end_session`: a header, a step, a `saved-here` mark after it, and a torn last line; after `list_recoverable(handle)` lists nothing, the folder is gone, and the open's first step and save write the mark) | the record left in place (OPEN-2 (A) as filed) | K-C9 |
````
````text
| K-C23 | `past_the_dedupe_bound_no_unsaved_record_is_listed_and_more_is_set` (257 `<hex>` histories) | the dedupe bound not applied | K-C23 |
````
````text
| K-C23 | `past_the_dedupe_bound_no_unsaved_record_is_listed_and_more_is_set` (257 `<hex>` folders, each holding a `locations.json` that names another dataset and no history) | the dedupe bound not applied | K-C23 |
````
   - **Rows added at the end of §4's table.** The file is `kernel/tests/recovery.rs` unless a row names another. "The test holds" means a `File` the test opens and locks itself.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C25 | `a_project_record_another_run_holds_for_other_data_withholds_no_unsaved_offer` (a `<hex>` history the test holds, whose `locations.json` names another dataset; a crash-left `unsaved-` record: listed) | every held `<hex>` history withholds every taken record (Amendment 2's rule restored) | K-C25 |
| K-C26 | `an_unsaved_record_whose_twin_a_live_run_holds_is_withheld_alone_and_more_is_set` (U1's twin `<hex>` history, the test holds; U2 unrelated: U2 listed, U1 not, `more` true) | a candidate a lock refuses read as not a twin | K-C26 |
| K-C27 | `the_project_side_is_read_after_the_unsaved_locks_not_from_the_first_names` (unit test in `kernel/src/recovery.rs`; the start walk's private parameter, called after the locks and before the dedupe's names read, which the product passes as a no-op, makes U's twin folder there, its history held by the test: U not listed) | the dedupe's `<hex>` names taken from the walk's first read | K-C27 |
| K-C28 | `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open` (the record has nothing after its mark, and the test holds it; after the call, the test drops its handle and reads both files by path, byte for byte) | `WouldBlock` taken as clearable | K-C28 |
| K-C29 | `a_project_record_with_a_step_after_its_last_mark_is_offered_not_cleared` (a header, s1, a mark after s1, s2) | any `saved-here` mark makes the record clearable | K-C29 |
| K-C30 | `a_project_record_damaged_before_its_end_is_not_cleared_and_is_listed_with_discard_only` (a header, s1, a mark, a refused line with an LF, s2) | a failing line not considered by the clear | K-C30 |
| K-C31 | `discarding_a_projects_record_removes_its_unsaved_twin` | the twin search not called from `discard_recoverable` | K-C31 |
| K-C32 | `recovering_a_projects_record_removes_its_unsaved_twin` | the twin search not called from `recover_session` | K-C32 |
| K-C33 | `clearing_a_projects_record_at_its_open_removes_its_unsaved_twin` | the twin search not called from the clear | K-C33 |
| K-C34 | `a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded` (after the call, the test drops its handle and reads the twin's files by path, byte for byte) | `WouldBlock` taken as removable | K-C34 |
| K-C35 | `an_unsaved_record_with_a_step_the_projects_record_does_not_hold_is_not_removed_with_it` (U: s1, s2; R: s1, then a refused line; R discarded; U stays and is listed at the next start) | the twin judged by its first step alone | K-C35 |
| K-C36 | `a_record_holding_a_restored_mark_is_listed_with_discard_only` (a header, s1, s2, a `restored` mark to s1, s3) | `restored` marks not considered | K-C36 |
| K-C37 | `recovering_an_unsaved_record_whose_twin_a_live_run_holds_is_refused_as_locked` (asserted on the reply) | step 3a skipped | K-C37 |

   - **Red before the fix.**
     - Each K-C row, the changed ones included, calls `list_recoverable`, `recover_session` or `discard_recoverable`, and none of them exists at the red commit.
     - K-C27 calls the start walk and its parameter, which do not exist then either.
     - S-1's change asserts the formatter's input. `RecoveryOffer` does not exist at the red commit.
   - **Known pass cases.** None is known for any mutation.
     - K-C28 and K-C34 drop the test's own handle before reading by path, so on Windows a removal the mutation made while that handle was open shows whichever delete semantics the system uses (H2). On macOS/Linux the file is unlinked.
     - K-C25, K-C26 and K-C37 rest on the probe meeting `WouldBlock` against the test's handle: on Windows through LockFileEx (H1), and on macOS/Linux through a second open file description (H3).
     - K-C37 asserts the reply, not the bytes, because under its mutation `set_len` to an untorn prefix would leave the bytes as they were.
   - **§5, added after "Predicted":** K-C28 and K-C34 fail under their mutations on Windows (H2) and on macOS/Linux (H3).
   - **§5, added after "Falsified if":** also falsified if any of these happens:
     - a record or a twin is removed while another run holds its lock;
     - a project's record holding a step after its last `saved-here` mark, or a line after a failing line, is cleared;
     - a start lists an `unsaved-` record while a `<hex>` history exists whose `locations.json` equals its own and whose first step is its first kept step.
   - **§8, added after item 12:**
     - 13\. a record or a twin removed after a lock probe gave `WouldBlock`, or with no probe;
     - 14\. the start's dedupe reading `<hex>` names read before the `unsaved-` locks;
     - 15\. a project's record cleared at an open when it holds a step after its last `saved-here` mark, a `restored` mark, or a line after a failing line.

9. **ADR-036 (ADV-2026-11-23-16 item 6): a note for the architect to check. Its words go to the advisor.**
   - **Item 2 needs words, on the drafter's reading.** ADR-036 §9 says a crash "leaves the history for the recovery offer" (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:209`), and item 2 clears such a history with no offer. A draft, to follow that sentence: "A project's record that another run left, that no running session holds, and that holds no step after its last `saved-here` mark is cleared when that project is next opened, with no offer: nothing in it is unsaved."
   - **Item 3 needs none, on the drafter's reading.** Amendment 1 item 5 already says that "the `unsaved-` record is then removed" (ADR-036:272), and item 3 finishes that move. If the architect reads it otherwise, a draft, to end Amendment 1 item 5: "When the project's record is recovered, declined, or cleared at the project's open, that `unsaved-` record is removed with it, unless a running session holds it."
   - If the advisor rules either note's words, §1's line "ADRs: none is amended" is superseded by the amendment that records them. This amendment does not edit it.

10. **Drafts for the advisor, and the operator Part.** None of these is the advisor's or the human's wording.
   - **Item 70:**
````text
**Draft:** "A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes made after its last save; otherwise, or while the offer is unanswered, the later run's save shows the withheld mark until that folder is removed."
````
````text
**Draft:** "A project's session history that an earlier run left is offered back when the project is opened again if it holds changes made after its last save, and is cleared at that open, with no question, if it holds none. While that offer is unanswered, or while another window of the app holds that history, a save in the later run shows the withheld mark."
````
   - **Item 76** (C-4's bullet, then N-10's fourth bullet):
````text
At most 64 unsaved sessions are listed at a start; the others are listed at a later start, as listed ones are recovered or discarded.
````
````text
A start examines at most 64 unsaved sessions and lists those it can offer; the others are examined at a later start, as examined ones are recovered or discarded, or leave as the bullets below say.
````
````text
  - While another window of the app holds a saved project's unsaved changes, or while more than 256 saved projects' unsaved changes are kept on this computer, a start offers no session that never saved, and says that more are kept.
````
````text
  - A session whose changes were moved into a saved project's session history, as after a crash during a save, is not listed at a start. It is offered as that project's when the project is next opened, and it is removed when that project's history is recovered, discarded or cleared. Until then it takes one of the 64 places.
  - A session that never saved is not listed at a start, and the start says that more are kept, while another window of the app holds a saved project's session history made from the same data at the same place, while the app cannot read one of the saved projects' session histories that could hold it, or while more than 256 saved projects' session histories are kept on this computer. Each such session also takes one of the 64 places. A saved project's session history leaves when that project is next opened, as item 70 says.
  - When more than 256 sessions that never saved are kept, a saved project's session history that is recovered, discarded or cleared may leave behind the session it was moved from. That session is then listed at a later start, and holds only changes the project's history held.
````
   - **Strings.** No new string. R-S8 and R-S9 also cover `recover_session`'s new refusals at step 3a (item 5). Whether their words fit those cases is for P6.
   - **The operator Part** (ADV-2026-11-23-16 item 8):
````text
  - OP-R4: data moved, then not found, Discard only.
````
````text
  - OP-R4: data moved, then not found, Discard only.
  - OP-R5: save a project, make no change, crash; reopen it: no offer, and the next change and save show no withheld mark (Amendment 4 item 2).
  - OP6 (moved from the 1c form, `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:778`, by ADV-2026-11-23-16 item 8): crash, then the recovery offer. It is run in this Part, and its log starts blank.
````
````text
OP-R1 to OP-R4 here; OP6's move is the custodian's to record
````
````text
OP-R1 to OP-R5 and OP6 here (ADV-2026-11-23-16 item 8); the custodian records the move by an amendment to the 1c form
````
   - **§2.12, rows added after D16:**
     - | D17 | rule | (none) | the start's dedupe: `locations.json` bytes, then the first step; the project side read after and under the taken records' locks; withheld per record | C-8; Amendment 4 item 4 |
     - | D18 | rule | OPEN-2 (A) | a project's record with nothing after its last mark is cleared at its open | ADV-2026-11-23-16 item 4; Amendment 4 item 2 |
     - | D19 | rule | (none) | the `unsaved-` twin removed with its project's record | ADV-2026-11-23-16 item 5; Amendment 4 item 3 |
     - | D20 | rule | (none) | a `restored` mark makes a record `later-version` | the gate's attempt-2 recommendation |
     - | D21 | operator | (none) | OP-R5, and OP6 moved here | ADV-2026-11-23-16 items 4 and 8 |

11. **Scope and budget.** These are class-9 scope additions, recorded before any code. No §7 line is edited, no file is added, and the ≤ 50 files hold (47).
   - **`MAX_DEDUPE_RECORDS` keeps 256.** What it bounds changes:
````text
It bounds the `<hex>` histories a start's dedupe reads, each to its header and first step line.
````
````text
It bounds, in each act, the folders of the other shape whose `locations.json` is examined: the `<hex>` folders that a start's dedupe, or `recover_session`'s step 3a, examines, and the `unsaved-` folders that a twin search examines (Amendment 4 items 3 and 4).
````
   - **Lines by file:**
     - `kernel/src/recovery.rs`: about +270, with K-C27;
     - `kernel/src/session_history.rs`: about +20 (a bounded read of the first two lines);
     - `kernel/tests/recovery.rs`: about +520;
     - `kernel/tests/recovery_crash.rs`: about +80;
     - `protocol/skp/SKP-V0.md`: about +20 (§13 and §15's words, item 2);
     - `KNOWN-LIMITATIONS.md`: about +12;
     - `frontends/shell/MANUAL-WALKTHROUGH.md`: about +8 (OP-R5 and OP6).
   - **The 4,330-line ceiling does not hold.** It is now ≤ 5,260:
````text
`protocol/skp/src/v0/{commands,error,mod}.rs` | 330 |
````
````text
`protocol/skp/src/v0/{commands,error,mod}.rs` | 350 |
````
````text
`kernel/src/recovery.rs` (new), `kernel/src/session_history.rs`, `kernel/src/lib.rs`, `kernel/src/project/store.rs` (the bound, N-13) | 780 |
````
````text
`kernel/src/recovery.rs` (new), `kernel/src/session_history.rs`, `kernel/src/lib.rs`, `kernel/src/project/store.rs` (the bound, N-13) | 1,070 |
````
````text
`kernel/tests/recovery_crash.rs` (new) | 1,200 |
````
````text
`kernel/tests/recovery_crash.rs` (new) | 1,800 |
````
````text
(one new Part) | 140 |
````
````text
(one new Part) | 160 |
````
````text
**≤ 4,330, ≤ 50 files**
````
````text
**≤ 5,260, ≤ 50 files**
````
````text
§2.11 as Amendment 2 revises it; ≤ 4,330, ≤ 50 files
````
````text
§2.11 as Amendments 2 and 4 revise it; ≤ 5,260, ≤ 50 files
````

12. **Questions for the advisor.** None is ruled here.
   - (a) **Item 2's case.** The opened project file can be an older one than the file the last mark followed. Is that case material? If it is, item 2's fallback applies.
   - (b) **The departure from ADR-036 §9 that remains** (C-8 (4)). §9 says "recovery is offered when the application next starts" (ADR-036:206). A start does not offer the sessions item 4 withholds, and twins are offered at their project's open instead (Amendment 1 item 5). The gate says a qualifier to §9 would be the human's.
   - (c) **Item 9's notes.** Their words, and whether either is needed.
   - (d) **The ceiling.** It moves from the accepted 4,330 to 5,260 (item 11). Is that accepted, or should the piece be split (ADV-2026-11-23-16 item 11)?
   - (e) **A twin left by a failed removal in a save that then ended normally.** The removal errors at `kernel/src/session_history.rs:376-377` are ignored. The run's normal end then clears the project's record and not the twin (:437-448), so a later start lists the twin as a session that never saved. Item 5 of the ruling does not name that act. Whether `end_session` should remove such a twin touches its rule "and nothing else" (:437-438).
   - (f) **The P6 drafts:** item 70 and item 76 (item 10), and R-S8 and R-S9 for step 3a's refusals.

13. **Superseded by this amendment, by section:**
   - §2.3, as Amendment 2 revises it: the start, the dedupe, the open, the listing's removals, `recover_session`, `discard_recoverable`, and the N-13 bullets;
   - §2.4 (an addition);
   - §2.9 (the ADR-036 §9 line);
   - §2.10 (items 70 and 76);
   - §2.11;
   - §2.12 (D7, D13; D17 to D21 added);
   - §4 (K-C9, K-C12, K-C17, K-C20, K-C23, S-1, S-7, S-8; K-C25 to K-C37 added);
   - §5;
   - §7 as Amendment 2 adds to it (what `MAX_DEDUPE_RECORDS` bounds);
   - §8 (items 13 to 15 added);
   - §9 (the operator Part);
   - OPEN-2, OPEN-4's reason, and Amendment 2 items 1 and 4.

Read the last amendment first.

Nothing above is edited.

## Amendment 5 — 2026-11-23 — the custodian's, at the commit that files Amendment 4: references only

*Written by the custodian at the commit that files Amendment 4, before any code. References only.*

1. Amendment 4 is the lead-data's draft, appended byte for byte from its consult, `state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-amendment-4-lead-data-draft.md` (the hand-back's sha256 c6de9bdce4185e4ee65e6bd0a32fb056893789a1a86ab480edae0c9ddd5cefaf): the text between its two marker lines.
2. Its evidence is the architect's form gate, attempt 2, FAIL (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-2.md`, gate-log row 869), and the advisor's ruling ADV-2026-11-23-16 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-16-the-recovery-offer-open-1-c-open-4-b-open-3-a-open-2-not-as-drafted-the-unsaved-twin-removed-op6-moves.md`).
3. Its cites are read at caea224a6cb081edc4577e978e408692c0c1172c. Its sentence that the custodian adds span hashes is not acted on: no hashes are added here. The architect's attempt 3 reads each cite at its own commit, and the form's re-sweep binds before code.
4. Its questions and drafts for the advisor go to the advisor in one message (ADV-2026-11-23-15 item 8); none is ruled here. The points it could not settle, and any finding of its own, go to the architect's attempt 3.
5. Next: the architect's form gate, attempt 3, on Amendment 4. No code is written before it ends PASS or PASS WITH NOTES.

Read the last amendment first.

Nothing above is edited.

## Amendment 6 — 2026-11-23 — the custodian's, after the architect's form gate, attempt 3 (FAIL): that gate's replacement words for C-9, C-10, E-5 and N-19 to N-26, carried byte for byte

*Written by the custodian before any code. It carries the attempt-3 gate's own replacement words, each copied by script from the filed report in the report's order; it words nothing of its own but where each goes and what follows.*

1. Evidence: the architect's form gate, attempt 3, FAIL (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-3.md`, gate-log row 875; the hand-back's sha256 22c664362fb5fdd06089064d4da6aa0049809ca33b8f13647410b9cab032522b). Its blocking findings are C-9 and C-10, Correctness, and E-5, Evidence. Its Documentation findings are N-19 to N-26; it names N-19 a Correctness case that does not block and must be fixed before code. Each Old text below occurs once in the form above this amendment, no two overlap, and each New text occurs nowhere above it.

2. **C-9, first replacement:** K-C27's row in the tests table.

Old:

````text
| K-C27 | `the_project_side_is_read_after_the_unsaved_locks_not_from_the_first_names` (unit test in `kernel/src/recovery.rs`; the start walk's private parameter, called after the locks and before the dedupe's names read, which the product passes as a no-op, makes U's twin folder there, its history held by the test: U not listed) | the dedupe's `<hex>` names taken from the walk's first read | K-C27 |
````

New:

````text
| K-C27 | `the_project_side_is_read_after_the_unsaved_locks_not_from_the_first_names` (unit test in `kernel/src/recovery.rs`; it calls the start's two private steps in the product's order: the walk, which takes and locks U and returns no folder names; then, after the test makes U's twin `<hex>` folder with its history held by the test, the dedupe, which reads the names itself: U not listed. The start's listing is the only product caller of both, and no parameter exists for the test) | the walk's first names passed to the dedupe and used for its `<hex>` side | K-C27 |
````

3. **C-9, second replacement:** the bullet on what K-C27 calls.

Old:

````text
     - K-C27 calls the start walk and its parameter, which do not exist then either.
````

New:

````text
     - K-C27 calls the start walk and the dedupe, which do not exist then either.
````

4. **C-9, third replacement:** the dedupe's first step.

Old:

````text
     1. The folder names under the root are read again. The names read before the locks are not used for it (C-8 (3)).
````

New:

````text
     1. The folder names under the root are read again, by the dedupe itself. The walk returns its taken records and no folder names, so the names read before the locks cannot reach it (C-8 (3)).
````

5. **C-10:** point (2)'s count of `metadata` calls.

Old:

````text
     - at most `MAX_DEDUPE_RECORDS` `metadata` calls on `<hex>` `locations.json` files;
````

New:

````text
     - one `metadata` call on the `locations.json` of each `<hex>` folder that the second read of the names returns, until `MAX_DEDUPE_RECORDS` + 1 of them have found one. A `<hex>` folder that holds no `locations.json` costs a call and does not count, so this count is bounded by the folders in the store, not by `MAX_DEDUPE_RECORDS`;
````

6. **E-5, first replacement:** K-C28's row.

Old:

````text
| K-C28 | `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open` (the record has nothing after its mark, and the test holds it; after the call, the test drops its handle and reads both files by path, byte for byte) | `WouldBlock` taken as clearable | K-C28 |
````

New:

````text
| K-C28 | `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open` (the record has nothing after its mark, and the test holds it; the reply lists no entry, in any state; after the call, the test drops its handle and reads both files by path, byte for byte) | `WouldBlock` taken as a lock held, so the record is read and judged through the listing's own handle (Windows: the read fails, H1, and an entry is listed `cannot-be-offered`; macOS/Linux: the record is cleared) | K-C28 |
````

7. **E-5, second replacement:** K-C34's row.

Old:

````text
| K-C34 | `a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded` (after the call, the test drops its handle and reads the twin's files by path, byte for byte) | `WouldBlock` taken as removable | K-C34 |
````

New:

````text
| K-C34 | `a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded` (after the call, the test drops its handle and reads the twin's files by path, byte for byte) | `WouldBlock` taken as a lock held, so the twin is read, judged and removed through the search's own handle (Windows: the read fails, H1, the twin is left and K-C34 passes, a named pass case; macOS/Linux: removed, observed on a macOS or Linux runner by a pushed mutation commit) | K-C34 |
````

8. **E-5, third replacement:** the known pass cases.

Old:

````text
   - **Known pass cases.** None is known for any mutation.
````

New:

````text
   - **Known pass cases.** None is known for any mutation but K-C34's on Windows, which its row names.
````

9. **E-5, fourth replacement:** the §5 addition after Predicted.

Old:

````text
   - **§5, added after "Predicted":** K-C28 and K-C34 fail under their mutations on Windows (H2) and on macOS/Linux (H3).
````

New:

````text
   - **§5, added after "Predicted":** K-C28 fails under its mutation on Windows (H1: an entry is listed) and on macOS/Linux (H3: the record is cleared). K-C34 fails under its mutation on macOS/Linux (H3) and passes on Windows (H1), as its row names.
````

10. **N-19, first replacement:** the start's rule for a taken record.

Old:

````text
On `WouldBlock`, any other failure, or a header the reader refuses, the taken record is withheld.
````

New:

````text
A candidate whose `history.jsonl` is absent, or 0 bytes, by its metadata is not a twin and is not locked. A save's move renames in a history that is full and already locked (`kernel/src/session_history.rs:558-562`), and the taken record's lock is held only after that mover has released it, so the taken record is the only copy and is listed. On `WouldBlock`, any other failure, or a header the reader refuses, the taken record is withheld.
````

11. **N-19, second replacement:** step 1 at the project's open.

Old:

````text
     1. It runs `try_lock` on the history. `WouldBlock` means a live run holds it: nothing is cleared and nothing is listed. Any other failure gives `cannot-be-offered` (`no-step`), as Amendment 2's C-4 text says.
````

New:

````text
     1. It reads the metadata of `history.jsonl`. When that file is absent, the folder holds no step: a save's move that ended before its rename (`kernel/src/session_history.rs:551-562`), or a Discard that ended between its removals, left it. It is cleared at that open with no question: its `locations.json`, any `history.jsonl.tmp-` file and the folder are removed. No run can be moving a history into it, because this open holds the project's `open.lock` (`kernel/src/project/mod.rs:781`, :876; ADR-036 Amendment 1 item 3) and a first save takes it (:396). Otherwise it runs `try_lock` on the history. `WouldBlock` means a live run holds it: nothing is cleared and nothing is listed. Any other failure gives `cannot-be-offered` (`no-step`), as Amendment 2's C-4 text says.
````

12. **N-19, third replacement:** K-C37's row, with the new rows K-C38 and K-C39 after it.

Old:

````text
| K-C37 | `recovering_an_unsaved_record_whose_twin_a_live_run_holds_is_refused_as_locked` (asserted on the reply) | step 3a skipped | K-C37 |
````

New:

````text
| K-C37 | `recovering_an_unsaved_record_whose_twin_a_live_run_holds_is_refused_as_locked` (asserted on the reply) | step 3a skipped | K-C37 |
| K-C38 | `an_unsaved_record_whose_projects_folder_holds_no_history_is_listed` (a `<hex>` folder holding a byte copy of U's `locations.json` and a `history.jsonl.tmp-` file, and no `history.jsonl`: U listed) | a candidate with no history withholds | K-C38 |
| K-C39 | `a_projects_folder_with_no_history_is_cleared_at_its_open` (the same folder, then `list_recoverable(handle)`: no entry, and the folder is gone) | the folder left in place | K-C39 |
````

13. **N-20, first replacement:** the twin rule's bullet on kept step ids.

Old:

````text
     - U's kept step ids, in order, are the first kept step ids of R, or neither holds a step.
````

New:

````text
     - U's history holds a header the reader accepts, and either U holds at least one kept step and its kept step ids, in order, are the first kept step ids of R, or neither holds a step.
````

14. **N-20, second replacement:** the probe on equal bytes.

Old:

````text
        - on equal bytes, `try_lock` on its history. `WouldBlock` leaves it, because a live run holds it, this run included (H1, H3), and any other failure leaves it too;
````

New:

````text
        - on equal bytes, `metadata` of its `history.jsonl`. An absent or 0-byte history is left unlocked: a history is created empty and locked only after that (`kernel/src/session_history.rs:516-523`), so an empty one may be another run's in that gap. Otherwise `try_lock` on its history. `WouldBlock` leaves it, because a live run or another instance's listing holds it, this run included (H1, H3), and any other failure leaves it too;
````

15. **N-21, first replacement:** item 76's first draft sentence.

Old:

````text
A saved project's session history leaves when that project is next opened, as item 70 says.
````

New:

````text
A saved project's session history with no change after its last save leaves when that project is next opened. One with changes after it leaves when its offer there is answered, as item 70 says.
````

16. **N-21, second replacement:** item 76's third bullet.

Old:

````text
  - When more than 256 sessions that never saved are kept, a saved project's session history that is recovered, discarded or cleared may leave behind the session it was moved from. That session is then listed at a later start, and holds only changes the project's history held.
````

New:

````text
  - When more than 256 sessions that never saved are kept, or when another window of the app is listing its sessions at that moment, a saved project's session history that is recovered, discarded or cleared may leave behind the session it was moved from. That session is then listed at a later start, and holds only changes the project's history held.
````

17. **N-22, first replacement:** where item 4's first Old text sits.

Old:

````text
The first of these Old texts sits in Amendment 2's C-4 New text; the other two are bullets of Amendment 2's item 4:
````

New:

````text
The first of these Old texts sits in §2.3's **At start** bullet; the other two are bullets of Amendment 2's item 4, an addition replaced in place by the same rule:
````

18. **N-22, second replacement:** the word skipped.

Old:

````text
whose `locations.json` bytes equal a `<hex>` record's and whose first kept step id equals that record's (Amendment 4 item 4) is skipped
````

New:

````text
whose `locations.json` bytes equal a `<hex>` record's and whose first kept step id equals that record's (Amendment 4 item 4) is not listed, and counts toward `MAX_RECOVERABLE_RECORDS`
````

19. **N-23:** the class label.

Old:

````text
These are class-9 scope additions, recorded before any code.
````

New:

````text
These are additions that the gate's answer and ADV-2026-11-23-16 bring, declared before any code. They are not class 9, because the ruling is not a standing rule, and not class 8, because no code exists.
````

20. **N-24:** the draft of the ADR-036 note for item 2, the advisor's to word.

Old:

````text
A draft, to follow that sentence: "A project's record that another run left, that no running session holds, and that holds no step after its last `saved-here` mark is cleared when that project is next opened, with no offer: nothing in it is unsaved."
````

New:

````text
A draft, to follow that sentence: "A project's record that another run left, that no running session holds, whose header names no action this version lacks, whose kept lines end with a `saved-here` mark and hold no `restored` mark, and in which the reader refuses no line but a torn last one, is cleared when that project is next opened, with no offer: its steps reach the project file that mark followed."
````

21. **N-25:** question (g), added after (f).

Old:

````text
   - (f) **The P6 drafts:** item 70 and item 76 (item 10), and R-S8 and R-S9 for step 3a's refusals.
````

New:

````text
   - (f) **The P6 drafts:** item 70 and item 76 (item 10), and R-S8 and R-S9 for step 3a's refusals.
   - (g) **Item 5's bound.** The ruling removes the twin unless a live run holds it. Item 3 also leaves a twin past `MAX_DEDUPE_RECORDS` `unsaved-` folders, and one that another instance's listing holds at that moment. Item 76's third bullet names both. Is that qualifier accepted?
````

22. **N-26:** K-C36's row.

Old:

````text
| K-C36 | `a_record_holding_a_restored_mark_is_listed_with_discard_only` (a header, s1, s2, a `restored` mark to s1, s3) | `restored` marks not considered | K-C36 |
````

New:

````text
| K-C36 | `a_record_holding_a_restored_mark_is_listed_with_discard_only` (a project's record at its open: a header, s1, s2, a `restored` mark to s1, s3, a `saved-here` mark after s3; listed `later-version`, and the folder is still there) | `restored` marks not considered (the record is then cleared) | K-C36 |
````

23. **The ceilings.** C-9's two private steps and N-19's rows K-C38 and K-C39 add product and test lines, which the gate puts at roughly 30 to 60 and 60 to 80. A row that passes its figure is re-declared by amendment before code, as the gate says. Whether 5,260 is accepted stays with the advisor (ADV-2026-11-23-22 item 5).
24. **For the advisor.** N-24's note words and N-25's question (g) go to the advisor with the other drafts. E-5's K-C34 is observed on macOS or Linux by a pushed mutation commit on such a runner; whether that waits for the macOS and Linux work paused until the tag is asked of the advisor.
25. Next: the architect's form gate, attempt 4, on this amendment. No code is written before it ends PASS or PASS WITH NOTES.

Read the last amendment first.

Nothing above is edited.

## Amendment 7 — 2026-11-23 — the custodian's, after the architect's form gate, attempt 4 (FAIL): that gate's replacement words for C-11, C-12 and N-27 to N-31, carried byte for byte

*Written by the custodian before any code. It carries the attempt-4 gate's own replacement words, each copied by script from the filed report in the report's order; it words nothing of its own but where each goes and what follows.*

1. Evidence: the architect's form gate, attempt 4, FAIL (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-4.md`, gate-log row 880; the hand-back's sha256 a517e323e9d8da33ab815a1437a90bc16de545eafe639baa47e245b843fabead). Its two Correctness findings, C-11 and C-12, are fixed by words alone, as the gate says; its five Documentation findings, N-27 to N-31, are fixed before the merge. Each Old text below occurs once in the form above this amendment, no two overlap, and each New text occurs nowhere above it.

2. **C-11, first replacement:** the open's step for a folder with no history (Amendment 6 item 11's New text).

Old:

````text
It reads the metadata of `history.jsonl`. When that file is absent, the folder holds no step: a save's move that ended before its rename (`kernel/src/session_history.rs:551-562`), or a Discard that ended between its removals, left it. It is cleared at that open with no question: its `locations.json`, any `history.jsonl.tmp-` file and the folder are removed. No run can be moving a history into it, because this open holds the project's `open.lock` (`kernel/src/project/mod.rs:781`, :876; ADR-036 Amendment 1 item 3) and a first save takes it (:396).
````

New:

````text
It reads the metadata of the folder, then of `history.jsonl`. When the folder is absent, nothing is listed and nothing is removed. When the folder is there and `history.jsonl` is absent, the folder holds no step: a save's move that ended before its rename (`kernel/src/session_history.rs:551-562`), or a Discard that ended between its removals, left it. It is cleared at that open with no question: its `locations.json`, any `history.jsonl.tmp-` file and the folder are removed; a removal that fails is ignored, as `end_session`'s are (`kernel/src/session_history.rs:444-446`), and the reply lists nothing for it. No other run can be moving a history into it: a first save mints a new identity (`kernel/src/project/mod.rs:320`), and a later save is of an open that holds its project's `open.lock` (:312-314, :409-415, :876; ADR-036 Amendment 1 item 3), which this open holds (:781). This open's own save cannot move into the folder while it is there, because the move's `create_dir` refuses a folder that exists (`kernel/src/session_history.rs:551`); a save during that one listing takes no move and moves at its next save (:347-348).
````

3. **C-11, second replacement:** the row K-C40, added after K-C39 (it adds a test; see item 9).

Old:

````text
| K-C39 | `a_projects_folder_with_no_history_is_cleared_at_its_open` (the same folder, then `list_recoverable(handle)`: no entry, and the folder is gone) | the folder left in place | K-C39 |
````

New:

````text
| K-C39 | `a_projects_folder_with_no_history_is_cleared_at_its_open` (the same folder, then `list_recoverable(handle)`: no entry, and the folder is gone) | the folder left in place | K-C39 |
| K-C40 | `a_reopen_with_no_record_folder_lists_nothing_and_removes_nothing` (a project saved, its recorder ended normally, then reopened in a new recorder with no `<hex>` folder: `list_recoverable(handle)` is `Ok` with no entry, and the root's folder names are unchanged) | the clear run on an absent folder, its removal errors returned | K-C40 |
````

4. **C-12:** C-9's answer on the callers of the two steps (Amendment 6 item 2's New text).

Old:

````text
The start's listing is the only product caller of both, and no parameter exists for the test)
````

New:

````text
The start's listing calls both, and `recover_session`'s step 3a calls the same dedupe for its one record (Amendment 4 items 4 and 5); no parameter exists for the test, and the mutation carries the first names inside the walk's returned value, so K-C27's calls compile unchanged)
````

5. **N-27:** held fixtures are not empty.

Old:

````text
"The test holds" means a `File` the test opens and locks itself.
````

New:

````text
"The test holds" means a `File` the test opens and locks itself; in K-C25 to K-C28, K-C34 and K-C37 the history so held holds a header and at least one step line, so that no `metadata` check reads it as absent or 0 bytes (Amendment 6 items 10 and 14).
````

6. **N-28:** the stale sub-bullet under the known pass cases.

Old:

````text
     - K-C28 and K-C34 drop the test's own handle before reading by path, so on Windows a removal the mutation made while that handle was open shows whichever delete semantics the system uses (H2). On macOS/Linux the file is unlinked.
````

New:

````text
     - K-C28 and K-C34 drop the test's own handle before reading by path. On Windows neither mutation removes a file, because its read through its own handle fails first (H1); on macOS/Linux the mutation unlinks the files (H3), and the read by path finds them gone.
````

7. **N-29:** point (2), with N-19's per-candidate `metadata` call.

Old:

````text
     - per candidate, one lock probe and at most `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES` + 2 bytes.
````

New:

````text
     - per candidate, one `metadata` call on its `history.jsonl`, and, unless that history is absent or 0 bytes, one lock probe and at most `MAX_HEADER_LINE_BYTES` + `MAX_STEP_LINE_BYTES` + 2 bytes.
````

8. **N-30:** the ceilings (Amendment 6 item 23's words).

Old:

````text
C-9's two private steps and N-19's rows K-C38 and K-C39 add product and test lines, which the gate puts at roughly 30 to 60 and 60 to 80. A row that passes its figure is re-declared by amendment before code, as the gate says.
````

New:

````text
C-9's two private steps, N-19's open step and dedupe check, N-20's twin check, C-11's words and K-C27's unit test add about 45 to 80 lines to `kernel/src/recovery.rs`; K-C38 to K-C40, K-C28's added assertion and K-C36's fixture add about 100 to 145 lines to `kernel/tests/recovery.rs`. Re-declared here, before code: kernel product 1,070 to 1,160; kernel tests 1,800 to 1,950; total ≤ 5,500, ≤ 50 files.
````

9. **N-31:** K-C36's fixture (Amendment 6 item 22's New text).

Old:

````text
a `saved-here` mark after s3; listed `later-version`, and the folder is still there)
````

New:

````text
a `saved-here` mark after s3; listed `later-version`, and the folder is still there; and the same lines without that mark as an `unsaved-` record at a start: listed `later-version`)
````

10. **For the advisor**, in one message with the other drafts (ADV-2026-11-23-15 item 8): item 8's re-declared figures, which the gate gives and whose acceptance is the advisor's; and, for K-C34's red on macOS or Linux, the gate's reading that the form is sound if that observation waits, on the two conditions it names. None is ruled here.
11. Next: the architect's form gate, attempt 5, on this amendment. No code is written before it ends PASS or PASS WITH NOTES. Nothing of it builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 8 — 2026-11-23 — the custodian's, after the architect's form gate, attempt 5 (FAIL): that gate's replacement words for C-13, N-32 and N-33, carried byte for byte, and the pins of the cites its New texts add

*Written by the custodian before any code. It carries the attempt-5 gate's own replacement words, each copied by script from the filed report in the report's order, and the pins the gate leaves to the custodian; it words nothing of its own but where each goes and what follows.*

1. Evidence: the architect's form gate, attempt 5, FAIL (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-5.md`, gate-log row 882; the hand-back's sha256 0b807e022ca5bacd9c3385653609dba7e89dfc54a5c9f91b09ab46354c22eebe). Its one Correctness finding, C-13, is fixed by words that change what the code does, so §31's path without a re-gate does not cover it; its two Documentation findings, N-32 and N-33, are fixed before the merge. Each Old text below occurs once in the form above this amendment, no two overlap, and each New text occurs nowhere above it. The Old texts of items 3 to 6 are inside Amendment 7, and each is replaced where it stands there.

2. **C-13, first replacement:** the open's step, the 0-byte check before `try_lock`.

Old:

````text
Otherwise it runs `try_lock` on the history.
````

New:

````text
When the folder holds a `history.jsonl` of 0 bytes by its metadata, nothing is locked, listed or removed (§8 item 12): a history is created empty and locked only after that (`kernel/src/session_history.rs:516-523`), and while this open holds the project's `open.lock` only this open's own step can be making one. A 0-byte history that a crash between those lines left stays, and a save's move into its folder is refused (:551); that needs a crash inside one step, and is named. Otherwise it runs `try_lock` on the history.
````

3. **C-13, second replacement:** the row K-C41, added after K-C40 (Amendment 7 item 3's New text).

Old:

````text
| K-C40 | `a_reopen_with_no_record_folder_lists_nothing_and_removes_nothing` (a project saved, its recorder ended normally, then reopened in a new recorder with no `<hex>` folder: `list_recoverable(handle)` is `Ok` with no entry, and the root's folder names are unchanged) | the clear run on an absent folder, its removal errors returned | K-C40 |
````

New:

````text
| K-C40 | `a_reopen_with_no_record_folder_lists_nothing_and_removes_nothing` (a project saved, its recorder ended normally, then reopened in a new recorder with no `<hex>` folder: `list_recoverable(handle)` is `Ok` with no entry, and the root's folder names are unchanged) | the clear run on an absent folder, its removal errors returned | K-C40 |
| K-C41 | `a_projects_folder_with_an_empty_history_is_left_unlocked_at_its_open` (a `<hex>` folder holding a `locations.json` and a 0-byte `history.jsonl`, then `list_recoverable(handle)`: no entry, and both files are still there, byte for byte) | the 0-byte check removed at an open (the empty history is locked, read and listed `cannot-be-offered`, `no-step`) | K-C41 |
````

4. **C-13, third replacement:** the ceilings (Amendment 7 item 8's New text).

Old:

````text
kernel tests 1,800 to 1,950; total ≤ 5,500, ≤ 50 files.
````

New:

````text
kernel tests 1,800 to 1,980; total ≤ 5,530, ≤ 50 files. K-C41 and the open's 0-byte check add about 20 to 30 test lines and about 5 product lines, inside the product figure.
````

5. **N-32:** C-11's last sentence (Amendment 7 item 2's New text).

Old:

````text
This open's own save cannot move into the folder while it is there, because the move's `create_dir` refuses a folder that exists (`kernel/src/session_history.rs:551`); a save during that one listing takes no move and moves at its next save (:347-348).
````

New:

````text
A folder that was there before this open's own save or step began is never written into by it, because `create_dir` refuses a folder that exists (`kernel/src/session_history.rs:551` for a save's move, :486 for a step's new record); such a save returns its error and moves at its next save (:347-348). Named, and not blocking, because each case needs timing inside this listing's one request round trip: this open's own save's move (:551-562), or a step of this open after a save bound it (:484-523), has made the folder and not yet put `history.jsonl` in it when this listing reads them, and the clear then removes what it has written there, or the folder, so that save or step returns an error, or the project's record is left with no `locations.json`; or this open's `open.lock` is released during this listing, after its close, and another instance's save of the project then moves into the folder.
````

6. **N-33:** Amendment 7 item 3's pointer.

Old:

````text
(it adds a test; see item 9)
````

New:

````text
(it adds a test; see item 8)
````

7. **Pins of the cites the New texts add.** Each entry gives the sha256 of those lines at fe99e848713768a6d8338b96ee2b8ac4c9c891cb (each line with its LF, computed by script), and the findings whose New text cites it. A bare `:n` is read as the file named before it in the same New text.

- `kernel/src/session_history.rs:516-523` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:ec0c96af3a2a7ffac036aa9198566b3f05d44a3026e517808e2a712495f31673 — C-13
- `kernel/src/session_history.rs:551` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:a823bc686ba96974047e2e5a91f2cde8da092662fcd8993450e0d6138ba9925e — C-13, N-32; as written `:551`
- `kernel/src/session_history.rs:486` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:1ea8687200beaf81912ac1d0ee5fdaf0e22f08d3ab3b38c43447d01259569e04 — N-32; as written `:486`
- `kernel/src/session_history.rs:347-348` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:63469eaf5c5d0ab72b9f14bd0a8fa3323e0e2f675df7e8da6b95c5f7180ab03b — N-32; as written `:347-348`
- `kernel/src/session_history.rs:551-562` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:5136e2249e6231d994d14e70e7c70306253391187e0a91588af61cc00e247dbc — N-32; as written `:551-562`
- `kernel/src/session_history.rs:484-523` @ fe99e848713768a6d8338b96ee2b8ac4c9c891cb sha256:a971ee56357dc3225a677507127bdec489eb13311b3d3b40f6416ab1aee973b2 — N-32; as written `:484-523`

8. **For the advisor**, with Amendment 7 item 10, in one message (ADV-2026-11-23-15 item 8): item 4's New text re-declares the ceilings as kernel tests 1,800 to 1,980 and a total of at most 5,530 lines over at most 50 files; ADV-2026-11-23-22 item 5 did not accept 5,260, and whether these figures are accepted is the advisor's.

9. Next: the architect's form gate, attempt 6, on this amendment. No code is written before it ends PASS or PASS WITH NOTES. Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 9 — 2026-11-23 — the custodian's, after the architect's form gate, attempt 6 (PASS WITH NOTES): that gate's replacement words for N-34 to N-36, carried byte for byte, and the pin of the cite its New texts add

*Written by the custodian before any code. It carries the attempt-6 gate's own replacement words, each copied by script from the filed report in the report's order, and the pin the gate leaves to the custodian; it words nothing of its own but where each goes and what follows.*

1. Evidence: the architect's form gate, attempt 6, PASS WITH NOTES (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-6.md`, gate-log row 884; the hand-back's sha256 7e9f33d25e95b6ff0146e0b608760cae5ceb2b53864995e43a8cff7454338c09). It has no Correctness and no Evidence finding, so the form has passed. Its three Documentation findings, N-34 to N-36, are fixed before the merge, and none asks for another attempt (ADV-2026-11-21-20); by the gate's reading of §31 (d), the worker applies these New texts with no re-gate and the PR body lists them. Each Old text below occurs once in the form above this amendment, inside Amendment 8, no two overlap, and each New text occurs nowhere above it.

2. **N-34, first replacement:** inside Amendment 8 item 5's New text.

Old:

````text
A folder that was there before this open's own save or step began is never written into by it
````

New:

````text
A folder with no `history.jsonl` that was there before this open's own save or step began is never written into by it
````

3. **N-34, second replacement:** inside Amendment 8 item 5's New text.

Old:

````text
such a save returns its error and moves at its next save
````

New:

````text
such a save's move returns its error and is tried again at its next save
````

4. **N-35:** inside Amendment 8 item 5's New text.

Old:

````text
so that save or step returns an error
````

New:

````text
so that save's move or that step returns an error
````

5. **N-36:** inside Amendment 8 item 2's New text.

Old:

````text
A 0-byte history that a crash between those lines left stays, and a save's move into its folder is refused (:551)
````

New:

````text
A 0-byte history that a crash left after it was made and before its header was written (:516-532) stays, and a save's move into its folder is refused (:551)
````

6. **Pin of the cite the New texts add.** It gives the sha256 of those lines at 55969f9849bce50230f7ae7c19c03bc73289517a (each line with its LF, computed by script). The cite `:551` in item 5's New text is in its Old text too, and is pinned in Amendment 8.

- `kernel/src/session_history.rs:516-532` @ 55969f9849bce50230f7ae7c19c03bc73289517a sha256:764b861b603f9c97aa87fbe43e23de0bfe10b60c1802b759bd79af339ad8d90d — N-36; as written `:516-532`, with no file named in that text: the file is the one the finding names

7. **Left by the gate to the build.** It had no Bash, so it could not check the six sha256 values of Amendment 8's pins: the reviewer's build gate recomputes them. On the ceilings, it reads the product headroom as about 5 lines, and a product figure past 1,160 as a class-8 record before code, never an edit of §7.

8. **The size.** The advisor's ruling ADV-2026-11-23-29 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-29-the-recovery-offer-5530-lines-accepted-in-two-gated-parts-one-pr-one-merge-adr-036-note-a-to-h.md`) accepts at most 5,530 lines over at most 50 files, on the condition that the piece is built in two gated parts inside one pull request with one merge.

9. Next: lead-data's Amendment 10, which gives the two parts, read alone by the architect (that ruling's item 3). The base is compared at dispatch; the identity route holds the `protocol/` place first (ADV-2026-11-23-26 item 3; ADV-2026-11-23-29 item 11). Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 10 — 2026-11-23 — post-result amendment after ADV-2026-11-23-29 and the architect's form gate, attempt 6: the piece built in two gated parts inside one pull request, each part's files, tests and ceilings, the gates and their order, and the draft of the ADR-036 note

*Post-result amendment. It was written after two outcomes were seen: the architect's form gate, attempt 6, PASS WITH NOTES (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-6.md`), and the advisor's ruling ADV-2026-11-23-29 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-29-the-recovery-offer-5530-lines-accepted-in-two-gated-parts-one-pr-one-merge-adr-036-note-a-to-h.md`). Lead-data drafted it before any code. A ruling item is always cited as ADV-2026-11-23-29 item n. A bare "item n" is an item of this amendment. Every `path:line` is read at 55969f9849bce50230f7ae7c19c03bc73289517a. The drafter has no hashing tool, so the custodian pins each span's sha256 at filing. Amendment 9, the custodian's, carries N-34 to N-36, and this amendment changes none of their texts. Each Old text below occurs once in the form above Amendment 9, and none is inside an Old text of N-34 to N-36. Where an Old text is part of a line, only that part is replaced. Nothing here says anything about the base: the custodian compares it at dispatch (ADV-2026-11-23-29 item 11). No ceiling, note word, string or KNOWN-LIMITATIONS text is ruled here.*

1. **ADV-2026-11-23-29, recorded** (cited by item, not restated).
   - **Size.** At most 5,530 lines over at most 50 files is accepted for the whole piece, on the condition of item 2 of the ruling. Two gates reading the whole at once is not accepted (ADV-2026-11-23-29 items 1 and 2).
   - **Parts.** The piece is built in two gated parts inside one pull request, with one merge (ADV-2026-11-23-29 item 2). Items 2 to 6 below declare the parts.
   - **Version and the node.** No contract ruling, no second SKP version and no gap. The literal moves once, in Part 1, and the node is done at the one merge (ADV-2026-11-23-29 item 4). The human's OPEN-3 (A) of the 1c form is kept.
   - **(a):** not material. Amendment 4 item 2's clear stands, and its fallback is not taken (ADV-2026-11-23-29 item 5).
   - **(b) and (c):** one dated note is appended to ADR-036, in the advisor's words, from item 9's draft (ADV-2026-11-23-29 item 6). That draft supersedes Amendment 4 item 9's two drafts.
   - **(e):** not in this piece, and `end_session`'s rule stays (ADV-2026-11-23-29 item 7). The proposed node is the custodian's to add to the PLAN.
   - **(g):** the twin's bound is accepted (ADV-2026-11-23-29 item 8). See item 10.
   - **(f):** it and the other drafts (items 43, 70 and 76; R-S1 to R-S12) wait for the form's gate (ADV-2026-11-23-29 item 9).
   - **(h):** K-C34's red on macOS and Linux waits, on the gate's two conditions (ADV-2026-11-23-29 item 10). Item 4 records them. The line on the node is the custodian's.

2. **Part 1: the declared item first, then the three commands at one literal** (lead-data's Part A and Part 1; ADV-2026-11-23-29 item 2).
   - **Order.**
     - §2.5's declared writer comes first: K-C8 is committed and run red, then the writer lands.
     - Then come the three commands at the next unused literal (§2.4, as Amendment 2 N-6 has it), with their src-tauri handlers, the shell's callers and E-RECOVER.
   - **Rules it builds.** §2.3 to §2.8, as Amendments 2, 4 and 6 to 9 leave them, except what item 3 gives Part 2. In particular:
     - **At an open:**
       - A project's record that holds a step after its last `saved-here` mark, or steps and no mark, is offered.
       - A project's record with no step after its last mark is not listed and stays where it is, as §2.3 first had it (OPEN-2 (A) as filed).
       - A `<hex>` folder with no `history.jsonl` is not listed and stays where it is, as Amendment 2 N-13's bullet has it.
     - **The open's step,** as Amendments 4, 6, 7 and 8 word it (Amendment 4 item 2's step 1). Part 1 builds:
       - the folder's metadata, where an absent folder means nothing is listed and nothing is removed;
       - the metadata of `history.jsonl`;
       - the 0-byte rule (C-13);
       - `try_lock`, with its `WouldBlock` outcome and its other-failure outcome.
     - **At a start and in the two acts.** Part 1 also builds:
       - the start's walk and dedupe (Amendment 4 item 4, with C-9, C-10 and N-19's candidate rule);
       - `recover_session` with its step 3a (Amendment 4 item 5);
       - `discard_recoverable`, with no twin search;
       - the OPEN-4 (B) entries;
       - the `restored` mark read as `later-version` (Amendment 4 item 7).
     - **No twin removal.** `recover_session` and `discard_recoverable` on a project's record remove no twin.
   - **Files.** §2.11's files, as Amendments 2, 4, 7 and 8 leave them, except `KNOWN-LIMITATIONS.md` and `frontends/shell/MANUAL-WALKTHROUGH.md`, which only Part 2 touches. That is at most 45 files. Part 1 touches nothing under `docs/adr/`.
   - **Wire.**
     - The three commands: `list_recoverable`, `recover_session` and `discard_recoverable` (§2.4, as Amendment 2 C-7 revises it), with the four codes.
     - The types in `protocol/skp/src/v0/commands.rs` and the codes in `error.rs`.
     - `SKP_VERSION` moves once, in §2.4's 29 files, with:
       - SKP-V0 §1's and §4's counts;
       - the new version's §8 entry;
       - §10.3's clause (Amendment 2 N-12);
       - §13 to §15.
     - The conformance rows and the moved version-refusal row (Amendment 2 N-6).
     - **Callers.** Each command's caller chain is:
       - its src-tauri handler in `frontends/shell/src-tauri/src/commands.rs`, registered in `frontends/shell/src-tauri/src/lib.rs` (T-1);
       - then its wrapper in `frontends/shell/src/skp/client.ts`;
       - then `RecoveryOffer`: the list with `null` at mount and with the handle after an `opened` reopen, Discard, and Recover's `admit` through `runAdmitPath`;
       - with `handleRecovered` in `App.tsx` applying the returned intents.
       E-RECOVER drives this chain from the real shape.
   - **Kernel seams and items.** Each has its product caller in Part 1:
     - `Open.reopened_as` (C-1) is set in `reopened()` and read by `list_recoverable(handle)` and by `recover_session`'s handle arm.
     - `recover_bytes`, made `pub(crate)` (N-13), is called by the listing and the adopt.
     - The bounded read of a history's first two lines in `kernel/src/session_history.rs` (Amendment 4 item 11) is called by the start's dedupe and step 3a.
     - `LOCATIONS_LIMITS.max_bytes`, exposed `pub(crate)` in `kernel/src/project/store.rs` (Amendment 2 item 7), is used by the listing's read of `locations.json`.
     - `MAX_RECOVERABLE_RECORDS` and `MAX_DEDUPE_RECORDS` sit in `kernel/src/recovery.rs` (§7, as Amendments 2 and 4 add them) and bound the walk and the dedupe.
     - The start's two private steps (C-9) are called by the start's listing; the dedupe is also called by step 3a.
     - The record writer through `store::locations_to_bytes` (§2.5) is called by `record_step`'s first step, the existing path that `frontends/shell/src-tauri/src/commands.rs` serves.
     - The recorder's entry points for the three commands (§2.3) are called by those commands' handlers.
     No `pub` item lands without its product caller in Part 1.
   - **Shell surfaces.** All of §2.7:
     - `RecoveryOffer.tsx` and `handleRecovered`;
     - the three wrappers and their types;
     - three class-A rows in `surfaceRegistry.ts`, with `surfaceCompleteness.test.ts`'s eleven commands (D9);
     - the four codes in `formatRefusal.ts`;
     - R-S1 to R-S12, under the P6 marking.
   - **Tests.** Each keeps its row's mutation as the form last words it:
     - K-C1 to K-C8;
     - K-C9 as Part 1 has it (item 8);
     - K-C10 to K-C27;
     - K-C36, with its mutation as item 8 rewords it for each part;
     - K-C37, K-C38 and K-C41;
     - P-1 and T-1;
     - S-1 to S-8;
     - E-RECOVER.
   - **Red at B.**
     - Every row except K-C8 calls a command, type, component or private step that does not exist at B, as §4's rows and Amendments 2 and 4 say.
     - K-C8 is red at B by behaviour: the inline writer writes a path that the store's writer refuses (lead-data's parts view, Part A).
   - **Known pass cases in Part 1:** none.
   - **What Part 1's tests may not build.** Otherwise Part 2 would change a Part 1 test other than K-C9 (§5 I3, read against main; ADV-2026-11-23-29 item 2). No Part 1 test:
     - builds a project's record that Amendment 4 item 2's clear would clear, except K-C9;
     - builds a `<hex>` folder with no `history.jsonl` that is read at an open;
     - asserts that an `unsaved-` record stays after its project's record is recovered or discarded.
   - **What Part 1's head holds that Part 2 changes.** At H1:
     - a project's record with nothing after its last mark stays, and item 70's sign shows for it;
     - a twin stays after its project's record is recovered or discarded, and a later start lists it;
     - a `<hex>` folder with no history stays;
     - KNOWN-LIMITATIONS items 43, 70 and 76 and the walkthrough are as they are on main.
     None of this reaches main, because there is one merge (ADV-2026-11-23-29 item 2), so none of it is a limitation to name. Part 1's gates read these as Part 2's.
   - **Ceiling:** item 6's table.

3. **Part 2: the clear at an open and the removal of the twin, with the operator Part whole** (Amendment 4 items 2 and 3; ADV-2026-11-23-29 item 2).
   - **Rules it builds.**
     - All of Amendment 4 item 2, as Amendments 6 to 9 revise it, except the parts of its step 1 that item 2 gives Part 1. That is:
       - the clear of a folder with no `history.jsonl` (C-11);
       - the clear's conditions and its order (its steps 2 to 4);
       - the Discard-only case of its step 5;
       - its §2.4 addition.
     - All of Amendment 4 item 3, with N-20's probe: the twin search, called from `recover_session`'s step 4a, from `discard_recoverable`'s step 3a and from the clear (Amendment 4 item 5).
     - `MAX_DEDUPE_RECORDS` takes the third use that Amendment 4 item 11 gives it: the `unsaved-` folders that a twin search examines.
   - **Files.** Six:
     - `kernel/src/recovery.rs`;
     - `kernel/tests/recovery.rs`;
     - `protocol/skp/SKP-V0.md`;
     - `KNOWN-LIMITATIONS.md` (items 43, 70 and 76);
     - `frontends/shell/MANUAL-WALKTHROUGH.md` (the operator Part);
     - `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` (item 9's note).
     Any other file Part 2 needs is declared by amendment before its code.
   - **Wire.**
     - No command, field, code or literal is added.
     - SKP-V0 §13, §14 and §15 say what `list_recoverable(handle)`, `recover_session` and `discard_recoverable` remove. Part 2 says it in lines Part 1 added, which Part 2 changes, and in lines Part 2 adds (Amendment 4 item 2's §2.4 addition, with its section list corrected by item 8).
     - SKP-V0's append-only rule (`protocol/skp/SKP-V0.md:576-577`) is read against main, where all of these lines are new at the one merge (ADV-2026-11-23-29 item 2).
     - Part 2 adds no field. So it does not change the version's §8 entry, which is that version's full field set under condition (ii) of `protocol/skp/SKP-V0.md:314-319`. The literal freezes once, at the merge (condition (iv) of the same lines).
   - **Kernel seams.** None new, and no `pub` item. Part 2 adds two private functions in `kernel/src/recovery.rs`:
     - the clear, called from `list_recoverable(handle)`;
     - the twin search, called from `recover_session`'s step 4a, `discard_recoverable`'s step 3a and the clear.
     All three callers are Part 1's commands, which ship with their shell callers. No module seam is crossed.
   - **Shell surfaces:** none. The clear's reply lists nothing for the record, which Part 1's `RecoveryOffer` already shows as no offer.
   - **Tests.** Each keeps its row's mutation:
     - **K-C9,** changed to Amendment 4 item 8's row. This is Part 2's only edit of a Part 1 test (ADV-2026-11-23-29 item 2). Part 1 builds K-C9's fixture as that row describes it: a header, a step, a `saved-here` mark after the step and a torn last line, left by another recorder dropped without `end_session`. So Part 2 changes only its name, its assertions and its mutation.
     - **K-C28 to K-C35, K-C39 and K-C40,** added in `kernel/tests/recovery.rs`.
     - **Red at H1, and the tests that rest on their mutations:** item 4.
     - **Mutations observed again at H2:**
       - K-C36's and K-C41's, whose mutated lines are in the open's step, which Part 2 rewrites;
       - those of any other Part 1 row whose mutated line Part 2's diff changes.
       Part 2's closing record names each one.
     - **Known pass case:** K-C34's mutation on Windows (Amendment 6 item 7).
   - **§8.**
     - Items 13 and 15 are read on Part 2's diff.
     - Item 13 is also read on Part 1's `discard_recoverable`.
     - Item 14 is read on Part 1's dedupe.
   - **Records.**
     - Items 43, 70 and 76 are worded once (ADV-2026-11-23-29 item 2), under the placeholder mark until the advisor words them (ADV-2026-11-23-29 item 9).
     - The operator Part lands whole: OP-R1 to OP-R5 and OP6, with one blank log (Amendment 4 item 10).
     - Item 9's note lands in the advisor's words.
     This amendment does not change when the operator Part is run.
   - **Ceiling:** item 6's table.

4. **Red before the fix, by part** (ADV-2026-11-23-29 item 2, its last bullet).
   - **Part 1:** every row is red at B, as item 2 says.
   - **Part 2, red at H1 by behaviour.** Each is committed and run red on H1's line before Part 2's code:
     - **K-C9:** at H1 the record is not listed and its folder stays. The row's assertion that the folder is gone fails, and so does its assertion that the open's save writes the mark.
     - **K-C30:** at H1 the record keeps a header, s1 and the mark. So it holds nothing after its last mark and is not listed, while the row asserts an entry with Discard only.
     - **K-C31 and K-C32:** at H1 no twin is removed.
     - **K-C33:** at H1 no twin is removed, and the record is not cleared.
     - **K-C39:** at H1 the folder with no history stays where it is.
   - **Part 2, not red before Part 2's code; each rests on its mutation alone.**
     - **K-C28:** at H1, `WouldBlock` lists nothing and removes nothing, which is what the row asserts.
     - **K-C29:** at H1 the record is offered and its folder stays.
     - **K-C34:** at H1 no twin is removed. On Windows its mutation also passes (Amendment 6 item 7), so on Windows nothing shows K-C34 failing. Its one failing observation is its mutation on a macOS or Linux runner.
     - **K-C35:** at H1 the `unsaved-` record stays, and once R is gone it is listed.
     - **K-C40:** at H1 an open with no record folder lists nothing and removes nothing. It is added to the four that the advisor named (ADV-2026-11-23-29 item 2), because K-C40 came after the parts view (Amendment 7 item 3).
     These five are committed in Part 2 and pass at H1. Each one's evidence is its mutation alone, observed at H2: applied, run, recorded by name with its commit, and reverted. This is the exception to §4's heading rule, declared here before code.
   - **K-C34 on macOS and Linux** (ADV-2026-11-23-29 item 10).
     - Part 2's closing record says that K-C34's red under its mutation has not yet been observed on macOS or Linux, and names the Windows run as its pass case.
     - No record claims that K-C34 proves the probe there.
     - The advisor does not count a pushed mutation commit as covering it before the tag.
     - The observation is owed when the human's pause on the macOS and Linux work ends.

5. **The gates and the order** (ADV-2026-11-23-29 item 2).
   - **Part 1** ends at a pushed head H1 at which every suite of §9 is green. H1's commit id is named in the amendment that records it and in the PR body. Both gates read the diff from B to H1, with B as §2.11 and §9 name it.
   - **Part 2** is built on H1 and ends at a pushed head H2 at which every suite of §9 is green. Both gates read the diff from H1 to H2, with the Part 1 lines it touches.
   - Part 2's build does not wait for Part 1's gates.
   - **A correction to Part 1 after its gate:**
     - It is made on Part 1's line, from that line's last head.
     - It is merged forward into Part 2's line by a merge commit.
     - The gate that asked for it reads it narrowly.
     - Part 2's gates then read from the last Part 1 head merged into Part 2's line, up to H2.
     The branch names are the custodian's.
   - **One pull request and one merge.** The merge comes after both parts' gates have passed and every correction has had its narrow read, on §9's merge terms, which this amendment does not change. At that merge:
     - no state between the parts has reached main;
     - the literal freezes, once;
     - items 70 and 76 have been worded once;
     - the node is done (ADV-2026-11-23-29 item 4).
   - **Where Part 2 changes lines Part 1 added:**
     - `kernel/src/recovery.rs`: the open's step and the call sites in the two acts;
     - SKP-V0 §13 to §15;
     - K-C9.
     Of the records and tests, Part 2 changes no other Part 1 line.
   - **Mutations.** Each part's mutations are observed at that part's own head, as §4's last bullet says. Part 2's repeat observations are listed in item 3.

6. **The ceilings, by part.** These are §2.11's groups. Each figure is a ceiling: passing it is class 8, recorded before the code that passes it, and §7 is never edited.

| Group | Part 1 | Part 2 | Together (§2.11 as Amendments 2, 4, 7 and 8 leave it) |
|---|---|---|---|
| protocol (`SKP-V0.md`, `src/v0/{commands,error,mod}.rs`) | 330 | 20 (`SKP-V0.md` only) | 350 |
| conformance + fixtures | 220 | 0 | 220 |
| literal | 260 | 0 | 260 |
| kernel product | 950 | 210 (`recovery.rs` only) | 1,160 |
| kernel tests | 1,510 | 470 (`tests/recovery.rs` only) | 1,980 |
| src-tauri | 100 | 0 | 100 |
| shell product | 500 | 0 | 500 |
| shell tests | 500 | 0 | 500 |
| e2e | 300 | 0 | 300 |
| records (items 43, 70 and 76; the operator Part; item 9's note) | 0 | 160 | 160 |
| **Total** | **≤ 4,670, ≤ 45 files** | **≤ 860, ≤ 6 files** | **≤ 5,530; 48 files in the union** |

   - **Counting.** §2.11's counting command, with Amendment 2 N-8's exclusions, is run three times:
     - for Part 1, over `B...H1`;
     - for Part 2, over `H1...H2`, starting from the last Part 1 head merged in if a correction came after Part 1's gate;
     - for the whole, over `B...H2`, at the merge check, against at most 5,530 lines and at most 50 files.
   - **The added file.** `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` joins the records group for item 9's note, which ADV-2026-11-23-29 item 6 brings. It is declared before any code. With it, the union is 48 files of 50.
   - **What the split costs.** Part 2's count includes the Part 1 lines it rewrites, which a count of the whole would count only once:
     - K-C9: about 10 to 20 lines;
     - SKP-V0 §13 to §15: about 6 to 10 lines;
     - the open's step and the two acts' call sites in `recovery.rs`: about 10 to 20 lines.
     That is about 25 to 50 lines, and Part 2's figures carry them. The figures they are cut from leave about 15 lines unspent: about 5 in kernel product, by the attempt-6 report's Ceilings section, and about 10 in records. So the sum of the parts' counts may pass 5,530 by up to about 35 lines. This goes to the advisor (item 11).
   - **Source comments.** The attempt-6 report's Ceilings section names the risk that the source comments §31(c) needs use up the kernel product headroom. That risk sits in both parts' kernel product figures.

7. **Records, by part.**
   - `KNOWN-LIMITATIONS.md` items 43, 70 and 76, the operator Part, and item 9's note are Part 2's alone.
   - Part 1's gates read their state at H1 as Part 2's, and not as a finding against Part 1 (item 2).

8. **The form text the split changes.**
   - **The title block, its line on form and gating.**

Old:

````text
**Form and gating:** a full form with architect and reviewer gates (template §21a: wire, guarantee, ADR-adjacent).
````

New:

````text
**Form and gating:** a full form with architect and reviewer gates (template §21a: wire, guarantee, ADR-adjacent), built in two gated parts inside one pull request with one merge (ADV-2026-11-23-29 items 1 and 2; Amendment 10 items 2 to 6).
````

   - **§1, the ADRs line.**

Old:

````text
**ADRs:** none is amended. ADR-036 §9 and the 2026-10-07 ruling are applied as read.
````

New:

````text
**ADRs:** none is amended. One dated note is appended to ADR-036 in Part 2, and no line of ADR-036 is edited; its words are the advisor's, from the draft of Amendment 10 item 9, once the form's gate has passed (ADV-2026-11-23-29 item 6). ADR-036 §9 and the 2026-10-07 ruling are otherwise applied as read.
````

   - **§5, Predicted.**

Old:

````text
every §4 test is red before its code and green after.
````

New:

````text
every §4 test is red before its code and green after, in its own part (Amendment 10 items 2 and 3), but for K-C28, K-C29, K-C34, K-C35 and K-C40, which pass at Part 2's base and rest on their mutations (Amendment 10 item 4).
````

   - **§5, Declared unchanged.**

Old:

````text
ADR-036's text; items 62, 71, 72 and 73.
````

New:

````text
ADR-036's text, but for the one dated note appended in Part 2 (Amendment 10 item 9); items 62, 71, 72 and 73.
````

   - **§9, the Reviewer's diff** (the New text of Amendment 2 N-7).

Old:

````text
The full diff: `B..HEAD`, with B the recorded base (§2.11);
````

New:

````text
The diff of each part, read by both gates (Amendment 10 item 5): Part 1's from B to its head H1, and Part 2's from H1, or from the last Part 1 head merged into it after a correction, to its head H2, with what it touches in Part 1; B is the recorded base (§2.11);
````

   - **Amendment 4 item 2's §2.4 addition, the SKP-V0 sections it names.** §2.4's §10.3 draft puts the restore in §14, so `recover_session`'s twin removal belongs in §14.

Old:

````text
The new §13 and §15 of SKP-V0 say so.
````

New:

````text
The new §13, §14 and §15 of SKP-V0 say so, in lines Part 2 adds or changes (Amendment 10 item 3).
````

   - **Amendment 4 item 8, Red before the fix.**

Old:

````text
Each K-C row, the changed ones included, calls `list_recoverable`, `recover_session` or `discard_recoverable`, and none of them exists at the red commit.
````

New:

````text
Each Part 1 K-C row but K-C8 calls `list_recoverable`, `recover_session` or `discard_recoverable`, or a private step of the start, and none of them exists at Part 1's red commit; K-C8 is red there by behaviour. Part 2's rows are red at Part 1's head by behaviour, or rest on their mutations, as Amendment 10 item 4 says.
````

   - **K-C36's mutation** (Amendment 6 item 22's New text).

Old:

````text
`restored` marks not considered (the record is then cleared)
````

New:

````text
`restored` marks not considered (in Part 1 the project's record is then not listed, and the `unsaved-` record is listed with its steps; in Part 2 the project's record is then cleared)
````

   - **K-C9, read by part** (added to §4 after its table).
     - In Part 1, K-C9 is §4's row as first filed, with its first name and its first mutation.
     - From Part 2 on, K-C9 is Amendment 4 item 8's row.
     - Both versions are in `kernel/tests/recovery.rs`.
   - **§2.12, a row added after D21:**
     - | D22 | gate | step 3 as one pull request, read whole by its gates | two gated parts inside one pull request, one merge (Amendment 10 items 2 to 6) | ADV-2026-11-23-29 items 1 and 2 |

9. **The ADR-036 note** (ADV-2026-11-23-29 item 6).
   - **Sources.** Drafted from Amendment 4 item 9's two drafts, the first as Amendment 6 item 20 rewords it, and from question (b).
   - **Whose words.** They are the advisor's, after the form's gate. The architect reads this draft with this amendment.
   - **Where it goes.** It is appended after ADR-036's last amendment, and no line above it is edited.
   - **When it lands.** Part 2 lands it in the advisor's words. If H2 is reached before those words are given, the merge waits for the commit that lands them, and that commit gets a narrow read. The note's date is that commit's.

````text
## Note <date> — what the recovery offer clears unasked, the record a first save moved from, and what a start withholds (b2-piece-1c-step-3-recovery-offer)

*Appended under the advisor's ruling ADV-2026-11-23-29, item 6, under the delegation of 2026-11-13. The text above is unchanged, Amendments 1 to 4 included.*

1. **A project's record with nothing after its last save** (§9, the bullet on when a history is cleared). When a project is opened, a record of it that another run left is cleared, with no offer, if no running session holds it, its header names no action this version lacks, its kept lines hold a `saved-here` mark with no step after the last one and hold no `restored` mark, and the reader refuses no line of it but a torn last one. Its steps reach the project file that mark followed, and a normal end of the run that left it would have cleared it.
2. **The `unsaved-` record a first save moved from** (Amendment 1, item 5). When a project's record is recovered, declined, or cleared at the project's open, an `unsaved-` record is removed with it if its `locations.json` is the project record's byte for byte, the reader accepts its header, and either its kept step ids, in order, are the first kept step ids of the project's record, or neither record holds a step. It stays when another run holds it, as a running session or a listing does, when it cannot be locked or read, or when it is not among the first 256 `unsaved-` records examined. It is then offered at a later start, once the project's record is gone, and holds only steps the project's record held.
3. **What a start withholds** (§9, the bullet on a session that never saved). A start does not offer a session that never saved whose `locations.json` is, byte for byte, that of a project's record that another run holds or that the start cannot lock or read. It offers no session that never saved while more than 256 project records hold a `locations.json`, or while one of them cannot be examined. When it withholds a session, it says that more are kept. A session whose steps a project's record already holds is not offered at a start either: it is offered as that project's, when the project is opened (Amendment 1, item 5).
````

10. **Item 76 and the twin's bound** (ADV-2026-11-23-29 item 8).
    - Item 76's third bullet, as Amendment 6 item 16 rewords it, already names both cases: a twin past the 256 examined, and a twin that another window's listing holds at that moment.
    - No sentence is added.
    - Its words wait for the form's gate, with item 76's other bullets (ADV-2026-11-23-29 item 9).

11. **For the advisor.** None of these is ruled here.
    - (i) **The sum of the lines.** The parts' ceilings sum to 5,530. But Part 2's count holds about 25 to 50 lines of Part 1 that it rewrites, and the figures leave about 15 lines unspent, so the sum may pass 5,530 by up to about 35 lines (item 6). Is a pass of that size accepted now, or ruled when it is recorded as class 8?
    - (ii) **The count of files.** The union is 48 of 50. Counted part by part, 45 and 6 sum to 51, because three files are in both parts. Which count do the 50 files of ADV-2026-11-23-29 item 3 mean?
    - (iii) **A third case in the note.** The note's item 2 names a third case in which a twin stays: a lock or a read that fails. Amendment 4 item 3's probe leaves the twin in that case, but ADV-2026-11-23-29 item 8 does not name it.
    - (iv) **A case the note leaves out.** The note does not name the clear at an open of a project's folder that holds no `history.jsonl` (C-11), because that folder holds no session history. If the note should name it, the advisor words it.

12. **Superseded by this amendment, by section:**
    - the title block (form and gating);
    - §1 (ADRs);
    - §2.10 (items 43, 70 and 76 land in Part 2);
    - §2.11, as Amendments 2, 4, 7 and 8 revise it: the ceilings by part, the records group's added file, and the counting by part;
    - §2.12 (D22 added);
    - §4: each row's part, K-C9 by part, K-C36's mutation, Amendment 4 item 8's red-before-fix bullet, and the five rows that rest on their mutations;
    - §5 (Predicted; Declared unchanged);
    - §9: the Reviewer's diff, and the gates and their order by part;
    - Amendment 4 item 2's §2.4 addition (the SKP-V0 sections it names);
    - Amendment 4 item 9 (its two drafts, replaced by item 9's note);
    - Amendment 4 item 12 (a), closed by ADV-2026-11-23-29 item 5.

13. **Next:** the architect reads this amendment alone (ADV-2026-11-23-29 item 3). No code is written before that gate ends PASS or PASS WITH NOTES. Amendment 8 item 9's hold for the sitting still applies.

Read the last amendment first.

Nothing above is edited.

## Amendment 11 — 2026-11-23 — the custodian's, at the commit that files Amendment 10: references and the pins of its cites

*Written by the custodian at the commit that files Amendment 10, before any code. References and hashes only.*

1. Amendment 10 is lead-data's draft, appended byte for byte from its consult, `state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-amendment-10-lead-data-draft.md` (the hand-back's sha256 0f4c80177c6e0a9ea151690f743684b2942234d29d451248125060d19f0fcb8e): the text between its two marker lines.
2. Its evidence is the architect's form gate, attempt 6, PASS WITH NOTES (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-6.md`), and the advisor's ruling ADV-2026-11-23-29 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-29-the-recovery-offer-5530-lines-accepted-in-two-gated-parts-one-pr-one-merge-adr-036-note-a-to-h.md`).
3. Its cites are read at 55969f9849bce50230f7ae7c19c03bc73289517a. Of its 17 four-backtick text blocks, 8 occur exactly once in the form above it (its Old texts) and 9 do not occur (its New texts and the ADR-036 note's draft), counted by script at filing. The sha256 of each `path:line` span it cites, each line with its LF, computed by script:

- `protocol/skp/SKP-V0.md:576-577` @ 55969f9849bce50230f7ae7c19c03bc73289517a sha256:0f0b5ca54a7e882a7458ca1e8d1c196a6abfc29535fd1ca805f80e918796d3f8
- `protocol/skp/SKP-V0.md:314-319` @ 55969f9849bce50230f7ae7c19c03bc73289517a sha256:bc29b479c22c1657b4fd3ab61828aeb71fa4402dc2c1a3dd8d3b196cad07f3c0

4. Its questions for the advisor (its item 11, (i) to (iv)) go to the advisor in one message with the architect's reading (ADV-2026-11-23-15 item 8); none is ruled here. The proposed node for (e) and the line for (h) are in the PLAN.
5. Next: the architect reads Amendment 10 alone (ADV-2026-11-23-29 item 3). No code is written before that read ends PASS or PASS WITH NOTES. Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 12 — 2026-11-23 — the custodian's, after the architect's form gate, attempt 7 (PASS WITH NOTES): that gate's replacement words for N-37 to N-40, carried byte for byte; N-41 to the advisor; the literal under ADV-2026-11-23-35

*Written by the custodian before any code. It carries the attempt-7 gate's own replacement words for the form's sentences, each copied by script from the filed report in the report's order; it words nothing of its own but where each goes and what follows.*

1. Evidence: the architect's form gate, attempt 7, PASS WITH NOTES (`state/consults/gates/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-7.md`, gate-log row 885; the hand-back's sha256 40aadff6d4ee51e4063ae32d58696997a0b1e4ef521a9db6f4fc9c95a32e9e06), which read Amendment 10 alone with Amendments 9 and 11 (ADV-2026-11-23-29 item 3). It has no Correctness and no Evidence finding. Its Documentation findings N-37 to N-40 are on lead-data's sentences of Amendment 10: they are fixed before the merge, none asks for another attempt (ADV-2026-11-21-20), and by the gate's reading of §31 (d) the worker applies these New texts with no re-gate and the PR body lists them. Each Old text below occurs once in the form above this amendment, inside Amendment 10, no two overlap, each New text occurs nowhere above it, and no New text adds a cite. All are checked by script.

2. **N-37:** inside Amendment 10 item 2.

Old:

````text
A project's record with no step after its last mark is not listed and stays where it is, as §2.3 first had it (OPEN-2 (A) as filed).
````

New:

````text
A project's record with no step after its last mark is not listed and stays where it is, as §2.3 first had it (OPEN-2 (A) as filed), unless its header's `actions` is over `ACTIONS` or its kept lines hold a `restored` mark: such a record is listed `later-version` with Discard only (OPEN-4 (B); Amendment 4 item 7), as K-C36 asserts at an open.
````

3. **N-38:** inside Amendment 10 item 3.

Old:

````text
Items 13 and 15 are read on Part 2's diff.
````

New:

````text
Every §8 item, the 1c form's items that §8 applies included, is read on each part's diff; items 13 and 15 bear on Part 2's diff in particular.
````

4. **N-39, first replacement:** inside Amendment 10 item 6.

Old:

````text
That is about 25 to 50 lines, and Part 2's figures carry them.
````

New:

````text
That is about 25 to 50 lines that Part 2 rewrites. §2.11's command counts both numstat columns, so each Part 1 line that Part 2 deletes is counted twice in the parts and not at all in the whole: once as Part 1's addition and once as Part 2's deletion. The parts' counts together therefore pass the whole's by up to twice those lines, about 50 to 100, and Part 2's figures carry the share that falls in Part 2.
````

5. **N-39, second replacement:** inside Amendment 10 item 6.

Old:

````text
So the sum of the parts' counts may pass 5,530 by up to about 35 lines.
````

New:

````text
So the sum of the parts' counts may pass 5,530 by up to about 85 lines.
````

6. **N-39, third replacement:** inside Amendment 10 item 11.

Old:

````text
so the sum may pass 5,530 by up to about 35 lines (item 6)
````

New:

````text
so the sum may pass 5,530 by up to about 85 lines, twice the rewritten lines less the 15 unspent (item 6)
````

7. **N-40:** inside Amendment 10 item 11.

Old:

````text
the 50 files of ADV-2026-11-23-29 item 3
````

New:

````text
the 50 files of ADV-2026-11-23-29 item 1
````

8. **N-41** is on the ADR-036 note's draft in Amendment 10. Those words are the advisor's to rule (ADV-2026-11-23-29, `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-29-the-recovery-offer-5530-lines-accepted-in-two-gated-parts-one-pr-one-merge-adr-036-note-a-to-h.md`), so the gate's two replacements, (a) and (b), go to the advisor with the report and are not carried here. Each of their Old texts occurs once, inside Amendment 10, checked by script.

9. **Left by the gate to the build.** It had no Bash, so it did not check the sha256 values in Amendment 11 items 1 and 3; the reviewer's build gate recomputes them. Its notes for the build, on K-C8's red reason and on K-C36's two halves, are read by the worker from the report.

10. **To the advisor, in one message** (ADV-2026-11-23-15 item 8): Amendment 10 item 11's questions (i) to (iv) with the gate's reading; lead-data's question on the dated note under the grant's item 2; the gate's offer of a second mutation for K-C34; N-41. None is ruled here.

11. **The literal.** ADV-2026-11-23-35 item 2 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-35-the-bases-identity-route-then-text-id-then-recovery-offer-each-the-next-unused-literal-recovery-build-held-until-a-green-head.md`) builds this piece on the text-id piece's head and gives it the next unused literal after that piece's, in place of the literal of ADV-2026-11-23-29. Amendment 10 item 2 already says the next unused literal. No tracked record of this piece names `skp/0.16` (this form, its consults and its gate reports, checked by script at this commit), so no number is corrected.

12. Next: the build waits until the text-id build has a pushed head with its suites green (ADV-2026-11-23-35 item 3), and for the advisor's answers to item 10. No code is written before both. Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 13 — 2026-11-23 — the custodian's, under ADV-2026-11-23-38 and ADV-2026-11-23-39: references only

*Written by the custodian before any code. It holds the two rulings by reference and words nothing of its own.*

1. **Authority.** The advisor's rulings ADV-2026-11-23-38 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-38-the-recovery-offers-seven-points-after-attempt-7-as-the-gate-recommends-k-c34-a-second-mutation-the-adr-036-notes-words.md`) and ADV-2026-11-23-39 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-r-s1-to-r-s12-and-known-limitations-items-43-70-and-the-new-item-worded.md`), under the human's delegation of 2026-11-13; neither is the human's words.
2. **Amendment 10 item 11 (i) to (iv)** are ruled by ADV-2026-11-23-38 items 1 to 4, as written there: the cap of the lines is for the whole over `B...H2`, the two part figures are budgets, and its item 1 says when a part's overrun is class 8 and when it comes to the advisor before the code; the count of files is the union over `B...H2` (its item 2); the third case of a twin and the folder with no history are named in the note (its items 3 and 4).
3. **K-C34** gains the second mutation of ADV-2026-11-23-38 item 6. Lead-data drafts its row in an amendment before code; what that item says follows if the mutation does not fail on Windows at H2.
4. **The ADR-036 note** is the text fenced in ADV-2026-11-23-38 item 8. Part 2 appends it to `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` after Amendment 4, byte for byte, with `<date>` filled with the date of the commit that lands it (its item 8); Part 2's gates check each clause of it against the code, and the advisor compares it byte for byte at the merge check (its item 10). It replaces lead-data's draft of the note in this form.
5. **The strings and the KNOWN-LIMITATIONS items.** R-S1 to R-S12 are the words of ADV-2026-11-23-39 item 1 and land in Part 1; KNOWN-LIMITATIONS items 43, 70 and the new item are the words of its items 3 to 5 and land in Part 2, the new item at the next free number at Part 2's base (its item 5); where the new item depends on the build is its item 6, and how they land is its item 7. The build's gates check every clause, and the advisor compares each byte for byte at the merge check.
6. **Next.** Lead-data's K-C34 row, as an amendment before code. The build stays held until the text-id piece's build has a pushed head with its suites green (ADV-2026-11-23-35 item 3, `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-35-the-bases-identity-route-then-text-id-then-recovery-offer-each-the-next-unused-literal-recovery-build-held-until-a-green-head.md`). Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 14 — 2026-11-27 — the custodian's: ADV-2026-11-27-24 item 3, this piece behind text-id's C1 follow-up piece

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-11-27-24, filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-24-text-ids-c1-follow-up-way-a-identity-source-carried-by-the-engine-skp-0-17-on-one-protocol-line-the-recovery-offer-behind-it.md`. Its item 3 replaces ADV-2026-11-23-35 item 2 for this piece's base:
   - this piece is built on the head of `text-id-reopen-with-a-recorded-declaration`;
   - it takes the next unused literal after that piece's `skp/0.17`.
2. **Its build is held** at least until that piece's build has a pushed head with its suites green. This replaces the reading of ADV-2026-11-23-35 item 3 that Amendment 12 item 12 and Amendment 13 item 6 record.
3. **No figure is corrected.** No tracked record of this piece names `skp/0.17` or a later literal as its own. Amendment 12 item 11 already gives it the next unused literal.

## Amendment 15 — 2026-11-27 — the custodian's: ADV-2026-11-27-33 item 3, two steps now, and the base ruled before Part 1's code

*References only. Nothing above is edited. Written before any code.*

1. **The ruling** is filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-33-three-free-places-the-null-refusal-builds-on-the-c1-head-the-recovery-offers-k-c34-row-and-a-narrow-read-now-the-fixture-node-s3.md`. By its item 3, the hold of ADV-2026-11-27-24 item 3 (Amendment 14 item 2) has met its condition. The C1 piece's build has a pushed head with its suites green, f7770e1a.
2. **Now, lead-data's K-C34 row,** by an amendment, as Amendment 13 item 3 has it under `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-38-the-recovery-offers-seven-points-after-attempt-7-as-the-gate-recommends-k-c34-a-second-mutation-the-adr-036-notes-words.md`, item 6.
3. **Now, the architect's narrow read,** with no verdict, filed as a consult. It reads Part 1 against the C1 piece's head f7770e1a, and against B's head 5ce0525a with ADR-037 as that head has it, for the three handlers Amendment 10 item 2 puts into `frontends/shell/src-tauri/src/commands.rs` and registers in `frontends/shell/src-tauri/src/lib.rs`. It answers the ruling's item 3 questions, names the shared paths, and recommends the base. It goes to the advisor, who rules the base before Part 1's code.
4. **The merge:** whatever the base, after B (the ruling's item 3).
5. **Amendment 13 item 6's last sentence** is read with item 5 of ADV-2026-11-26-01, as the human approved it (`state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`): work goes on between the sitting's parts. While the human sits on a part, this piece is held as every piece is. This records the reading before the code, as the ruling's item 3 asks.

## Amendment 16 — 2026-11-27 — the custodian's: K-C34's row (Amendment 13 item 3) and the architect's read of Part 1 (ADV-2026-11-27-33 item 3)

*References and lead-data's row only. Nothing above is edited. Written before any code.*

1. **K-C34's row.** Lead-data's draft is filed at `state/consults/2026-11-27-b2-piece-1c-step-3-recovery-offer-k-c34-second-mutation-row-lead-data.md`. Its row below replaces the K-C34 row of Amendment 6 item 7's New text (`:1468`), byte for byte from the filed draft. Mutation (1) keeps its words, with "H3, " inserted after "removed, " by lead-data, as its draft says.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C34 | `a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded` (after the call, the test drops its handle and reads the twin's files by path, byte for byte) | (1) `WouldBlock` taken as a lock held, so the twin is read, judged and removed through the search's own handle (Windows: the read fails, H1, the twin is left and K-C34 passes, a named pass case; macOS/Linux: removed, H3, observed on a macOS or Linux runner by a pushed mutation commit); (2) on `WouldBlock`, the twin's `history.jsonl` and `locations.json` are removed unread (ADV-2026-11-23-38 item 6) (Windows: the removal succeeds against the test's share-delete handle and takes effect once that handle closes, H2, so after the test drops its handle the read by path finds the files gone and K-C34 fails, observed at Part 2's head; macOS/Linux: the test's advisory lock does not stop the unlink, H3, and the read by path finds the files gone, so K-C34 fails; predicted, not observed by this piece) | K-C34 |

2. **"H" in the row** names §0's hypotheses (H1 and H2 at `:31-32`, H3 by Amendment 2). "At H2" in ADV-2026-11-23-38 item 6 is Part 2's head (Amendment 10 item 5), as the draft reads it.
3. **The test's held handle** is opened with std's default share mode. The draft gives this as a condition for the gates (its section on the Windows prediction, item 5); it goes to the build gates with the row.
4. **If mutation (2) does not fail on Windows at Part 2's head,** ADV-2026-11-23-38 item 6 governs, as the draft's section of that name restates it.
5. **The seven places the draft lists** (its last section) say K-C34 has no Windows failing observation, or that no mutation removes a file on Windows. Each is read as covering mutation (1) only. Mutation (2) is predicted to fail on Windows at Part 2's head; it is applied, run, recorded and reverted, and it never lands (Amendment 10 item 4).
6. **The architect's read** of Part 1 against f7770e1a and B's head 5ce0525a is filed at `state/consults/2026-11-27-b2-piece-1c-step-3-recovery-offer-part-1-against-the-c1-head-and-b-architect-read.md`. It gives no verdict. It recommends the C1 piece's head with B's head merged in by the custodian. It also names an open that `recover_session`'s null-dataset arm starts and that ADR-037, on B's branch, does not count. Both go to the advisor, who rules the base before Part 1's code (the ruling's item 3).

## Amendment 17 — 2026-11-27 — class 9 on ADV-2026-11-27-37 item 2 and ADV-2026-11-27-38 item 3: the open that `recover_session`'s null-dataset arm starts is counted among the page's opens, and is closed by the kernel when a later step refuses; the tests; ADR-037's Amendment 1 in Part 1; the budget under ADV-2026-11-27-38 item 2

*Lead-data drafted this before any code. It was written after three things had been seen: the architect's read of Part 1 (`state/consults/2026-11-27-b2-piece-1c-step-3-recovery-offer-part-1-against-the-c1-head-and-b-architect-read.md`), the rulings ADV-2026-11-27-37 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-37-the-recovery-offers-base-c1-with-b-merged-in-its-recover-open-counted-adr-037-amendment-1-the-posture-check-the-places.md`) and ADV-2026-11-27-38 (not yet filed), and the architect's draft of ADR-037's Amendment 1. No test outcome of this piece exists. Rulings are cited by id and item. The form gate that passed the form reads this amendment once, whole (ADV-2026-11-27-37 item 2; ADV-2026-11-27-38 item 3). [R] cites are at 5ce0525a and [C1] cites at f7770e1a. The drafter has no hashing tool, so the custodian pins each span at filing. Nothing above is edited.*

1. **Authority and scope.**
   - ADV-2026-11-27-37 item 2 counts the open `recover_session` starts and does not accept the residual. ADV-2026-11-27-38 item 2 accepts the re-declared figures. ADV-2026-11-27-38 item 3 puts the kernel's close on a refusal after the open into this amendment. ADV-2026-11-27-38 item 4 keeps the order.
   - The base is that of ADV-2026-11-27-37 item 1.
   - **Not touched:**
     - the handle arm of `recover_session`;
     - `list_recoverable` and `discard_recoverable`;
     - `kernel/src/project/mod.rs`. §2.3 `:93` [M] and §5 I8 `:311` [M] stand.
     - the wire;
     - every shell file;
     - `capabilities/`.
   - **The one kernel change** is item 5's close, in `kernel/src/recovery.rs`.

2. **The handler** (`frontends/shell/src-tauri/src/commands.rs`, Part 1). For a null `dataset` it follows ADR-037 §2 to §5, as `open_dataset` (`commands.rs:86-101` [R]) and `open_project` (`commands.rs:244-268` [R]) do.
   - **Two crate-private async functions** in `commands.rs`. The Tauri command calls them, and so do item 3's tests, so each mutation lands in the code that ships.
     - `recover_on_page(pages, recorder, host, projects, request)`:
       - If `request.dataset` is a handle, it runs `StepRecorder`'s `recover_session` entry point on `spawn_blocking` and makes no `Pages` call.
       - If `request.dataset` is null, it first awaits `Pages::admit(&request.cancel_key)` (`page.rs:229` [R]). A refusal at the gate is the kernel's cancelled refusal (`page.rs:189-193` [R]), which §2.4's reused cancel codes cover (`:117` [M]).
       - It then calls `recover_admitted` with the `Ticket` (`page.rs:128-142` [R]).
     - `recover_admitted(pages, ticket, recorder, host, projects, request)`:
       - It runs the kernel's `recover_session` on `spawn_blocking`.
       - It then calls `Pages::settle(ticket, name, &host, projects)` (`page.rs:303-309` [R]). The name is the reply's `dataset` when the reply is `Ok` and `opened` is present, and `None` otherwise.
       - It returns the reply and the `Settled` (`page.rs:113-123` [R]).
   - **The `#[tauri::command] recover_session`:**
     - It refuses a missing recorder before the gate, as `record_step` does (`commands.rs:195-199` [R]).
     - It passes `projects_of(&app)` (`commands.rs:57-60` [R]).
     - It starts the pool-lease poll only on `Settled::Current`, for an `Ok` reply with `opened` present, under the `cfg` of `commands.rs:95-100` [R].
   - **The ruling's four clauses, and what meets each:**
     - (a) The gate: `Pages::admit`.
     - (b) The name is noted on its page: `Pages::settle`, `Current`.
     - (c) The cancel key ends with the page. The in-flight entry carries `request.cancel_key`. `run_end` cancels that key (`page.rs:477-496` [R]), and the kernel's `begin_open(cancel_key)` registers it (§2.3 `:83` [M]).
     - (d) A late reply is closed: `Pages::settle`, `Ended`, then the late close (`page.rs:320-355` [R]). Item 5 covers the replies that carry no name.
   - **Unchanged and still reached:**
     - `Pages::cancel` (`commands.rs:129-136`, `page.rs:420-446` [R]);
     - `Pages::forget` (`commands.rs:173`, `page.rs:360-364` [R]).
     - No public item of `page.rs` changes (`page.rs:195-447` [R]).
   - **Doc comments made true** (comment lines only):
     - `commands.rs:16-20` and `:126-128` [R];
     - `page.rs:15-17`, `:21-23` and `:216` [R];
     - `page.rs:117-121` [R], the list of tests that join the late close's handle, which gains T-2;
     - `lib.rs:13-18` [R], if the gate reads it as naming only the open commands.
   - **Registration:** `lib.rs:616-639` [R] gains the three commands (T-1).

3. **The binding's tests** (Part 1). They go after T-1's row in §4. The ADR-037 proof (`ADR-037…md:154-159` [R]) asks for tests through the binding's own functions over a real `SkpHost`, `StepRecorder` and `Projects`.
   - **Place (a): `frontends/shell/src-tauri/src/page.rs`'s `mod tests`.**
     - It reuses `Rig`, `Latch`, `TestArm` with `Mode::Block`, and `poll`, `ready` and `assert_pending` (`page.rs:547-893` [R]).
     - `Rig` gains one field, `recorder`, a clone of the recorder `rig()` already builds (`page.rs:701-702` [R]). This edits a test helper and no test; it is declared here for §5 I3.
     - Figure: 340 lines in the src-tauri group.
   - **Place (b): `commands.rs`'s own `mod tests`.**
     - It builds a rig of its own: real host, recorder, `Projects`, `Pages`, a fixture, and a blocking watch arm. That is about 100 more lines and no `Rig` edit. `page.rs` is still edited, for its doc lines.
     - Figure: 440 lines.
   - **The gate chooses the place** (ADV-2026-11-27-38 item 2). Item 6 gives both totals.
   - **Common to both places:**
     - The crashed record is made by a second `StepRecorder` over the rig's `sessions` folder, on a host of its own. It records one step through `record_step` and is dropped without `end_session`, as K-C9's record is (`:2109` [M]).
     - Each test runs the async functions on a tokio multi-thread runtime it builds. That uses `Cargo.toml:63` [R] (`rt-multi-thread`) and `:97` [R] (dev `macros`), with no Cargo or lockfile change (I6).

| Id | Test | Mutation | Fails |
|---|---|---|---|
| T-2 | `a_recover_whose_reply_arrives_after_its_page_ended_is_closed`: a crashed `unsaved-` record; the gate's ticket taken under page 1; page 1 ends, and its line counts `opens_cancelled=0`; then `recover_admitted` with that ticket and a null `dataset`. The reply is `Ok` with `opened` present; `settle` answers `Ended` with a late close, which the test joins; the returned name is not in the catalog; and the current page's set is empty | `settle` given `None` in place of the returned name | T-2 |
| T-3 | `a_page_end_cancels_a_recover_in_flight_and_leaves_its_record`: the history's bytes are read; `recover_on_page` with a null `dataset` runs on its own thread and stands in the watch arm (`Mode::Block`, inside step 4's open); page 1 ends; the arm is released. The reply is `engine.cancelled`; `settle` answers `Ended` with no name; the catalog's `names()` (`kernel/src/lib.rs:276` [C1]) is empty; the history is byte for byte as it was; and the end's line counts `opens_cancelled=1` | `admit` given the empty string in place of the request's `cancel_key` | T-3 |
| T-4 | `a_new_pages_open_waits_for_an_earlier_pages_recover`: `recover_on_page` with a null `dataset` stands in the watch arm under page 1; page 1 ends; page 2's `admit` is pending; the arm is released and the recover returns; page 2's `admit` is then ready | the null arm takes the handle arm's path: no `admit` and no `settle` | T-4, T-3 |

   - **Red at the base:** the two functions do not exist there, so the tests do not build (Amendment 10 item 2, `:2065-2067` [M]).
   - **Known pass cases:** none.
   - **E-RECOVER gains no step.** From the page, a counted recover open and an uncounted one look the same:
     - the null arm binds no project (`:88` [M]), so no lock refusal can show;
     - no handle reaches the new page;
     - no e2e suite reads the page-end line (a search of `frontends/shell/e2e` [R] finds none);
     - the shared log folder piece is not built (ADV-2026-11-27-37 item 4).
   - **What E-RECOVER already covers:** its Recover drives the new handler, gate included, from the real shape (`:293` [M], as Amendment 2 revises it).
   - **An option the gate may ask for, not drafted:** T-5, showing that the handle arm does not wait at the gate.

4. **ADR-037's Amendment 1** lands in Part 1, the part that lands the handler (ADV-2026-11-27-37 item 2).
   - **File:** `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`.
   - **Words:** the architect's draft under `state/drafts/`. The advisor rules them, and this form drafts none.
   - **Index:** `docs/README.md`'s ADR-037 row is not edited. The precedent is the ADR-036 row, which names no amendment (`docs/README.md:73` [R]). The gate checks this.

5. **The kernel closes the open it started when a later step refuses** (class 9 on ADV-2026-11-27-38 item 3; `kernel/src/recovery.rs`, Part 1). This is worded in the form's `recover_session` steps: Amendment 2 item 4 at `:627-634` [M], as Amendment 4 item 5 revises it at `:1079-1098` [M].
   - **The rule.** For a null `dataset`, once step 4's `open_under` has returned a handle, a guard holds that handle. On every exit but the `Ok` reply, refusal and unwind alike, the guard closes it through `SkpHost::close_dataset` (`kernel/src/skp.rs:1625` [C1]) before the call answers. The guard is disarmed last, after step 6 and after the reply's intents are built.
   - **The pattern** is `open_project` at the C1 head:
     - it keeps a `close` for the handle `open_under` returned (`kernel/src/project/mod.rs:839-843` [C1]);
     - it calls that close where a later write fails (`:864-872` [C1]);
     - its reply guard closes the dataset on an unwind (`:949-964` [C1]).
   - **The refusal exit.** Every refusal after step 2 leaves by one exit, in this order:
     1. the open's close, when there is one;
     2. the history handle dropped, which releases its lock;
     3. step 2's reservation released (N-16, `:1149` [M]);
     4. the answer.
   - **`kernel/src/project/mod.rs` is not touched.** The pattern is copied, not called. `recovery.rs` is in the same crate as `begin_open` and `open_under` (both `pub(crate)`, `kernel/src/skp.rs:1118` and `:1139` [C1]) and `close_dataset` (`pub`, `:1625` [C1]). Nothing of `project/mod.rs` is needed, so no question goes to the advisor.
   - **Step 4, after `open_under` returns.** The step looks the handle up in the catalog to run `DatasetRef::check`, as `kernel/src/project/mod.rs:848-852` [C1] does.
     - `check` returns a `RefCheck` and refuses nothing (`kernel/src/dataset_ref.rs:321` [C1]). A catalog miss is therefore the step's one refusal after the open.
     - Inside `open_under`, the catalog's `remove` runs only on a refused open (`kernel/src/skp.rs:1260`, `:1336` [C1]). After admission, only `close_dataset` removes the entry (`:1671` [C1]), and no client holds the handle yet. So when the miss occurs, nothing is left open. The guard's close still runs; its `unknown_dataset` answer is dropped.
     - **The record:** byte for byte, since step 5 has not run. Its lock and reservation are released, and a later listing lists it again with the same steps, as K-C22 asserts for a refused open at accept.
     - **No test row.** No mutation of the close could make a test fail when nothing is left open. That goes to the form gate (item 10).
   - **Step 5** (`set_len` to the kept prefix, seek to its end, `sync_all`).
     - Any failure refuses as `skp.session_history_unwritable`, the history-write code §2.4 reuses (`:117` [M]). This is the drafter's choice of code; the gate checks it.
     - **The record when `set_len` refused:** byte for byte.
     - **The record when `set_len` succeeded and a later part of the step refused:** cut to its kept prefix. The only bytes removed are those after the last kept line's LF, which `recover_bytes` does not keep.
     - **A later listing, either way:** it reads the same kept steps, the same last `at` and the same count. With the lock and reservation released, it lists the record again, at a later start or at this run's next listing.
     - The guard closes the open before the answer.
   - **Step 6** (set the identity, bind, push) has no refusing branch.
     - It changes only the recorder's state under its lock, and recovers a poisoned lock rather than refusing. N-16 (`:1148` [M]) already says that no refusal follows step 5.
     - A refusing branch at step 6 is invalidator **I11** (item 7): it would be a refusal after the open, and it would need its own test, by amendment, before its code.
   - **A panic between step 4 and the reply** is not a refusal under ADV-2026-11-27-38 item 3. The guard closes the open on the unwind, as `open_project`'s reply guard does. There is no test row; the gate may ask for one, by analogy with `mod.rs:1626` [C1].
   - **The test,** added after K-C41 in §4:

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C42 | `a_refused_cut_after_the_open_closes_the_open_and_leaves_the_record` (a unit test in `kernel/src/recovery.rs`, as K-C27 is, `:1206` [M]): the private body that runs steps 4 to 6 for a null `dataset` is called with the history handle of a crashed `unsaved-` record, which the test opened without write access and locked itself, so step 5's `set_len` refuses after step 4's real open through the test's own `SkpHost`. It asserts: the refusal is `skp.session_history_unwritable`; the host's catalog `names()` (`kernel/src/lib.rs:276` [C1]) is empty; the history is byte for byte as it was; and after the call, a lock taken through a new handle succeeds | the guard's close removed from the refusal exit, which leaves the open in the catalog | K-C42 |

   - **Red before the code:** the private body does not exist at the base, so the test does not build.
   - **Known pass cases:** none. `set_len` on a handle without write access fails on Windows, and on macOS and Linux (ftruncate on a read-only descriptor). Taking the lock needs only read access, so the test rests on no hypothesis.
   - **The refusal exit's release of the reservation and the lock** is K-C22's to assert, for the exit that every refusal shares. K-C42 asserts the lock as well.

6. **The budget, under ADV-2026-11-27-38 item 2.** The groups are §2.11's, by part, as in Amendment 10 item 6 (`:2171-2197` [M]). §7 is not edited, because its budgets are §2.11 (`:323` [M]). Groups not listed are unchanged.

| Group | Part 1 (Amendment 10) | Part 1 now | Part 2 | Together now |
|---|---|---|---|---|
| kernel product (`recovery.rs` takes item 5 and K-C42) | 950 | 1,040 | 210 | 1,250 |
| src-tauri (`commands.rs`, `lib.rs`, `page.rs`) | 100 | 340 at place (a), 440 at place (b) | 0 | 340 / 440 |
| records (Part 1: ADR-037's Amendment 1) | 0 | 25 | 160 | 185 |
| **Total** | **≤ 4,670, ≤ 45 files** | **≤ 5,025 at (a), ≤ 5,125 at (b); ≤ 47 files** | **≤ 860, ≤ 6 files** | **≤ 5,885 at (a), ≤ 5,985 at (b); 50 files in the union** |

   - **Kernel product, about 90 lines:**
     - the guard, its disarm and its close, about 20;
     - the one refusal exit, about 5;
     - the source comments, about 20;
     - K-C42, about 45. It counts in this group by K-C27's precedent, because the group is by file.
   - **Src-tauri:** as in the first draft. About 70 product lines and 150 test lines at (a), plus margin. Place (b) adds about 100.
   - **Records:** the architect's draft of Amendment 1 is 20 lines inside its block, plus the blank line before it, declared as 25. If the filed draft's count is larger, the custodian sets this figure from it before code.
   - **Against the rulings:**
     - ADV-2026-11-27-38 item 2 ruled Part 1 at most 4,990 lines plus the gap's lines: 4,990 + 90 = 5,080. Place (a) is under that (5,025, with the records placeholder of 80 brought down to 25). Place (b) passes it by about 45 lines.
     - The whole is under 6,000 at either place.
     - Files: item 5 adds none. Part 1 has 47, and the union has 48 + 2 (`page.rs` and the ADR-037 file) = 50. That holds if the literal's list at the base is no longer than §2.4's 29 files. The custodian's count goes to the advisor only if it passes 50.
   - **The two gated parts stand.**

7. **Additions to the form's sections** (read with the sections named):
   - **§1, May claim** (`:37` [M]), adds two claims:
     - the null arm's open is counted among the page's opens (T-2 to T-4);
     - a refusal after that open leaves nothing open (K-C42).
   - **§2.3, `recover_session`:** item 5's rule and its refusal exit.
   - **§2.9, Seams** (`:175-182` [M]) gains two:
     - `Pages::admit` and `Pages::settle` → `recover_on_page` and `recover_admitted` → the command;
     - `SkpHost::close_dataset` → the refusal exit of `recover_session`.
   - **§2.9, Guarantees** (`:183-188` [M]): ADR-037 §4 and §5 with its Amendment 1.
   - **§5, Declared unchanged** (`:301-305` [M]) adds:
     - `page.rs`'s public items and their behaviour;
     - the four existing handlers, but for their doc comments;
     - `kernel/src/project/mod.rs`, which stays untouched.
   - **§5, Invalidators** (`:306-312` [M]) gains two:
     - **I10**, a stop: the counting needs a new or changed public item of `page.rs`, a non-comment line of `page.rs` outside its tests, a protocol change, or a Cargo or lockfile change;
     - **I11**: a refusing branch after step 5, or any edit of `kernel/src/project/mod.rs`. The latter is I8 and goes to the advisor (ADV-2026-11-27-38 item 3).
   - **§8** (after item 15, `:1234` [M]) gains two items:
     - **16.** The null arm's open reaches the kernel without the gate's ticket; or its returned name is not settled; or a `Pages` call appears in the handle arm, `list_recoverable` or `discard_recoverable`.
     - **17.** A refusal of `recover_session` after step 4's open answers while that open is still in the catalog.
   - **§9, Architect** (`:341-345` [M]): the handler against ADR-037 with its Amendment 1, once that amendment is accepted.
   - **§2.12** (after D22, `:2321` [M]):

| # | What | 1c form | Here | Why |
|---|---|---|---|---|
| D23 | rule | (none) | the null arm's open counted and closed on a later refusal (items 2 and 5); T-2 to T-4 and K-C42; ADR-037 Amendment 1 in Part 1 | ADV-2026-11-27-37 item 2; ADV-2026-11-27-38 item 3 |

   - **Amendment 10 item 2:**
     - Rules (`:2017-2022` [M]) gain item 5's close.
     - Callers (`:2034-2039` [M]) gain item 2.
     - Tests (`:2056-2064` [M]) gain T-2 to T-4 and K-C42.
   - **Shared paths** (`:221-231` [M], with Amendment 2 N-7 at `:750-759` [M]): `page.rs` (Part 1) is shared with the reload piece, which merges ahead of this piece, so it is met by the order (ADV-2026-11-27-37 item 1).

8. **Places this amendment makes stale, by line** [M], for the gate:
   - `:43`: §1's ADRs line ("none is amended"). Item 4 makes it stale, and also `:2229`, the text Amendment 10 gives it.
   - `:83`: §2.3's null arm, which says nothing of a close on a later refusal (item 5).
   - `:632-634`: Amendment 2 item 4's steps 5 and 6, and its bullet that a refusal before step 5 leaves the history byte for byte. That bullet is incomplete: item 5 adds step 5's refusal and the state it leaves.
   - `:2024`: "at most 45 files" and "Part 1 touches nothing under `docs/adr/`" (items 4 and 6).
   - `:2017-2022`, `:2034-2039` and `:2056-2064` (item 7).
   - `:214` and `:2178-2180`: the kernel product and src-tauri ceilings (item 6).
   - `:2184`: records, Part 1 = 0 (item 6).
   - `:2185`: the Total row (item 6).
   - `:2191`: "48 files of 50" (item 6).
   - `:2199-2201`: records by part. Part 1 now holds one (item 4).
   - `:2257`: §5's declared-unchanged text for ADR-036. ADR-037 now changes too.
   - `:175-188`, `:221-231` with `:750-759`, `:301-312`, `:327` with `:1231-1234`, and `:341-345` (item 7).
   - **Not stale, but read with this amendment:**
     - `:93` and `:311`: `kernel/src/project/mod.rs` not touched, and I8. Both stand.
     - `:814`: N-13's open refused at accept.
     - `:1088-1092`: Amendment 4's step 5.
     - `:1145-1149`: N-16, which stands and which item 5 relies on.
     - `:117`: the reused codes.
     - `:2065-2068`: red at the base, and no known pass case in Part 1.
     - `:2540`: Amendment 16 item 6, now answered.

9. **Named, not changed:**
   - **(a)** The kernel holds the cancel key only from step 4's `begin_open`. An end that lands during steps 1 to 3a meets `unknown`, the recover completes, and the late close closes it. That is ADR-037 §4's second outcome, and T-2 asserts it.
   - **(b)** A recover whose reply arrives late leaves its adopted record with the run, and the run's normal end clears it. That is what ADR-037 consequence (e) already says of an unsaved open (`ADR-037…md:140` [R]). Whether Amendment 1 says so is the architect's call.
   - **(c)** The new page's listing does not wait at the gate. It skips a record that is held, so nothing is offered twice.
   - **(d)** The handle arm with its open closed under it: the architect's read names this case (its `:50-53`). It stays out, by ADV-2026-11-27-37 item 2.
   - **(e)** No command, member or capability entry is added. The posture answer is the architect's (ADV-2026-11-27-37 item 3).

10. **For the form gate:**
    - (i) **Where the binding's tests live,** place (a) or (b) (ADV-2026-11-27-38 item 2). Place (b) passes Part 1's ruled figure by about 45 lines. If the gate chooses it, that goes to the advisor.
    - (ii) **Step 4's catalog miss** has no test row. It can refuse after the open, but nothing is open by then (item 5). Does that meet ADV-2026-11-27-38 item 3?
    - (iii) **K-C42's handle without write access** is the function's ordinary input, not a test parameter. K-C27 is the precedent.
    - (iv) **The code** step 5's refusal answers with.

11. **Next.** The form gate reads this amendment once, whole. No code of Part 1 is written before that gate has passed and ADR-037's Amendment 1 is accepted (ADV-2026-11-27-37 item 2; ADV-2026-11-27-38 item 4).

Read the last amendment first.

Nothing above is edited.

## Amendment 18 — 2026-11-27 — the custodian's, at the commit that files Amendment 17: references and the pins of its cites

*Written by the custodian at the commit that files Amendment 17, before any code. References and hashes only.*

1. Amendment 17 is lead-data's redraft, appended byte for byte from its draft, `state/drafts/2026-11-27-b2-piece-1c-step-3-recovery-offer-amendment-17-redraft-under-adv-2026-11-27-38-lead-data-draft.md` (the hand-back's sha256 ac29acac4e167b413256965d07df98f89559c1ee7a4f8506262bad62a3992526): the text between its two marker lines, but for 1 rooted line cite(s) whose line is past the file on main, shortened to the file name by script and changed in nothing else: `mod.rs:1626` (under kernel/src/project).
2. The rulings it names are ADV-2026-11-27-37 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-37-the-recovery-offers-base-c1-with-b-merged-in-its-recover-open-counted-adr-037-amendment-1-the-posture-check-the-places.md`) and ADV-2026-11-27-38, which its italic line calls not yet filed and which is filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-38-the-recovery-offers-posture-answer-to-the-human-the-overrun-accepted-the-whole-at-most-6000-not-class-8-the-open-left-on-a-refusal-closed-by-the-kernel.md`. The advisor's draft ADV-2026-11-27-39 is filed at `state/consults/2026-11-27-advisor-draft-adv-2026-11-27-39-for-the-humans-approval-the-recovery-offers-three-commands-the-page-can-call-not-the-humans-words.md`; it is not in force, and the piece does not merge before the human's word on it (ADV-2026-11-27-38 item 1). The architect's draft of ADR-037's Amendment 1, which its item 4 names, is filed at `state/drafts/2026-11-27-adr-037-amendment-1-the-recovery-offers-open-counted-and-the-posture-answer-architect-draft.md`; its words are the advisor's to rule (ADV-2026-11-27-38 item 4).
3. Its [M] cites are this form's lines as Amendment 16 left them, committed at 44e6b5beba4b772d7750eeb921be90273e32deac. Its [R] cites are read at 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 and its [C1] cites at f7770e1aa225b7902ea56a77c0d0dbd8321fb942. The sha256 of each span it cites at those two commits, each line with its LF, computed by script, with the path in full (45 spans):

- `frontends/shell/src-tauri/src/commands.rs:86-101 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:8a0316a2615f7e49a8aa9a36c89c3a394cc73f4e89a568f7da046acfa0af14b1`
- `frontends/shell/src-tauri/src/commands.rs:244-268 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:fe851e55faaff32e4729f43563d3956dd563f5ded2e0a744ade34a70d0a2fccf`
- `frontends/shell/src-tauri/src/page.rs:229 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:8d0765a9c8e2eaad73d2f95549871dfd25a85ca091dd1d790766d2aadf8e01ff`
- `frontends/shell/src-tauri/src/page.rs:189-193 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:d5904784b487765706cd79d328f959d01ab2da39305aadd530e4470d7d0b2eb4`
- `frontends/shell/src-tauri/src/page.rs:128-142 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:5f046bb4d55464312c83f34dc64b0ee8e8702d826a2f9d0822abc81bba71a486`
- `frontends/shell/src-tauri/src/page.rs:303-309 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:0de08b49aa3604151a66dba4a79a302b9206791e730bea9d2062170f2eb05da9`
- `frontends/shell/src-tauri/src/page.rs:113-123 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:47590fa7e8b554ab85f53c0cfc3db57548c02e168e7dd6d6397b5c13daf08831`
- `frontends/shell/src-tauri/src/commands.rs:195-199 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:6f3148832b787468d518274883ca487c8e7409a2cfae470b409ae6e5f1f80c72`
- `frontends/shell/src-tauri/src/commands.rs:57-60 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:c3bebfd7db3f01df6a22b1390bbeab18d2f2485fdd5ed0078ed7c89a43f8267a`
- `frontends/shell/src-tauri/src/commands.rs:95-100 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:30779483999d522399e129d57c6557ff19de0a4c9ee1532a1d1ec9066f7d9dd4`
- `frontends/shell/src-tauri/src/page.rs:477-496 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:aaaf4ec204eca3ab58d085f86a40ee67b29a2844ddf7998b30df80a415555c63`
- `frontends/shell/src-tauri/src/page.rs:320-355 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:9688582e5396a8c3812926c2c36b8c45003a623a388312fae7c699af279ed31a`
- `frontends/shell/src-tauri/src/commands.rs:129-136 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:291c6a049f9daf1340251ed403acdf4dc3c0b7746b2cbe47f398333cc93f613e`
- `frontends/shell/src-tauri/src/page.rs:420-446 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:df18915eedba2fb0a06492580b113f331c99aca06c1448d63ad7827f57608b59`
- `frontends/shell/src-tauri/src/commands.rs:173 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:a37e3333bf29527ba50f055432450af9ad592314edf9ec2fc0eb521dd792d5d6`
- `frontends/shell/src-tauri/src/page.rs:360-364 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:ad7e13ea0e748519d397ba89a561e0cbc15c0b1ca7037eb2b16aa341508c4b2f`
- `frontends/shell/src-tauri/src/page.rs:195-447 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:7c15a91135dcafe3439682863e938e7744d146d4971baec1a3a89b3423099e78`
- `frontends/shell/src-tauri/src/commands.rs:16-20 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:aeffd3200188e9ba65923cff50060bf6ca78d9db1893e4640696a91323dfb7b9`
- `frontends/shell/src-tauri/src/commands.rs:126-128 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:628c3456aa259b823e4ca0520ecbcc02b9feaa98732d685a18db7bea94069722`
- `frontends/shell/src-tauri/src/page.rs:15-17 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:3d2df8112564a2689df66ff794c0fae2cd6e9f19d5c550bc1961307a39d9c99f`
- `frontends/shell/src-tauri/src/page.rs:21-23 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:52db8f96db48a501e994d5a5963b9b900c31f315c435634e9b063c3797e6df73`
- `frontends/shell/src-tauri/src/page.rs:216 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:b18f8c92eff53da19266d9b8236dd53d982a4612769d70912097b6726fd0526c`
- `frontends/shell/src-tauri/src/page.rs:117-121 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:0e3ee3634eaebc42fe92bce0fd294fa315743905153610964f9872c2481de966`
- `frontends/shell/src-tauri/src/lib.rs:13-18 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:0c6570e07ca616f793391228f4aafc7f8cd26accd929e99bb7c5f90bc11c2cfa`
- `frontends/shell/src-tauri/src/lib.rs:616-639 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:7107b546774f543bf2621c1ac4f464c851482605c64ffc817640967c5ab808a6`
- `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md:154-159 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:211aeed4bef8182cf237280f67a563a683c44ac81aef7f4781b2ca69d3341078`
- `frontends/shell/src-tauri/src/page.rs:547-893 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:bfeffca85db1a6c5c28f92ffa2bd13c41a70e3a29f1dae823b2696d343b93c43`
- `frontends/shell/src-tauri/src/page.rs:701-702 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:3c708b261ac358d835c1dca0beb25c7d42e07f49b2e1b5be9ed7a8fe8000a693`
- `frontends/shell/src-tauri/Cargo.toml:63 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:409e3ce73b2e917ddb9b07d028d444748046876ea59c5b055b773d431825ff08`
- `frontends/shell/src-tauri/Cargo.toml:97 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:96c66ff678940146219b539c94c0e727bbd4d2b45fa8b4ee021572f40d9e3890`
- `docs/README.md:73 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:6e154fbdfebff15d153e59e936ecd98af32426e58bd564442d91619702ff81c9`
- `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md:140 @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 sha256:403b34acf9a0ecee0c790e850ad3378bdeb7b9d29c01d84eaf86a71f86199348`
- `kernel/src/lib.rs:276 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:9fc31c8fed631a4a42c388db90cd063a3a1a45a89c30d8b2d01e1fa43422298f`
- `kernel/src/skp.rs:1625 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:ff25945643915ecd1790fa6d78fd42abcca6c4332c2f86070c4c9a2f15a95c3a`
- `kernel/src/project/mod.rs:839-843 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:c4c41800b2cce49b946f1ed5a1797afaecfd2d39299a7db669c901f84408d7c4`
- `kernel/src/project/mod.rs:864-872 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:13203b1ae7f1276210243af7879e52b18ca52889e8567022d29a416ceae05eac`
- `kernel/src/project/mod.rs:949-964 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:0fbd902f9711b19f5151bd0cd3b4dfca8d981e69f1791954dd080c3c1c160ae7`
- `kernel/src/skp.rs:1118 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:6eaf3cec911ed9d9aac1d3f2642982b11f435a5a836caf316bfaf5a09506efe6`
- `kernel/src/skp.rs:1139 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:ebbc9e535638177140ae48040ac7295bb8caa9b72f17cbd97c32ecad7fdb3389`
- `kernel/src/project/mod.rs:848-852 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:4181dd703b0e111956cfa1778d2d89b57f4f68572a3644cee7932b61e469860f`
- `kernel/src/dataset_ref.rs:321 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:17d2198b9d2d046404cc7f15186d2161c9cf2a0fa7752b6a21c7314b77b0ff35`
- `kernel/src/skp.rs:1260 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:d7563c914b16a6771f49899f0a4fad18b3e243e620bfcc5c4f60c0a2d2d92282`
- `kernel/src/skp.rs:1336 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:d7563c914b16a6771f49899f0a4fad18b3e243e620bfcc5c4f60c0a2d2d92282`
- `kernel/src/skp.rs:1671 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:566137ee849ca3663342ab9eb938de3990402baf75489f5b7312f91551cb74bc`
- `kernel/src/project/mod.rs:1626 @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 sha256:63558014e8e6672623e521faead4be34a8ecb39feeb6b1e01eef8d126db262af`

4. Next: the form gate reads Amendment 17 once, whole, with ADV-2026-11-27-38 item 1's question on the record that a recover and a discard each leave (ADV-2026-11-27-37 item 2; ADV-2026-11-27-38 items 1 and 3). No code of Part 1 is written before that gate has passed and ADR-037's Amendment 1 is accepted (ADV-2026-11-27-38 item 4).

Read the last amendment first.

Nothing above is edited.

## Amendment 19 — 2026-11-28 — the custodian's: form gate attempt 8 filed, the gate's words for N-43 to N-46, the base 97e2156d, and ADV-2026-11-27-46

*References and hashes only. Nothing above is edited.*

1. **Form gate, attempt 8** (the architect, at 45ef4cc3): PASS WITH NOTES, filed at `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-8.md` (its hand-back's sha256 ba09be4e7969ab6e8356d65bce55c379d4e60cc6ad65f8fdf081be3a7ffcf3cf). It reads Amendment 17 once and whole, as ADV-2026-11-27-37 item 2 asks.
2. **N-43 to N-46** are the gate's words, not the human's or the build's. They apply as that report writes them, with no re-gate: N-43 restates Amendment 17 item 1's bullet on the shell files; N-44 replaces the first bullet of item 5's step 5; N-45 adds two places to item 8's list; N-46 adds a sentence to item 5 after K-C42's row. N-44's two cites, as the gate asked, are `kernel/src/skp.rs:1123 @ 45ef4cc302533fb1850a8a5d0e4fde0ca877caa6 sha256:619a7471b2b09ce29187a5b73ae3006665454a747843b74fe65bac03e7d3ae21` and `protocol/skp/src/v0/error.rs:126-132 @ 45ef4cc302533fb1850a8a5d0e4fde0ca877caa6 sha256:e9847a4cdbce3f2d6934ca10a25cea8f8c71d334e61badb9991e196b792b99ed`.
3. **N-47** stays open, a must-fix before the merge: one appended row recording that 5ce0525a and f7770e1a are reachable from main, or each span of Amendment 18 item 3 pinned again at a main commit by script.
4. **The base** (N-42; ADV-2026-11-27-43 item 1) is 97e2156d571bfa3b6cbe216eeb4f4b884ac9c58b, one commit on f533fadc giving the two literals in page.rs's tests the field. The worker's report is `state/consults/gates/2026-11-27-b2-piece-1c-step-3-recovery-offer-base-correction-97e2156d-worker-report.md`. The reviewer's narrow read passed, filed at `state/consults/gates/2026-11-27-b2-piece-1c-step-3-recovery-offer-base-correction-97e2156d-narrow-read-reviewer.md` (sha256 da198bd593357e6d092791a66ea921568bbf9079242dd3b15a2b381aacb355e9). CI at 97e2156d is green on every workflow it ran, push and pull_request, as that report lists. Part 1's count starts from 97e2156d, outside it.
5. **ADV-2026-11-27-46** is filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-46-a-discard-leaves-one-session-log-line-written-by-the-binding-a-refused-recover-or-discard-leaves-a-line-amendment-1-stands-for-now.md`. It answers N-48 and N-49.
   - Items 2 to 4 are class 9 on that ruling, in Part 1, before its code: the binding's `recovery-discarded` line on a discard that removed a record, and the `recover-refused` and `discard-refused` lines from where the shell calls the command. The lines count in Part 1, and the whole stays inside 6,000.
   - Each line's test and mutation is named in Amendment 20, before Part 1's code, as item 4 of that ruling asks. No further form-gate attempt is made (item 5). Part 1's build gates read the lines, and the reviewer's report says where each is written.
   - N-49: ADR-037's Amendment 1 stands as ADV-2026-11-27-41 has it (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-41-adr-037-amendment-1-accepted-in-the-architects-words-with-two-changes-the-catalog-miss-needs-no-test-row-place-b-accepted-beforehand.md`). The gate's three additions are ruled under a new id, and Part 1's code does not wait for that ruling (item 6).
6. **Before Part 1's code:** Amendment 20; and room on D: with a margin named in the record (ADV-2026-11-27-40, `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-40-the-recovery-bases-suites-read-from-ci-on-a-draft-pull-request-no-target-of-an-open-piece-removed-for-them-part-1-waits-for-room-on-d.md`).

Read the last amendment first.

Nothing above is edited.

## Amendment 20 — 2026-11-28 — class 9 on ADV-2026-11-27-46 items 2 to 4: the three session-log lines, their tests and mutations

*Lead-data drafted this before any code of Part 1. It was written after these had been seen: the form gate, attempt 8, PASS WITH NOTES (Amendment 19 item 1), and the ruling ADV-2026-11-27-46. No test outcome of this piece exists. Rulings are cited by id and item. Branch lines are cited at the base 97e2156d (Amendment 19 item 4). The drafter has no hashing tool, so the custodian pins each cited span at filing. No further form-gate attempt is asked (ADV-2026-11-27-46 item 5). Part 1's build gates read these rows, and the reviewer's report says where each line is written.*

1. **Authority and scope.**
   - ADV-2026-11-27-46 item 2 asks for the binding's discard line, item 3 for the two refusal lines, and item 4 for a test and a mutation for each, counted in Part 1.
   - No kernel file, wire item, capability entry or dependency changes. No file is added to Part 1.
   - Files: `frontends/shell/src-tauri/src/commands.rs`, `frontends/shell/src-tauri/src/lib.rs`, the tests of `frontends/shell/src-tauri/src/page.rs`, `frontends/shell/src/project/RecoveryOffer.tsx` and `frontends/shell/src/project/RecoveryOffer.test.tsx`. All are in Part 1 already (§2.11; Amendment 10 item 2; Amendment 17 items 2 and 3, with N-43).
   - **Not touched:**
     - `frontends/shell/src-tauri/src/state.rs`;
     - `frontends/shell/src/project/openProject.ts` and `frontends/shell/src/admission/admitDataset.ts`;
     - `admission/AdmissionPanel.tsx` (I8);
     - every existing test, K-4 among them.
   - Amendment 17 item 1's "Not touched" list names `discard_recoverable`. It is read as that amendment's own scope; this amendment adds item 2's line to that handler.

2. **The discard's line, written by the binding** (ADV-2026-11-27-46 item 2).
   - **How B's line reaches the session log.**
     - B's page-end line is written by `run_end` through its `log` closure (`frontends/shell/src-tauri/src/page.rs`, lines 508-513 at 97e2156d).
     - `lib.rs` builds that closure: `try_state::<SessionLog>()`, then `SessionLog::append` (`frontends/shell/src-tauri/src/lib.rs`, lines 224-228 at 97e2156d).
     - `SessionLog` is always managed (`lib.rs`, line 529 at 97e2156d; without it the app refuses to start, lines 393-398).
   - **Why the write is not in `commands.rs`.** K-4 (`frontends/shell/src-tauri/src/commands.rs`, lines 879-918 at 97e2156d) fails on any product line of `commands.rs` that contains `.append(`. Its doc puts the host's own lines in `lib.rs` and `pool_poll.rs`, outside its reach by design (lines 868-870). So the write is placed in `lib.rs`, next to the write behind B's line.
   - **`lib.rs`** gains `pub(crate) fn write_host_line(app: &tauri::AppHandle, level: &str, message: &str)`. Its body is the page-end closure's two calls:
     - `if let Some(session_log) = app.try_state::<SessionLog>() {`
     - `session_log.append(level, message);`
     - `}`
   - **`commands.rs`** gains two functions.
     - `pub(crate) fn discard_and_log(recorder: &StepRecorder, request: <Part 1's discard request type>, log: &dyn Fn(&str, &str))`. It returns the recorder entry point's own result unchanged. Its body, line for line:
       - `let kind = discarded_kind(&request.record);` (the record member read as `&str`; an accessor is added only if the member's type needs one);
       - `let reply = recorder.discard_recoverable(request);` (the recorder's entry point of §2.3, by its built name);
       - `if reply.is_ok() {`
       - `log("info", &format!("recovery-discarded kind={kind}"));`
       - `}`
       - `reply`
     - `fn discarded_kind(record: &str) -> &'static str`. Its body:
       - `if record.starts_with("unsaved-") {`
       - `"unsaved"`
       - `} else {`
       - `"project"`
       - `}`
   - **The command.**
     - Part 1's `#[tauri::command] discard_recoverable` takes `app: tauri::AppHandle`.
     - It refuses a missing recorder before any call, as `record_step` does (`commands.rs`, lines 195-199 at 97e2156d).
     - On `spawn_blocking` it runs `discard_and_log`, with a closure that calls `crate::write_host_line(&app, level, message)`.
     - It makes no `Pages` call (§8 item 16).
   - **The line.**
     - The message is `recovery-discarded kind=unsaved` or `recovery-discarded kind=project`, at level `info`, as the page-end line's level is (`page.rs`, line 509 at 97e2156d). `SessionLog::append` writes it after its millisecond stamp.
     - It carries no record name, no path and no project identity.
     - It is written only on the kernel's `Ok`, which comes after the removals of the form's step 4 (Amendment 4 item 5's text for `discard_recoverable`). A refused discard writes none.
   - **Doc comment.** The module's doc in `commands.rs` (lines 16-20 at 97e2156d, which Amendment 17 item 2 already edits) gains a clause: `discard_recoverable` also writes the binding's `recovery-discarded` line through `write_host_line`, in `lib.rs`.

3. **The refusal lines, from where the shell calls each command** (ADV-2026-11-27-46 item 3). Both are in `RecoveryOffer.tsx` (§2.7). Each catch has, in order, the three lines of `admitProject` (`frontends/shell/src/project/openProject.ts`, lines 80-82 at 97e2156d), with its own level.
   - **`export async function admitRecovered(record, cancelKey, dataset)`.**
     - It is Recover's `admit`, run through `runAdmitPath`, as `admitProject` is (`frontends/shell/src/admission/AdmissionPanel.tsx`, line 487 at 97e2156d).
     - Its catch:
       - `if (!(e instanceof SkpCallError)) throw e;`
       - `const refusal = shownRefusal(formatRefusal(e.skpError));`
       - ``logSessionEvent("recover-refused", `${refusal.code}: ${refusal.message}`);``
     - It then returns the refused outcome.
   - **`export async function discardEntry(record)`.**
     - The Discard click calls it.
     - Its try calls the discard wrapper and returns `null`.
     - Its catch is the same three lines with ``logSessionEvent("discard-refused", `${refusal.code}: ${refusal.message}`);``, and it returns the refusal.
   - **What the lines carry.** Each carries the code and the bounded message, as `reopen-refused` does. A recover or a discard that succeeds writes no line of this kind.

4. **Tests**, added after T-4's row in §4.
   - **Red at the base:** the functions do not exist at 97e2156d, so T-6 and T-7 do not build, and S-9 and S-10 fail at their import.
   - **Known pass cases:** none.
   - Each mutation is applied, run, recorded by name with its commit, and reverted, at Part 1's head.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| T-6 | `a_discard_that_removed_a_record_writes_one_session_log_line_naming_only_its_kind` (`page.rs`'s `mod tests`). On the rig with its `recorder` (Amendment 17 item 3), a crashed `unsaved-` record is made as Amendment 17 item 3's common part makes it. Its name is the one `unsaved-` entry of the rig's sessions folder. `crate::commands::discard_and_log` is called with `&*rig.recording_log()` (`page.rs`, lines 757-765 at 97e2156d). It asserts: the reply is `Ok` and the folder is gone; `rig.seen.lines()` is exactly `["info recovery-discarded kind=unsaved"]`; that line contains neither the record name, nor its 32-hex part, nor the sessions folder's path; a second discard of the name is `Err`, and the lines are still one | in `discard_and_log`, Old `if reply.is_ok() {`, New `if reply.is_err() {` | T-6, at its line-equality assertion |
| T-7 | `the_discarded_kind_is_unsaved_for_an_unsaved_name_and_project_for_any_other` (`commands.rs`'s `mod tests`). `super::discarded_kind` of `unsaved-` followed by 32 `0` is `unsaved`; of 32 `0` it is `project` | in `discarded_kind`, Old `if record.starts_with("unsaved-") {`, New `if !record.starts_with("unsaved-") {` | T-7, at its first assertion; T-6 |
| S-9 | `a_refused_recover_logs_one_line_with_its_code_and_bounded_message_and_one_that_succeeds_logs_none` (`RecoveryOffer.test.tsx`). `../skp/client` and `../diagnostics/log` are mocked as `frontends/shell/src/project/openProject.test.ts` mocks them (lines 20-42 at 97e2156d); `formatRefusal` and `shownRefusal` are real. The recover wrapper throws `skp.recoverable_record_locked` with a message holding U+202E: the outcome is `refused`, and the logs are `[{level: "recover-refused", message: "skp.recoverable_record_locked: " + shownText(message)}]`. Then, reset, the wrapper resolves an `opened` reply and describe resolves: the outcome is not `refused`, and the logs are `[]` | Old ``logSessionEvent("recover-refused", `${refusal.code}: ${refusal.message}`);``, New ``logSessionEvent("recover-refused", `${e.skpError.code}: ${e.skpError.message}`);`` | S-9, at its logs equality |
| S-10 | `a_refused_discard_logs_one_line_with_its_code_and_message_and_one_that_succeeds_logs_none` (`RecoveryOffer.test.tsx`, the same mocks). The discard wrapper throws `skp.recoverable_record_unknown` with message `m`: the refusal is returned, and the logs are `[{level: "discard-refused", message: "skp.recoverable_record_unknown: m"}]`. Then, reset, the wrapper resolves `{}`: `null` is returned, and the logs are `[]` | Old ``logSessionEvent("discard-refused", `${refusal.code}: ${refusal.message}`);``, New: the line removed | S-10, at its logs equality |

   - Each Old text stands once in its file, in the function named. Leading whitespace is not part of an Old text.
   - No test row asserts the `write_host_line` link to the real file. B's page-end closure has no such row either (`page.rs`'s tests capture through `recording_log`).
   - E-RECOVER gains no step.

5. **The budget** (ADV-2026-11-27-46 item 4; ADV-2026-11-27-38 item 2). These are the groups of Amendment 17 item 6, at place (a).

| Group | Part 1 (Amendment 17) | Part 1 now | Together now |
|---|---|---|---|
| src-tauri (`commands.rs` about 42 with T-7, `lib.rs` about 9, `page.rs` tests about 38) | 340 | 430 | 430 |
| shell product (`RecoveryOffer.tsx`) | 500 | 520 | 520 |
| shell tests (`RecoveryOffer.test.tsx`) | 500 | 540 | 540 |
| **Total** | **≤ 5,025, ≤ 47 files** | **≤ 5,175, ≤ 47 files** | **≤ 6,035; 50 files in the union** |

   - The whole passes 6,000 by about 35 lines. By ADV-2026-11-27-46 item 4 this goes to the advisor before Part 1's code. Nothing is shrunk here.
   - No file is added.

6. **Additions to the form's sections** (read with the sections named):
   - **§1, May claim:** a discard that removed a record leaves one session-log line naming only its kind (T-6, T-7); a refused recover or discard leaves one line with its code and bounded message, and a successful one leaves none (S-9, S-10).
   - **§2.9, Seams:** the managed `SessionLog` → `write_host_line` → `discard_and_log` → `discard_recoverable`; `logSessionEvent` → `admitRecovered` and `discardEntry`.
   - **§5, Declared unchanged:** K-4 and its text; `state.rs`; `openProject.ts`; `admitDataset.ts`.
   - **§5, Invalidators:** **I12**, a stop: the discard line needs an edit of K-4 or of `state.rs`, a write through `append_redacted`, or a call of `append` in `commands.rs`'s product lines. This goes to the advisor (ADV-2026-11-27-46 item 2).
   - **§8, item 18:** a `recovery-discarded` line that carries a record name, a path or a project identity, or that is written on a refused discard; or a `recover-refused` or `discard-refused` line written on a success.
   - **Amendment 10 item 2:**
     - Tests gain T-6, T-7, S-9 and S-10.
     - Callers: `discard_recoverable`'s chain gains `discard_and_log` and `write_host_line`, each with its product caller in Part 1.
   - **§2.12, after D23:** | D24 | rule | (none) | the binding's `recovery-discarded` line, and the `recover-refused` and `discard-refused` lines from `RecoveryOffer.tsx` (items 2 and 3); T-6, T-7, S-9 and S-10 | ADV-2026-11-27-46 items 2 to 4 |

7. **Shared paths** (§2.11's table, as N-7 revises it; Amendment 17 item 7), named and not ruled:
   - `commands.rs` (PR 356);
   - `page.rs` (the reload piece).
   - `lib.rs`, `RecoveryOffer.tsx` and `RecoveryOffer.test.tsx` are not named in that list.

8. **Named, not changed:**
   - **(a)** `admitRecovered`'s catch also covers the `describe` that follows an `opened` reply, as `admitProject`'s does. So a refused `describe` after a recover writes `recover-refused` with that refusal's code.
   - **(b)** An `engine.cancelled` refusal (at the gate, or at a page end) writes `recover-refused`, as `reopen-refused` is written for one.
   - **(c)** The two refusal lines carry the kernel's message, bounded. Whether the four new codes' messages name the record is §2.4's and the build's, and is not ruled here.
   - **(d)** The `info` level of the discard line is the drafter's, after the page-end line.

9. **For the custodian:**
   - (i) The whole at about 6,035 lines (item 5), which goes to the advisor before code.
   - (ii) Whether the writer in `lib.rs`, which K-4 makes necessary, is "as the page-end line of B does" in ADV-2026-11-27-46 item 2. If it is not, that item sends the case to the advisor before code.

Read the last amendment first.

Nothing above is edited.

## Amendment 21 — 2026-11-28 — the custodian's: ADV-2026-11-28-01 carried (the figures, the writer by literals, `recover-describe-refused` with lead-data's row) and ADV-2026-11-28-02 filed

*References only. Nothing above is edited.*

1. **The rulings.** ADV-2026-11-28-01 is filed at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-01-the-whole-at-most-6060-lines-the-discard-line-in-lib-rs-by-literals-only-a-refusal-after-opened-is-recover-describe-refused.md` and ADV-2026-11-28-02 at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-02-adr-037-amendment-1s-text-with-the-recovery-gates-three-additions-ruled-in-place-of-the-fence-of-adv-2026-11-27-41-item-1.md`. Amendment 20 above is the fenced text of lead-data's draft at `state/drafts/2026-11-28-b2-piece-1c-step-3-recovery-offer-amendment-20-lead-data-draft.md`, appended byte for byte with its date filled, as ADV-2026-11-28-01 item 5 asks. Its words are lead-data's, not the human's or the advisor's. Where this amendment summarises a ruling, the ruling's bytes govern.
2. **The figures** (ADV-2026-11-28-01 item 1; class 9, declared before the code): Part 1 at most 5,200 lines, the whole at most 6,060, Part 2 at most 860; files at most 47 in Part 1 and 50 in the union. They replace ADV-2026-11-27-38 item 2's figure and the last sentence of ADV-2026-11-27-46 item 4. Where this form or the gate's N-45 row gives 6,000 for the merge check's count, the figure is 6,060. The added room is for the lines of ADV-2026-11-27-46 items 2 to 4 and ADV-2026-11-28-01 item 4 only.
3. **The writer** (ADV-2026-11-28-01 item 2): Amendment 20's `write_host_line`, `discard_and_log`, `discarded_kind` and T-7 are read as that item rules them. In summary: the writer stays in `lib.rs`; its two parameters are `&'static str`, and `discard_and_log`'s `log` parameter is `&dyn Fn(&'static str, &'static str)`; `discarded_kind` becomes `discarded_line(record: &str) -> &'static str`, giving one of the two literal lines that item names, and no `format!` builds the line; T-7 calls `discarded_line`; `write_host_line`'s doc comment, in the worker's words, says what may reach it. I12 and §8 item 18 each gain that item's case of a text that is not a literal of the crate, a stop to the advisor. Both gates of Part 1 say, with the posture check, whether any text of the page can reach the session log through the new writer. If the `'static` types cannot be built as ruled, that goes to the advisor before any other way is taken.
4. **Amendment 20's item 8:** (b), (c) and (d) stand, and the `info` level is accepted (ADV-2026-11-28-01 item 3). Its (a) is replaced by item 5 here.
5. **`recover-describe-refused`** (ADV-2026-11-28-01 item 4; class 9 in Part 1): `admitRecovered` writes `recover-refused` only for a refusal of the recover call itself, and `recover-describe-refused`, with the code and the bounded message in the same form, for a refusal after an `opened` reply. The code is as lead-data's draft at `state/drafts/2026-11-28-b2-piece-1c-step-3-recovery-offer-s9-third-case-lead-data-draft.md` words it in its section 2, with its doc comment's sentence. S-9's row is that draft's section 1 row, in place of Amendment 20's: the test's new name, its three cases, M-S9 as drafted and M-S9-D. By that draft's section 3, Part 1 is at most 5,193 and the whole at most 6,053 before item 3's changes, which it does not count; the custodian's count before code shows them against item 2's figures.
6. **For the gates** (ADV-2026-11-28-01 item 4, its last bullets): Part 1's architect gate says whether, after a refusal after an `opened` reply, the page closes the open, so that by ADR-037's Amendment 1 the record stays with this run and a normal end clears it. Part 2's gates say what the user is told then. If the changes the user asked to recover are cleared at the app's normal end with no word to the user, that goes to the advisor before Part 2's words are committed.
7. **ADR-037's Amendment 1** (ADV-2026-11-28-02): its text is that ruling's fence, in place of ADV-2026-11-27-41 item 1's, appended after the ADR's last line in the part of this piece that lands `recover_session`'s handler. ADV-2026-11-27-41 items 2 to 8 stand, read with that text. The ruling's item 3, a listing that comes before an earlier page's recover has locked its record, is for the gates of both parts. Part 1's code does not wait for this filing.
8. **No further form gate** (ADV-2026-11-28-01 item 5; ADV-2026-11-27-46 item 5). **Next:** Part 1's code, which waits only for room on D: (ADV-2026-11-27-40 item 4), with the margin named in the record before the build.

Read the last amendment first.

Nothing above is edited.

## Amendment 22 — 2026-11-28 — the custodian's: Part 1's first phase (wire and kernel) at 96c3821a, the kernel product ceiling passed (class 8, recorded after the code), and K-C1's and K-C4's mutations for Part 1's gates

*References only. Nothing above is edited.*

1. **The report.** The first phase's worker report is filed at `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-first-phase-wire-and-kernel-worker-report.md` (its hand-back's sha256 e3be69d0da2404f33fbc205627f1b6e02c86018c22a3fe357640ed76bf0c4f40). The phase is at 96c3821aad29e08e45d9e9d3905704ea0aca6201 on `cut/b2-piece-1c-step-3-recovery-offer`, 9 commits over the base 97e2156d; `git diff --shortstat 97e2156d...96c3821a` gives: 27 files changed, 3136 insertions(+), 159 deletions(-). By the report, both crates' suites gave 635 passed, 0 failed and 49 ignored at cc4352834ba7725e7cb6d0b576cb6c799a35a43c, the kernel's code commit, and `cargo fmt --check` passed. The second phase (src-tauri, the shell, the e2e suite written and not run, and ADR-037's Amendment 1) has not started.
2. **Class 8, recorded after the code that passes it.** By `git diff --numstat 97e2156d...96c3821a`, insertions plus deletions, the custodian's run, the kernel product group (`kernel/src/lib.rs`, `kernel/src/project/store.rs`, `kernel/src/recovery.rs` with its unit tests, `kernel/src/session_history.rs`) is 1405 lines, against its Part 1 ceiling of 1,040 (Amendment 17 item 6): over by 365. Amendment 10 item 6 makes passing a ceiling class 8, recorded before the code that passes it. The code that passes it is cc4352834ba7725e7cb6d0b576cb6c799a35a43c, and this record comes after it: a departure from that item. The worker's brief left an overrun to the custodian to record, and the worker reported it at its end. Part 1's count is 3295 lines over 27 files, against at most 5,200 lines and 47 files (Amendment 21 item 2), so the part's figure is not passed and ADV-2026-11-23-38 item 1's last bullet does not apply. §7 is not edited. By the report, the first phase's other groups are within their Part 1 ceilings. The second phase's brief allows no kernel product line; a need for one stops it.
3. **K-C1 and K-C4.** By the report, each row's mutation as worded did not fail its named test at cc435283. K-C1's (list this run's records) failed no test. K-C4's (listed at start) failed only `unsaved_records_are_listed_beside_more_than_64_project_records`. The worker then ran a second mutation for each, with two edits (K-C1b, K-C4b), which failed the named tests, and reports the two rows by them. A preregistered mutation changed after its result is a post-result change, and it is not applied here. Part 1's architect build gate reads the report's account (a second guard on each path) and says, for each row, whether its mutation stands as worded, is replaced by the two-edit mutation in an amendment, or goes to the advisor.
4. **The other departures, for Part 1's gates.** The first red run held two cargo commands in one hold. Three of this piece's own tests (K-C3, K-C18, K-C19) were changed at b5161d1b, before the kernel's code commit, to end the run before a held history is read; K-C3's cut check now reads the kept bytes and requires one whole line after them. `kernel/src/session_history.rs` gains `pub(crate)` widenings for `recovery.rs`. `StepRecorder`'s three new `pub` methods have no product caller until the second phase.
5. **Next.** The second phase is dispatched when D: has room for its target's growth and the 8,000 MB margin named in the ledger before the first phase. The reload keys' Part A has built on D: since 2026-11-28T04:11:16Z. If D: is short at the second phase's turn, the advisor is told which targets stand and which runs are queued for each (ADV-2026-11-27-40 item 4). Part 1's build gates read the second phase's head.

Read the last amendment first.

Nothing above is edited.

## Amendment 23 — 2026-11-28 — the custodian's: ADV-2026-11-28-10 carried: the shell's run red at 96c3821a (a finding), the second phase's correction, and push runs read before Part 1's gates

*References only. Nothing above is edited.*

1. **The ruling** is filed at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-10-a-piece-with-no-pull-request-has-its-ci-read-from-the-push-runs-the-recovery-offers-shell-run-at-96c3821a.md`.
2. **A finding** (the human's rule of 2026-11-22, item 1; ADV-2026-11-28-10 item 2). At 96c3821a Product CI (shell) is red on the push (run 46105327277) and on PR 370 (run 46105330919), at the frontend's tests. Five assertions on the version literal fail, `skp/0.18` against `skp/0.17`, in `frontends/shell/src/skp/__tests__/fixtures.test.ts` and `frontends/shell/src/App.colour.test.tsx`. The steps after that one did not run. Amendment 22 and the first phase's report do not name it. The first phase's brief is not kept as a file, so it cannot be shown that the brief foresaw it, and it is recorded as a finding. Its cause is the state between the two phases: the first phase moved the wire to `skp/0.18`, and the shell's literal is the second phase's.
3. **The second phase's correction.** The form allows existing tests to be edited for the version literal (§4's line on edited existing tests). The running second-phase worker was told by a message after 2026-11-28T05:09:23Z: the shell's literal and those tests' expected values move to agree with the wire, and nothing else in those files changes; each changed line is reported with its commit; Rust fmt, red at its first commit 3533b972 (run 46112143012), is corrected before its head; and it reports the push runs at its head.
4. **Part 1's build gates** are dispatched on a head whose push runs are green (ADV-2026-11-28-10 item 1). A red run at that head is named in the record with its id and its failing step. A commit red on purpose, such as 3533b972 with its tests before their code, is evidence.

Read the last amendment first.

Nothing above is edited.

## Amendment 24 — 2026-11-28 — the custodian's: Part 1's second phase at ffef5945, its runs green, its counts under the figures, and the shape of Part 1's build gates asked of the advisor

*References only. Nothing above is edited.*

1. **The report** is filed at `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-second-phase-shell-and-src-tauri-worker-report.md` (its hand-back's sha256 dda6920617b22a210ab293d3a59bbae346d96697cd89896867542721c70ae035). The second phase is at ffef5945852de68bdaa9c8d90d725566823451b1 on `cut/b2-piece-1c-step-3-recovery-offer`, three commits over 96c3821a: 3533b972 (the tests red), b5aa2b47 (the code, with ADR-037's Amendment 1) and ffef5945 (E-RECOVER, written and not run). By the report, no stop was reached, no kernel line was written, each mutation failed its named test (its section 3), and the suites passed at ffef5945 (its section 8). The worker's account is the worker's.
2. **The counts**, by the custodian's run of `git diff --numstat 96c3821a ffef5945`, insertions plus deletions: 1589 lines over 19 files, none of them a Cargo manifest or lock, `package-lock.json`, KNOWN-LIMITATIONS or MANUAL-WALKTHROUGH. src-tauri 428; the shell's product 388 over 6 files; its tests 452 over 7 files; e2e 298; ADR-037 23. Amendment 20 item 5's table gives src-tauri 430, the shell's product 520 and its tests 540; the report reads 528 and 550 for the last two from Amendment 21. Under either reading no group is passed, and the gates say which figures bind. Part 1, by `git diff --numstat 97e2156d...ffef5945`: 4884 lines over 46 files, against 5,200 and 47 (Amendment 21 item 2). Amendment 22 item 2's class 8 stands as recorded.
3. **The runs at ffef5945** (ADV-2026-11-28-10 item 1). Push: Ported notices 46114138145 and Product CI (shell) 46114138237, success. PR 370's seven runs at the head, success: DCO sign-off 46114141698, Ported notices 46114141740, Exposure scan 46114141736, Rust fmt 46114141709, Governance CI 46114141719, Product CI (shell) 46114141716, Product CI (Rust workspace) 46114141701. At 3533b972, red on purpose, Product CI (shell) 46112143038 and Product CI (Rust workspace) 46112146654 failed, and Rust fmt failed (46112143012, push), which Amendment 23 item 3 named; Rust fmt is green at b5aa2b47 (46113973581, push). At b5aa2b47, Product CI (shell) 46113973575 was cancelled, by the push of ffef5945.
4. **Departures and notes for the gates.** By the report: the brief's group figures differed from Amendments 20 and 21, and the worker took the later amendment's; the brief was the custodian's. The offer's listing at mount drops every error, so a failed list shows no offer. A project's Recover calls `admitRecovered` without the page gate, and a null dataset's runs through `runAdmitPath`. E-RECOVER has no npm script. A vitest run before the shell's build failed 5 notice tests (`duckdbAmalgamation`, `noticeByteIdentity`) on a notice not yet generated; they pass in `npm run verify` at ffef5945. That run is recorded in the ledger as a finding; the report names no revision or assertion for it.
5. **Next.** Part 1's build gates are not yet dispatched. The form names no read part and run part for them, and E-RECOVER has no place in the port order. The advisor was asked at 2026-11-28T06:35:37Z (date -u) whether the two gates run in two parts, as the C1 and reload-keys gates did, or whole at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 25 — 2026-11-28 — the custodian's: ADV-2026-11-28-12 carried: Part 1's build gates in two parts, the runs at the port last, three questions to the read parts

*References only. Nothing above is edited. Where this amendment summarises the ruling, its bytes govern.*

1. **The ruling** is filed at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-12-the-recovery-offers-part-1-build-gates-in-two-parts-its-port-runs-last-three-questions-to-the-read-parts.md`.
2. **Two parts** (its item 1). Part 1's architect and reviewer build gates each run in a read part and a run part. The read parts go out on ffef5945. §9's suites and Amendment 10 item 5's "every suite of §9 is green" change in time only, and for the e2e suites alone; every other suite is green at ffef5945 (Amendment 24 item 3). No verdict and no gate-log row before the run part. A read part's finding is corrected before the series. Part 2's two build gates take the same shape.
3. **The reviewer's runs** (its item 1; ADV-2026-11-28-11 items 1 and 3): the cargo and vitest suites and the mutations run in `recov-target`, each in a hold, each after its own read of C:. While C: is under its floor, the read part does what is a read, and it has not ended until the runs are made.
4. **The place at the port: last** (its item 2), after the reload keys' E-1 and the log folder's E-1, not waiting for the log folder's if it is not ready. The series runs at the piece's newest pushed head when its place comes; one series at Part 2's head serves both parts' run parts if Part 2 stands by then (its item 3).
5. **Part 2's build** (its item 4) does not wait for Part 1's gates, and no second target is made for this piece while D: is short.
6. **The read parts' questions** are its item 5 (a) to (c), added to those already put (that item's list, and K-C1 and K-C4 of Amendment 22 item 3). Each answer goes to the advisor before the part's words are committed. Its item 6 is noted for the merge check.

Read the last amendment first.

Nothing above is edited.

## Amendment 26 — 2026-11-28 — the custodian's: Part 1's architect read part filed; its findings held for the reviewer's read part; what goes to the advisor

*References only. Nothing above is edited. Where this amendment summarises the report, its bytes govern.*

1. **The architect's read part** at ffef5945 is filed at `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-read-part.md` (its hand-back's sha256 7c7b182601be2f7009c0a2f08604d8289a23af0219f493e8f880dd61986e74e6). It gives no verdict. By it: no file is outside §2.11's Scope as amended; the wire, the classes and the page lifecycle are met; ADR-037's Amendment 1 is one hunk after the ADR's last line, and its hash against the fence is the reviewer's check; no page text can reach the session log through the new writer.
2. **Its findings:** C-1 changes code (the guard's disarm order, against Amendment 17 item 5). C-2 and D-1 to D-4 are words, in SKP-V0.md, recovery.rs, page.rs, commands.rs and RecoveryOffer.tsx. D-5 is two message strings under P6, with no words proposed. D-6 is a rename of three identifiers under §8 item 4, with no change in behaviour. All are held until the reviewer's read part; where its words for a place differ, both go to the advisor first (ADV-2026-11-27-10 item 2).
3. **K-C1 and K-C4** (Amendment 22 item 3): its report reads that each is replaced by its two-edit form in a post-result amendment. That amendment waits for the reviewer's runs of both forms.
4. **For the advisor** (ADV-2026-11-28-12 item 5): its answer to (a), with the design question it raises; D-5's strings; and a clause in ruled text at SKP-V0's §10.3, reported with no words. Item 5 (b) and (c) are the reviewer's.
5. **The group figures** (Amendment 24 item 2): by its reading Amendment 21's bind, and every count is under both tables. The reviewer reads them too.
6. **The reviewer's read part** went out at 2026-11-28T07:31:58Z (date -u) on ffef5945, reading main at 8cc4fdd8; its runs are in `recov-target`, each in a hold after its own read of C:.

Read the last amendment first.

Nothing above is edited.

## Amendment 27 — 2026-11-28 — the custodian's: ADV-2026-11-28-15 carried: a failed listing logged and an unreadable store refused (class 9, its rows to come by amendment before their code); four message strings; one byte in SKP-V0 §10.3

*References only. Nothing above is edited. Where this amendment summarises the ruling, its bytes govern; its fenced texts are taken from its file alone.*

1. **The ruling** is filed at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-15-the-recovery-offers-part-1-a-failed-listing-logged-and-an-unreadable-store-refused-four-message-strings-one-byte-in-skp-v0-10-3.md`, in answer to the custodian's message sent at 2026-11-28T07:55:56Z (date -u).
2. **Class 9** (its item 1): the shell's log line for a typed refusal of the listing, and the kernel's refusal of a store folder that is there and cannot be read. Its kernel row, its shell row, their mutations and SKP-V0's sentences are drafted by lead-data and recorded by a later amendment of this form before any of their code, read together with the architect's D-3 and D-4. Each new test is committed red before its code (§4). The kernel group's further lines are class 8, recorded in that amendment before the code; the whole stays inside 5,200 lines and 47 files. Lead-data's draft waits for a place (the cap of two Opus agents).
3. **The reviewer's answer to item 5 (a):** where it names a refusal or a case its item 1 does not, or gives another view, it goes to the advisor before the correction is dispatched.
4. **The strings** (its item 2): four message texts and one rule text, each under P6 and each the advisor's, in its five fences. A test that holds an old text changes with it. The reviewer's run part checks each against the code as corrected, clause by clause.
5. **SKP-V0 §10.3** (its item 3): one byte, the semicolon before "Outside" becomes a full stop, by its Old and New.
6. **Taken with nothing ruled** (its item 4): the architect's answers on ADV-2026-11-28-01 item 4 and ADV-2026-11-28-02 items 3 and 4; the too-early listing is recorded in the source comment; ADR-037's fence stands. The group figures that bind are Amendment 21's. K-C1 and K-C4 are replaced by their two-edit forms in a post-result amendment, after the reviewer's runs of both forms.
7. **Held** (its item 5): C-1, C-2, D-1 to D-4 and D-6, for the reviewer's read part; one correction carries C-2, D-3 and D-4 with item 2's SKP-V0 sentences.

Read the last amendment first.

Nothing above is edited.

## Amendment 28 — 2026-11-28 — the custodian's: lead-data's class 9 draft filed (ADV-2026-11-28-15 item 1); one of its places is the architect's D-4, for the advisor

*References only. Nothing above is edited. Where this amendment summarises the draft, its bytes govern. The draft binds nothing until a later amendment carries it.*

1. **The draft** went out at 2026-11-28T08:19:41Z (date -u) and is filed at `state/drafts/2026-11-28-b2-piece-1c-step-3-recovery-offer-class-9-listing-refused-lead-data-draft.md` (its hand-back's sha256 7d5d24ae566cdee44a2ba505d8fbf8fc321bde2af9d13b3b7884aa76ae1256b6). It gives a kernel row, K-C43, with mutations M-K43 and M-K43-A; a shell row, S-11, with mutation M-S11; SKP-V0's sentences for §13.3, §13.4's reused list and §8's `skp/0.18` entry, and none for §10.4's row; a hypothesis, H4, that each of the kernel's three CI runners can make a folder unreadable to the test with no product seam, which K-C43's red run on each runner checks; and a stop, I13, for the advisor if it cannot.
2. **Its scope and count, by its estimate:** no file added; about 131 lines; Part 1 about 5,015 over 46 files, against 5,200 and 47; the kernel product group about 1,430 against 1,040, which is class 8 and is recorded in the class 9 amendment before the code. It names two groups near their figures (src-tauri and protocol); the custodian counts them before the correction is dispatched.
3. **One place, two texts:** its §13.4 sentence and the architect's D-4 fall on one line of SKP-V0. It gives both, and a third text that carries both, and rules nothing between them. They go to the advisor before any of them is committed (ADV-2026-11-27-10 item 2), with the reviewer's read part (Amendment 27 item 3).
4. **Next:** after the advisor's ruling, the draft's amendment text is appended as the class 9 amendment, with that ruling's text at §13.4, before any code of its rows. The correction carries it with the held findings (Amendment 27 item 7).

Read the last amendment first.

Nothing above is edited.

## Amendment 29 — 2026-11-28 — the custodian's: Part 1's reviewer read part filed; K-C1 and K-C4 read as their two-edit forms; what is taken, and what goes to the advisor

*References only. Nothing above is edited. Where this amendment summarises the report, its bytes govern.*

1. **The reviewer's read part** went out at 2026-11-28T07:31:58Z (date -u) and is filed at `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-read-part.md` (its hand-back's sha256 adee981de72c31a1bff2a07a6904743acf90a13ae26ad3922e6eeacaeb9b6a73). It gives no verdict. It read main at 8cc4fdd8, before ADV-2026-11-28-15 and Amendments 27 and 28. By it: at ffef5945 every row's mutation fails its named test except K-C1 and K-C4 as worded; the suites that start no app are green; ADR-037's Amendment 1 hashes equal to its fence, with a tampered control; every check of PR 370 passes; `verify-mutation` exits 1, for six src-tauri tests with no mutation note beside them and one parse artifact (its H).
2. **K-C1 and K-C4, the post-result amendment** (Amendment 27 item 6): by its runs at ffef5945, K-C1b fails K-C1, with K-C6, K-C27 and K-C37, and K-C4b fails K-C4, with K-C7 and K-C16; the single-edit forms fail neither. From here each row's mutation is read as its two-edit form, K-C1b and K-C4b, as the first-phase worker's report gives them (`state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-first-phase-wire-and-kernel-worker-report.md`), and its runs at ffef5945 are their observation of record. Its I is answered by this item.
3. **The count** (its check 2): 4,884 lines over 46 files at ffef5945, inside 5,200 and 47; the kernel product group's excess is Amendment 22 item 2's class 8. Before the correction is dispatched the custodian counts the groups with lead-data's rows and the correction's further lines, and any group past its figure is recorded as class 8 in the class 9 amendment, before the code.
4. **Its answer to ADV-2026-11-28-12 item 5** (Amendment 27 item 3): (a) gives the same two causes as ADV-2026-11-28-15 item 1, and its list of refusals names `JoinError`; under item 1 (i) a failure that is not a typed refusal stays as it is, and the correction's reviewer read checks how that one reaches the shell. (b) is its D. (c): the five notice tests fail on a bare run before a build, at both commits, from the environment and not the piece; nothing changes.
5. **Taken as the gates give them**, with no other gate's words for their places (AUTONOMY §31 (d)): the architect's C-1 (code), C-2, D-1 and D-2; its A (words at `lib.rs`), C (T-7's test renamed to the row's name, which ADV-2026-11-28-01 item 2 keeps) and H (a mutation note beside each of the six src-tauri tests). D-3 and D-4 wait for the class 9 amendment (Amendment 27 item 7). Its K is for the merge check. The correction's code lines get the reviewer's narrow read.
6. **For the advisor, before the correction is dispatched:** two gates' words for one place (ADV-2026-11-27-10 item 2): the rename in `recovery.rs` (its B, the architect's D-6), with different names; and its nit at SKP-V0 §10.3, written without ADV-2026-11-28-15 item 3. Also: its D (the new bare `Cancel`, P6 rule 7, no words); its J (`busy` stays set after a rejection that is not a typed refusal; a code change with no row); its F with G (a precondition fault of E-RECOVER reads as a failure: a change in the harness, or the run part's reading, with G's words following that choice); its M (the writer's `AppHandle` half: a check in the run part, or the gap recorded); and the §13.4 place of Amendment 28 item 3.
7. **Next:** the advisor's ruling; then the class 9 amendment, carrying lead-data's draft with that ruling's §13.4 text and the class 8 counts, before any code of its rows; then one correction; then the push runs at its head; then the run parts, with E-RECOVER last at the port (ADV-2026-11-28-12 item 2).

Read the last amendment first.

Nothing above is edited.

## Amendment 30 — 2026-11-28 — the custodian's: ADV-2026-11-28-17 carried (the architect's names for the rename; SKP-V0's §13.4 and §8 texts; R-S13; J recorded with a node; the harness stays; the Discard's line read in the series' session log)

*References only. Nothing above is edited. Where this amendment summarises the ruling, its bytes govern; its three fenced texts are taken from its file alone.*

1. **The ruling** is filed at `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-17-the-recovery-offers-part-1-the-architects-names-two-skp-v0-texts-r-s13-j-a-node-the-discard-line-in-the-log.md`, in answer to the custodian's message sent at 2026-11-28T09:35:48Z (date -u).
2. **The rename** (its item 1): the architect's D-6 names, at the eleven lines of `kernel/src/recovery.rs` it lists, the `expect` text among them. The worker then searches the piece's diff for `replay` in any case and reports each hit with what it is said of; a hit said of recovery is renamed too (§8 item 4). It gets the reviewer's narrow read.
3. **SKP-V0** (its item 2): §13.4's sentence and the bullet of §8's `skp/0.18` entry are the ruling's first and second fences, byte for byte, in place of lead-data's New and of D-4's New for §13.4. Lead-data's §13.3 bullet stands; D-4 stands for §15.4, and D-3 for its own place. §10.3 keeps Amendment 27 item 5's full stop.
4. **R-S13** (its item 3): the third fence, a constant in `RecoveryOffer.tsx` beside the labels for Recover and Discard; class 9 on ADV-2026-11-23-39 item 1, recorded in the class 9 amendment. `AdmissionPanel.tsx` is not edited.
5. **J** (its item 4): no code change. One source comment at the two places, in the worker's words, names the node and the ruling; the reviewer's narrow read checks it. The node (what the shell does with a failure that is not a typed refusal, for every panel; its first step says what each panel does today) is opened on main by the custodian before the correction, and the advisor grades it. J is closed for this piece, and is no reason for a FAIL at the run part.
6. **F and G** (its item 5): the harness stays. G's words are applied as the reviewer gives them (AUTONOMY §31 (d)). The tester's brief for E-RECOVER's series says that a run that stops on a missing fixture, on an app already listening or on a port not freed ran no step: it is void, recorded with its printed line and run again, and is not a finding.
7. **M** (its item 6): no harness code. The tester copies the session log of the series' Discard run. Both run parts check one `recovery-discarded kind=unsaved` line at `info` after the Discard and none before it, and quote it with its place in the log. An assertion inside the suite is named in the shared log folder's form as a follow-up, or as a node.
8. **Taken with nothing ruled** (its item 7): C-1, C-2, D-1, D-2, A, C and H; K-C1 and K-C4 in their two-edit forms (Amendment 29 item 2); H4 and I13 as drafted; the groups counted before the correction. Its item 8 is owed at Part 2's words.
9. **Next:** the J node on main; then the class 9 amendment, carrying lead-data's draft with this ruling's two SKP-V0 texts, R-S13 and the class 8 counts, before any code of its rows; then one correction carrying Amendment 27 item 7, Amendment 29 item 5 and items 2 to 6 here; then the push runs at its head; then the run parts, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 31 — 2026-11-28 — class 9 under ADV-2026-11-28-15 item 1: a refused listing logged by the shell, an unreadable session store refused by the kernel

*Post-result for the piece: lead-data drafted this after Part 1's runs at ffef5945 (Amendment 24 item 3) and the architect's read part (Amendment 26) had been seen. No outcome of the two rows below exists, and none of their code. Rulings are cited by id and item. Branch lines are cited at ffef5945. Texts marked verbatim are byte-copied from the file named; everything else is lead-data's. The drafter has no hashing tool, so the custodian pins each cited span at filing.*

1. **Authority and scope.**
   - ADV-2026-11-28-15 item 1 (i) and (ii): class 9 on ADV-2026-11-27-46 items 2 to 4 and on §2.3 and §2.4. Amendment 27 item 2.
   - Files, all already in Part 1 (§2.11; Amendment 10 item 2): `kernel/src/recovery.rs`, `kernel/tests/recovery.rs`, `protocol/skp/SKP-V0.md`, `frontends/shell/src/project/RecoveryOffer.tsx` and `frontends/shell/src/project/RecoveryOffer.test.tsx`. No file is added.
   - No new code, wire member, capability entry, dependency, manifest or lockfile change. `protocol/skp/src/v0/error.rs` is not edited. The refusal is built by `SkpError::protocol_with_fields` (`protocol/skp/src/v0/error.rs`, lines 35-48 at ffef5945), as `cut` builds its own.
   - **Not touched:**
     - `hex_folders`'s results, the dedupe, `MAX_RECOVERABLE_RECORDS`, `MAX_DEDUPE_RECORDS`, `more` and the at-open arm of `list_recoverable`;
     - `frontends/shell/src-tauri/**` and `frontends/shell/src/App.tsx`;
     - every existing test, K-C27 among them.

2. **The kernel row** (ADV-2026-11-28-15 item 1 (ii)).
   - **At ffef5945:**
     - `list_recoverable`'s start arm calls `walk` (`kernel/src/recovery.rs`, line 536 at ffef5945).
     - `walk` reads `folder_names(root).unwrap_or_default()` (line 358).
     - `folder_names` gives `None` for every `read_dir` error but `NotFound` (lines 338-348; the arm is line 342).
     - So a store folder that is there and cannot be read answers `Ok`, with no record and `more` false.
   - **The change.** The worker may re-wrap lines for rustfmt; nothing else changes.
     - `folder_names` returns `std::io::Result<Vec<String>>`. Its arms become `Err(e) if e.kind() == ErrorKind::NotFound => return Ok(Vec::new()),` and `Err(e) => return Err(e),`, and its last line becomes `Ok(names)`. Its doc gains: a root that is there and cannot be read gives the error `read_dir` gave.
     - `hex_folders`: line 401 becomes `for name in folder_names(root).ok()? {`. Its results are unchanged.
     - `Walked` (lines 332-335) gains `unreadable: Option<std::io::Error>`, documented as `Some` when the store's folder is there and could not be read, in which case nothing was taken.
     - `walk` keeps its signature, because K-C27 calls it and reads `taken` and `more` (line 1101). Its first line becomes `let mut walked = Walked { taken: Vec::new(), more: false, unreadable: None };`. Then:
       ```text
       let names = folder_names(root).unwrap_or_else(|e| {
           walked.unreadable = Some(e);
           Vec::new()
       });
       ```
       Line 358 becomes `for name in names {`.
     - A new private function after `walk`, `fn unreadable_store(e: std::io::Error) -> SkpError`, built as `cut` builds its refusal (lines 793-801):
       ```text
       let detail = format!("read_dir: {e}");
       SkpError::protocol_with_fields(
           "session_history_unwritable",
           format!("[P6 placeholder] the session store could not be read, so no record is listed: {detail}"),
           [("detail", detail)],
       )
       ```
       The message is ADV-2026-11-28-15 item 2's fourth string (verbatim, from the ruling's fence): `[P6 placeholder] the session store could not be read, so no record is listed: {detail}`. Its doc comment, in the worker's words, says three things:
       - it is a start's refusal when the store's folder is there and cannot be read, because an empty list would say that no record was left out;
       - it is built as `cut`'s is;
       - the error's text names no path.
     - In the start arm, line 536 becomes `let Walked { taken, more: over, unreadable } = walk(&self.root, &held);`, followed by:
       ```text
       if let Some(e) = unreadable {
           return Err(unreadable_store(e));
       }
       ```
       Nothing has been taken at that point, so no lock is held. The doc comment of `list_recoverable` (lines 510-512) gains one sentence: at a start, a session store that is there and cannot be read refuses the list.
   - **The reply:**
     - the code is `skp.session_history_unwritable`;
     - `fields` holds only `detail`, which begins `read_dir: ` and goes on with the error's text;
     - `message` is the fourth string with that `detail`.
   - **Unchanged:** a store folder that is not there still gives an empty list with `more` false. The bound, `more`, the dedupe and the at-open arm do not change.
   - The binding passes the refusal through unchanged (`frontends/shell/src-tauri/src/commands.rs`, lines 286-300 at ffef5945).

3. **The shell row** (ADV-2026-11-28-15 item 1 (i)).
   - **Where.** The shell asks for the list in one place, at mount and at a project's open: `RecoveryOffer`'s effect (`frontends/shell/src/project/RecoveryOffer.tsx`, lines 142-155 at ffef5945). `App.tsx` mounts it with `projectDataset` `null` and with a reopen's handle (`frontends/shell/src/App.tsx`, lines 2337-2338 at ffef5945).
   - **The handler.** The rejection handler `() => undefined` (line 149) becomes:
     ```text
     (e: unknown) => {
       if (!(e instanceof SkpCallError)) return;
       const refusal = shownRefusal(formatRefusal(e.skpError));
       logSessionEvent("recover-list-refused", `${refusal.code}: ${refusal.message}`);
     }
     ```
   - **The line.**
     - Its name is ADV-2026-11-28-15 item 1 (i)'s (verbatim): `recover-list-refused`.
     - Its fields are those of `recover-refused` and `discard-refused`: the code and the bounded message after `shownRefusal(formatRefusal(...))` (lines 80-84 and 97-98).
     - The imports are already present (lines 25, 27, 28 and 30).
     - It reaches the session log as those lines do: `logSessionEvent` (`frontends/shell/src/diagnostics/log.ts`, lines 20-22 at ffef5945), then `binding_log_session_event`, then `SessionLog::append_redacted` (`frontends/shell/src-tauri/src/commands.rs`, lines 463-470 at ffef5945).
   - **What it does not do:**
     - `listed` stays `null`, so the component renders nothing (line 206): no offer and no new text.
     - A list that succeeds writes no such line.
     - A failure that is not a typed refusal returns as before and writes nothing.
     - The handler does not read `current`, so a refusal that arrives after the offer unmounted is still written once.
   - **Comments** (in the worker's words):
     - line 144's comment adds that a typed refusal writes one `recover-list-refused` line and any other failure writes none;
     - the file's doc (lines 17-18) names the line beside `discard-refused`.

4. **Tests**, added after S-10's row (Amendment 20 item 4). Each is committed and run red at a named commit before its code (§4), then green. Each mutation is applied, run, recorded by name with its commit, and reverted at Part 1's head.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C43 | `a_start_whose_session_store_cannot_be_read_is_refused_and_one_with_no_store_lists_nothing` (`kernel/tests/recovery.rs`). A real `SkpHost` and `StepRecorder` through the file's `site` and `run` (lines 48-100 at ffef5945). `list_recoverable` is called with `ListRecoverableRequest { skp, dataset: None }`, not through `Run::list`, which expects `Ok`. In order: (1) with the site's store folder not there, the reply's `(records.len(), more)` is `Ok((0, false))`; (2) `crashed(&s, 2)` (lines 208-221) leaves a record, its two files are read, and the list names it; (3) the store folder is made unreadable (below), and the reply is `Err`, which the assertion's message prints otherwise: its `code` is `skp.session_history_unwritable`, its `fields` keys are exactly `["detail"]`, `detail` begins `read_dir: ` and is longer than that, `detail` holds neither the store's path nor the record's name, and `message` equals the fourth string with `{detail}` replaced by `detail`; (4) with access restored, the record's two files are byte for byte as in (2), and the list names the record again. To make the folder unreadable: on Windows, `icacls <store> /deny *S-1-1-0:(RD)`, removed with `/remove:d *S-1-1-0`; on Linux and macOS, mode `0o000`, restored to `0o755`. Each status is checked, and a guard's `Drop` restores access even if the test panics, as `DenyGuard` (`kernel/tests/session_history.rs`, lines 605-629 at ffef5945) and `readable` (`kernel/tests/project_reopen.rs`, lines 1173-1192 at ffef5945) do. No early return on any operating system | **M-K43:** in `walk`, Old `walked.unreadable = Some(e);`, New `drop(e);`. **M-K43-A:** in `folder_names`, Old `Err(e) if e.kind() == ErrorKind::NotFound => return Ok(Vec::new()),`, New: the line removed | M-K43: K-C43, at step (3)'s refusal assertion. M-K43-A: K-C43, at step (1)'s assertion, and any test that lists a start before a store folder exists |
| S-11 | `a_refused_listing_logs_one_line_with_its_code_and_bounded_message_and_shows_no_offer_and_any_other_listing_logs_none` (`RecoveryOffer.test.tsx`, with the file's mocks at lines 13-55 at ffef5945; the component, `formatRefusal` and `shownRefusal` are real). Each case renders `<RecoveryOffer>` afresh with a new `key` and settles as `mount` does (lines 100-107). `listed` and `logs` are reset between cases. **Case 1**, at mount: `listRecoverable` throws `skp.session_history_unwritable` with a message holding U+202E and longer than 1,024 characters. `listed` is `[null]`, the logs are `[{level: "recover-list-refused", message: "skp.session_history_unwritable: " + shownText(message)}]`, the container's text is empty, and no `.recovery-offer` stands. **Case 2**, at a project's open (`projectDataset` `"ds_1"`): it throws `skp.unknown_dataset` with the message `m`. `listed` is `["ds_1"]`, the logs are `[{level: "recover-list-refused", message: "skp.unknown_dataset: m"}]`, and nothing is rendered. **Case 3:** it resolves one `found` record; one `.recovery-entry` stands, and the logs are `[]`. **Case 4:** it rejects with a plain `Error`; the logs are `[]`, and nothing is rendered | **M-S11:** Old ``logSessionEvent("recover-list-refused", `${refusal.code}: ${refusal.message}`);``, New: the line removed | S-11, at case 1's logs equality |

   - **Red runs:**
     - K-C43 uses only items that are public at ffef5945, so it builds before its code. On each of the three entries of Product CI (Rust workspace) at the red commit, steps (1) and (2) pass, and step (3) fails at its refusal assertion, printing `Ok` with `records: []` and `more: false`. A reply there that names the record means the folder stayed readable on that runner (H4 false): that is a finding, not a red run.
     - S-11 fails at case 1's logs equality, `[]` against one line, while the handler is still `() => undefined`.
   - **Known pass cases:** no whole test passes before its code. The steps that pin unchanged behaviour do pass: K-C43's (1) and (2), and S-11's cases 3 and 4.
   - **Why each mutation fails at an assertion and not at a compile:**
     - M-K43's closure stops capturing `walked`, so `unreadable` is never `Some`.
     - Under M-K43-A, a missing folder falls to `Err(e) => return Err(e),`.
     - Under M-S11 `refusal` is unused, and vitest does not type-check. S-10's mutation has the same shape, and it was observed failing its test (Amendment 24 item 1).
   - Each Old text stands once in its file, in the function named. Leading whitespace is not part of an Old text.

5. **SKP-V0's sentences.** They are read together with the architect's D-3 and D-4 (ADV-2026-11-28-15 items 1 and 5).
   - **§13.3.** Old (verbatim, `protocol/skp/SKP-V0.md`, line 1559 at ffef5945):
     ```text
     - **Not cancellable, no progress:** one pass over the store's folders.
     ```
     New:
     ```text
     - **A store that cannot be read.** At a start, when the session store's folder is there and cannot be read, the list is refused `skp.session_history_unwritable`, its `detail` `read_dir: ` and the error's text: an empty list would say that no record was left out. A store whose folder is not there holds no record, and the reply is an empty list with `more` `false`.
     - **Not cancellable, no progress:** one pass over the store's folders.
     ```
     This is not D-3's place, since D-3 edits the `cannot-be-offered` bullet (line 1558). Read together: D-3's `no-step` is a record whose own history could not be opened, locked or read; this bullet is about the store's folder, before any record is reached.
   - **§13.4.** This is the same place as D-4. Old (verbatim, line 1563):
     ```text
     Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has). The four `skp.recoverable_record_*` codes are §14.4's and §15's, and this command returns none of them.
     ```
     Lead-data's New:
     ```text
     Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has); `skp.session_history_unwritable`, as §10.4 gives it, at a start whose session store's folder is there and cannot be read (§13.3). The four `skp.recoverable_record_*` codes are §14.4's and §15's, and this command returns none of them.
     ```
     D-4's New for the first sentence (verbatim, from the architect's read part, D-4):
     ```text
     Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has); `skp.session_history_unwritable`, as §10.4 gives it (no per-user data directory resolves).
     ```
     If both are taken, one text carries both:
     ```text
     Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has); `skp.session_history_unwritable`, as §10.4 gives it (no per-user data directory resolves; or, at a start, the session store's folder is there and cannot be read, §13.3). The four `skp.recoverable_record_*` codes are §14.4's and §15's, and this command returns none of them.
     ```
     Which of them is taken is not lead-data's to decide (ADV-2026-11-27-10 item 2).
   - **§8, the `skp/0.18` entry.** Old (verbatim, line 1232):
     ```text
     - **One code is reached by a new path.** `skp.session_history_unwritable` is `recover_session`'s refusal when the history could not be cut to its kept steps; its `detail` names `set_len`, `seek` or `sync_all`. Its code and field are §10.4's.
     ```
     New:
     ```text
     - **One code is reached by two new paths.** `skp.session_history_unwritable` is `recover_session`'s refusal when the history could not be cut to its kept steps, its `detail` naming `set_len`, `seek` or `sync_all`; and `list_recoverable`'s at a start when the session store's folder is there and cannot be read, its `detail` `read_dir: ` and the error's text (§13.3). Its code and field are §10.4's.
     ```
     Neither D-3 nor D-4 touches this line. The entry's "no message and no other code changes" (line 1228) stays true. The binding's no-recorder refusal at the three new commands, D-4's case, is not named in this bullet; whether it is named is for the gates.
   - **§10.4's row** (line 1390): no clause. Its code and field are what §13.4 and §8 point to. The case is said in §13.3, as the cut's case is said in §14.3 (line 1594) and pointed to from §14.4 (line 1600) with no clause in the row.

6. **The count**, by §2.11's counting over `97e2156d...` the head. These are estimates; the custodian's count before the code governs.

| File | Group | Adds (about) |
|---|---|---|
| `kernel/src/recovery.rs` | kernel product | 25 |
| `kernel/tests/recovery.rs` | kernel tests | 65 |
| `protocol/skp/SKP-V0.md` | protocol | 1 (the other two edits are of lines Part 1 added) |
| `frontends/shell/src/project/RecoveryOffer.tsx` | shell product | 8 |
| `frontends/shell/src/project/RecoveryOffer.test.tsx` | shell tests | 32 |

   - **Class 8, recorded here before the code** (ADV-2026-11-28-15 item 1; Amendment 27 item 2).
     - The kernel product group was 1,405 at 96c3821a (Amendment 22 item 2), and the second phase wrote no kernel line (Amendment 24 item 1).
     - With these rows it is about 1,430, against its Part 1 ceiling of 1,040 (Amendment 17 item 6): over by about 390, of which about 25 are these rows'.
     - §7 is not edited.
   - **The other groups:**
     - shell product, 388 now, about 396 of 528;
     - shell tests, 452 now, about 484 of 550 (Amendment 24 item 2; the figures that bind are Amendment 21's, by Amendment 27 item 6);
     - kernel tests, about 1,253 of 1,510;
     - protocol, about 325 of 330.
     - The kernel tests and protocol figures come from the first-phase worker's counts at 96c3821a, 1,188 and 324 by its report; those are not the custodian's counts.
   - **Part 1:** 4,884 lines over 46 files (Amendment 24 item 2) plus about 131 is about 5,015 over 46, against 5,200 and 47 (Amendment 21 item 2). Not passed.
   - **Not counted here:**
     - the held corrections: C-1, C-2, D-1 to D-6, ADV-2026-11-28-15 items 2 and 3, and K-C1b and K-C4b;
     - src-tauri is at 428 of 430 (Amendment 24 item 2), and the protocol group has about 5 lines to spare.

7. **Shared paths** (§2.11's table, as N-7 revises it; Amendment 17 item 7; Amendment 20 item 7). Named, not ruled:
   - `protocol/skp/SKP-V0.md` is named under the relink branch, and under PR 353's `protocol/` row (rule (00)).
   - `kernel/src/recovery.rs`, `kernel/tests/recovery.rs`, `RecoveryOffer.tsx` and `RecoveryOffer.test.tsx` are not named in that list.

8. **Additions to the form's sections** (read with the sections named):
   - **§0, Hypotheses: H4** (the drafter's reading, from K-O6's and E-1's practice in this repository): on each of Product CI (Rust workspace)'s three runners, the test process can make a folder it owns unreadable to itself. On Windows, a deny of Everyone's list-folder right makes `std::fs::read_dir` of that folder fail with a kind other than `NotFound`. On Linux and macOS the suite does not run as root, so mode `0o000` makes it fail with `PermissionDenied`. Discriminator: K-C43's red run on each runner (item 4).
   - **§1, May claim:**
     - a start whose session store's folder is there and cannot be read is refused, and a start with no store folder lists nothing (K-C43);
     - a typed refusal of the list leaves one session-log line and shows no offer, and any other listing leaves no such line (S-11).
   - **§2.3, Listing:** item 2's refusal.
   - **§2.4, Wire:** item 5's sentences.
   - **§2.9, Seams:**
     - `std::fs::read_dir` → `folder_names` → `walk` → `list_recoverable`'s refusal;
     - `logSessionEvent` → `RecoveryOffer`'s listing.
   - **§5, Declared unchanged:**
     - `walk`'s signature;
     - `hex_folders`'s results;
     - `more`, the bound, the dedupe and the at-open arm;
     - the path of an untyped failure of the list;
     - every existing test.
   - **§5, Invalidators: I13**, a stop. It applies if K-C43 cannot make the folder unreadable on one of the three runners without a product seam or a new dependency, or if the row needs `walk`'s signature changed or an existing test edited. It goes to the advisor (ADV-2026-11-28-15 item 1).
   - **§8, item 19:** any of these:
     - a start's list that answers `Ok` when the store's folder is there and was not read;
     - such a refusal whose `detail` or `message` carries a path;
     - a change by these rows to `more`, the bound, the dedupe or the at-open arm;
     - a `recover-list-refused` line written for a list that succeeded, or for a failure that is not a typed refusal.
   - **Amendment 10 item 2:**
     - Tests gain K-C43 and S-11.
     - Callers: `unreadable_store`'s product caller is `list_recoverable`.
   - **§2.12, after D24:** | D25 | rule | (none) | a start's list refused when the store's folder is there and cannot be read; the shell's `recover-list-refused` line; K-C43 and S-11 | ADV-2026-11-28-15 item 1 |

9. **Named, not changed:**
   - (a) A store path that is a file makes `read_dir` fail. On Unix the list is then refused. On Windows the error's kind is not established here, and if it is `NotFound` the list is empty, as for no folder. No test asserts this case.
   - (b) An entry error during the walk, or a name that is not UTF-8, is still dropped (line 344). Neither can have either shape.
   - (c) The at-open arm reads no list of folders. A store folder that cannot be read gives there what the probe gives (lines 554-558), unchanged.
   - (d) The dedupe's own later read of the names still withholds on a failure and sets `more`.
   - (e) In a development build, React's StrictMode (`frontends/shell/src/bootstrap.tsx`, line 26 at ffef5945) runs the effect twice. So a development run asks twice, and two refusals write two lines, one per call.
   - (f) The user is told nothing when the list is refused (item 1 (i)). Whether a record says so is not drafted here.

Read the last amendment first.

Nothing above is edited.

## Amendment 32 — 2026-11-28 — the custodian's: the class 9 amendment completed (Amendment 31 read with ADV-2026-11-28-17's two SKP-V0 texts; R-S13, class 9; the groups counted before the correction, class 8)

*References only, but for the three texts below, which are byte-copied by script from the ruling's file. Nothing above is edited.*

1. **Amendment 31** is the fenced text of lead-data's draft at `state/drafts/2026-11-28-b2-piece-1c-step-3-recovery-offer-class-9-listing-refused-lead-data-draft.md`, appended byte for byte with its number and date filled (Amendment 28 item 4). Its words are lead-data's. Its verbatim spans were checked by the custodian's script against their sources, each line with its LF:
   - `protocol/skp/SKP-V0.md`:1232 at ffef5945, sha256 5d3d8c02b520cdc987d15b36721818b25cc2be82708c1d93f6afbee9d8b0d0ac;
   - `protocol/skp/SKP-V0.md`:1559 at ffef5945, sha256 718ed5e587d88daa76ec5c6d51583828babb97803d5641bf4be5f42789f463c2;
   - `protocol/skp/SKP-V0.md`:1563 at ffef5945, sha256 79038330a7fb12365430f1e6941500cde629f0a4a14b9a876c0060f718ca6e9e;
   - the fourth string, `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-15-the-recovery-offers-part-1-a-failed-listing-logged-and-an-unreadable-store-refused-four-message-strings-one-byte-in-skp-v0-10-3.md`:57, sha256 f47a857bc6af3f3947ef55918f73ee05f438491f519451f40b18e5fdf76f9ba4;
   - D-4's New for §13.4, `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-read-part.md`:193 inside its double backticks, sha256 04e46c6095caccb01d000d1ecdef515d2d9de74a5d867032ee0e08fc69bc881c;
   - its other line cites are lead-data's, at ffef5945; the correction's reviewer read reads them.
2. **§13.4** (ADV-2026-11-28-17 item 2, its first fence; sha256 9acc17814976d8243f7e6412bb94ecb3b27135234ab53f70f2c4298ea8258e67): this text replaces Amendment 31 item 5's three texts for §13.4, and D-4's New there.

````text
Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has); `skp.session_history_unwritable`, with the code and the field §10.4 gives it, when no per-user data directory resolves, and at a start when the session store's folder is there and cannot be read (§13.3). The four `skp.recoverable_record_*` codes are §14.4's and §15's, and this command returns none of them.
````

3. **§8, the `skp/0.18` entry's bullet** (its second fence; sha256 39846dde1413eda7ab23eb39965f965c9e6daa77269910ed33cb3dda0572a60a): this text replaces Amendment 31 item 5's New for it. It names the binding's refusal when no per-user data directory resolves, so Amendment 31 item 5's question of whether that case is named is answered. Amendment 31 item 5's §13.3 bullet stands; D-3 stands at its own place; D-4 stands for §15.4 alone; §10.3 keeps Amendment 27 item 5's full stop.

````text
- **One code is reached by new paths.** `skp.session_history_unwritable` is `recover_session`'s refusal when the history could not be cut to its kept steps, its `detail` naming `set_len`, `seek` or `sync_all`; `list_recoverable`'s at a start when the session store's folder is there and cannot be read, its `detail` `read_dir: ` and the error's text (§13.3); and the refusal of each of the three commands when no per-user data directory resolves. Its code and field are §10.4's.
````

4. **R-S13** (its item 3; class 9 on ADV-2026-11-23-39 item 1, recorded here; its third fence, sha256 a729e2ad2cba8fb2583fa4b8bd3d6a01196637b7d82939590b1855ac90938b36): a constant in `RecoveryOffer.tsx` beside the labels for Recover and Discard, in place of the bare `Cancel` the reviewer's D names. It joins §2.8's R-S strings after R-S12, and §8 item 7 holds for it as for them. `AdmissionPanel.tsx` is not edited.

````text
[P6 placeholder] Cancel
````

5. **The groups, counted before the correction** (Amendment 29 item 3). At ffef5945, by the custodian's run of `git diff --numstat 97e2156d...ffef5945`, insertions plus deletions: Part 1 4884 lines over 46 files. Each group below is at its figure that binds; the additions are estimates, Amendment 31 item 6's for its rows and the custodian's for the correction's further lines. An edit of a line Part 1 added does not change a count; an edit of a line that was there before Part 1 adds two.

| Group | Figure | At ffef5945 | Amendment 31's rows | The correction's further lines | Class 8 |
|---|---|---|---|---|---|
| protocol | 330 (Amendment 10 item 6) | 324 | about 1 | about 0: C-2, D-3, D-4, §10.3 and the strings edit lines Part 1 added | not passed by the estimate |
| kernel product | 1,040 (Amendment 17 item 6) | 1405 | about 25 | about 5: C-1, C-2 and the strings; the rename edits lines Part 1 added | passed, as Amendment 22 item 2 records; the rows and the correction are recorded here, before their code, to at most 1,460 |
| kernel tests | 1,510 | 1188 | about 65 | none | not passed |
| src-tauri | 430 (Amendment 20 item 5) | 428 | none | about 20: H, six mutation notes; D-1, three edits of lines there before Part 1, with any re-wrap; A and C edit lines Part 1 added | passed: recorded here, before the code, to at most 460 |
| shell product | 528 (Amendment 21 item 5, by Amendment 27 item 6) | 388 | about 8 | about 8: R-S13, J's comment at its two places, D-2 | not passed |
| shell tests | 550 (Amendment 21 item 5, by Amendment 27 item 6) | 452 | about 32 | none | not passed |
| e2e | 300 | 298 | none | about 0: G replaces one line Part 1 added | not passed by the estimate |
| records | 25 (Amendment 17 item 6) | 23 | none | none | not passed |
| **Part 1** | **5,200 lines, 47 files (Amendment 21 item 2)** | **4884, 46 files** | **about 131, no file** | **about 35, no file** | **not passed** |

   The conformance, fixtures and literal groups take no line from either. §7 is not edited.
6. **The worker counts before its commit,** by the same command at its head. A group past the figure this amendment leaves it (its figure, or 1,460 and 460 for the two groups recorded), Part 1 past 5,200 lines or 47 files, or a file added, is a stop before the commit: reported, and recorded by amendment before any commit of it.
7. **Next:** one correction, by one worker, carrying Amendment 27 item 7, Amendment 29 item 5, Amendment 30 items 2 to 6, and Amendments 31 and 32: K-C43 and S-11 committed and run red at a named commit before their code (Amendment 31 item 4), then the code and the words; its push runs; the reviewer's narrow read of its code lines; then the run parts, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 33 — 2026-11-29 — the custodian's: K-C43 and S-11 red at a62e72d7 (Amendment 31 item 4); one run outside the runners, where the deny did not take, to the advisor

*References and hashes only. Nothing above is edited.*

1. **The red commit** is a62e72d757bb50c09936c6a7f377f748e6ee3d2b on `cut/b2-piece-1c-step-3-recovery-offer`, the first after ffef5945852de68bdaa9c8d90d725566823451b1. By `git show --numstat` it adds 111 lines to `kernel/tests/recovery.rs` and 40 lines to `frontends/shell/src/project/RecoveryOffer.test.tsx`, and holds nothing else. The worker's hand-back is filed at `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-correction-red-commit-worker-report.md` (5053 bytes, sha256 c4c4a04e81a522beed5b692d0437df028a3c62759ffa9853aa6b7e8d413cfa4e).
2. **K-C43, red as item 4 words it, on each of Product CI (Rust workspace)'s three entries** at that commit: push run 46138088870, jobs 140957775280 (macos-latest), 140957775605 (windows-latest) and 140957775631 (ubuntu-24.04), each ended `failure`. Each job's log, read by `gh run view --log-failed`, holds one panic, K-C43's, at line 953 of `kernel/tests/recovery.rs` on the branch, with steps (1) and (2) passed before it: `(3) a store that cannot be read is refused; the start answered Ok(ListRecoverableResponse { records: [], more: false })`; and `test result: FAILED. 26 passed; 1 failed`. The pull request's run 46138093478 ended `failure` on the same three jobs; its log was not read. By item 8, H4 holds on each runner by its discriminator, and I13 is not met by its words.
3. **S-11, red as item 4 words it:** in the worker's run at the commit (vitest on its file), at case 1's logs equality, the file's other 7 tests passing; and in Product CI (shell)'s push run 46138088941, whose job 140957775577 ended `failure` with one failed test, S-11's: `case 1's line: expected [] to deeply equal [ { …(2) } ]`.
4. **One run outside the runners** (the custodian's finding, for the advisor). The worker's own run of K-C43 on this laptop, in its shell, which runs at High Mandatory Level in the Administrators group, ended at step (3) with a reply that names the record: the deny was set, by its checked status, and `std::fs::read_dir` and node's `readdirSync` still listed the folder (two probes, in the worker's log folder on D:). Item 8 names Product CI's three runners, so this run is not H4's discriminator. It bears on what can be observed in that shell: there K-C43 cannot pass at the head, and M-K43, which fails K-C43 at the same assertion, cannot be told apart from it. The row's last sentence, no early return on any operating system, stands, and nothing in the row changes. It goes to the advisor as a question.
5. **Until the advisor rules,** the correction goes on from a62e72d7 with Amendment 32 item 7's steps after the red commit. In that shell, K-C43's result at the head is recorded as item 4's finding, not taken as a stop; its green is read on Product CI's three runners at the head; M-K43 waits for the ruling. Every other test, mutation and check is observed as the correction's brief has it.
6. **Two readings, the custodian's, of the worker's two questions.** D-4's Old and New, in the architect's read part, each end in a space before the closing double backtick: that space is the code span's padding, and neither text holds it (SKP-V0's line has a comma straight after the last backtick). The sign-off line that `git commit -s` writes carries git's configured identity, as every commit on main does; the brief's bar is on a typed line and a typed address.
7. **A departure:** by the facts script, the worker's first two calls read `.claude/agents/worker.md` in the main checkout, against the brief's bar on reading there. It read nothing else there.
8. **Next:** the correction from a62e72d7; its push runs; the reviewer's narrow read of its code lines; then the run parts, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 34 — 2026-11-29 — the custodian's: the correction's two commits after the red commit (e8bee5ba, 66c94986); K-C43 in this shell as Amendment 33 item 4's finding; ADV-2026-11-29-01's probe serves

*References and hashes only. Nothing above is edited.*

1. **The commits** after a62e72d7 on `cut/b2-piece-1c-step-3-recovery-offer`: e8bee5ba9938be86987900c9814db4c3d8994a49 (`feat: the recovery offer's Part 1, the class 9 rows' code (a start's refusal of an unreadable session store; the shell's recover-list-refused line)`; by `git show --numstat`, 2 files, 44 lines added and 12 removed) and 66c9498656d4cf67183c262070befa4007cfc650 (`fix: the recovery offer's Part 1 correction (the gates' held findings, ADV-2026-11-28-15's strings and byte, ADV-2026-11-28-17's rename, texts, R-S13 and J's comments)`; 8 files, 67 lines added and 37 removed). a62e72d7 is as it was. The worker's hand-back is filed at `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-correction-worker-report.md` (16209 bytes with its frame, sha256 b2702c9f8ca58de9d83d44cf1cff8e6ba1c34279086a19768f6161ac7c49f727).
2. **K-C43 in this shell** fails at step (3), at both commits, as Amendment 33 item 4's finding; steps (1) and (2) pass (the report's S-11 AND K-C43). S-11 is green at the head. Until the changed test is at the head, Amendment 33 item 5 stands (ADV-2026-11-29-01 item 4).
3. **Observed at 66c94986** by the report's MUTATIONS: M-S11 fails S-11 alone, and M-K43-A fails K-C43 at its step (1) alone. The kernel change of Amendment 31 item 2 is committed, so the changed step (3) is not red before its code: its evidence is M-K43 in the worker's shell and K-C43 green on the three entries at the head (ADV-2026-11-29-01 item 4).
4. **verify-mutation** at the head names one test: `frontends/shell/src/console/surfaceCompleteness.test.ts:205`, which came in with 3533b972. It is the parse artifact of the reviewer's finding H (`state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-read-part.md`, its finding H), and `verify-mutation` is not a CI step. The six src-tauri tests of that finding now carry their notes.
5. **The checks and the count** at the head are the report's STEP-9 CHECKS and COUNT AT THE HEAD: every check rc 0 but the kernel's run, whose one failing binary is K-C43's; no group over its figure.
6. **The push runs** at 66c94986 are read with the next amendment.
7. **The main checkout:** by the facts script the worker read nothing there. The worker definition it read is the read checkout's copy (the report's departure 2).
8. **ADV-2026-11-29-01's probe** (its item 2) serves. In this shell, in a hold, with a folder of one entry held open as `an_unlistable_directory_arms_checks_only_with_its_reason` opens its folder (share mode 0), `std::fs::read_dir` of it answered `Err` with the kind `Uncategorized` and OS error 32. The hand-back is filed at `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-k-c43-hold-probe-worker-report.md` (4684 bytes with its frame, sha256 e55a744021009d421699cf734d2862ce4602007e2f2df6a670f18d743cdfc79d). In the worker's log folder on D:, by the custodian's sha256: the probe's source `cp-01-probe.rs` (1349 bytes, 03faf1e9b68c5c349c586eea0749ef21cacc7438528f389175fa846b6ce60aa3) and its output `cp-04-probe-output.txt` (209 bytes, 3effbb45f4e5883eb68a25ca6499a9323aa797d7655cac02fcd3e4db579a9b93); the two earlier probes' sources `cr-06-probe.mjs` (830 bytes, 5f4e538c7c8fc87955a4f2b9674f334dfc1028f4204c7cc5860a6d81d7e42ac6) and `cr-07-probe.rs` (1106 bytes, 0b372710ff4622945cefabbedaaf8d43a46d96d65ee10bf43bec269a981da044), whose outputs were not saved and stand only in the red commit's filed hand-back (Amendment 33 item 1).
9. **Next:** lead-data's class 9 amendment (ADV-2026-11-29-01 items 3 and 7), with the finding's node; then the changed K-C43's commit, M-K43 in the worker's shell, and K-C43 on the three entries at the head.

Read the last amendment first.

Nothing above is edited.

## Amendment 35 — 2026-11-29 — class 9 under ADV-2026-11-29-01 items 3 and 7: K-C43's folder held open on Windows; SKP-V0 §13.3's bullet

*Post-result for the piece: lead-data drafted this after K-C43's red commit a62e72d7 (Amendment 33), the correction's commits e8bee5ba and 66c94986 (Amendment 34) and the probe of ADV-2026-11-29-01 item 2 (Amendment 34 item 8). The changed K-C43 has not been committed or run. Rulings are cited by id and item. Branch lines are cited at 66c94986. Texts marked verbatim are byte-copied from the source named; everything else is lead-data's. The drafter has no hashing tool, so the custodian pins each cited span at filing.*

1. **Authority and scope.**
   - ADV-2026-11-29-01 item 3: class 9 on ADV-2026-11-28-15 item 1 (ii) and on Amendment 31 item 4's K-C43 row, whose means changes after its red commit. Its item 7: class 9 on Amendment 31 item 5's §13.3 bullet, in this amendment. Its item 1 gives the means; its item 2's probe served (Amendment 34 item 8).
   - Files, all already in Part 1 (§2.11; Amendment 10 item 2): `kernel/tests/recovery.rs`, `kernel/src/recovery.rs` (one doc sentence) and `protocol/skp/SKP-V0.md` (one line). No file is added.
   - No product code changes, and no wire member, capability entry, dependency, manifest or lockfile. The hold uses `std::os::windows::fs::OpenOptionsExt` with two constants as plain integers; no crate is added (I6).
   - **Not touched:** K-C43's test function (`kernel/tests/recovery.rs`, lines 930-976 at 66c94986); S-11, `RecoveryOffer.tsx` and `RecoveryOffer.test.tsx`; every other test; the code of `walk`, `folder_names`, `unreadable_store` and `list_recoverable`.

2. **K-C43's means on Windows** (ADV-2026-11-29-01 items 1 and 3).
   - **The row's sentence on the means.** Old (verbatim, Amendment 31 item 4, K-C43's row):
     ```text
     To make the folder unreadable: on Windows, `icacls <store> /deny *S-1-1-0:(RD)`, removed with `/remove:d *S-1-1-0`; on Linux and macOS, mode `0o000`, restored to `0o755`.
     ```
     New:
     ```text
     To make the folder unreadable: on Windows, the test opens the store's folder itself with list access (`FILE_LIST_DIRECTORY`, `1`), share mode `0` and `FILE_FLAG_BACKUP_SEMANTICS` (`0x0200_0000`), through `std::os::windows::fs::OpenOptionsExt` with the two constants as plain integers, as `an_unlistable_directory_arms_checks_only_with_its_reason` (`engine/tests/source_watch_adapter.rs`) opens its folder; it opens it before step (3), holds the handle through step (3) and drops it before step (4); on Linux and macOS, mode `0o000`, restored to `0o755`.
     ```
   - **The row's sentence on the guard.** Old (verbatim, the same row):
     ```text
     Each status is checked, and a guard's `Drop` restores access even if the test panics, as `DenyGuard` (`kernel/tests/session_history.rs`, lines 605-629 at ffef5945) and `readable` (`kernel/tests/project_reopen.rs`, lines 1173-1192 at ffef5945) do.
     ```
     New:
     ```text
     Each status is checked: on Windows the open's result, on Linux and macOS each mode change's. On Linux and macOS a guard's `Drop` restores access even if the test panics, as `DenyGuard` (`kernel/tests/session_history.rs`, lines 605-629 at ffef5945) and `readable` (`kernel/tests/project_reopen.rs`, lines 1173-1192 at ffef5945) do. On Windows the guard holds the handle, and the handle's drop gives access back, before step (4) and even if the test panics.
     ```
   - **The helpers** (`kernel/tests/recovery.rs`, lines 867-919 at 66c94986). The worker may re-wrap lines for rustfmt and writes the docs in its own words.
     - `set_readable`'s Windows form (lines 870-880) goes. Its doc (lines 867-869) keeps only its Linux and macOS sense.
     - `set_readable`'s Unix form (lines 881-886) is unchanged.
     - The guard `Unreadable` keeps its name, `new(&Path) -> Self` and `restore(&mut self)` on every operating system, so K-C43's body, which calls them at lines 949 and 968, is not edited. Its struct, `impl` and `Drop` (lines 888-919) become its Unix form under `#[cfg(unix)]`, with their bodies unchanged: a dropped value does not give a mode back, so the guard must set it back.
     - Its Windows form, under `#[cfg(windows)]`:
       ```text
       struct Unreadable {
           held: Option<std::fs::File>,
       }

       impl Unreadable {
           fn new(dir: &Path) -> Self {
               use std::os::windows::fs::OpenOptionsExt;
               const FILE_LIST_DIRECTORY: u32 = 1;
               const FILE_FLAG_BACKUP_SEMANTICS: u32 = 0x0200_0000;
               let held = OpenOptions::new()
                   .access_mode(FILE_LIST_DIRECTORY)
                   .share_mode(0)
                   .custom_flags(FILE_FLAG_BACKUP_SEMANTICS)
                   .open(dir)
                   .expect("the folder was held open with share mode 0");
               Unreadable { held: Some(held) }
           }

           fn restore(&mut self) {
               drop(self.held.take());
           }
       }
       ```
       It needs no `Drop` of its own: the `File`'s drop closes the handle whenever the guard is dropped, in a panic too. `OpenOptions` is already imported (line 13). Its doc says three things: the folder is held open with share mode 0, so another open of it, `read_dir`'s among them, fails; this is the means of the engine test named above; and an `icacls` deny did not stop this process's own listing in the worker's shell (Amendment 33 item 4).
   - A refused open panics at its `expect`. It is not an early return.

3. **H4 and I13** (read with Amendment 31 item 8).
   - **H4 gains one sentence:** on windows-latest and in the worker's shell on the laptop, a folder that the test process holds open with list access and share mode 0 makes `std::fs::read_dir` of it fail with a kind other than `NotFound`. Discriminator: the changed K-C43's runs, on Product CI (Rust workspace)'s windows-latest entry at the head and in the worker's shell (item 5). The probe of Amendment 34 item 8 (`Err`, kind `Uncategorized`, OS error 32) is its one observation before them, and it was made in that shell only.
   - **H4's run at a62e72d7 stays recorded as observed** (Amendment 33 item 2): on each of the three runners the deny took, and the list of before the code answered `Ok` with no record. H4's sentence on the deny is not edited; on Windows it is no longer K-C43's means. Its Linux and macOS sentence is still the means there.
   - **I13 reads with this:** a runner, or the worker's shell on the laptop, where the changed step (3) cannot make the folder unreadable is I13's case, and it goes to the advisor (ADV-2026-11-29-01 item 3). On Windows that is the guard's open refused, or a step (3) reply that names the record. The edit of K-C43's helpers is this amendment's, under class 9; no other existing test is edited.

4. **What stays**, each checked against `kernel/tests/recovery.rs` at 66c94986.
   - No early return on any operating system. K-C43's body (lines 931-976) holds no `cfg` and no `return`, and no helper returns early after the change.
   - Step (3)'s assertions, lines 950-966: the `Err` match whose `Ok` arm panics (line 953); the code (line 955); the keys, exactly `["detail"]` (lines 956-957); `detail` beginning `read_dir: ` and longer than that (line 959); neither the store's path nor the record's name in `detail` (lines 960-964); `message` equal to the fourth string with `detail` (lines 965-966). The row's words for them are unchanged.
   - The two mutations and where each fails, as the row and K-C43's doc (lines 926-929) give them: M-K43 at step (3)'s refusal assertion; M-K43-A at step (1)'s assertion (line 941).
   - Steps (1), (2) and (4), and the row's other sentences.

5. **Red before its code** (ADV-2026-11-29-01 item 4).
   - Amendment 31 item 2's kernel change is committed, at e8bee5ba, so the changed step (3) is not red before its code. This amendment says so before the changed test's commit. No commit is reordered or removed, and a62e72d7 is as it was.
   - **Its evidence instead:** M-K43 run in the worker's shell at the changed test's commit, failing K-C43 at step (3)'s refusal assertion with the answer of before the code, `Ok` with `records: []` and `more: false`; and K-C43 green on Product CI (Rust workspace)'s three entries at the head. ADV-2026-11-28-16 did the same for U-7.
   - **M-K43.** Old (verbatim, `kernel/src/recovery.rs`, line 363 at 66c94986, in `walk`; it stands once in the file; leading whitespace is not part of it):
     ```text
     walked.unreadable = Some(e);
     ```
     New:
     ```text
     drop(e);
     ```
   - Under M-K43, a step (3) reply that names the record means the hold did not take. That is I13's case (item 3), not M-K43's observation.
   - M-K43-A is not changed, and its run at 66c94986 stays recorded as observed (Amendment 34 item 3). Lead-data's draft: the worker runs it again beside M-K43 at the changed test's commit, which is then Part 1's head (Amendment 31 item 4).
   - The helpers' change moves the panic's line, and each run names the line it printed.
   - Until the changed test is at the head, Amendment 33 item 5 stands. The reviewer's narrow read and the run parts read a head that holds it.

6. **SKP-V0 §13.3 and Amendment 31 item 9 (a)** (ADV-2026-11-29-01 item 7).
   - Old (verbatim, `protocol/skp/SKP-V0.md`, line 1559 at 66c94986; it stands once in the file):
     ```text
     - **A store that cannot be read.** At a start, when the session store's folder is there and cannot be read, the list is refused `skp.session_history_unwritable`, its `detail` `read_dir: ` and the error's text: an empty list would say that no record was left out. A store whose folder is not there holds no record, and the reply is an empty list with `more` `false`.
     ```
     New (verbatim, ADV-2026-11-29-01 item 7's fence, byte-copied from the ruling's file):
     ```text
     - **A store that cannot be read.** At a start, when the session store's folder is there and cannot be read, the list is refused `skp.session_history_unwritable`, its `detail` `read_dir: ` and the error's text: an empty list would say that no record was left out. When nothing is there at the store's path, the store holds no record, and the reply is an empty list with `more` `false`.
     ```
   - Its first sentence is unchanged. The line after it (line 1560 at 66c94986, `Not cancellable, no progress`) stays. This text replaces the first bullet of Amendment 31 item 5's New for §13.3. ADV-2026-11-28-17 item 2's two texts (Amendment 32 items 2 and 3) stand.
   - **Amendment 31 item 9 (a) gains, by this append:** on Windows, a file at the store's path makes `read_dir` fail with OS error 267, a kind other than `NotFound`. This rests on the red commit's hand-back (Amendment 33 item 1), from the worker's probes, whose outputs were not saved (Amendment 34 item 8). So after Amendment 31 item 2's change a start's list is refused there too, as that item says it is on Unix. SKP-V0 says nothing of a file at the store's path. The worker names the case in one sentence of `folder_names`'s doc (`kernel/src/recovery.rs`, lines 339-340 at 66c94986), in its own words; no code changes. No test asserts it.

7. **The finding** (ADV-2026-11-29-01 item 5). The worker's run of K-C43 at a62e72d7 in its shell is entered in the ledger by the custodian: the test, the revision, the assertion, the run's evidence, the cause as observed, and that why it is so is not established and the worker's reading is untested. Its node is `recovery-offer-k-c43-deny-not-taken-in-the-laptop-shell`, and it closes when K-C43 as changed here is green at Part 1's head in the worker's shell and on the three entries. The change answers it because step (3) no longer rests on an access check, and it adds no retry, wait or skip.

8. **The count**, by §2.11's counting over `97e2156d...` the head. These are estimates; the worker counts before its commit (Amendment 32 item 6).

| File | Group | Change (about) |
|---|---|---|
| `kernel/tests/recovery.rs` | kernel tests | +20 (about 12 lines removed and 32 added, in a file Part 1 creates) |
| `kernel/src/recovery.rs` | kernel product | +2 |
| `protocol/skp/SKP-V0.md` | protocol | 0 (an edit of a line Part 1 added) |

   - From the counts at 66c94986 (Amendment 34 item 5): kernel tests about 1,319 of 1,510; kernel product about 1,442 of 1,460 (Amendment 32 item 5); protocol 325 of 330.
   - Part 1: about 5,125 lines over 46 files, against 5,200 and 47 (Amendment 21 item 2). Not passed. No class 8. §7 is not edited.

9. **Shared paths** (§2.11's table, as N-7 revises it). Named, not ruled: `protocol/skp/SKP-V0.md` is named under the relink branch and under PR 353's `protocol/` row (rule (00)). `kernel/tests/recovery.rs` and `kernel/src/recovery.rs` are not named.

10. **Next:**
    - One commit after this amendment is filed, holding the changed K-C43 helpers, `folder_names`'s doc sentence and §13.3's line.
    - M-K43, and M-K43-A, in the worker's shell at that commit.
    - K-C43 in the worker's shell and on the three entries of the push run.
    - The reviewer's narrow read of the commit's code lines.
    - Then the run parts, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 36 — 2026-11-29 — the custodian's: Amendment 35 filed and pinned (lead-data's draft; the cited spans by sha256; the finding's node)

*References and hashes only. Nothing above is edited.*

1. **The draft** is filed at `state/drafts/2026-11-29-b2-piece-1c-step-3-recovery-offer-class-9-k-c43-hold-lead-data-draft.md` (25336 bytes with its frame, sha256 46ae3c085378743763a7770f7d88b7e36e22806c7de0a4e7ad20a5d4f2d0ed4e). Amendment 35 is its fenced text, with N and DATE filled.
2. **The spans Amendment 35 marks verbatim,** checked by the custodian's script, each standing once where it names it (sha256 of the text, without the indent): Amendment 31 item 4's two sentences of K-C43's row, de90903862680e71fef201b7d35c6d51fbb52a1a634ad48e771a0fea5f388500 and f81c1e20b5cf51d2afe59d52c8edac5992fda235cfd0bc6ecfd456e9470455a5; `protocol/skp/SKP-V0.md`, line 1559 at 66c9498656d4cf67183c262070befa4007cfc650, with its line end, 85f72e52611290b90f7f03d1fae58aee430476d433de92cdc58251dfded6cb86; ADV-2026-11-29-01 item 7's fenced line, with its line end, bf88adac99c049d6bd7438de9f891ce3db7383733df48a5f07d774622a7e23be, the same bytes as Amendment 35 item 6's New; M-K43's Old, `kernel/src/recovery.rs`, line 363 at 66c9498656d4cf67183c262070befa4007cfc650.
3. **Amendment 35 item 8's count** starts from §2.11's counting, as Amendment 19 item 4's base 97e2156d571bfa3b6cbe216eeb4f4b884ac9c58b fixes it.
4. **The finding** (ADV-2026-11-29-01 item 5) is entered in the ledger, and its node `recovery-offer-k-c43-deny-not-taken-in-the-laptop-shell` is in the plan.
5. **Next:** Amendment 35 item 10.

Read the last amendment first.

Nothing above is edited.

## Amendment 37 — 2026-11-29 — the custodian's: the commit of Amendment 35 item 10 at d54f74f9, the worker's report, its push runs: references only

*References only. Nothing above is edited.*

1. **The commit** is d54f74f9c85e117abe4759d0b2a880786247daeb on cut/b2-piece-1c-step-3-recovery-offer, from 66c9498656d4cf67183c262070befa4007cfc650, the one commit Amendment 35 item 10 names. The worker's report is filed at `state/consults/2026-11-29-b2-piece-1c-step-3-recovery-offer-k-c43-holds-the-folder-open-on-windows-worker-report.md`.
2. **What the report says** it ran at that commit, in the worker's shell: K-C43 passing; M-K43 and M-K43-A each failing K-C43, at the step each names; the kernel and SKP tests, clippy, fmt, the shell's verify, verify-mutation and the plan job's checks, each exit code 0. Its count is 5130 lines over 46 files.
3. **The push runs** at d54f74f9 have all ended in success, by gh run list (ADV-2026-11-28-10): Ported notices 46282750929, Rust fmt 46282750863, Governance CI — plan, queue, site 46282750872, Product CI — shell 46282750909, Product CI — Rust workspace 46282750889.
4. **Next:** Amendment 35 item 10: the reviewer's narrow read of the commit's code lines, then the run parts, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 38 — 2026-11-29 — the custodian's: the reviewer's narrow read of d54f74f9 filed; D-1's words next: references only

*References only. Nothing above is edited.*

1. **The read** of d54f74f9c85e117abe4759d0b2a880786247daeb against Amendment 35, the one its item 10 places after the commit and its push runs, is filed at `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-k-c43-commit-d54f74f9-reviewer-narrow-read.md`. Its first line: held; one finding. It is no gate verdict and takes no gate-log row.
2. **Its one finding, D-1** (Documentation, to be fixed before the merge, no code change): the doc of the Windows guard in `kernel/tests/recovery.rs` says more than the hold does. The read gives the exact Old and New pair. The words are the worker's, not the human's; Amendment 35 item 2 left the doc to the worker.
3. **Its observation,** no finding: the OS error 267 in `folder_names`'s doc rests on the red commit's filed hand-back alone, as Amendment 35 item 6 says.
4. **Next:** one worker commit of D-1's pair, comment lines only, and nothing else; its push runs green; then the run parts at that head, with E-RECOVER last at the port (Amendment 35 item 10).

Read the last amendment first.

Nothing above is edited.

## Amendment 39 — 2026-11-29 — the custodian's: the worker's commit of D-1 at 409f0c1a received: references only

*References only. Nothing above is edited.*

1. **The commit** 409f0c1ac20d53be8c52fca42661553aa5466145, received at 2026-11-29T21:26:17Z. It holds D-1's pair of the narrow read of d54f74f9, comment lines only, in `kernel/tests/recovery.rs`, and nothing else: one file, 4 lines added and 3 removed. Its report is filed at `state/consults/2026-11-29-b2-piece-1c-step-3-recovery-offer-amendment-38-d-1-commit-409f0c1a-worker-report.md`.
2. **Next** (Amendment 35 item 10): its push runs green; then the run parts at that head, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 40 — 2026-11-29 — the custodian's: the push runs at 409f0c1a green: references only

*References only. Nothing above is edited.*

1. **The push runs** at 409f0c1ac20d53be8c52fca42661553aa5466145 ended in success: Governance CI, Product CI — shell, Product CI — Rust workspace, Rust fmt and Ported notices, read at 2026-11-29T21:42:19Z.
2. **Next** (Amendment 35 item 10): the run parts at 409f0c1a, with E-RECOVER last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 41 — 2026-11-30 — the custodian's: main taken in, under ADV-2026-11-30-21 and ADV-2026-11-30-23: references only

*References only. Nothing above is edited.*

1. **The rulings:** ADV-2026-11-30-21 item 2, filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-21-the-store-nodes-c1-and-the-recovery-offers-series-it-waits-for-the-node-item-4-of-adv-30-19-withdrawn.md`, and ADV-2026-11-30-23 items 3 and 4, filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-23-pr-374-merged-the-recovery-offer-goes-on-suites-on-their-own-stores-the-s3-follow-up-node.md`. The run parts of Amendment 40 item 2 wait for them.
2. **The merge commit** of main at 3bef4ce5814ceabf50a93473b6bcf888ddfdfce5 over 409f0c1ac20d53be8c52fca42661553aa5466145 is a worker's (Sonnet), dispatched as logged at 2026-11-30T22:41:03Z (date -u, the hold note).
   - By git's own merge, one file conflicts: the e2e README, in one block at its end, where both sides appended sections. The branch's side holds words ruled under ADV-2026-11-27-30 item 3 and ADV-2026-11-27-31 item 6.
   - The resolution is by script, with no word written by hand: the branch's side whole, one empty line, then main's side whole.
   - The worker commits and runs npm ci and verify. The push waits for the advisor's word, because the conflict holds ruled words (ADV-2026-11-30-21 item 2).
3. **Next:** the push; the reviewer's narrow read of what the merge resolved, and whether the piece's own diff is unchanged; then the series, each suite on a store of its own by its own code, with no store line, no `LOCALAPPDATA` and no `SPATIAL_E2E_OWN_STORE` in a command (ADV-2026-11-30-23 item 4). E-RECOVER is last at the port.

Read the last amendment first.

Nothing above is edited.

## Amendment 42 — 2026-11-30 — the custodian's: the merge commit pushed, under ADV-2026-11-30-24: references only

*References only. Nothing above is edited.*

1. **The merge commit** is e164b31ac2a1efdf866da7445e650a12a94a89f5, with parents 409f0c1ac20d53be8c52fca42661553aa5466145 and 3bef4ce5814ceabf50a93473b6bcf888ddfdfce5. The worker's report is filed at `state/consults/gates/2026-11-30-b2-piece-1c-step-3-recovery-offer-main-in-at-3bef4ce5-worker-report.md`.
   - The e2e README at that commit is 126135 bytes, sha256 faeb7d0a61142c9c7926c62b86bc88d47879c0ca0badccff8b436657c51c950a.
   - The report's checks (a) to (e) each read EQUAL, and `npm run verify` exited 0 at that commit.
2. **The push** was made on ADV-2026-11-30-24 item 7, filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-24-pr-bs-closing-words-and-four-jobs-mutation-runs-pr-370s-readme-resolution-stands.md`. Item 8 of that ruling gives the rule for later merges that meet the scratch-store section.
3. **Next:** the reviewer's narrow read of the merge: what it resolved, whether the piece's own diff is unchanged, and the three things of ADV-2026-11-30-24 item 9. Then the series, by Amendment 41 item 3.

Read the last amendment first.

Nothing above is edited.

## Amendment 43 — 2026-11-30 — the custodian's: the reviewer's narrow read of the merge held: references only

*References only. Nothing above is edited.*

1. **The narrow read** of the merge commit e164b31ac2a1efdf866da7445e650a12a94a89f5 is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-merge-e164b31a-reviewer-narrow-read.md`. By it:
   - the README's resolution holds on each of ADV-2026-11-30-24 item 7's four points;
   - the files git merged without a conflict lost or doubled no line;
   - the piece's own diff is unchanged;
   - no launch in the merged tree reaches the user's own store unless the command sets `SPATIAL_E2E_OWN_STORE=1` (item 9);
   - the posture's three answers are `changes nothing`.
2. **Its findings:**
   - **F1** (Evidence): console's REGRESS' step starts two suites that attach to console's app. The store node's code refuses an attach without the word, so the step fails by construction where the base can be green. It goes to the advisor before the series (ADV-2026-11-30-23 item 4).
   - **F2 and F3** (Documentation): words of the scratch-store section, which is main's. On the branch they would make it a section both sides changed (ADV-2026-11-30-24 item 8), so they go to the advisor for the S3 node on main.
   - **F4** (Correctness of test code): in conditions-baseline, a file of milestone 5's PR A in the piece's base. It is for the series' reading and for PR A's owner.
3. **Next:** the series by Amendment 41 item 3, after the advisor's word on F1.

Read the last amendment first.

Nothing above is edited.

## Amendment 44 — 2026-12-01 — the custodian's: ADV-2026-11-30-25 on the narrow read's F1 to F4: references only

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-11-30-25, filed at `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-25-console-regress-red-since-pr-374-fixed-first-in-a-piece-of-its-own-the-recovery-offers-series-waits.md`. It answers the narrow read's four findings (Amendment 43).
2. **F1** is a defect of main's harness since PR 374 (item 1). It is fixed first, in a piece of its own on main (item 2). Until that fix is on main, no series runs `console` on a tree that holds 9295f1be (item 3).
3. **The series waits for that fix** (item 3, the advisor's answer (c)). Then this branch takes main in once more, by a merge commit, with the reviewer's narrow read of that merge. Then the series runs whole, with `console` in it.
4. **F2 and F3** go into the fix piece, not into the S3 node (item 4).
5. **F4** is known (item 5). The two conditions suites and `colour-refill` are not run in this branch's series. The series' brief and report name the three, with the reasons the item gives.
6. **Next:** the fix piece on main; then the merge, the narrow read and the series, in that order.

Read the last amendment first.

Nothing above is edited.

## Amendment 45 — 2026-12-01 — the custodian's: main taken in at 79b76a11, holding the fix, under ADV-2026-12-01-01: references only

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-12-01-01, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-01-pr-375-merged-console-runs-again-recovery-goes-on-only-a-starting-suite-sets-the-starter-store-two-s3-items.md` (items 2 to 4). The fix piece, PR 375, is merged as 9430ef4c.
2. **The merge commit** is 2b18cdad1a41a6836a17be44982c51cfdb17447f, with parents e164b31a and 79b76a11, and it is pushed. There was no conflict: its tree is git's own merge of the two heads. `npm run verify` exited 0. The worker's report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-main-in-at-79b76a11-worker-report.md`.
3. **The order at the port:** text-id's four runs come ahead of this branch's series (ADV-2026-12-01-02 item 8, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-02-text-id-step-corrected-with-the-reviewers-words-each-check-red-under-a-mutation-the-closing-count.md`).
4. **Next:** the reviewer's narrow read of the merge. Then the series, whole, without the two conditions suites and `colour-refill` (ADV-2026-11-30-25 item 5).

Read the last amendment first.

Nothing above is edited.

## Amendment 46 — 2026-12-01 — the custodian's: the narrow read of the merge 2b18cdad held: references only

*References only. Nothing above is edited.*

1. **The narrow read** of the merge 2b18cdad (ADV-2026-12-01-01 item 3) is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-merge-2b18cdad-reviewer-narrow-read.md`. It held. The tree is git's own merge, no line of either side is lost or doubled, and the piece's own diff is unchanged. Without the word, no suite starts or attaches the app on the user's own store. Its posture answers are `changes nothing` for all three.
2. **Its three findings** are Documentation, and none changes code. F1 and F2 are places that ADV-2026-12-01-01 item 6 already puts in the S3 node. F3 is a doc comment of main's in `console.mjs`, with the same gap as F1. It goes to the advisor in the daily batch, for the S3 node; it is not changed on this branch.
3. **Next:** the series, whole, without the two conditions suites and `colour-refill` (ADV-2026-11-30-25 item 5), after text-id's four runs at the port (Amendment 45 item 3).

Read the last amendment first.

Nothing above is edited.

---
## Amendment 47 — 2026-12-01 — the custodian's: F3 goes to the S3 node; the series is next at the port

*References only. Nothing above is edited.*

1. **F3** of the narrow read of 2b18cdad (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-merge-2b18cdad-reviewer-narrow-read.md`) goes to the S3 node `e2e-harness-scratch-store-follow-ups`, with ADV-2026-12-01-01 item 6's two items (ADV-2026-12-01-03 item 7, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-03-text-id-e-n1-closed-after-the-four-runs-b-waits-for-the-console-recovery-f3-to-the-s3-node.md`). It is placed in that node's PLAN summary, and it is not changed on this branch.
2. **The port:** text-id's four runs are done (its form's Amendment 28). This branch's series is next, whole, without the two conditions suites and `colour-refill` (ADV-2026-11-30-25 item 5). Text-id's one E-1 at its new head takes the port at the next boundary between two suites (ADV-2026-12-01-03 item 5).

Read the last amendment first.

Nothing above is edited.

---

## Amendment 48 — 2026-12-01 — the custodian's: the series at 2b18cdad stopped at suite 1; to the advisor before a second start

*References only. Nothing above is edited.*

1. **The series** at 2b18cdad stopped. Its tester's report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-series-at-2b18cdad-tester-report-stop.md`. Suite 1, `admission-remediation`, ended at the attach wait twice, first as the warm-up and again after the brief's build wait, with no step line. By the brief that is a VOID and a stop. The other 26 did not run. Both npm ci runs, the two builds and the release build exited 0, the release build in 20m 18s.
2. **A premise of the brief did not hold,** and it was the custodian's. The brief said the debug build that a launch starts goes on after the suite exits. It ended with the suite's exit, so the build wait found no build. On this new target the debug build is not done in two 300 s windows.
3. **To the advisor,** as a stop before a second start, sent as logged at 2026-12-01T07:17:36Z (the hold note). The custodian's proposal: the debug profile built first, by one cargo build with no app started, in a shared hold; then the series from suite 1 as briefed.
4. **Text-id's E-1** at its new head took the port at this series' first boundary while its tester waited (the text-id form's Amendment 31).
5. **Next:** the advisor's word.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 49 — 2026-12-01 — the custodian's: ADV-2026-12-01-04 rules (B); the series' second start, with the debug build before suite 1

*References only. Nothing above is edited.*

1. **The ruling** ADV-2026-12-01-04 is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-04-recovery-debug-build-before-suite-1-text-id-architect-words-commit-reviewer-the-count-thirteen.md`. Its items 1 to 4 are this piece's:
   - the VOID of Amendment 48 stands;
   - the debug profile is built before suite 1, by one command with no app started, in one shared hold, bounded at 45 minutes, with D: read first;
   - then the series runs from suite 1 as briefed;
   - from now on, each series on a target with no debug exe has this build before suite 1. The warm-up rule stays.
2. **The second start** is dispatched to a tester at 2b18cdad, as logged at 2026-12-01T07:34:11Z (the hold note), with its logs in D:/wt-data/recov/rs2-1201. Its brief is the first start's with two changes. It adds the build as a step before suite 1 and removes the build wait. At suite 1's launches, it lists what cargo is compiling (item 3).
3. **Next:** the series' report.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 50 — 2026-12-01 — the custodian's: the second start stopped at the C: floor after two green suites; to the advisor

*References only. Nothing above is edited.*

1. **The second start** at 2b18cdad stopped before suite 3. Its tester's report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-series-second-start-at-2b18cdad-tester-report-stop.md`.
   - The debug build (Amendment 49) exited 0.
   - Suites 1 and 2 (admission-remediation, attributes) are green, with no warm-up.
   - After suite 2, C: read under its floor of 40960 MB, so nothing further started. Suites 3 to 27 and both instruments were not run.
2. **To the advisor,** as a stop needing a ruling, sent as logged at 2026-12-01T08:15:39Z (the hold note). The custodian's proposal: with no app running, remove the webview's two browser caches in the app's folder on C:, which refill by themselves, by literal paths. Then the series restarts from suite 3, at the same head and target.
3. **Next:** the advisor's word.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 51 — 2026-12-01 — the custodian's: ADV-2026-12-01-05; the two webview caches removed; the series goes on from suite 3

*References only. Nothing above is edited.*

1. **The ruling** ADV-2026-12-01-05 is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-05-recovery-c-floor-two-webview-caches-may-go-series-from-suite-3-text-id-merge-request-at-its-turn.md`. It grants the custodian's (A) on conditions. The stop was right, and the floor stands.
2. **The removal** (its item 2), by the custodian, in the main session:
   - At 2026-12-01T08:28:00Z, before it:
     - a listing of `Default` by names alone showed both names;
     - no LISTENING row was on 5180 or 9223, no app process ran, and no webview process named the app's data folder.
   - The two folders were removed by literal paths, from 2026-12-01T08:28:13Z to 2026-12-01T08:28:13Z, exit code 0, within the bound. No hook refused it. Afterwards a listing found neither path. The paths were:
     - `C:\Users\<user>\AppData\Local\dev.spatialide.shell\EBWebView\Default\Code Cache`
     - `C:\Users\<user>\AppData\Local\dev.spatialide.shell\EBWebView\Default\Cache`
   - C: read 40931 MB before and 41464 MB after.
   - Nothing else of the app's folder was opened, moved or removed for it. Before the question, the custodian had sized the app's folder and its subfolders, by names and sizes alone, for the account it gave.
3. **The series goes on from suite 3** (its item 4), at the same head and target, with no new build. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T08:31:07Z (the hold note).
   - Suites 1 and 2 stand.
   - The brief has the tester read C: at each boundary between two suites, with each figure in the report. A second stop on C: comes to the advisor, and the tester removes nothing to make room.
4. **Its item 6** (a proposed node: a launched app's webview data in a folder of the run's own) goes to the custodian's daily batch. Under its item 7, the advisor tells the human.
5. **Next:** the series' report.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 52 — 2026-12-01 — the custodian's: the series from suite 3 ended with 24 green and recover red on its first run, a finding; ADV-2026-12-01-08; the diagnosis; the removal

*References only. Nothing above is edited.*

1. **The series from suite 3** at 2b18cdad ended. Its tester's report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-series-from-suite-3-at-2b18cdad-tester-report-recover-red.md`.
   - 24 suites are green, two of them from the first part, and both instruments exited 0.
   - `recover` (E-RECOVER) is red, on its first run on record. It is not void: it printed its step lines and ran once.
   - conditions, conditions-baseline and colour-refill were not run, under ADV-2026-11-30-25 item 5.
2. **C:** stayed above its floor of 40960 MB at every boundary. It read 41457 MB at the start, 41337 MB at its lowest (after source-watch-idle) and 41343 MB at the end. D: went from 39886 to 37320 MB. The report gives each boundary.
3. **The red is a finding** (ADV-2026-12-01-08 item 1, under the human's message of 2026-11-22, `state/directives/2026-11-22-the-humans-message-the-idle-time-work-flaky-tests-are-findings-the-cancel-node-subagent-compaction-guardian-and-monitor-a-property-testing-trial.md`).
   - The test: `frontends/shell/e2e/recover.mjs`, its step RECOVER, at 2b18cdad.
   - The failing assertion, as printed: `[RECOVER] FAIL (40830ms): no .recovery-entry-text appeared at start`.
   - The evidence: the report above; the logs rs-37-* in D:/wt-data/recov/rs2-1201; the suite's kept store `<temp>\spatial-recover-1btsO7`.
   - The investigation node: recovery-offer-recover-red-at-2b18cdad. Its ledger entry is 1201aa.
   - `recover` is not started again until its cause is named. No retry, sleep, longer bound or skip is a correction. DISCARD and E-RECOVER's mutation are still owed (its item 3).
4. **To the advisor** as a red before any second start, sent as logged at 2026-12-01T09:38:05Z (the hold note). The ruling ADV-2026-12-01-08 is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-08-recover-red-on-its-first-run-a-finding-the-reviewers-diagnosis-the-removal-after-one-check-the-sweep-starts.md`.
5. **The diagnosis** (its item 2): the reviewer (claude-opus-5-5), reading only, at 2b18cdad, dispatched as logged at 2026-12-01T09:44:04Z (the hold note). Its report path is `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-at-2b18cdad-reviewer-diagnosis.md`.
6. **The removal** (ADV-2026-12-01-06 item 1; ADV-2026-12-01-08 item 4), by the custodian, in the main session:
   - The check first: the recover run's log names a store at each of its two launches, and both lines name `spatial-recover-1btsO7`. That folder stays until the red is closed.
   - From 2026-12-01T09:44:48Z to 2026-12-01T09:44:49Z, with no app process and no LISTENING row on 5180 or 9223, these went by literal paths under <temp>, each with exit code 0:
     - the series' 19: `spatial-store-9btxwA`, `spatial-store-Bbtcrr`, `spatial-store-BkzY0I`, `spatial-store-FNcHUy`, `spatial-store-H1KKFZ`, `spatial-store-J30S8D`, `spatial-store-Oo1oIS`, `spatial-store-PF5IFV`, `spatial-store-RqHhLs`, `spatial-store-Rz3xxr`, `spatial-store-bolIHR`, `spatial-store-dM60oC`, `spatial-store-drSk3i`, `spatial-store-irc5rK`, `spatial-store-jMlEcg`, `spatial-store-nieKyr`, `spatial-store-p5YdnT`, `spatial-store-sDq9q2`, `spatial-store-u5nCxM`;
     - `spatial-store-lModJx`, from the second start.
   - The store node's six were already absent: `spatial-store-1jRxLg`, `spatial-store-aa3UsD`, `spatial-store-Uh2P6f`, `spatial-store-RUIzM3`, `spatial-store-MiLgG9`, `spatial-store-HgIlqY`.
   - C: read 41339 MB before and 41340 MB after.
   - The publish suite's outputs under the worktree's `target` folder may go now that this report is filed, if no record cites a file among them.
7. **Next:** the reviewer's diagnosis, then the advisor (its item 3).

Read the last amendment first.

Nothing above is edited.

---

## Amendment 53 — 2026-12-01 — the custodian's: the reviewer's diagnosis of recover's red, undecided, to the advisor; ADV-2026-12-01-09: the deciding run allowed; the kept store copied

*References only. Nothing above is edited.*

1. **The diagnosis** (ADV-2026-12-01-08 item 2) is filed at the path Amendment 52 item 5 names. It reads only, at 2b18cdad, and its first word is undecided: by reading, the most probable cause is in the product, and reading cannot say whether it fired in this run.
   - The store the listing read is the suite's own scratch store, the folder the first launch wrote. No STOP.
   - The mechanism it names, its section 2: the dev build mounts the offer twice, so two start listings run at once, and one listing's lock on the history is read by the other as another run's, so the counted reply can be empty.
   - Of the named candidates, one is in (the list came back with no session) and the rest are out, except an untyped failure, which it finds no trigger for and the logs cannot exclude.
   - It names one run that would decide, which comes to the advisor before it runs, and where a correction would go: the kernel, the protocol document's words and the shell, with no suite change.
2. **To the advisor** with the report's path (its item 3), sent as logged at 2026-12-01T10:06:10Z (the hold note).
3. **ADV-2026-12-01-09** is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-09-recover-red-the-deciding-run-allowed-with-its-bounds-the-corrections-route-if-it-names-the-race.md`. The one run that decides is allowed, with its bounds (its item 3). It is a run for a diagnosis, no run of the suite, and neither green nor red. Its outcome decides what follows (its item 4). If it names the race, the correction goes ahead by its items 5 to 9; any other outcome goes to the advisor first.
4. **The kept store's copy** (its item 3), by the custodian, at 2026-12-01T10:12:26Z: `<temp>\spatial-recover-1btsO7`, 9 files, to `D:/spatial-ide-local-evidence/recover-red-store-1201/spatial-recover-1btsO7`, each file's sha256 the same in both places. The history's sha256 is bffc814ecf8cbab8e78ce5d31928da4e491f1365239463bb3c0213ea547d3468, and that of `locations.json` is eeee865aefb94c89352ed337644732aabac85fb784987e6baeee661056d5296e. The copy is the evidence.
5. **Next:** the deciding run, by a tester, at the port. `recover` itself is not started again before the correction.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 54 — 2026-12-01 — class 9 under ADV-2026-12-01-09 item 5: the deciding run named the cause, two start listings of one run reading each other's lock; the correction's tests and paths

*The custodian's, under ADV-2026-12-01-09 item 5, before any code of the correction. Lines are cited at 2b18cdad. Rulings are cited by id and item. The diagnosis's mechanism is given in the custodian's words, not quoted. Nothing above is edited.*

1. **Authority.** ADV-2026-12-01-09 items 4 and 5, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-09-recover-red-the-deciding-run-allowed-with-its-bounds-the-corrections-route-if-it-names-the-race.md`. The investigation node is recovery-offer-recover-red-at-2b18cdad (Amendment 52 item 3).
2. **The deciding run** (its item 3), by the tester-high (claude-sonnet-5-5), at 2b18cdad, on the kept store, one launch, from 2026-12-01T10:31:28Z to 2026-12-01T10:32:11Z by its run log. Its report and its script are filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-at-2b18cdad-deciding-run-tester-high-report.md`.
   - (a) No entry appeared in the offer in 30057 ms from mount-ready.
   - (b) The Console held two `list_recoverable` rows, both `ok`, with no error and no refusal, each with the request `{"skp":"skp/0.18","dataset":null}`.
   - (c) One call alone, after (b), through the page's own invoke, returned one record, `unsaved-8895eac7c685464c1c9d1a9f02f644ff`, with `more` false.
   - The sessions folder's two files had the same sizes and sha256 before and after. Recover and Discard were not clicked. The run ended by its own rule, at the first launch with no entry.
   - Its departures, as it reports them: the hold's two lines were not captured, and the completion notice gave exit code 0; one edit to the script before it ran, none after. The launch added three npm debug logs under the kept store's `npm-cache/_logs`, outside its sessions folder. The evidence copy on D: (Amendment 53 item 4) was not touched.
3. **The cause is named** (its item 4, first case): the race the diagnosis describes, in the product. In the custodian's words, from the diagnosis's section 2 (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-at-2b18cdad-reviewer-diagnosis.md`):
   - In a development build the offer is mounted in React's strict mode (`frontends/shell/src/bootstrap.tsx`, line 26), so its effect (`frontends/shell/src/project/RecoveryOffer.tsx`, lines 144-161) runs twice, and two start listings of one run are under way at once.
   - A listing probes a record by taking its lock with `try_lock` (`kernel/src/recovery.rs`, line 157). A probe that finds the lock taken reads the record as busy (line 159), and the walk skips a busy record (line 374) without setting `more`. The probe that took the lock holds it until line 578.
   - So while one listing holds the record's lock, the other reads it as another run's and answers with no record and `more` false. The run shows such an answer reaching the offer while the record was there to offer.
   - The header of `kernel/src/recovery.rs` (line 13) says that a record whose lock is held is another run's, and SKP-V0's lines on a start speak of another run (line 1555 among them). Here the holder was the same run. Which of those words are true once the correction is in is the architect's to say (its item 5).
4. **The paths** (its item 5: the paths the tests add). Every file is already in §2.11, in its group, and no file is added.
   - kernel product, `kernel/src/recovery.rs`: how one run's listings stop reading each other's lock, in `list_recoverable` and the walk, as the architect's consult says;
   - kernel tests, `kernel/tests/recovery.rs`: K-C44;
   - shell product, `frontends/shell/src/project/RecoveryOffer.tsx`: what S-12 asks;
   - shell tests, `frontends/shell/src/project/RecoveryOffer.test.tsx`: S-12;
   - e2e, `frontends/shell/e2e/recover.mjs`: the one addition of item 5 below;
   - protocol, `protocol/skp/SKP-V0.md`: only a word the advisor rules after its Old and New (its item 5, Words).
   - **Not edited:** `frontends/shell/src/bootstrap.tsx`, so the offer stays mounted in strict mode; `frontends/shell/src-tauri/**`; `frontends/shell/src/App.tsx`; every other existing test and its assertions; any manifest, lockfile or workflow. A path outside this list needs an amendment of its own before it is touched.
   - **Lines** are counted by §2.11's command in their groups. An overrun is class 8.
5. **The rows** (class 9). Each test is committed and run red at a named commit before its code (its item 5).
   - **K-C44** (`kernel/tests/recovery.rs`): two start listings of one run that overlap; each offers the record. How the test makes them overlap is the worker's, after the consult.
     - **M-K44:** the correction's kernel change undone in the worker's shell; K-C44 red.
   - **S-12** (`frontends/shell/src/project/RecoveryOffer.test.tsx`): the offer mounted in strict mode, with a list that is refused, writes the `recover-list-refused` line once. By the advisor's read it writes it twice today. Amendment 31 item 9 (e) named the two lines and did not change them; this row changes that, under ADV-2026-12-01-09 item 5.
     - **M-S12:** the correction's shell change undone in the worker's shell; S-12 red.
   - **`recover.mjs`, one addition, with no row of its own** (it asserts nothing): when the wait for the offer fails, the suite prints the Console's `list_recoverable` rows with their outcomes. No assertion of the suite changes, and E-RECOVER's row is as it was.
   - No retry, sleep, longer bound or skip is part of the correction, in the product, the tests or the suite.
6. **The route** (its items 5 to 9), in order:
   1. this amendment;
   2. the architect's consult, reading only, on the kernel's part, with the three questions of its item 5;
   3. a word that must change goes to the advisor as Old and New before the commit;
   4. one correction by one worker: the tests red at a named commit, then the code;
   5. its push runs green, then the reviewer's narrow read of its code lines;
   6. at the port: `recover` alone and whole (RUN-1, RECOVER and DISCARD; a red stops it and goes to the advisor); then E-RECOVER's mutation; then each suite the narrow read names as one the correction can reach. A green suite of the series at 2b18cdad stands only where the narrow read says the correction cannot change what that suite shows;
   7. the two gates' run parts at the corrected head, each with the posture's three sentences for the correction too.
   - The investigation node stays open until `recover` is green at the corrected head and an amendment records the cause with what showed it (its item 9).
7. **Next:** the architect's consult.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 55 — 2026-12-01 — the custodian's: the architect's consult on the kernel's part filed; five points to the advisor before any worker

*References only. Nothing above is edited.*

1. **The consult** (ADV-2026-12-01-09 item 5, its second step) is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-kernel-part-architect-consult.md`. It read only, at 2b18cdad, with its records at the commit of Amendment 54. It recommends one process-wide gate in `kernel/src/recovery.rs`, taken by `list_recoverable`'s two arms and by the probe sections of `recover_session` and `discard_recoverable`, with no new file, wire change, capability or dependency. It finds that the shipped build can meet the race, and that two of the words it was asked about must change.
2. **To the advisor,** as a question needing a ruling, sent as logged at 2026-12-01T11:12:39Z (the hold note), with five points:
   - whether the gate's Recover and Discard part, beyond Amendment 54 item 4's words, is built;
   - the two words to change, each with its Old and the architect's draft New (its section 3);
   - the route of a finding outside Amendment 54, pre-existing and not the race: the twin check reads a project's record this run holds as locked (its section 3);
   - how K-C44's red stands first, since the kernel offers no seam that makes two listings overlap for certain without a sleep, and a retry is barred (its section 1);
   - that in the development build the open's offer is also mounted twice, so earlier greens of suites that read a project's offer did not rule the race out (its sections 1 and 4).
3. **Next:** the advisor's ruling. No worker is dispatched before it.

Read the last amendment first.

Nothing above is edited.

---

## Amendment 56 — 2026-12-01 — class 9 under ADV-2026-12-01-10 and ADV-2026-12-01-11: the gate in the three entry points; K-C44 as two tests and two further rows, each red certain; the waits; the words; the suites that read an offer; the twin check's node

*The custodian's, before any code of the correction. Rulings are cited by id and item. The ruled words are in the filed rulings, byte for byte, and are not copied here. Nothing above is edited.*

1. **Authority.** ADV-2026-12-01-10, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-10-recover-correction-the-gate-in-three-entry-points-k-c44-as-two-tests-offer-suites-run-again.md`, and ADV-2026-12-01-11, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-11-recover-correction-the-words-in-three-places-the-twin-check-a-node-of-its-own.md`. Between them they rule the five points of Amendment 55 item 2. The consult is the one Amendment 55 item 1 names. ADV-2026-12-01-12, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-12-correction-of-record-to-adv-2026-12-01-11-where-the-consult-was-read.md`, corrects the record of where ADV-2026-12-01-11 read the consult; no item of that ruling changes.
2. **The gate** (ADV-2026-12-01-10 item 2). One gate for the process, as the architect's consult designs it (its section 1, way A), in `kernel/src/recovery.rs`:
   - taken by `list_recoverable` in both arms, and by the probe sections of `recover_session` and `discard_recoverable`;
   - never held across the open;
   - always taken before the state lock.
   - This widens Amendment 54 item 4's first path to the two further entry points, in the same file. No file is added.
3. **The waits the gate adds** (ADV-2026-12-01-11 item 6), as the consult's section 4 lists them:
   - a listing, a Recover and a Discard can each wait for one listing;
   - the wait is never on the canvas: it is on the blocking thread that the shell's command already runs the call on;
   - a cancel that arrives while a Recover waits at the gate finds no key yet.
   - Both gates read these against docs/01 in their run parts.
4. **The rows** (class 9). They replace Amendment 54 item 5's K-C44 and M-K44. Each row's red is certain. A red that depends on how threads fall is not a row's red, and no red test is started again to show red (ADV-2026-12-01-10 item 3).
   - **K-C44a**, the listing's proof, in the own test module of `kernel/src/recovery.rs`, with no new `pub` item: the records a listing has probed are held only under the gate. The ruling gives one shape: while a walk's records are held, the gate cannot be taken, and once they are dropped it can. The shape is the worker's.
     - **M-K44:** the gate not taken in `list_recoverable`; K-C44a red at each run.
   - **K-C44b**, the behaviour beside it, in `kernel/tests/recovery.rs`: two listings of one run released together, over many rounds in one run of the test; each round's two replies offer the record; green with the gate.
     - Under M-K44 its result is recorded as it falls, red or green, with the round at which it failed. It is not the row's proof, and a green of it under M-K44 is no finding.
   - **K-C45**, Recover's proof: the probe section of `recover_session` runs only under the gate, shown by a test whose red is certain. Its shape and its place, the file's own test module or `kernel/tests/recovery.rs`, are the worker's.
     - **M-K45:** the gate not taken in `recover_session`; K-C45 red at each run.
   - **K-C46**, Discard's proof: the same for `discard_recoverable`.
     - **M-K46:** the gate not taken in `discard_recoverable`; K-C46 red at each run.
   - **The red commit** holds the gate declared and not yet taken, so that each proof is red by its assertion and not by a compile error.
   - **If no such test is found within the caller rule,** the worker stops, and it goes to the advisor. No pause hook is added for a test.
   - **S-12, M-S12 and `recover.mjs`'s one addition** stand as Amendment 54 item 5 has them (ADV-2026-12-01-10 item 5). No retry, sleep, longer bound or skip is part of the correction, as that item says.
5. **The words** (ADV-2026-12-01-11 items 1 to 5), each byte as the filed ruling gives it, in the correction with the code or after it, never before:
   - the header of `kernel/src/recovery.rs`: two whole lines go and seven come (its item 2);
   - the comment above `twin_check` in the same file: two whole lines go and two come (its item 3);
   - `protocol/skp/SKP-V0.md`: the one span in the table's row for `skp.recoverable_record_locked` (its item 4). SKP-V0's other three lines that say "another run" do not change. If SKP-V0's own practice asks for a line in a version's entry for a change of words, that line goes to the advisor before the commit.
   - **Not changed:** `protocol/skp/src/v0/error.rs` and `frontends/shell/src/admission/formatRefusal.ts` (its item 5). Neither is on the paths.
6. **The narrow read** says of each proof, in so many words, whether its red under its mutation is certain, and why (ADV-2026-12-01-10 item 3).
7. **At the port** (ADV-2026-12-01-10 item 4; it adds to ADV-2026-12-01-09 item 7 and to step 6 of Amendment 54 item 6): each suite that reads an offer, at a start or at a project's open, runs again at the corrected head. `second-open` is one. The narrow read names the others, and says for each whether one of its checks could have passed because the race hid an offer. Such a check is named in its report.
8. **The twin check and a record this run holds** (ADV-2026-12-01-11 items 8 and 9) is a node of its own, opened on main in this commit at grade S3: recovery-candidate-check-reads-this-runs-record-as-locked. It is not the race and is not in this correction. Its first step is the architect's read, reading only; then the advisor rules where it is corrected. It may run beside the worker and holds nothing. Until it is ruled, the words of item 5 say what the kernel does there.
9. **Next:** the correction, by one worker-high, on Amendment 54 item 6's route as this amendment widens it: the four proofs and S-12 red at a named commit, then the code and the words.

Read the last amendment first.

Nothing above is edited.

## Amendment 57 — 2026-12-01 — the custodian's: the correction pushed at d59ac680; two departures and the twin check's read to the advisor

*References only. Nothing above is edited.*

1. **The worker-high's report** is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-worker-high-report.md`. By git, the red commit 5a00f4c01d718657e4fa2354f316c995ac2fb1f7 and the green commit d59ac680200dafb23ac1cfdb1288831163ea31a7 sit on 2b18cdad1a41a6836a17be44982c51cfdb17447f, and change the six files Amendment 56 names, 240 lines in and 9 out.
2. **Its departures, to the advisor** (its section "The design and the departures"):
   - departure 1: in `recover_session` and `discard_recoverable` the gate is taken before the reservation, not from the probe, which Amendment 56 item 2 names, so that K-C45 and K-C46 have a red that is certain;
   - departure 2: no version line in SKP-V0, by the report's reading of its practice (ADV-2026-12-01-11 item 4);
   - K-C44a's shape, as the report's section on timing gives it, proves that the gate is held before the first probe and free at return, and not that it is released only after the records drop.
3. **The twin check's read** is filed at `state/consults/gates/2026-12-01-recovery-candidate-check-reads-this-runs-record-as-locked-architect-read.md`. It finds the twin check reached in ordinary use, recommends way 1, and finds the three words of ADV-2026-12-01-11 items 2 to 4, now in the code at d59ac680, untrue under way 1. To the advisor, with whether way 1 joins this correction (its item 9).
4. **Next:** the reviewer's narrow read at d59ac680 (Amendment 56 item 6), then the suites that read an offer (its item 7). D: holds 32050 MB against its floor of 30720.

## Amendment 58 — 2026-12-01 — class 2 and class 9 under ADV-2026-12-01-15: the gate before the reservation; K-C44a's row; way 1 on this branch, a second pass before the port

*Class 2 for items 2 and 3; class 9 for items 5 to 7. The ruling's words are in its file. Nothing above is edited.*

1. **Authority:** ADV-2026-12-01-15, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-15-recover-correction-both-departures-stand-k-c44a-row-corrected-way-1-a-second-pass-before-the-port.md`.
2. **Class 2, the gate's place** (its item 1). Amendment 56 item 2 named the probe; in `recover_session` and `discard_recoverable` the gate is taken before the reservation, as at d59ac680. The order, the gate and then the state lock, and the gate never held across the open, stand. SKP-V0 takes no line in its entry for the change of words (its item 2).
3. **Class 2, Amendment 56 item 4's row K-C44a** (its item 3), corrected to say: K-C44a is the proof that a listing holds the gate before its first probe and that the gate is free when it returns, in both arms. That the gate is held until the listing's own locks are dropped is not proven by it. That half rests on the two gates' read of where the gate is dropped, and on K-C44b.
4. **One more mutation, in the reviewer's narrow read of d59ac680, run once** (its item 3): **M-K44L**, the gate dropped in `list_recoverable` right after the state lock's block, before the walk. K-C44b's result is recorded as it falls, with its round; it is evidence and no proof. If K-C44b is green under it, the advisor is told before the port.
5. **Class 9, way 1** (its items 4 to 6). In a start's dedupe and in Recover's twin check, this run's names are read after the `<hex>` names, and a project's record this run holds is no candidate: it is not probed and not read. Way 2 is not taken. The rows, in `kernel/tests/recovery.rs`, from the real shape the architect's read gives (three runs with the real save and the real project open):
   - **K-C47:** Recover of the start's entry is accepted where it is refused as locked at d59ac680. **M-K47:** this run's names not removed from the candidates in the twin check; K-C47 red.
   - **K-C48:** a second start's list in the third run, standing for a reload, lists the record with `more` false where it is withheld at d59ac680. **M-K48:** the names not removed from the candidates in the dedupe; K-C48 red.
   - Each is committed and run red at a named commit before its code, and its red is certain. K-C27 keeps its assertion; a call whose text changes because `dedupe` takes one more argument is no changed assertion.
   - One line in the test module's comment on `ONE_AT_A_TIME`, in the worker's words: a unit test of this crate that calls one of the three entry points takes it too.
   - The paths: `kernel/src/recovery.rs`, `kernel/tests/recovery.rs` and `protocol/skp/SKP-V0.md`, all on §2.11's list. No change on the wire.
6. **The words** (its item 7), each byte as the filed ruling's fences give it, each Old as it stands at d59ac680, in the code's commit or the next: the header of `kernel/src/recovery.rs` (four whole lines go and four come); the comment above `twin_check` (two go and two come); SKP-V0's row for `skp.recoverable_record_locked` (one span). A clause the code does not meet goes to the advisor before the words are committed. For SKP-V0's lines on a start and on the order of checks that way 1 makes untrue for a twin this run holds, the worker gives each Old and New with its check against the code, and they go to the advisor before they are committed.
7. **The route** (its item 6): this amendment; the reviewer's narrow read of d59ac680, with M-K44L; one worker on the head that read leaves, the tests red and then the code with the words; then the reviewer's narrow read of the pass. The port runs once, at the head that holds both passes; nothing runs at the port at d59ac680. The twin check's node is worked on this branch and closes with the second pass; what it carried for P6 goes to the P6 list (its item 8).
8. **Next:** the narrow read's return, then M-K44L.

## Amendment 59 — 2026-12-01 — the custodian's: the reviewer's narrow read of d59ac680 filed; its five findings placed

*References only. Nothing above is edited.*

1. **The read** is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-reviewer-narrow-read.md`. Its first line gives the reds of K-C44a, K-C45, K-C46 and S-12 as certain, departure 1 as keeping Amendment 56 item 2, the words as equal, five suites named, the posture's three answers as changes nothing, and five findings, none stopping the port.
2. **F1, F2 and F3** (Documentation, must-fix before the merge; the worker's words in K-C44a's comment, `SEEN_WITHIN`'s and `ONE_AT_A_TIME`'s): the second pass's worker applies the read's replacements. F3's replacement holds the line ADV-2026-12-01-15 item 3 asks for in the comment on `ONE_AT_A_TIME` (Amendment 58 item 5).
3. **F4** (Evidence): answered by ADV-2026-12-01-15 item 3, K-C44a's row as Amendment 58 item 3 corrects it, with M-K44L beside it.
4. **F5** (the header's sentence that a lock a probe meets is another run's): that sentence goes under Amendment 58 item 6, whose New for the header no longer says it.
5. **Next:** M-K44L, run once by the reviewer as a step of this read; then the second pass on the head this read leaves, d59ac680.

## Amendment 60 — 2026-12-01 — the custodian's: M-K44L's result filed; the second pass dispatched

*References only. Nothing above is edited.*

1. **M-K44L** (Amendment 58 item 4), run once by the reviewer, is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-reviewer-m-k44l-addendum.md`: under the gate dropped right after the state lock's block in `list_recoverable`, K-C44b went red at round 1 of 200, listing 1. It is evidence and no proof. It was not green, so ADV-2026-12-01-15 item 3's message before the port is not owed. The file is restored at d59ac680's bytes.
2. **The second pass** (Amendment 58 items 5 to 7, with Amendment 59 item 2) went to one worker-high on d59ac680, as logged at 2026-12-01T13:36:55Z (date -u, the hold note).
3. **Next:** the worker's report; SKP-V0's sentences on a start and on the order of checks to the advisor before they are committed; then the reviewer's narrow read of the pass; then the port, once.

## Amendment 61 — 2026-12-01 — class 9 under ADV-2026-12-01-17: the shell's part, a refused list logged whether or not its offer is current; ADV-2026-12-01-16's stop at the floor

*Class 9 for items 2 and 3, declared before their code. The rulings' words are in their files. Nothing above is edited.*

1. **Authority:** ADV-2026-12-01-17, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-17-recover-correction-a-refused-list-logged-whether-or-not-current-s-12-gains-a-case.md`, which replaces ADV-2026-12-01-10 item 5 (Amendment 56's shell row); and ADV-2026-12-01-16, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-16-room-on-c-the-floor-stands-caches-before-each-series-main-target-on-three-conditions-webview-form-not-now.md`.
2. **The shell's part, from now** (ADV-2026-12-01-17 item 6). In `frontends/shell/src/project/RecoveryOffer.tsx`, one refused list of one offer writes one `recover-list-refused` line, whether or not the offer is still mounted when the refusal arrives; in strict mode the two calls of one offer write one line between them. Whether a refusal is logged does not depend on `current`. How is the worker's.
3. **The rows**, in `frontends/shell/src/project/RecoveryOffer.test.tsx`:
   - **S-12a** (S-12 as it stands): strict mode with a refused list writes one line.
   - **S-12b:** an offer unmounted before its list is refused writes one line. Its red at d59ac680 is certain, by the ruling's read, and is run at a named commit before the code.
   - **M-S12** is restated for the new code, so that each of S-12a and S-12b is red under it or under a mutation of its own (M-S12a, M-S12b).
   - Both files are on §2.11's list. It is one more commit on the second pass (or in it), before the pass's narrow read; from frontends/shell, `npx vitest run src/project/RecoveryOffer.test.tsx` and `npm run verify` run green after it.
4. **F1 to F5** stand as Amendment 59 places them (ADV-2026-12-01-17 items 1 to 3).
5. **At the floor** (ADV-2026-12-01-16 item 6): when C: reads under 40960 MB, no heavy run and no new agent starts, and each running agent stops at its next boundary; work goes on when C: reads above it again.
6. **Next:** the second pass's report; then the shell's commit under items 2 and 3; then the reviewer's narrow read of the pass; then the port, once.

## Amendment 62 — 2026-12-01 — class 8 after the fact and class 9 before the push under ADV-2026-12-01-18: §2.11's figures; SKP-V0's two sentences; the second pass's report

*Class 8 for item 2; class 9 for items 3 and 4, declared before the push. The ruling's words are in its file. Nothing above is edited.*

1. **Authority:** ADV-2026-12-01-18, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-18-recover-second-pass-figures-declared-before-the-push-skp-v0-two-sentences-ruled.md`. The second pass's report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-way-1-at-ea908c70-worker-high-report.md`: red e6dc1628, green ea908c70, not pushed, stopped at the kernel product figure.
2. **Class 8, after the fact.** By the worker's count over the base Amendments 32 and 34 use, the kernel product group (`recovery.rs`, `session_history.rs`, `lib.rs`) stood at 1,597 at d59ac680, past Amendment 32 item 5's 1,460, with no figure declared for it.
3. **Class 9, the figures from here** (its item 2):
   - kernel product: at most 1,620 (1,605 at ea908c70);
   - kernel tests: 1,510, as it stands (1,454 at ea908c70);
   - protocol: at most 335, for the two sentences of item 4 (325 at ea908c70);
   - the shell's product and tests groups: their figures as they stand, 528 and 550 (Amendment 32 item 5). By the custodian's run of `git diff --numstat 97e2156d...ea908c70`, shell product is 396; shell tests is 490 by §2.11's list, or 508 with the three test files that Amendment 32's 452 also counted (`RefusalBlock.test.tsx`, `admitDataset.test.ts`, `saveProject.test.ts`). Together they take at most 60 lines more, for ADV-2026-12-01-17 item 6 (Amendment 61 items 2 and 3), and the tests group at most 42 more on the larger count;
   - the totals move by these lines and no other; the closing amendment gives each count at the final head. A count that would pass one of these goes to the advisor before the commit, and each brief for a commit of this piece gives the group's count and its figure.
4. **SKP-V0's two sentences** (its item 4), byte for byte as the filed ruling's fences give them: one sentence added to the bullet on a start, directly after the sentence that ends "it is offered at the project's open."; and one span in the order of checks, step (3). They go in the pass's push or in the next commit.
5. **Next** (its items 3 and 7): SKP-V0's two sentences, in the pass's push or the next commit; the pass pushed; the shell's commit; the reviewer's narrow read of the pass; then the port, once. While C:'s room lasts, nothing else starts.

## Amendment 63 — 2026-12-01 — the second pass pushed at ffef215f: the counts at its head against Amendment 62's figures; next the narrow read

*A record of the push. No class. Nothing above is edited.*

1. **The report** is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-pushed-at-ffef215f-worker-high-report.md`. The branch is at ffef215faf2a6291701f5d2d16055fc099cb9d9c: cc33d793 (SKP-V0's two sentences, Amendment 62 item 4), 170bb0f9 (S-12b, red at cc33d793 by assertion) and ffef215f (the shell's part, Amendment 61 item 2), on ea908c70.
2. **The counts** at the head, by the worker's run of `git diff --numstat 97e2156d...HEAD` (Amendment 62 item 3): kernel product 1,605 of 1,620; kernel tests 1,454 of 1,510; protocol 325 of 335; shell product 399 of 528; shell tests 503 by §2.11's list and 521 on the larger count, of 550. The two shell groups took 16 lines more of the 60.
3. **The proofs:** M-S12a turned S-12a red and M-S12b turned S-12b red, once each; `npx vitest run src/project/RecoveryOffer.test.tsx` and `npm run verify` from frontends/shell ran green at the head.
4. **Next** (Amendment 62 item 5): the reviewer's narrow read of the pass, d59ac680 to ffef215f; then the port, once, at the head that holds both passes.

## Amendment 64 — 2026-12-01 — the custodian's: the reviewer's narrow read of the second pass filed; its two findings placed; the port's five suites

*No class. Nothing above is edited.*

1. **The read** is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-at-ffef215f-reviewer-narrow-read.md`: the three reds and the four mutants certain; the locks sound; one line per offer; the words equal; the counts right; the posture "changes nothing" three times; two findings, none stopping the port.
2. **F1** (Documentation; must-fix before the merge; does not stop the port): a record that this run's own save failed to remove is listed at a start after a reload, and SKP-V0 §13.3's first sentence is then untrue for it. Its words are SKP-V0's, so they go to the advisor; they are in a commit before the merge request.
3. **F2** (Evidence): no test proves the order "the folder names, then this run's names" (ADV-2026-12-01-15 item 5). The read's section 2 proves it by the code. The closing amendment and the gates' run parts cite that section for the order, not K-C47 or K-C48. No row is added.
4. **The port** (ADV-2026-12-01-15 item 6), once, at ffef215f, with the read's five suites: `recover`, `second-open`, `project`, `reopen` and `admission-remediation`; the webview's two cache folders emptied first under ADV-2026-12-01-16 item 2.
5. **CI at ffef215f**, read from the pull request's checks: every check passed but the macOS L1 job, which was cancelled after about fifteen minutes with no runner assigned and no step run, as on both runs at cc33d793. It is no test result. To the advisor with the merge request.

## Amendment 65 — 2026-12-01 — the custodian's: ADV-2026-12-01-19 filed (F1's words, F2, the port's five suites with `recover` first); the caches emptied; E-RECOVER's mutation declared; the P6 list; the tester and the worker dispatched

*No class. Nothing above is edited.*

1. **The ruling** is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-19-recover-f1-a-source-comment-in-skp-v0-f2-stands-the-port-five-suites-recover-first.md`.
2. **F1** (its item 1): one source comment in SKP-V0, in the advisor's words. The line is the ruling's fence line, copied to the worker's folder as `D:/wt-data/recov-f1/f1-line.txt`, 763 bytes, sha256 46d479d3f52f6def3562795f45491f50a6cfb160b3e2287b8bb5636fa29bb81e.
   - One worker places it in a second checkout of the branch, `D:/wt/recov-f1`, detached at ffef215f, in one commit of words alone, and pushes it. Nothing gates it again; the reviewer's run part reads it against the fence.
   - The ruling's place for it, or the list's last bullet if the empty lines would split the list: the worker decides by CommonMark and says so before the commit.
   - §2.11's protocol group is 325 at ffef215f, against its figure of 335. This commit adds 2 or 3 lines.
3. **F2** (its item 2) stands as Amendment 64 item 3 has it.
4. **The P6 list** (its item 1, with ADV-2026-12-01-15 item 8), among this piece's P6 drafts (§2.8):
   - R-S1's heading for the case F1 names: a record of this run's own that its save failed to remove, listed at a start after a reload;
   - from the node `recovery-candidate-check-reads-this-runs-record-as-locked`: the message of `recoverable_record_locked` and its comment in `protocol/skp/src/v0/error.rs`, the page's guidance for that code, and the architect's read's note on that message's words at the twin check.
5. **The caches** (ADV-2026-12-01-16 item 2, under ADV-2026-12-01-05 item 2's conditions), by the custodian at 2026-12-01T15:25:00Z:
   - the conditions: no app process, no webview process of the app, no LISTENING row on 5180 or 9223, and no file in the port folder;
   - a listing of `Default` by names alone;
   - `Default/Code Cache` and `Default/Cache` under the app's webview folder removed by literal paths, exit 0, both gone after;
   - C: 41417 MB before and 41479 MB after.
6. **The port** (its item 4), once, at ffef215f. It started before F1's commit, so the reviewer's run part says that commit changes no line a suite runs. The order replaces Amendment 64 item 4's:
   1. `recover`, alone and whole: RUN-1, RECOVER and DISCARD. One warm-up is allowed. A red or a VOID stops the run and goes to the advisor. A start that ends with no step line is a VOID here: the ruling governs, not Amendment 39 item 6's single repeat.
   2. E-RECOVER's mutation, once (item 7 below).
   3. `second-open`, `project`, `reopen` and `admission-remediation` (`npm run e2e:admission`).
   - The tester reads C: and D: at each boundary. Under a floor, the run stops there.
7. **E-RECOVER's mutation**, declared before its run. The form's row names it: the shell applies no returned steps.
   - **The place:** in `frontends/shell/src/App.tsx`, the first line of `handleRecovered`'s body. Old occurs once at ffef215f.
   - **Old:** `(next: Admitted | null, recovery: Recovery, fileName: string): void => {`
   - **New:** `(next: Admitted | null, recovery: Recovery, fileName: string): void => { recovery = { ...recovery, steps: [] };`
   - **Expected:** exit 1; RUN-1 passes; RECOVER fails at `e2e/recover.mjs`'s read-back of the filter and the fill colour, whose message begins `the recovered workspace is not the filter and fill colour of the killed run`.
   - Green, or red anywhere else first, stops the run and goes to the advisor.
   - The file is restored to ffef215f's blob, checked by sha256, before the next suite. The run's kept store stays.
8. **Dispatched:**
   - the tester, for the port, at 2026-12-01T15:34:58Z. Its logs go in `D:/wt-data/recov/port-1201`.
   - the worker, for F1, at 2026-12-01T15:34:58Z.
   - That is two agents, none of them Opus.
9. **The macOS job** (its item 5): run again when runners come back. If none on this branch gets a runner by tomorrow's daily batch, it goes to the advisor.
10. **Next:** the two reports. Then the closing records: the closing amendment and both run parts, citing the second pass's narrow read, section 2, for the order (F2).

## Amendment 66 — 2026-12-01 — the custodian's: F1's comment pushed at 8a6ab2d3; the worker's report filed

*No class. Nothing above is edited.*

1. **The report** is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-f1-source-comment-at-8a6ab2d3-worker-report.md`, with the custodian's check by git.
2. **F1** (ADV-2026-12-01-19 item 1) is at 8a6ab2d355acccc4eec32f17adf024d7b7667918, one commit of words alone on ffef215f. The comment is the ruling's line, byte for byte.
   - **Where it went:** after the last bullet of §13.3's list, not directly after the start bullet. The worker read CommonMark's rules: an unindented comment between two bullets would end the list and start a second one. The ruling allows this place when that is so.
   - The start bullet's sentence is unchanged.
3. **§2.11's protocol group** is 327 at 8a6ab2d3, against its figure of 335 (ADV-2026-12-01-18 item 2). The other groups are as at ffef215f (Amendment 63 item 2).
4. **The port** runs at ffef215f (Amendment 65 item 6). 8a6ab2d3 changes one comment line in SKP-V0 and no line a suite runs. The reviewer's run part says so at the final head.
5. **The second checkout** `D:/wt/recov-f1` was removed by `git worktree remove` after the report, clean, as logged at 2026-12-01T15:38:22Z. The worker's logs stay in `D:/wt-data/recov-f1`.
6. **Next:** the tester's report of the port. Then the closing records, with CI read at the final head.

## Amendment 67 — 2026-12-01 — the custodian's: the port's first attempt VOID at `recover`; ADV-2026-12-01-20 filed; the second attempt dispatched with the debug build first

*No class. Nothing above is edited.*

1. **The tester's report** of the first attempt at ffef215f is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-port-at-ffef215f-void-at-recover-tester-report.md`.
   - It stopped at step 3: `recover` VOID. Its warm-up and its one repeat each ended at the attach wait, with no step line.
   - Nothing else ran, and nothing was removed. The fixture's sha256 was the expected one before each launch.
2. **The ruling** ADV-2026-12-01-20 is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-20-the-void-no-finding-recov-to-8a6ab2d3-one-debug-build-first-each-series-starts-with-it.md`. The VOID stands and is no finding (its item 1).
3. **Amendment 66 items 4 and 6** were overtaken when filed: the report above had come in before it. Items 4 and 5 here take their place.
4. **The second attempt**, by the ruling's item 2:
   - `D:/wt/recov` was fast-forwarded to 8a6ab2d355acccc4eec32f17adf024d7b7667918, as logged at 2026-12-01T15:51:28Z.
   - The tester was dispatched as logged at 2026-12-01T15:52:59Z. Its brief is 19762 bytes, sha256 6a1650f6fc473a47bf319dde0298050f9b1dddac64a151776c0b96bb024fed06.
   - The brief's order:
     - one debug build by hand, in one shared hold, bound 45 minutes;
     - then `recover` as ADV-2026-12-01-19 item 4 has it, with one warm-up allowed;
     - a compile listing at each of `recover`'s launches (the ruling's item 2);
     - then the mutation, then the four suites.
   - The caches are not emptied again. The logs go in `D:/wt-data/recov/port2-1201`.
   - The first attempt's two stores, `spatial-recover-yvwQIw` and `spatial-recover-CkApCB`, go with the series' closing removal, by literal paths (the ruling's item 4).
5. **From now** (the ruling's item 3, in place of ADV-2026-12-01-04 item 4), each series at the port starts with this debug build.
6. **Next:** the tester's report of the second attempt. Then Amendment 65's closing route.

## Amendment 68 — 2026-12-01 — the custodian's: the port at 8a6ab2d3 green: `recover` green, E-RECOVER's mutation red where declared, the four suites green; the run parts next

*No class. Nothing above is edited.*

1. **The tester's report** of the second attempt is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-port-at-8a6ab2d3-green-tester-report.md`, with the custodian's check on the run's files.
2. **`recover`** (E-RECOVER) is green at the corrected head, on its first launch with no warm-up: RUN-1, RECOVER and DISCARD.
3. **E-RECOVER's mutation** (Amendment 65) ran red at RECOVER's read-back, the line declared. RUN-1 passed. App.tsx was restored to the blob's bytes and the porcelain was empty after.
4. **The four suites** (ADV-2026-12-01-19 item 4), `second-open`, `project`, `reopen` and `admission-remediation`, are green. The 22 other suites stand on their green at 2b18cdad.
5. **The debug build** (ADV-2026-12-01-20 items 2 and 3) ended 0 in about three minutes.
   - At `recover`'s launch, cargo was still compiling the shell's library under the suite's own start, by the tester's retaken listing.
   - The launch came up within the attach wait.
6. **M** (Amendment 30 item 7): the Discard run's session log holds one `recovery-discarded kind=unsaved` line at `info`, after the Discard, and the run's two earlier logs hold none. Both run parts check it against the copied logs.
7. **The stores:**
   - the first attempt's two stores were removed by literal paths (ADV-2026-12-01-20 item 4);
   - the mutation run's store `spatial-recover-b7wk48` is kept, as is `spatial-recover-1btsO7` (ADV-2026-12-01-08).
8. **The tester's departures:**
   - its first compile listing failed on a quoting error and was retaken during RUN-1;
   - it did not read `reopen`'s Summary block, whose step lines and exit code it read;
   - it renamed its own copies.
   - None changes a result.
9. **C:** at least 41413 MB at every boundary of the run.
10. **Next:** the two gates' run parts at 8a6ab2d3 (Amendment 54 item 6, step 7; Amendment 25 item 2). Then the closing amendment, CI at the head, and the merge request.

## Amendment 69 — 2026-12-03 — the custodian's: both gates' run parts at 8a6ab2d3, PASS WITH NOTES; DOC-1 for the closing amendment; e2e's class 8 recorded; N2 and N3 to the advisor

*References only. Nothing above is edited.*

1. **The architect's run part** at 8a6ab2d355acccc4eec32f17adf024d7b7667918 gave PASS WITH NOTES, the gate log's row for this node, architect, attempt 8. Its report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-run-part.md`.
   - The corrections settle. The guarantees hold. The wire holds. The port bears out §4 and §5.
   - DOC-1 (Documentation, no code, no re-gate) is in item 4.
2. **The reviewer's run part** at 8a6ab2d355acccc4eec32f17adf024d7b7667918 gave PASS WITH NOTES, the gate log's row for this node, reviewer, attempt 1. Its report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md`.
   - Ten mutations were observed as declared. K-C44b under M-K44 fell at round 1 of 200 and is recorded as it fell, not as a proof.
   - The suites that start no app and the verify scripts are green. The port meets the form, and M is at the Discard run's session log, line 5.
   - N1, N2 and N3 (Documentation, no code) are in items 5 and 6.
3. **The reviewer's stop.** The run part stopped at the API's spend limit after its log rp-33. The same agent was resumed on 2026-12-03 on a clean worktree, and its report says so in its own words. The ruling is filed at `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-01-on-the-daily-batch-moved-not-removed-no-new-scan-the-resume-right-c-reading-next.md` (its item 3).
4. **DOC-1.** Amendment 68 item 4 is not edited. The closing amendment cites the greens that stand in the architect's words: `20 suites green and the instruments debug-session and residency-harness at exit 0, at 2b18cdad (the series report, line 7)`.
5. **N1, class 8, recorded now.** By the reviewer's count at 8a6ab2d3, §2.11's e2e group is 316 lines of the piece's own and 336 by §2.11's command, because 20 README lines came from main's merges. Its figure is 300.
   - It went over at d59ac680, where `recover.mjs` grew by a net 18 lines.
   - §2.11 and §7 are not edited.
   - The closing amendment gives the count at the final head, says whether main's 20 README lines are counted, and names the group of `store.rs`'s 2 lines.
6. **To the advisor, in one message, with no words proposed:**
   - **N2:** the clause of ADV-2026-12-01-11 item 6, as Amendment 56 item 3 restates it, that a listing, a Recover and a Discard can each wait for one listing. The reviewer reads it as incomplete, not untrue: a caller waits for whichever entry point holds the gate, in no set order. The architect reads the waits as holding against docs/01. Both gates find every wait on a blocking thread.
   - **N3:** F1's comment, in ADV-2026-12-01-19 item 1's fallback place in SKP-V0. The reviewer finds that the bullet the comment names is not the nearest one.
   - **The two sentences for docs/09** (ADV-2026-12-01-19 item 6). Both say changes nothing, and both name the same reading of docs/09 as what would refute them.
7. **The posture,** both gates (ADV-2026-11-29-06; Amendment 54 item 6, step 7): (a) docs/09 changes nothing, for the piece and for the corrections; (b) ADR-019 and ADR-020 change nothing; (c) what the page may call changes for the piece, by its three commands on the human's word on ADV-2026-11-27-39, and changes nothing for the corrections.
8. **CI** at 8a6ab2d3, by gh: every pull_request run completed with success. The push run's macOS job had no runner and was run again on 2026-12-03 (ADV-2026-12-01-19 item 5).
9. **Next:** the advisor's word on item 6. Then the closing amendment, with DOC-1, N1's count at the final head, the investigation node's cause and what showed it (Amendment 54 item 6), F2's cite and CI at the head. Then the merge request.

## Amendment 70 — 2026-12-03 — the custodian's: ADV-2026-12-03-02 carried; N3 at 9bb5f557; the three things for the merge check

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-12-03-02, filed at `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-02-the-recovery-offers-run-parts-n2-replaced-in-the-record-n3-one-span-three-things-for-the-merge-check.md`. It answers Amendment 69 item 6.
2. **N2** (its item 1). The closing amendment says the ruling's item 1 paragraph in its place, byte for byte from its fence. The architect's finding that the waits hold against docs/01 stands beside it. Amendment 56 item 3 is not edited.
3. **N3** (its item 2) is the commit 9bb5f55729408e67536bf1c8e320b0ab515e67a5, on 8a6ab2d3, made by a worker and pushed as a fast-forward. The worker's report is filed at `state/consults/gates/2026-12-03-b2-piece-1c-step-3-recovery-offer-n3-worker-report.md`, with the custodian's check.
   - It changes the comment's opening words in SKP-V0 and no other byte: 1 insertion and 1 deletion. §2.11's protocol group stays 327 of 335.
   - No gate runs again. The run parts and the port stand for this head.
4. **CI at 9bb5f557**, by gh at this filing: pull_request DCO sign-off 47048593777 completed success; pull_request Exposure scan 47048593627 completed success; pull_request Governance CI — plan, queue, site 47048593588 in_progress; pull_request Ported notices 47048593581 completed success; pull_request Product CI — Rust workspace 47048593561 in_progress; pull_request Product CI — shell 47048593658 in_progress; pull_request Rust fmt 47048593559 completed success; push Ported notices 47048586267 completed success; push Product CI — Rust workspace 47048586302 in_progress. The closing amendment reads them complete at the final head.
5. **The merge check's three things** (its item 3):
   - (i) The architect's run part, `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-run-part.md`, says the five things of ADV-2026-11-27-39 item 3 in its posture section. The reviewer's run part, `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md`, was asked for its added line, reading only, by one message to the same agent, logged at 2026-12-03T06:16:29Z.
   - (ii) The same message asks it what a successful `open_project`, `save_project` and `recover_session` each leave in the Console and in the session log, with the lines.
   - (iii) The closing amendment gives the amendment and date, and the dates of the human's two approvals, from the records and git.
6. **Next:** the reviewer's addendum, filed. Then the closing amendment, with items 2 and 5, DOC-1, N1's count at the final head, the investigation node's cause and what showed it (Amendment 54 item 6), F2's cite and CI at 9bb5f557. Then the merge request, naming that head.

## Amendment 71 — 2026-12-03 — the custodian's closing amendment: Part 1 at 9bb5f557, for the merge request

*References only, and the words the rulings place here. Nothing above is edited.*

1. **The final head** is 9bb5f55729408e67536bf1c8e320b0ab515e67a5 (Amendment 70 item 3). Since 8a6ab2d3 it changes one comment line in SKP-V0 and no line a build, a test or a suite reads. Both gates' run parts and the port at 8a6ab2d3 stand for it (ADV-2026-12-03-02 item 2). The first way of ADV-2026-12-01-14 item 5 holds: the node names its branch, and takes `{pr}` with done in its closing records.
2. **N2,** in the words of ADV-2026-12-03-02 item 1, in place of the clause of ADV-2026-12-01-11 item 6 that Amendment 56 item 3 restates:

   > The waits at the gate. A listing, a Recover and a Discard each wait at the gate for whichever call of this run holds it: a listing from before its first probe until its own locks are released, a Recover from before its reservation through its twin check, a Discard from before its reservation through the removal of the record's files. The gate grants no order, so a call can wait for more than one holder in turn, and no bound on the wait is claimed. Each wait is on a blocking thread, and none is on the canvas. A cancel that arrives while a Recover waits at the gate finds no key yet.

   The architect's finding that the waits hold against docs/01 stands beside it (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-run-part.md`, section 3).
3. **DOC-1.** The greens of Amendment 68 item 4 that stand, in the architect's words: `20 suites green and the instruments debug-session and residency-harness at exit 0, at 2b18cdad (the series report, line 7)`.
4. **N1 at the final head** (Amendment 69 item 5), by `git diff --numstat 97e2156d...9bb5f557`: `recover.mjs` 306 and the e2e README 30, so 336 by §2.11's command.
   - 20 of the README's lines came from main's merges and are not counted as the piece's. By the piece's own lines the group is 316, against 300: class 8, recorded in Amendment 69 item 5.
   - `store.rs`'s 2 lines are counted in the kernel product group: 1,607 of 1,620 (the reviewer's run part, section 5).
5. **The investigation node** `recovery-offer-recover-red-at-2b18cdad` (Amendment 54 item 6, its last bullet):
   - The cause is recorded in Amendment 54 item 3, from the diagnosis (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-at-2b18cdad-reviewer-diagnosis.md`, section 2): two start listings of one run, under strict mode in a development build, each reading the other's lock on a record as busy.
   - What showed it is the deciding run at 2b18cdad (Amendment 54 item 2; `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-at-2b18cdad-deciding-run-tester-high-report.md`): no entry in the offer, two `ok` listings in the Console, and one listing alone then returning the record.
   - `recover` was green at the corrected head 8a6ab2d3 on its first launch (Amendment 68; `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-port-at-8a6ab2d3-green-tester-report.md`). No line it reads changed since.
   - So the node's condition is met. It closes in this piece's closing records.
6. **F2's order** stands on the second pass's narrow read, section 2 (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-at-ffef215f-reviewer-narrow-read.md`), as the architect's run part reads it.
7. **CI at 9bb5f557**, read by gh before this amendment (ADV-2026-11-28-10): every run completed with success: pull_request DCO sign-off 47048593777; pull_request Exposure scan 47048593627; pull_request Governance CI — plan, queue, site 47048593588; pull_request Ported notices 47048593581; pull_request Product CI — Rust workspace 47048593561; pull_request Product CI — shell 47048593658; pull_request Rust fmt 47048593559; push Ported notices 47048586267; push Product CI — Rust workspace 47048586302.
8. **For the merge check** (ADV-2026-12-03-02 item 3):
   - **(i) The five things** of ADV-2026-11-27-39 item 3. The architect's run part says all five in its posture section (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-run-part.md`). The reviewer's run part says network access in its section 10 (a), the data plane's admission of a consumer in (b) and `capabilities/` in (c) (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md`). Its addendum adds one line each for no dependency and no listening socket (`state/consults/gates/2026-12-03-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part-addendum.md`, section 1).
   - **(ii) What a successful call leaves,** by the addendum, section 2, with its lines:
     - `open_project`: its own Console row, class A; then `describe` and the offer's `list_recoverable` on an opened reply. No session-log line of its own; `reopen-refused` only on a refusal.
     - `save_project`: its own Console row, class A, with a class B folder-pick row at an open's first save. No session-log line, on success or refusal.
     - `recover_session`: its own Console row, class A, with `describe` after a null-dataset Recover. No session-log line of its own; `recover-refused` or `recover-describe-refused` only on a refusal.
     - In debug and measure builds, an open or a null-dataset Recover that settles as current also starts the pool poll's lines. The canvas's first look writes its own lines after any admission.
   - **(iii) The dates.** The form's body gave the three commands their three class-A Console rows (the body's line on `console/surfaceRegistry.ts`), filed at96f56d28 at 2026-11-23T14:52:54Z. That a successful Recover leaves no line in the session log was first said in Amendment 20 item 6, §1 May claim, filed at 51f5e1da at 2026-11-28T02:01:37Z.
     - The human's approval of ADV-2026-11-27-39 was received before 2026-11-28T10:29:43Z (filed at 25621ee3 at 2026-11-28T10:45:24Z, `state/directives/2026-11-28-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-the-old-window-closed.md`), and again before 2026-11-29T12:28:21Z (filed at a7f8a361 at 2026-11-29T12:45:21Z, `state/directives/2026-11-29-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-again.md`).
     - Both statements were on main before the first approval. The reading of docs/09 is the advisor's to take, and the human's if it comes to a draft (ADV-2026-12-03-02 item 6).
9. **The posture,** both gates (ADV-2026-11-29-06; Amendment 69 item 7): (a) docs/09 changes nothing, for the piece and for the corrections, each gate naming the same reading as what would refute it; (b) ADR-019 and ADR-020 change nothing; (c) what the page may call changes for the piece, by its three commands on the human's word on ADV-2026-11-27-39, and changes nothing for the corrections.
10. **Next:** the merge request to the advisor, naming 9bb5f557 and the first way. After the merge, the closing records: this node done with `{pr}`, the investigation node closed, and the worktree and target removed (ADV-2026-11-14-11).

## Amendment 72 — 2026-12-03 — the custodian's: ADV-2026-12-03-03 filed; no draft for the human is owed on the merge check's three things

*References only. Nothing above is edited.*

1. **The ruling** is filed at `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-03-the-recovery-offers-three-things-no-draft-for-the-human-c1s-two-form-gate-rows-entered-late.md`.
2. **Its items 1 and 2.** The five things are said by both gates; the advisor checks the cites at the merge check. The reading that both gates name has its answer in the human's own word, so no draft for the human is owed.
3. **Its item 3.** The piece waits for its turn. At its turn the merge request names the head, and the pull request's body is rewritten and read whole. If the head has changed by a merge of main, the reviewer's narrow read of that merge comes with the merge request.
4. **Next:** the merge request at the piece's turn (Amendment 71 item 10).

## Amendment 73 — 2026-12-06 — the custodian's: what Amendments 71 and 72 said of a final head and of the merge request, withdrawn (ADV-2026-12-05-41)

*References only, class 1. Nothing above is edited.*

1. **Amendment 71 item 1** called 9bb5f55729408e67536bf1c8e320b0ab515e67a5 the final head. That is withdrawn: 9bb5f557 is H1, Part 1's last head, and Part 2 is not built.
2. **Amendment 71 item 10** named 9bb5f557 for the merge request. That is withdrawn: under Amendment 10 item 5 the one merge comes after both parts' gates have passed, at H2, and no state between the parts reaches main.
3. **Amendment 72 item 4** carried that merge request as the next step. It is withdrawn on the same ground. The piece is out of the merge order until H2 has passed its gates (ADV-2026-12-05-41 item 3).
4. **The lead** came from the filed independent review of PR 370 at 9bb5f557, its first finding (`state/drafts/2026-12-05-platform-independent-review-pr-370.md`). The ruling is ADV-2026-12-05-41 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-41-pr-370-9bb5f557-is-part-1s-head-amendment-73-out-of-the-merge-order-what-comes-before-part-2s-build.md`).

## Amendment 74 — 2026-12-06 — class 8, class 9 and class 2 under ADV-2026-12-06-15, ADV-2026-12-06-24, ADV-2026-12-06-25 and ADV-2026-12-06-27: the correction round on Part 1's line from 9bb5f557 (C2, C3, E1, E2, E3, D1, D2, F1, the three doc pairs and R-S10), its rows, its classes and its counts

*Lead-data's text, with ADV-2026-12-06-27's answers applied by the custodian where each place cites it, appended before any commit of the round. Every pair and every test text that a report or ruling gives was placed here by the custodian's script, byte for byte from its source, after that script checked that its Old stands once. Each pair below says its class. Nothing above is edited. Where an Old text of the form is part of a line, only that part is replaced in reading.*

1. **Authority and scope.**
   - **The rulings:**
     - ADV-2026-12-06-15 items 1 to 11 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-15-pr-370-the-recovery-offer-part-1-at-9bb5f557-every-correction-from-the-confirming-read-and-the-architects-recommendation-in-one-ruling.md`), with its item 11's clause "neither adds nor removes that case" withdrawn;
     - ADV-2026-12-06-24 items 1 to 10 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-24-pr-370-amendment-74-two-figures-as-class-8-five-ceilings-the-architect-drafts-three-doc-pairs-item-11-corrected.md`);
     - ADV-2026-12-06-25 items 1 to 8 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-25-pr-370-amendment-74-the-three-pairs-taken-two-pairs-aligned-new-words-for-r-s10-the-amendment-may-be-committed.md`).
     - ADV-2026-12-06-27 items 1 to 14 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-27-pr-370-amendment-74-lead-datas-twelve-points-answered-the-gates-read-after-the-code-a-count-over-its-range-stops-the-worker.md`), which governs where it and the items above differ.
     - ADV-2026-12-06-28 items 1 to 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-28-pr-370-amendment-74-the-final-text-read-it-may-be-committed-the-worker-after-the-script-check.md`): the advisor's read of the filed final text; the amendment committed under it.
   - **The sources of the pairs and texts:**
     - the architect's recommendation, `state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md`;
     - the reviewer's confirming read, `state/consults/gates/2026-12-05-b2-piece-1c-step-3-recovery-offer-confirming-read-of-the-independent-review-at-9bb5f557-reviewer.md`;
     - the architect's three pairs, `state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-three-doc-pairs-and-the-refused-recover-architect.md`;
     - ADV-2026-12-06-25's four fences.
   - **The files the round touches.** Each is already on §2.11's list for Part 1, and no file is added:
     - `kernel/src/recovery.rs`: C2, L7, L11, P3, and `list_recoverable`'s comment;
     - `kernel/src/session_history.rs`: K-C50;
     - `kernel/tests/recovery_crash.rs`: K-C49;
     - `protocol/skp/SKP-V0.md`: L1, L6, L9;
     - `protocol/skp/src/v0/commands.rs`: P1;
     - `frontends/shell/src/skp/types.ts`: P2;
     - `frontends/shell/src/project/RecoveryOffer.tsx`: L3;
     - `frontends/shell/src/admission/formatRefusal.ts`: R-S10;
     - `frontends/shell/src/App.tsx`: E1;
     - `frontends/shell/src/project/RecoveryOffer.test.tsx`: S-13;
     - `frontends/shell/src/App.recover.test.tsx`: S-14, S-15 and the shared mock's edit.
     - The form's own pairs (L2, L10, L12, L13) and the four form texts of item 9 are held by this amendment. The form above is not edited.
   - **Not touched:**
     - `kernel/src/project/mod.rs` (§8 item 6, §5 I8), `kernel/src/lib.rs`, `kernel/src/project/store.rs`;
     - `kernel/tests/recovery.rs`: no existing test changes;
     - `protocol/skp/src/v0/{error,mod}.rs`, the conformance fixtures, src-tauri, `skp/client.ts`, `console/surfaceRegistry.ts`, `RefusalBlock.tsx`, `shownText.ts`, e2e;
     - `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/`, any manifest or lock.
     - No `pub` item, wire field, code or literal is added.
     - R-S5's words do not change; after C2, R-S5 shows at a start only (ADV-2026-12-06-15 item 2).
   - **What the commits hold** (ADV-2026-12-06-15 item 10): the commits of the round are on Part 1's line from 9bb5f557 and hold these corrections and nothing else. The round's head is Part 1's head.

2. **The pairs.** Each Old stood once at 9bb5f557 (code, test and protocol files) or in the form at 3d918e9c (form pairs), by the custodian's script.
   - **L1, C2.** `protocol/skp/SKP-V0.md` §13.3, the bullet on what listing does. Class 9 with C2 (ADV-2026-12-06-15 items 2 and 10).
     - This pair is aligned under ADV-2026-12-06-25 item 2. Its New is the architect's up to its last sentence, then that ruling's first fence.
     Old:
     ````text
     - **Listing removes nothing and never opens the data.** `found` and `not-found` come from the file system's `metadata` of the place `locations.json` holds, taken after every lock is released. They are facts of the moment: the open at `recover_session` is the check.
     ````
     New:
     ````text
     - **Listing removes nothing and never opens the data.** At a start, `found` and `not-found` come from the file system's `metadata` of the place `locations.json` holds, taken after every lock is released. They are facts of the moment: the open at `recover_session` is the check. At an open, a record that is offered is `found`, with no look at the data file's place: the reopen that gave the handle opened the project's data, wherever it found it, and `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's.
     ````
   - **L2, C2.** The form: Amendment 2 item 2's C-5 New text, its first sentence (§2.3's data-state bullet). Class 9 with C2 (ADV-2026-12-06-15 items 2 and 10).
     - This pair is aligned under ADV-2026-12-06-25 item 2. Its New is the architect's up to the clause from "at an open", then that ruling's second fence.
     Old:
     ````text
     the data's state, from metadata alone (OPEN-1 (C)): `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`.
     ````
     New:
     ````text
     the data's state (OPEN-1 (C)): at a start, from metadata alone, `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`; at an open, an offered record is `found` with no look at the data file's place, because the reopen that gave the handle opened the project's data, and `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's.
     ````
   - **L3, C3.** `frontends/shell/src/project/RecoveryOffer.tsx`, the component's render, the line that returns nothing. Class 9 with S-13 (ADV-2026-12-06-15 items 3 and 10).
     Old:
     ````text
       if (listed === null || listed.entries.length === 0) return null;
     ````
     New:
     ````text
       if (listed === null || (listed.entries.length === 0 && !listed.more)) return null;
     ````
   - **L6, E2.** `protocol/skp/SKP-V0.md` §14.3, the bullet on paths. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     ````text
     - **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is), a file by its fixed name, and an engine refusal keeps the engine's own message (§5).
     ````
     New:
     ````text
     - **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is) and a file by its fixed name. One exception: an engine refusal keeps the engine's own message, unedited (§5), and that message may name the path the engine was given, which for a null `dataset` is the place the record's `locations.json` holds.
     ````
   - **L7, E2.** `kernel/src/recovery.rs`, the module doc's bullet on paths. Two lines go and four come, each 100 columns or fewer. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     ````text
     //! - **No reply carries a path.** The data's place is read from `locations.json`, and only its last
     //!   name crosses, cut and marked as `open_project`'s `not_found` is.
     ````
     New:
     ````text
     //! - **No reply carries a path, but for an engine refusal's own message.** The data's place is
     //!   read from `locations.json`, and only its last name crosses, cut and marked as
     //!   `open_project`'s `not_found` is. A refused open at Recover keeps the engine's message
     //!   unedited (SKP-V0 §5), and that message may name that place.
     ````
   - **L9, D1.** `protocol/skp/SKP-V0.md` §14.3, step (3), part of a line. Class 9 (ADV-2026-12-06-24 item 9). The reviewer's other words for this line are not taken (ADV-2026-12-06-15 item 7).
     Old:
     ````text
     the read of the history and the same judgement as the list's, refused as
     ````
     New:
     ````text
     the read of the history and the judgement a start's list makes of a record (so a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused), refused as
     ````
   - **L10, D1.** The form §2.3, the `recover_session` bullet, part of a line. Class 2 (ADV-2026-12-06-24 item 9): what was built is not what this sentence said, and it is read with these words.
     Old:
     ````text
     validates the record name and re-checks the listing conditions;
     ````
     New:
     ````text
     validates the record name and judges the record as a start's list does, so a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused (SKP-V0 §14.3);
     ````
   - **L11, D2.** `kernel/src/recovery.rs`, `folder_names`'s doc. Three lines go and three come. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     ````text
     /// root that is there and cannot be read gives the error `read_dir` gave. On Windows a file at the
     /// store's path makes `read_dir` fail with OS error 267, a kind other than `NotFound`, so a start's
     /// list is refused there too.
     ````
     New:
     ````text
     /// root that is there and cannot be read gives the error `read_dir` gave. Any error but `NotFound`,
     /// as a file at the store's path can give, refuses a start's list; no test plants such a file, and
     /// K-C43 makes the folder unreadable by other means.
     ````
   - **L12, F1.** The form: Amendment 4 item 5's `discard_recoverable` New text, part of a line. Class 2 (ADV-2026-12-06-24 item 9).
     Old:
     ````text
     3. lock and read, and re-check the listing conditions;
     ````
     New:
     ````text
     3. take the lock without waiting; the listing's conditions are not re-checked (SKP-V0 §15.3), and the record is read only for 3a;
     ````
   - **L13, F1.** The form §2.3, the `discard_recoverable` bullet, part of a line. Class 2 (ADV-2026-12-06-24 item 9).
     Old:
     ````text
     validates and re-checks the record, takes the lock,
     ````
     New:
     ````text
     validates the name, refuses a record this run holds or is working on, takes the lock without waiting (the listing's conditions are not re-checked, SKP-V0 §15.3),
     ````
   - **P1.** `protocol/skp/src/v0/commands.rs`, `RecoverableData`'s doc. Three lines go and seven come. Class 9 with C2 (ADV-2026-12-06-25 item 1). By the architect, no published document of the protocol repeats this text.
     Old:
     ````text
     /// What the kernel found when it looked at the data file's place by `metadata` alone (no byte of
     /// the file is read), or why the record cannot be recovered. `found` and `not-found` are facts at
     /// the moment of the list and not a promise: the open at `recover_session` is the check.
     ````
     New:
     ````text
     /// Why the record cannot be recovered, or what the kernel knows of its data. At a start, that is
     /// what the kernel found when it looked at the data file's place by `metadata` alone (no byte of
     /// the file is read): `found` and `not-found` are facts at the moment of the list and not a
     /// promise, and the open at `recover_session` is the check. At a project's open, a record that is
     /// offered is `found`, with no look at the data file's place: the reopen that gave the handle
     /// opened the project's data, and `recover_session` with that handle opens nothing and refuses a
     /// record whose dataset is not the open's. `not-found` is not given there.
     ````
   - **P2.** `frontends/shell/src/skp/types.ts`, `RecoverableData`'s doc. One line goes and one comes. Class 9 with C2 (ADV-2026-12-06-25 item 1).
     Old:
     ````text
     /** What the kernel found at the data file's place by its metadata alone, or why the record cannot be recovered. A fact at the moment of the list. */
     ````
     New:
     ````text
     /** Why the record cannot be recovered, or what the kernel knows of its data. At a start, what the kernel found at the data file's place by its metadata alone: a fact at the moment of the list. At a project's open, an offered record is `found` with no look at that place, since the reopen that gave the handle opened the project's data; `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's. `not-found` is not given there. */
     ````
   - **P3.** `kernel/src/recovery.rs`, `entry`'s doc. Two lines go and five come. Class 9 with C2 (ADV-2026-12-06-25 item 1).
     Old:
     ````text
     /// An entry of the list, from a judged record. `metadata` of the data's place is the only look at
     /// the data (no byte of it is read), and is taken by the caller after every lock is released.
     ````
     New:
     ````text
     /// An entry of the list, from a judged record. At a start, `metadata` of the data's place is the
     /// only look at the data (no byte of it is read), and is taken by the caller after every lock is
     /// released. At a project's open, an offered record is `found` with no look at the data: the
     /// reopen that gave the handle opened the project's data, and `recover_session` with that
     /// handle opens nothing.
     ````
   - **R-S10.** `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, the case for `skp.recoverable_record_not_for_this_open`.
     - It replaces the string's content only, kept on one line.
     - Class 9 (ADV-2026-12-06-25 item 3). The words are the advisor's under the delegation, not the human's.
     - R-S10's words are now ADV-2026-12-06-25 item 3's, in place of ADV-2026-11-23-39 item 1's that Amendment 13 item 5 records. §2.8's row for R-S10 is not edited and stays the draft as first filed.
     - R-S10 comes before the human's sight with the piece's other strings.
     Old:
     ````text
     [P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made.
     ````
     New:
     ````text
     [P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.
     ````
   - **C2's code** (the architect's recommendation, section 1; this text paraphrases it). Class 9 (ADV-2026-12-06-15 items 2 and 10). The code is the worker's.
     - In `kernel/src/recovery.rs`, the at-open arm of `StepRecorder::list_recoverable` marks its judged record as an open's.
     - `entry` then gives `RecoverableData::Found {}` for an offered record at an open, with no `metadata` call. The start arm is unchanged.
     - The record's `locations.json` is not rewritten.
     - The comment in `list_recoverable` that says the data's place is looked at only after every lock is released is corrected by the worker with this code (ADV-2026-12-06-25 item 5).
   - **E1's code** (ADV-2026-12-06-15 item 4; the architect's recommendation, section 3; this text paraphrases them). Class 9. The code is the worker's.
     - In `frontends/shell/src/App.tsx`, `handleRecovered`'s arm for a project's record (`next === null`) makes the recovered filter the view's active filter, as the unsaved arm does, and records no step.
     - It reports that filter's query by the route the reopen's first look uses, so that a refusal raises the `viewport-refusal` condition the other two arms raise.
     - `applyFilterWith` is no longer called there. No new string is added.
     - The worker corrects `handleRecovered`'s doc comment with this code, and the gates read it (ADV-2026-12-06-27 item 7).
     - At 9bb5f557, `issueViewportQuery` is local to the `[admitted]` effect, and `issueQueryRef` holds it. The worker names, for each arm, the route by which it reports a refused first look and the route E1 takes there, in its report, and both gates read it (ADV-2026-12-06-27 item 9).

3. **The rows.** Shell rows follow S-12b, and kernel rows follow K-C48. Each mutation is applied, run, recorded by name with its commit and reverted at the round's head (§4's last bullet).

| Id | File | Test | Mutation | Fails | Class |
|---|---|---|---|---|---|
| K-C49 | `kernel/tests/recovery_crash.rs` | `a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it` (see below) | **M-K49:** the at-open entry's state taken from the record's own place again | K-C49, at the entry's state | 9 |
| S-13 | `frontends/shell/src/project/RecoveryOffer.test.tsx` | `an_empty_list_with_more_shows_the_footer` (the reviewer's text, below) | **M-S13:** the offer returns nothing on an empty list whatever `more` says (L3's Old restored) | S-13: no footer shows | 9 |
| S-14 | `frontends/shell/src/App.recover.test.tsx` | `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` (the reviewer's text, below) | **M-S14:** in the arm for a project's record, the recovered filter is not made the view's active filter (ADV-2026-12-06-24 item 4) | S-14: the last request carries no recovered filter | 9 |
| S-15 | `frontends/shell/src/App.recover.test.tsx` | `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` (see below) | **M-S15:** the arm for a project's record does not report its query's outcome, so the refusal is not raised | S-15, at the condition's assertion | 9 |
| K-C50 | `kernel/src/session_history.rs`, `mod tests` | `the_records_locations_writer_refuses_a_path_over_the_stores_bound` (the reviewer's text, below) | **M-K50:** `locations_file` writing the path lossily on the store writer's refusal | K-C50, at `expect_err` | 9 |

   - **K-C49** (ADV-2026-12-06-24 item 3; the architect's recommendation, section 1). No report gives its text, so the worker writes it to this description and both gates read it. It reuses K-C19's harness:
     - crash in `project` mode;
     - move `data/parcels.parquet` to another folder;
     - reopen through `open_project_command` with `relink` set to the new path;
     - assert that `list(Some(&handle))` gives one entry with `RecoverableData::Found {}`;
     - assert that `recover(&hex, Some(&handle))` is accepted with `opened` null.
     - It drives the real seam `open_project` → `reopened()` → `list_recoverable(handle)` → `recover_session`.
     - The test's name is lead-data's draft.
     - A RECORDED MUTATION comment, if it has one, takes the kernel file's own form with its id (ADV-2026-12-06-27 item 2).
   - **S-13**, the reviewer's text. In its comment, the span `(the row's id is the form's)` is replaced by `for S-13`, the file's own form (ADV-2026-12-06-27 item 2). Every other byte is the reviewer's (ADV-2026-12-06-24 item 5).
     Old:
     ````text
         expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
       });
     ````
     New:
     ````text
         expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
       });

       // RECORDED MUTATION for S-13: the offer returns null on an empty list whatever `more` says. Expected failure: no footer shows.
       it("an_empty_list_with_more_shows_the_footer", async () => {
         mocks.list = listing([], true);
         await mount();
         expect(container.querySelectorAll(".recovery-entry")).toHaveLength(0);
         expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
       });
     ````
   - **S-14**, the reviewer's text.
     - In its comment, the span `(the row's id is the form's)` is replaced by `for S-14`, the file's own form (ADV-2026-12-06-24 item 5; ADV-2026-12-06-27 item 2).
     - The mutation's words in that comment are the worker's, for M-S14 as E1's code leaves the arm. The clause on the expected failure and every other byte stay the reviewer's (ADV-2026-12-06-27 item 1). The worker records the observed failure by name (ADV-2026-12-06-24 item 4).
     - Every other byte is the reviewer's.
     Old:
     ````text
         expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.replace("{file}", "parcels.parquet").replace("{components}", "size, crs")]);
       });
     });
     ````
     New:
     ````text
         expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.replace("{file}", "parcels.parquet").replace("{components}", "size, crs")]);
       });

       // RECORDED MUTATION for S-14: in `handleRecovered`, the `next === null` arm's `void applyFilterWith(...)` line removed. Expected failure: the last request carries no recovered filter.
       it("recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none", async () => {
         mocks.reopenReply = async () => ({
           opened: {
             project: "spatial://project/0000000000000000000000000000000a",
             dataset: "ds_00000000000000000000000000000002",
             session: "sr_00000000000000000000000000000002",
             workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
             view: { state: "applies" },
             check: { observed: [], admission: [] },
             lineage: { folder_file: "absent", previous_file: null },
           },
         });
         mocks.recoverReply = async () => ({
           dataset: "ds_00000000000000000000000000000002",
           opened: null,
           steps: [
             { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } },
             { action: "style.set", params: { property: "fillOpacity", value: 0.5 } },
           ],
         });
         await mount();
         mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
         await click(".admission-open-project");
         await click(".recovery-recover");
         expect(mocks.recovers).toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
         expect(mocks.requests.at(-1), "the recovered filter is queried on the open").toEqual({ dialect: "duckdb-expr/0", predicate: "zone = 'a'" });
         expect(mocks.styles.at(-1)?.fillOpacity, "the recovered style applies").toBe(0.5);
         expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
       });
     });
     ````
   - **S-15** (lead-data's description). No report gives its text, so the worker writes it to this description and both gates read it.
     - It reopens as S-14 does, with a recover reply whose `opened` is null and which holds a `filter.apply` step.
     - The stream manager's mock refuses that filter's request with the mocked client's `SkpCallError`.
     - It asserts three things: a `viewport-refusal` condition is raised for the open; the view's active filter is the recovered one; and `mocks.recorded` is `[]`.
     - No new string.
     - It drives the arm that a plain build ships (ADV-2026-12-06-27 item 9). If its harness cannot, the worker stops and reports, and a later amendment says which arm it drives and that the other is not covered.
   - **The shared mock's edit, for S-15** (ADV-2026-12-06-24 item 3; class 9). In `App.recover.test.tsx`, `mocks` gains one member: the reply that `MockViewportStreamManager.requestViewport` gives for a request.
     - By default it is the reply that mock gives at 9bb5f557, issued with `st_1`.
     - It is reset in `beforeEach` with the other members.
     - `requestViewport` still records the request's filter first.
     - No assertion of S-4, S-5 or S-6 changes. If one must, the worker stops, and it goes to the advisor.
   - **K-C50**, the reviewer's text, at the end of `mod tests`.
     Old:
     ````text
             let absolute = std::path::absolute(&at).expect("an absolute path");
             assert_eq!(entries[0].path, absolute);
         }
     }
     ````
     New:
     ````text
             let absolute = std::path::absolute(&at).expect("an absolute path");
             assert_eq!(entries[0].path, absolute);
         }

         /// The record's `locations.json` writer refuses a path over the store's string bound as
         /// `skp.session_history_unwritable`, its `detail` naming `locations.json` and the rule, and
         /// returns no bytes. Mutation: `locations_file` writing the path lossily on the store writer's
         /// refusal. Expected failure: this test, at `expect_err`.
         #[test]
         fn the_records_locations_writer_refuses_a_path_over_the_stores_bound() {
             let at = std::env::temp_dir().join("a".repeat(store::LOCATIONS_LIMITS.max_string_bytes + 1));
             let refused = locations_file(&DatasetUri::mint(), &at).expect_err("refused");
             assert_eq!(refused.code, "skp.session_history_unwritable");
             let detail = &refused.fields["detail"];
             assert!(detail.starts_with("locations.json: the dataset's path is "), "{detail}");
             assert!(detail.ends_with("over the ceiling of 4096"), "{detail}");
         }
     }
     ````
   - **Unrun:**
     - K-C49 and S-15 have no text in any report;
     - the texts of S-13, S-14 and K-C50 are the reviewer's and have not been run;
     - C2's code and E1's code are the worker's.
   - **Red at 9bb5f557, by behaviour.** Each is committed and run red at a named commit before its code:
     - K-C49: the record's own place is gone, so `entry` gives `NotFound`;
     - S-13: the offer returns nothing, so no footer shows;
     - S-15: `handleRecovered` drops `applyFilterWith`'s refused outcome, so no condition is raised, and the active filter is not the recovered one.
   - **The exception** (ADV-2026-12-06-24 item 3). S-14 and K-C50 pin behaviour that exists at 9bb5f557, so they pass there.
     - Each rests on its mutation alone, observed at the round's head: applied, run, recorded by name with its commit, and reverted.
     - This is an exception to §4's heading rule, declared here before the code, as Amendment 10 item 4 declared one.
   - **No other existing test changes** (§5 I3).

4. **R-S10's holders** (ADV-2026-12-06-25 item 3).
   - At 9bb5f557, the old line is held only by `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, in the case for the code ending `_not_for_this_open`. That file is on §2.11's list. No test, e2e suite or walkthrough row holds it.
   - Its other echoes are not at this head:
     - the third bullet of KNOWN-LIMITATIONS' new item, ADV-2026-11-23-39 item 5, which Part 2 lands (item 10 below);
     - the ruling's own file.
   - In the same `refusalGuidance`, the comment above the recovery cases names ADV-2026-11-23-39 item 1 for R-S8 to R-S10. It is not R-S10's line. ADV-2026-12-06-27 item 7 adds one sentence of the advisor's at its end, and nothing else of it changes. The worker fits it to the comment's own line form; if the comment cannot take it without another word changing, the Old and New go to the advisor first. The sentence:
     ````text
     R-S10's words are the advisor's from ADV-2026-12-06-25 item 3, in place of the ones ADV-2026-11-23-39 item 1 gave: a Recover is also refused in this way when the record's dataset is not the open's.
     ````

5. **The classes.**
   - **Class 8, recorded before the code** (ADV-2026-12-06-24 item 1). No figure of the form is moved, and §7 is not edited. The counts by the form's command are given again at the closing amendment.
     - **Kernel product**, figure 1,620 (Amendment 62 item 3).
       - Estimate after the round: about 1,632, in a range of 1,629 to 1,636. On the three-file list it is about 1,630.
       - Cause: C2's code and comment, L7, P3, and K-C50's unit test in `session_history.rs`, all from the round that ADV-2026-12-06-15 orders.
     - **Shell tests**, figure 550 (Amendment 62 item 3).
       - Estimate after the round: about 572 by §2.11's list, in a range of 567 to 582; about 590 on the larger count.
       - Cause: S-13, S-14, S-15 and the shared mock's edit, from the same round.
     - **Before each commit** the worker counts by the form's command. A count above the top of its range stops the work before that commit and goes to the advisor; within the range the work goes on, and no figure is moved (ADV-2026-12-06-27 item 4).
   - **Class 9**, one line per row or pair:
     - C2's code, K-C49, L1, L2, P1, P2, P3 (ADV-2026-12-06-15 items 2 and 10; ADV-2026-12-06-25 item 1);
     - L3 with S-13 (ADV-2026-12-06-15 items 3 and 10);
     - E1's code, S-14, S-15 and the shared mock's edit (ADV-2026-12-06-15 item 4; ADV-2026-12-06-24 item 3);
     - K-C50 (ADV-2026-12-06-15 item 6);
     - L6 and L7 (E2), L9 (D1 in the protocol document) and L11 (D2) (ADV-2026-12-06-24 item 9);
     - R-S10 (ADV-2026-12-06-25 item 3).
   - **Class 2**, each with its reason, read with the new words. The sentences above are not edited.
     - L10 (D1), and L12 and L13 (F1): what was built is not what those sentences say (ADV-2026-12-06-24 item 9).
     - The form texts of item 9: C2 makes them untrue at an open (ADV-2026-12-06-25 item 5; ADV-2026-12-06-27 items 6 and 12).
   - If a gate finds that a class does not fit, it says so, and that goes to the advisor (ADV-2026-12-06-24 item 9).

6. **The five ceilings** (ADV-2026-12-06-24 item 2).
   - **How they are counted:**
     - the command is §2.11's with Amendment 2 N-8's exclusions, `git diff --numstat 97e2156d...<head>`, insertions plus deletions;
     - an edit of a line Part 1 added changes no count, and a line added counts one;
     - "Before" is the count recorded at 8a6ab2d3 (the reviewer's run part, section 5), which 9bb5f557 left unchanged but for one SKP-V0 comment line, an edit (Amendment 70 item 3).

| Group | Figure | Before | The round (estimate) | After | Class 8 |
|---|---|---|---|---|---|
| kernel product | 1,620 | 1,607 (Amendment 71 item 4; 1,605 on the three-file list) | C2 and its comment +6 (+3 to +10); L7 +2 (4 for 2); L11 0 (3 for 3); P3 +3 (5 for 2); K-C50 +14 (18 for 4, the first three and the last line kept); total +25 (+22 to +29) | 1,607 + 25 = 1,632 (1,629 to 1,636); or 1,605 + 25 = 1,630 | passed, item 5 |
| kernel tests | 1,510 | 1,454 (Amendment 63 item 2) | K-C49 +40 (+35 to +50; K-C19 alone is 39 lines) | 1,454 + 40 = 1,494 (1,489 to 1,504) | within |
| protocol | 335 | 327 (Amendment 70 item 3) | L1 0, L6 0, L9 0 (each replaces part or all of one line Part 1 added); P1 +4 (7 for 3) | 327 + 4 = 331 | within |
| shell product | 528 | 399 (Amendment 63 item 2) | L3 0; P2 0; R-S10 0 (one line for one); E1's code with its doc comment +4 (+2 to +12) | 399 + 4 = 403 (401 to 411) | within |
| shell tests | 550 | 503 by §2.11's list, 521 on the larger count (Amendment 63 item 2) | S-13 +8 (10 for 2); S-14 +31 (34 for 3); S-15 with the mock's edit +30 (+25 to +40); total +69 (+64 to +79) | 503 + 69 = 572 (567 to 582); 521 + 69 = 590 (585 to 600) | passed, item 5 |

   - **Part 1 as a whole** is not one of the five, and it is given for the closing amendment only. It was 5,497 lines over 46 files at 8a6ab2d3, against Amendment 21 item 2's 5,200 and 47, which ADV-2026-12-01-18 item 2 moves with the groups. The round adds about +142 (+127 to +174) and no file.

7. **The declared gap** (ADV-2026-12-06-24 item 7; ADV-2026-12-06-25 item 7).
   - Whether a record's header dataset can differ from the reopen's in ordinary use is not known. It stays a declared gap.
   - In ADV-2026-12-06-24 item 7's words (verbatim): "for a record whose dataset differs from the reopen's and whose own place is gone, the correction turns an entry that offered Discard only into one that is offered and then refused at Recover."
   - Such a record whose own place still exists is already offered and refused at 9bb5f557 (the architect's three pairs, section 4, point 2). R-S10's new words are what the user is shown at that refusal.
   - No test is added for "`not-found` is not given at an open" beyond K-C49. That clause rests on C2's code, which both gates read.

8. **The gates** (ADV-2026-12-06-15 item 10; ADV-2026-12-06-24 item 8; ADV-2026-12-06-25 items 3, 4, 5 and 7). Both gates read the whole round, from 9bb5f557 to its head, each with its three posture sentences for the round as a whole. A "changes" or a "cannot say" goes to the human. Both gates also:
   - check each clause of R-S10's new line against the code, and say so;
   - read what the page shows at a start with no entry and more kept, and say whether the heading above the empty list (R-S1) is true of it. They read both ways the state is reached: a start's reply with no records and `more` true; and a start's list whose last entry is recovered or discarded while `more` is true (`drop` keeps `more`);
   - read the corrected comment in `list_recoverable`;
   - read K-C49's and S-15's texts, C2's code for "`not-found` is not given at an open", and E1's route as the worker names it.
   - An untrue clause, or an untrue heading, goes to the advisor, and it is corrected in a further commit of the round before the round closes and before Part 2 is dispatched. Nobody checks them before the first commit in the gates' place (ADV-2026-12-06-27 item 3, which withdraws ADV-2026-12-06-25's words on this).

9. **The form texts** that C2 makes untrue at an open (ADV-2026-12-06-25 item 5; ADV-2026-12-06-27 items 6 and 12; the architect's three pairs, section 4, point 3). Each is read as about a start, class 2, and none is edited:
   - §2.4's bullet added by Amendment 2 item 2 (C-7), with the clause Amendment 4 item 7 (N-16) extends (verbatim fragment: "and it calls `metadata` once on each listed record's data path");
   - §2.12's D3 row as Amendment 2 item 2 (C-5) words it (verbatim: "existence by metadata at the list, full `check` at accept, shown (§2.7)");
   - OPEN-1 (C)'s text, as Amendment 2 item 2 (C-7) adds it (verbatim fragment: "(C) At the list, only whether the data path exists, by metadata");
   - Amendment 2 item 8 (c)'s bound (verbatim fragment: "plus 256 dedupe reads and one metadata call per listed record");
   - §2.9's seam line as Amendment 2 item 2's C-5 revises it (verbatim fragment: "`std::fs::metadata` → listing;") (ADV-2026-12-06-27 item 6);
   - §9's operator row OP-R4 (verbatim fragment: "data moved, then not found, Discard only") (ADV-2026-12-06-27 item 12).
   - §2.7's bullet on a `not-found` entry stays as it is: by C2 no entry is given as not found at an open (ADV-2026-12-06-27 item 12).
   - A further text that a gate finds is added the same way, with no ruling (ADV-2026-12-06-27 item 6).

10. **Part 2** (ADV-2026-12-06-25 item 6).
    - Two bullets of KNOWN-LIMITATIONS' new item (ADV-2026-11-23-39 item 5) become untrue with C2 and with R-S10's new words: its second bullet, on data that cannot be found, and its third, on a Recover refused after a change. The advisor rules that item's words again before Part 2's words land.
    - Part 2's draft of the item goes to the advisor with those two bullets marked.
    - Part 2's walkthrough rows take R-S10's new words, and the custodian's message for Part 2 says so (ADV-2026-12-06-27 item 12).
    - Part 2's message also carries F1's words and the note on D1 (ADV-2026-12-05-51 item 6; ADV-2026-12-05-41 item 4). Part 2 keeps §14.3's D1 words true when it rewrites the open's judgement (the architect's recommendation, section 4).

11. **The order of landing** (ADV-2026-12-06-24 item 10; ADV-2026-12-06-25 item 8):
    1. this amendment, committed with every pair and row after the advisor's read of the filed text (ADV-2026-12-06-27 item 14), before any worker on PR 370;
    2. K-C49, S-13 and S-15 committed and run red at a named commit on Part 1's line from 9bb5f557. S-14 and K-C50 may be in that commit, recorded as passing;
    3. the code and the words;
    4. both gates;
    5. then Part 2, on the round's head.
    - At the merge check, the advisor compares ADV-2026-12-06-25's fences and the taken pairs with the diff, by script.

12. **E3's condition** (ADV-2026-12-06-15 item 6). On Windows, `std::path::absolute` in `locations_file` may refuse the long path before the store's writer is reached. If so, K-C50's `starts_with` assertion prints the detail. The worker reports what the assertion showed, changes nothing in the row, and the row goes to the advisor.

## Amendment 75 — 2026-12-06 — the custodian's, at the commit that files Amendment 74: references and the pins of its slots

*Written by the custodian at the commit that files Amendment 74, before any code of the round. References and hashes only. Nothing above is edited.*

1. Amendment 74 is lead-data's final text, filed as a draft at `state/drafts/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-final-text-lead-data-draft.md` (the hand-back's sha256 3e657ccb753fd4eff8638ff8fe6743fc7d76c7b73d7c4ffca0dfe025dd52b2e4), with its 17 slots filled by the custodian's script and ADV-2026-12-06-27 applied at the places that ruling names, each place citing its item. The advisor read the filed text whole and ruled that it may be committed (ADV-2026-12-06-28, `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-28-pr-370-amendment-74-the-final-text-read-it-may-be-committed-the-worker-after-the-script-check.md`). The amendment as appended: 37316 bytes, sha256 17754afdd8de4f46e4c2a41a1e1963acbf0bd0a15d113b0ba87d3907f1c043a9, each line with its LF.
2. The sources of the slots, read at main 20d92990a884069be9257875b6d95cd44407d390: the architect's recommendation `state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md`, the reviewer's confirming read `state/consults/gates/2026-12-05-b2-piece-1c-step-3-recovery-offer-confirming-read-of-the-independent-review-at-9bb5f557-reviewer.md`, the architect's three pairs `state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-three-doc-pairs-and-the-refused-recover-architect.md`, and the fences of ADV-2026-12-06-25 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-25-pr-370-amendment-74-the-three-pairs-taken-two-pairs-aligned-new-words-for-r-s10-the-amendment-may-be-committed.md`) and ADV-2026-12-06-27 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-27-pr-370-amendment-74-lead-datas-twelve-points-answered-the-gates-read-after-the-code-a-count-over-its-range-stops-the-worker.md`).
3. Each slot's Old stands exactly once, checked by script at filing, in the file it names at 9bb5f55729408e67536bf1c8e320b0ab515e67a5 (PR 370's Part 1 head), or in this form above Amendment 74 at 20d92990a884069be9257875b6d95cd44407d390. Each slot is named by its id in the filed draft's slot table. The sha256 of each Old and New, UTF-8, without the fence's indent:

- L1 in `protocol/skp/SKP-V0.md` — Old 265 bytes, sha256 709fa3eb835da878c3e2d7ab865d8fae3e22b937389078aa83f005e08d711d7c; New 553 bytes, sha256 2120d33721e5d7262729296699c030bd0c9b3af244e07880ea4b884c45409a71
- L2 in this form, above Amendment 74 — Old 158 bytes, sha256 dc67aa8a3db8d774e55a84ad7960de92163545660cfd397d7445e896ff2dcea0; New 424 bytes, sha256 d163917d5a9752b2543c82282053e743f286457fb1ffae61895adb8fef50ec6d
- L3 in `frontends/shell/src/project/RecoveryOffer.tsx` — Old 66 bytes, sha256 5f616ed6c7b78f2b98cc5b21d4f0611868bb79a2b79ec394f2b28b1589ed0fe8; New 84 bytes, sha256 8583edc0fec9c8973bd80b71a8826f024bb3458e3051ae2f518665343df752ba
- L4 in `frontends/shell/src/project/RecoveryOffer.test.tsx` — Old 63 bytes, sha256 73d7e931b4dabfbce56fec685a88f3ade67477846a75d9164b04718aa954e173; New 451 bytes, sha256 e6c70dd2231a8d4e51da67f4e2b199f1e1baec85d439db594e5b6962e5e83eea
- L5 in `frontends/shell/src/App.recover.test.tsx` — Old 144 bytes, sha256 36d3c46e12b85601ad491cc2fc634475977cfe1df3d4ce212fa82b6d77c1ccdc; New 1996 bytes, sha256 f26161bf4b4ffc2a6860bce7fd4687fd5fdbe7a0a55c0f877926539bcad31a66
- L6 in `protocol/skp/SKP-V0.md` — Old 224 bytes, sha256 25b2ab1f2aa455d4c2a0a430d61770f8806ec4369e9733fe7d51f559de3520d1; New 382 bytes, sha256 eb80787b65812ebc2dce69551c1978dd6b0f9e826b4c87e371722336e9559c86
- L7 in `kernel/src/recovery.rs` — Old 171 bytes, sha256 a3677751115ee80de938992c56c94049810f344f0bcbe38dd7b0c217d2df008a; New 338 bytes, sha256 26922c572fe1f2b41f5ab28d35ed9ee697f0cdf7fbee435c60dc6837cbc63701
- L8 in `kernel/src/session_history.rs` — Old 130 bytes, sha256 630707dfedeeb9a3e27aef59cd0eed5bfb81ffd01956aa9f2f7030439897f946; New 1049 bytes, sha256 b43f1aa6aabbe5916058b9dfbc4f2feb82881d0b18348bbeddd8f7c3c7d1c293
- L9 in `protocol/skp/SKP-V0.md` — Old 72 bytes, sha256 43600ec36231db49a44c1d11062becab21a88ea3731b07b7da76a4fe888222ba; New 208 bytes, sha256 60f1deffbaa66a72d16d0d64bfb39c886627df51c4036e4963ea4b3abcb4d82f
- L10 in this form, above Amendment 74 — Old 63 bytes, sha256 c78ed9cce56013dfa7aed943d1f2291bd79c737237221dff3eed5e951c81f3d9; New 208 bytes, sha256 5bf071702052af43aa1f7d3f0d3445bd57dd207c67ad0cb6c855ccce11158bb5
- L11 in `kernel/src/recovery.rs` — Old 231 bytes, sha256 b749f02cdbb040a8e33bd3b95e668d1bfbf691ff9fbe58f08bd2b7ba24bf8a60; New 254 bytes, sha256 46141187af50d3c2ab7ea1a3a0283463fa285b0c5114205a1a3494d236a4ab8c
- L12 in this form, above Amendment 74 — Old 54 bytes, sha256 076416db7d9f1f744f6e7cb3c2eb65a281ea15d6e06763080139984382630a29; New 130 bytes, sha256 7b810a75283e78e57b3c51ebdaf50e328082dc59b43fea27139f12a5460b432c
- L13 in this form, above Amendment 74 — Old 51 bytes, sha256 af18c807b5646ea5e0fee52e26c4e3697eed324bb74337975b0b27c9002af78d; New 162 bytes, sha256 7094d542344a4c6a208f65d571d1088e02897cff261790411c3cbf816504ab43
- P1 in `protocol/skp/src/v0/commands.rs` — Old 286 bytes, sha256 137c18fce0e1cfceb2a190a62d55480c04853c7d0d10418d1d971fcc74b9e6ba; New 656 bytes, sha256 6f509c37e2bf225a0055760041b10a95a41893426a9be4a0bc3ac34265b88665
- P2 in `frontends/shell/src/skp/types.ts` — Old 149 bytes, sha256 a0b07a7c7245818f572e20dd676ae83945bc99e399de0dfb9aeb6973aec2c789; New 474 bytes, sha256 83c876acd2b99679ade9125abb2c539de1c7f597e392eac589100907e8c7f94b
- P3 in `kernel/src/recovery.rs` — Old 193 bytes, sha256 1c18fa2da7fa5866ae2c7ba24422e33df664f6bd596a7e806cbd3b52c157e26f; New 406 bytes, sha256 e27a24f055f039121635644eee550ee582e11418215e9172b20f1107e5eb22e1
- R-S10 in `frontends/shell/src/admission/formatRefusal.ts` — Old 114 bytes, sha256 90a194b0f63ae0f4e5e951d488324e8be5275516541ce09e325f16d5ae276336; New 261 bytes, sha256 f5b3915683b6bf6aa07fa5d4c090ba5864fd3a3d42dda6d7a1bec6870d52590c

4. Before the worker is dispatched the advisor compares the committed amendment by script with ADV-2026-12-06-25's four fences, ADV-2026-12-06-27 item 7's fence and the places that ruling changes (ADV-2026-12-06-28 item 3). A difference is corrected by a further amendment before the worker reads the form.

## Amendment 76 — 2026-12-06 — the custodian's, class 9 and class 8 under ADV-2026-12-06-31: S-15 on the candidate arm through a second mock, Amendment 74 item 3's shared-mock edit withdrawn, the shell tests' new estimate and range, and Amendment 74 item 1's leftover word

Made after the round's worker stopped at S-15 before any commit, the branch at 9bb5f557 (its report: `state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-round-worker-report.md`); no code of the round has been written or run. The ruling is `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-31-pr-370-s-15-drives-the-candidate-arm-through-a-named-second-mock-the-shared-mock-edit-withdrawn-a-further-amendment.md`.

1. **S-15's arm (class 9).** S-15 drives the candidate arm, the arm a plain build starts with by the worker's report, and sets that arm inside the test. The file's `beforeEach` keeps the baseline arm. No test that stands in `frontends/shell/src/App.recover.test.tsx` today changes, in its assertions or its arm; if one must, the worker stops and reports.
2. **The second mock (class 9).** The recover test file gains a module mock of `./residency/candidateArmSession`, with a stand-in `startCandidateArmSession` on the model of the one in `frontends/shell/src/App.lateResult.test.tsx`. Its `reissueUnrestricted` records the request's filter and gives the reply that a new member of `mocks` holds: an issued reply by default, reset in `beforeEach` with the other members. S-15 makes that reply a rejection with the mocked client's `SkpCallError`. S-15's three assertions stay, with the request read from the stand-in. Red first stays, at a named commit: if S-15 is not red by behaviour on the candidate arm at 9bb5f557, the worker stops and reports what it showed.
3. **Withdrawn.** Amendment 74 item 3's edit of the baseline stream manager's shared mock is not made.
4. **Declared.** S-14 pins the request's filter on the baseline arm, and S-15 pins the refused case on the candidate arm. A refused recovered filter on the baseline arm has no test of its own in this file. The stand-in is not the real candidate session: what that session does around a refused request is not under this test.
5. **The count (class 8).** The stand-in is larger than the edit it replaces. The shell tests' row of Amendment 74 item 6 becomes: S-13 +8; S-14 +31; S-15 with its stand-in, the new `mocks` member and its reset +44 (+37 to +56); total +83 (+76 to +95); After 503 + 83 = 586 (579 to 598) by §2.11's list, and 521 + 83 = 604 (597 to 616) on the larger count. The other four rows stand. A count above the top of this range stops the worker (ADV-2026-12-06-27 item 4). The range is set here and is not moved after a count. Part 1 as a whole: the round adds about +156 (+139 to +190) and no file.
6. **E1's call.** The worker's report says how `handleRecovered`'s call reaches the `reportViewportOutcome` of the present render and why that is safe, and both gates read it. No retry, wait or lint switch is added to make it pass.
7. **Amendment 74 item 1's leftover word** (ADV-2026-12-06-29 item 2): item 1 says "the four form texts of item 9"; item 9 lists six, and item 9 is what is read.

## Amendment 77 — 2026-12-06 — the custodian's, class 9 under ADV-2026-12-06-36 item 2 and ADV-2026-12-06-38: the doc comment of `handleRecovered`, the architect's pair

Made after both round gates at `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe`, PASS WITH NOTES each, and before any change to the branch after them. The rulings are `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-36-pr-370s-round-gates-l5-not-a-departure-the-doc-comment-pair-by-one-amendment-s-15-no-further-assertion-class-9.md` (item 2, the shape; item 4, class 9 for the form's own pairs and texts) and `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-38-pr-370s-round-the-architects-pair-for-the-doc-comment-of-handlerecovered-taken-byte-for-byte.md` (the pair taken byte for byte). The pair is the architect's D-1 in its gate report, `state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-architect.md`. It is copied below by script from that file at this commit, and the same script checked that its Old stands exactly once in `frontends/shell/src/App.tsx` at `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe` and its New nowhere.

**The pair (class 9),** in the doc comment of `handleRecovered`, part of one line. Old, verbatim:

```
so a refused filter stands as the `viewport-refusal` condition; nothing is recorded).
```

New, verbatim (sha256 3c17f628fd2a21e3edaada6963c8d81ebf4254f5548dd2c98b0cef523de8f8a1 over its bytes with no newline):

```
so a refused filter stands as the `viewport-refusal` condition; nothing is recorded. Not covered, AUTONOMY section 31: an open admitted while Recover's call is in flight can get these steps in place of the record's open, and the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```

1. **One commit of the worker holding that change alone.** The worker replaces the Old with the New in place, on its one line, and changes nothing else in the branch. These are not the human's words, so the line takes no re-gate of its words. If a check refuses the line as given, the worker stops and reports.
2. **The reviewer's narrow read** of that commit checks the four clauses of the New against the code itself and says so (ADV-2026-12-06-38 item 2). The architect reads it again only if the line that lands differs from its New (ADV-2026-12-06-36 item 2).
3. **The pull request's body** lists the cases the New names, in its words.
4. **Its count** is recorded at the closing amendment, with the reviewer's two references (ADV-2026-12-06-36 item 1) and what stands of S-15 (item 3).

## Amendment 78 — 2026-12-06 — the custodian's, class 9 and class 8 under ADV-2026-12-06-39: a project's record issues its recovered filter's query once, after the last filter step; S-16 on the candidate arm; the shell groups' new estimates and ranges

Made after the reviewer's narrow read of `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5`, DOES NOT HOLD (`state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-77-narrow-read-at-2088f08a-reviewer.md`, its C-1), and before any change to the branch after it. The ruling is `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-39-pr-370s-c-1-is-code-the-query-issued-once-after-the-last-filter-step-and-the-first-held-branch-by-the-turn-to-merge.md`, items 1 to 6. The words below are the custodian's on the ruling's substance (its item 5), not the advisor's and not the human's.

1. **The fix (class 9).** In `handleRecovered` in `frontends/shell/src/App.tsx`, for a project's record (`next === null`):
   - the steps' filters are committed in their order, as now;
   - the recovered filter's query is issued once, after the last `filter.apply` step, under the filter the view then has, and its outcome is reported by `reportViewportOutcome`, as now;
   - a record with no `filter.apply` step issues no query, as now.
   - The other arm (`next !== null`) is not changed.
   - The code and its comment are the worker's. The doc comment of `handleRecovered` is not changed: Amendment 77's line stays as it landed, and the reviewer's proposed insertion is not taken (the ruling's item 4). If the change makes a word of that doc comment untrue, the worker stops and reports.
2. **S-16 (class 9).** One row is added to `frontends/shell/src/App.recover.test.tsx`, on the candidate arm, through the stand-in of Amendment 76 item 2.
   - **What it shows:** a project's record with two `filter.apply` steps makes one request after Recover, under the last step's filter; and when that request is refused, the refusal stands as the `viewport-refusal` condition.
   - It sets the candidate arm inside the test, as S-15 does. Its name and text are the worker's, to this description.
   - No test that stands in the file changes, in its assertions or its arm. If one must, the worker stops, and it goes to the advisor (the ruling's item 3).
   - **Its recorded mutation:** the query issued inside the loop again, once for each filter step. Expected failure: at the count of requests.
3. **Red first** (the ruling's item 3).
   - S-16 is committed alone and run red at that commit, on top of `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5`, whose code makes two requests. It fails at the count of requests. If it is not red by behaviour there, or fails at another assertion, the worker stops and reports what it showed.
   - Then the fix's commit. At the head: S-16, S-13, S-14 and S-15 green; the mutation run red and restored, not committed.
4. **The count (class 8).** Counted as Amendment 74 item 6 has it. "Before" is the reviewer's count at `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe` (its round gate report, section 2). `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5` leaves both groups as they were: the numstat of the two files against `97e2156d` is the same at both commits, as the filing script checked.

| Group | Figure | Before | This change (estimate) | After | Class 8 |
|---|---|---|---|---|---|
| shell product | 528 | 401 | the fix with its comment +3 (0 to +12) | 401 + 3 = 404 (401 to 413) | within |
| shell tests | 550 | 592 by §2.11's list, 610 on the larger count | S-16 with its mutation line +34 (+26 to +45) | 592 + 34 = 626 (618 to 637); 610 + 34 = 644 (636 to 655) | passed, Amendment 74 item 5 |

   - The other three groups are not moved.
   - A count above the top of its range stops the worker (the ruling's item 5). The ranges are set here and are not moved after a count.
   - Part 1 as a whole: this change adds about +37 (+26 to +57) and no file.
5. **Both gates read the change, narrowly** (the ruling's item 6).
   - **The reviewer** runs S-16 red at its named commit and green at the head, and the mutation. It runs every row of the round again at the new head: the five rows its round gate ran at `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe` (K-C49, K-C50, S-13, S-14, S-15).
   - **The architect** reads the changed code against its own list of orders in its round report (`state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-architect.md`). It says which of them the change closes and which stay named.
   - **Each gate** gives its three posture sentences for the change.
6. **What stands.**
   - Amendment 77's items 3 and 4 stand.
   - The pull request's body gains one line naming this change and S-16. The custodian makes that edit after the worker's push.
   - The closing amendment records this amendment's counts and both gates' references.
   - Part 2 waits until the round closes.

## Amendment 79 — 2026-12-07 — the custodian's, a declaration before Part 2's code under ADV-2026-12-07-04 item 2 and ADV-2026-12-07-06: a record this run holds, in Part 2's twin search; the gate through Recover's step 4a, with K-C51 (class 9); two named cases; one lead for Part 2's gates

Made before any code of Part 2, on the architect's short read `state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-twin-search-and-a-held-record-architect.md` and the advisor's ruling `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`. Items 1 to 5 are the architect's, copied by script from its read's section 3, as the ruling's item 1 takes them. Items 6 to 9 are the custodian's, on the ruling's items 2 to 5. Item 6 adds one row, class 9. The other items declare and change no row. Nothing above is edited.

1. **A project's record this run holds** is not in the twin search. The search examines `unsaved-` folders only (Amendment 4 item 3). The record it is run for is never one this run holds: `recover_session` and `discard_recoverable` refuse such a record as `…_unknown` at their step 2, and the open's listing skips it by name, so it is not cleared.
2. **An `unsaved-` record this run holds is a candidate, as Amendment 6 item 14 has it.** On equal bytes its history is probed; `WouldBlock` leaves it, unread and unremoved. Way 1 (Amendment 58 item 5) is not taken in the twin search: the search refuses nothing (Amendment 4 item 5, step 4a), so a held candidate gives no refusal and no withheld record, and a skip by name would give the same result with no row whose red is certain.
3. **At each caller,** the clear, Recover's step 4a and Discard's step 3a, a record this run holds is left as it was, and the act's reply is the reply it gives without it.
4. **The gate.** The twin search probes, so it runs under the gate at each caller (Amendment 56 item 2, Amendment 58 item 2): inside the open's listing, inside Discard before its removals, and in `recover_session`'s arm for a project's record, which starts no open, through step 4a. The order, the gate and then the state lock, stands, and the gate is never held across an open.
5. **No row is added or changed by items 1 to 3.** Like K-C34, this case rests on H1 and H3, and K-C34's Windows pass case and its macOS and Linux observation owed (Amendment 10 item 4) stand unchanged.
6. **The gate through Recover's step 4a, with one row (class 9; ADV-2026-12-07-06 item 2).** Item 4 joins this declaration. At 3989179e `recover_session` lets the gate go before `adopt_bound`. Part 2's code keeps it, in the arm for a project's record, through step 4a. The order and the rule against holding it across an open stand as item 4 has them.
   - **K-C51**, on K-C45's model (Amendment 56 item 4): the twin search in `recover_session`'s arm for a project's record runs only under the gate, shown by a test whose red is certain. Its shape and its place, the file's own test module or `kernel/tests/recovery.rs`, are the worker's.
     - **M-K51:** the gate let go before step 4a, as at 3989179e; K-C51 red at each run.
   - K-C51 rests on M-K51, run red and restored at H2 and not committed. It is not one of the six rows that are red on the base, since at 3989179e there is no twin search for it to pin.
   - If K-C51 cannot be made to fail by name under M-K51 without a sleep, a timer or a retry, the worker stops, and it goes to the advisor. No such thing is added to make it pass.
   - The doc comment of `GATE` in `kernel/src/recovery.rs` is corrected with the code, in the worker's words, and both of Part 2's build gates read it.
   - K-C51 and item 4's code are counted in Part 2's budget and in the whole's figure (Amendment 21 item 2), as ADV-2026-12-07-04 item 4 has the count. Both stay in `kernel/src/recovery.rs` and `kernel/tests/recovery.rs`, on Amendment 10 item 3's list, so no file is added.
7. **Two named cases (ADV-2026-12-07-06 item 3).**
   - **A record of this run with a header and no step.** If the first step's append to this run's `unsaved-` record fails after its header is written, the record holds no step and can meet the twin rule's clause that neither record holds a step. Under item 2 it stays a candidate, and the probe's `Busy` leaves it. That rests on the same hold as K-C34: H1 on Windows, and H3 on macOS and Linux, where K-C34's observation is owed (Amendment 10 item 4). No row is added for it.
   - **The custodian's message for Part 2** (`state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-what-part-2-holds-by-the-form-as-it-stands-custodian.md`), in its section 4 item 5, says that the form does not say whether a record this run holds is read the same way in the twin search. Amendment 6 item 14 says it, as items 1 and 2 above read it. The form governs (ADV-2026-12-07-04 item 1), and that sentence of the message is withdrawn.
8. **A lead for Part 2's gates (ADV-2026-12-07-06 item 4).** At the human's sitting of block (vi), their own store held 553 record folders. Each of Part 2's build gates says what a start's list and the twin search do with a store of that size, against the form's bounds, `MAX_DEDUPE_RECORDS` among them. This is a lead: no row, bound or budget is set from it.
9. **What follows (ADV-2026-12-07-06 item 5; ADV-2026-12-07-04 items 3 to 6).** One worker on 3989179e. The six rows of Amendment 10 item 4 are committed and run red at a named commit. Then the code, with item 4's gate and K-C51, and the five rows that rest on their mutations. The worker counts the whole at its first step, and a count that would pass a figure goes to the advisor before the code. The new KNOWN-LIMITATIONS item is 76 while that number is free on the branch. The words of ADV-2026-12-07-04 item 6 are owed before Part 2's words land, not before its code. Both build gates of Part 2 read this amendment with the part, from 3989179e to H2.

## Amendment 80 — 2026-12-07 — the custodian's, class 8 declared before Part 2's code under ADV-2026-12-07-09: the whole's count past its figure, with no figure moved and Part 2 not narrowed; K-C9's fixture

Made before Part 2's code, on the rows worker's report, `state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-rows-red-worker-report.md` (its step 2 and step 5), and the advisor's ruling ADV-2026-12-07-09, `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-09-pr-370-part-2-the-whole-past-its-figure-as-class-8-before-the-code-and-k-c9s-fixture.md`. The figures below are taken from that report by the custodian's script. No outcome of Part 2's code has been seen; its six rows ran red at a9f17b6a, each at its own assertion, as Amendment 10 item 4 asks before the code.

1. **Class 8, declared before the code** (ADV-2026-12-07-09 item 2). The whole's declared figure is 6,060 lines and 50 files (Amendment 21 item 2); no figure of this form is moved. By the form's own counting script, the whole at a9f17b6a is 5,817 lines over 47 files, the worker's method checked against Amendment 74 item 6's 5,497 at 8a6ab2d3. Part 2's own budget is 860 (Amendment 10 item 6), of which 111 are spent at a9f17b6a, so the estimate for the whole is at most 6,566 lines, with at most 50 files.
2. **The cause** (the ruling's item 2, paraphrased). Part 1 came in long through the correction rounds that the advisor's rulings ordered after its gates, each recorded in its amendment, with its class 8 at Amendment 74 item 5. Part 2 is inside its own budget and is not narrowed: cutting a rule out of it to meet a line count would change what the piece does.
3. **The stop.** A count of the whole above 6,566 lines, or of Part 2 above 860, or a 51st file, stops the worker before that commit, and the count goes to the advisor. At the merge check the advisor reads the whole against these figures, and both of Part 2's gates say whether the piece is still one they could read whole.
4. **K-C9's fixture** (the ruling's item 3). Commit R, a9f17b6a, adds the torn last line to K-C9's fixture. It is Amendment 4 item 8's row, so adding it is inside the one edit of a Part 1 test that Amendment 10 item 3 allows. Part 1's fixture at 3989179e had no torn line, short of item 3. The closing amendment records that shortfall, and the reviewer's gate of Part 2 says whether anything Part 1's gates concluded from K-C9 rested on the fixture as it then was.
5. **What follows** (the ruling's item 4). The code worker of Part 2 starts on a9f17b6a once this amendment is on main, with item 3's stop in its brief.

## Amendment 81 — 2026-12-07 — the custodian's, written after the piece's outcomes were seen: ADV-2026-12-07-18 on Part 2's two build gates at 8f35b2ab (K-C51 a timed row in another shape, the words, class 8, the route note, the trailers, the order)

Written after the piece's outcomes were seen: both build gates of Part 2 at 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504, gate-log rows 1045 (the architect, FAIL) and 1046 (the reviewer, FAIL), with their reports `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-architect.md` and `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, and the advisor's ruling `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-18-pr-370-part-2-k-c51-a-timed-row-in-another-shape-the-words-class-8-the-route-note-the-trailers-and-g3-on-pr-365.md` (item 16). References and byte copies only; nothing above is edited.

1. **The ruling's items 1 to 15, byte for byte,** copied by script from the filed ruling. They are the advisor's words under the delegation of 2026-11-13, not the human's, and they hold for this form as far as they are its.

````text
**K-C51**

1. **The architect's E-1 stands, on both sides of the row.**
   - The red under M-K51 waits for the call's thread inside a bounded look.
   - The green can fail on a correct build. The test takes the state lock when it first sees the reservation. If its thread first sees it only after the call has passed its check of the open, the call goes on through step 4a and lets the gate go while its reservation still stands, and the test finds the gate free.
   - Amendment 79 item 6 told the worker to stop there. It did not, and the record says so.

2. **The row stays, as a timed row, in a shape whose green cannot fail on a correct build.** Way (a) is not taken: no product code is asked to pause for a test. Way (c) is the fallback of item 4.
   - The look counts the gate as let go too early only when it finds the gate not taken and then, in that order, finds the folder of one of the two twins still there. The look for the gate is the module's own `gate_is_taken`, so a poisoned gate is not read as held.
   - Why the green is then certain: a correct build lets the gate go only after `remove_twins` has returned, and by then both twins' folders are removed, as the test's last assertion already requires. So the two findings never hold together, however the threads fall.
   - The red stays not certain. Under M-K51 the test fails when its thread takes the state lock before the call's check of the open and the call's thread lets the gate go within `HELD_FOR`.
   - The test changes in its look alone. Its fixture, its last assertions and M-K51 stay.

3. **The comments say that, and no more.** The worker rewrites the doc of `HELD_FOR` and the doc of K-C51 for the new look: what counts as the failure; that the green does not depend on how the threads fall, and why; that the red under M-K51 is not certain, and on what it depends. The words "at each run" go from M-K51's expected failure. The architect's C-4 pairs and the reviewer's suggested check are not applied as given, since the look changes.

4. **If the architect's read of that commit finds that the green can still fail on a correct build,** K-C51 and `HELD_FOR` are removed by one commit, the rule then rests on review and on the guard that `adopt_bound` takes by value, and the record says so. No further ruling is needed for that.

5. The record names the row as: green certain by its shape; red observed by the reviewer after the change, and not certain (AUTONOMY §31 (c)).

**The words**

Each pair is copied by script from the report it comes from.

6. **The doc of `remove_record`:** the reviewer's finding 2.
7. **SKP-V0 §13.3, the twin sentence:** the reviewer's finding 1. It also names the empty history.
8. **SKP-V0 §14.3 step (3):** the architect's C-3. These are my words in place of the clause that ADV-2026-12-06-24 item 9 gave. The form's §2.3 carries the same clause, and the amendment records that it reads so there too.
9. **The doc of `GATE`:** the reviewer's finding 4b, which keeps the line's length.
10. **One gate alone, all taken:** the architect's D-3 and D-4; the reviewer's 1b and 4.

**Records**

11. **Class 8, accepted.** Part 2's kernel product passes its 210 lines. The amendment gives the reviewer's counts: 324 by the form's per-file count, of which 243 are product lines and 81 the crate's test module; the four-file group at 1,884 against 1,846. No figure of the form is moved. The whole stands at 6,172 of 6,566 and Part 2 at 564 of 860. The stop of ADV-2026-12-07-09 item 2 named the whole and Part 2, not a group, so the worker broke no stop here. The counts are read again after this round's commit.

12. **The closing record's list** is both gates' together: M-K41 also fails K-C24; `known` has no row; the edit applied for K-C40; K-C9's fixture, with the reviewer's answer that no Part 1 gate rested on it; K-C11 observed red by the reviewer; M-K36 named in its Part 2 form; K-C34's red on macOS and Linux still owed; the worker's missed stop of item 1.

13. **Whether the piece can be read whole:** both answers are recorded. Nothing changes: the piece stays one piece, gated in its two parts as ADV-2026-11-23-29 ruled. At the merge check I read the whole against its figures.

14. **The route note (Amendment 21 item 6).** By the architect: after a refusal that follows an `opened` reply, the user sees that refusal, the entry stays with Recover, a second Recover is refused as unknown, and a normal end clears the record with no word to the user.
   - It does not hold this round. The case needs a refusal inside one round trip, right after an open that succeeded (AUTONOMY §31 (c)).
   - It is said to the user in KNOWN-LIMITATIONS. I write that sentence with Part 2's words, and I check R-S10's words against this case when I do.
   - One proposed node: after such a refusal the record is given back, or the user is told. I grade it in the batch.

15. **The sign-off trailers stand.** This repository's own check requires a sign-off on every commit, main's commits carry the same trailer, and history is never rewritten. The reviewer's finding 7 is closed as no fault. Briefs do not forbid the sign-off.
````

2. **The words of items 6 to 10.** Each pair is copied by script from the report and finding its Source names. Each Old stands once in its file at 8f35b2ab (git show, by the same script). The worker applies each pair byte for byte (item 17).

- **W6, `remove_record`'s doc (item 6).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, finding 2. File: `kernel/src/recovery.rs`.

Old:

````text
/// handle is dropped and the folder removed. A removal that fails stops the rest and is ignored, as
/// `end_session`'s are, so a record is never left with its history gone and its places kept.
````

New:

````text
/// handle is dropped and the folder removed. A removal that fails is ignored, as `end_session`'s
/// are, and stops the rest, so a record is never left with its places gone and its history kept.
````

- **W7, SKP-V0 §13.3, the twin sentence (item 7).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, finding 1. File: `protocol/skp/SKP-V0.md`.

Old:

````text
A record cleared for what it holds takes its twins with it: the `unsaved-` records whose `locations.json` is the same and whose kept steps are the first kept steps of this one (or neither holds a step), unless a live run holds them.
````

New:

````text
A record cleared for what it holds takes its twins with it: of the first 256 `unsaved-` records in name order, those whose `locations.json` is the same, whose history has a header the reader accepts, and whose kept steps are the first kept steps of this one (or neither holds a step). A twin is left when a live run holds it, when its history is empty or cannot be locked or read, or when it is past those 256.
````

- **W8, SKP-V0 §14.3 step (3) (item 8).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-architect.md`, C-3. File: `protocol/skp/SKP-V0.md`.

Old:

````text
which a list at an open leaves out, is not refused
````

New:

````text
which a list at an open clears, leaves out while a live run holds it, or lists `cannot-be-offered`, is not refused for that
````

- **W9, `GATE`'s doc (item 9).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, finding 4b. File: `kernel/src/recovery.rs`.

Old:

````text
holds it through its removals.
````

New:

````text
keeps it through file removals.
````

- **W10a, SKP-V0 §14.3, the Twins bullet (item 10).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-architect.md`, D-3. File: `protocol/skp/SKP-V0.md`.

Old:

````text
For an `unsaved-` record no twin is looked for.
````

New:

````text
For an `unsaved-` record nothing is removed: step (3)'s twin check only refuses.
````

- **W10b, the header of the kernel's recovery tests (item 10).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-architect.md`, D-4. File: `kernel/tests/recovery.rs`.

Old:

````text
**The recovery offer, Part 1**
````

New:

````text
**The recovery offer, Parts 1 and 2**
````

- **W10c, SKP-V0 §15.3, the second bullet (item 10).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, finding 1b. File: `protocol/skp/SKP-V0.md`.

Old:

````text
It removes the one record it is given and, for a project's record, its twins (§13.3) before its own files,
````

New:

````text
It removes the one record it is given and, for a project's record whose history it can read, its twins (§13.3) before its own files,
````

- **W10d, the module doc's line on the twin probe (item 10).** Source: `state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md`, finding 4. File: `kernel/src/recovery.rs`.

Old:

````text
//!   each one, and so leaves any record a live run holds, this run's included.
````

New:

````text
//!   each of the first 256 `unsaved-` records whose `locations.json` matches, and so leaves any
//!   record a live run holds, this run's included.
````

3. **Item 8 in the form's §2.3.** W8's Old stands 2 times in this form above this amendment. The form is append-only, so §2.3 and each place above that carries that clause read as W8's New (item 8).
4. **The order** (items 16 to 18): this amendment; then one worker commit with W6 to W10d and K-C51's look with its comments (item 17); then each gate reads once more after Part 2's words are committed too (item 18). The class 8 counts are read again after the worker's commit (item 11).

Read the last amendment first.

Nothing above is edited.

## Amendment 82 — 2026-12-10 — the custodian's, written after the piece's outcomes were seen: Part 2's words as the advisor's rulings of 2026-12-10 leave them (KNOWN-LIMITATIONS items 43, 70 and 76, the operator Part, Part AD's sentence, the ADR-036 note)

*Written after the piece's outcomes were seen, and before the commit that lands the words. The head is 5c1ad536a71e1035434a44ab977f9ea33d491c65. Byte copies and references; nothing above is edited.*

1. **The rulings.** ADV-2026-12-10-01 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-01-pr-370-part-2s-words-the-new-items-bullets-the-operator-parts-body-drafted-first-and-the-order.md`), ADV-2026-12-10-03 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-03-pr-370-the-operator-parts-eight-points-words-changed-for-two-cases-and-a-kernel-piece-after-it.md`) and ADV-2026-12-10-04 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-04-pr-370-the-operator-part-lands-with-twelve-replacements-and-a-tester-tries-its-start-lines.md`), on ADV-2026-11-23-39 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-r-s1-to-r-s12-and-known-limitations-items-43-70-and-the-new-item-worded.md`) and ADV-2026-11-23-38 item 8 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-38-the-recovery-offers-seven-points-after-attempt-7-as-the-gate-recommends-k-c34-a-second-mutation-the-adr-036-notes-words.md`). The words below are the advisor's under the delegation of 2026-11-13, not the human's. Each is copied by script from the filed rulings, with the number 76 and the letter AI filled in.

2. **Item 43, its title** (ADV-2026-11-23-39 item 3, unchanged):

````text
**43. A crash leaves the session's filter and style changes on this machine, and the app offers them back later.**
````

3. **Item 43, its sentence on a crash** (ADV-2026-12-10-03 item 2, which replaces the one of ADV-2026-11-23-39 item 3; only `for a saved project` differs):

````text
If the app crashes or is ended from outside, the file stays. The app offers it back the next time it starts or, when the session had saved a project, when that project is next opened; items 70 and 76 say when it does not. Discard removes it, and until you answer, it stays.
````

4. **Item 70, whole** (ADV-2026-11-23-39 item 4, with the three last sentences of ADV-2026-12-10-03 item 9):

````text
70. **A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes that were not saved.**
    When a project is saved, the session history of that open is kept under the project's own identity in the `sessions` folder of item 43. If the app crashes, that folder stays. Opening the project in a later run reads it. If it holds changes that were not saved, the app offers them back, with Recover and Discard. If it holds none, the app clears it at that open, with no question: the save it records wrote its changes to the project file. While the offer is unanswered, or while another window of the app holds that history, the later run's steps go to a record of their own, and a save of the project shows the line that the session history holds no saved-here mark for the save. A history from which nothing can be recovered, or that a later version of the app made, is listed with Discard only. A project opened again in the run that saved it continues that run's history for the project, when it has one, and makes no file of its own. A project that was saved with a filter and is opened again in a later run shows the same line when it is changed and saved there, until a filter is applied or cleared in that run: that run's history holds no step that applied the project's filter. If the app crashes after such a save, the next open of the project offers the changes as not saved, although the project file holds them. Neither Recover nor Discard then changes the project file.
````

5. **The new item, 76, whole:**

````text
76. **After a crash the app offers a session's changes back, but not everything is restored and not every session is listed at once.**
    - Recovering restores the filter the session applied and each style value it set. The filter comes back in the filter editor as one clause, not as the clauses it was made of, and the map view is not restored.
    - At a start, a session that never saved whose data cannot be found or read can only be discarded, and no re-link is offered. The changes of a session that had saved a project are offered when that project has been opened, on the data that open found, also when the file was chosen where it is now, as item 73 says.
    - A project that was opened in a later run of the app and then changed, with no save of it in that run, counts as a session that never saved. Its changes are offered at a start, under the data file's name. Recover there opens the data file and not the project, and brings back only the changes made after the project was opened; the filter and style the project file holds do not come with them. The project file is not changed.
    - A project's offered changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data the project now opens. After a change, Recover is refused and says so, and the offer comes again when the project is next opened. If it is refused with those words right after an open, before any change is made, the changes can only be discarded.
    - A start examines at most 64 unsaved sessions and lists those it can offer; the others are examined at a later start, as examined ones are recovered or discarded, or leave as the bullets below say.
    - A session whose changes were moved into a saved project's session history, as after a crash during a save, is not listed at a start. It is offered as that project's when the project is next opened, and it is removed when that project's history is recovered, discarded or cleared. Until then it takes one of the 64 places.
    - A session that never saved is not listed at a start, and the start says that more are kept, while another window of the app holds a saved project's session history made from the same data at the same place, while the app cannot read one of the saved projects' session histories that could hold it, or while more than 256 saved projects' session histories are kept on this computer. Each such session also takes one of the 64 places. A saved project's session history with no change after its last save leaves when that project is next opened. One with changes after it leaves when its offer there is answered, as item 70 says.
    - When more than 256 sessions that never saved are kept, when another window of the app is listing its sessions at that moment, or when the session it was moved from cannot be locked or read, a saved project's session history that is recovered, discarded or cleared may leave behind that session. It is then listed at a later start, and holds only changes the project's history held.
    - When the app cannot get the list of changes it could offer, it shows no offer and says nothing, and the changes stay on this computer. If the list was refused, the session log has one line for it; after any other failure it has none.
    - If Recover at a start has opened a session's data and the app is then refused when it reads what that data holds, the refusal is shown and the data is closed again. The entry stays in the list, but in that run Recover and Discard on it only say that the changes can no longer be read, and a normal close of the app removes the changes with no question.
````

   Where its ten bullets come from: 1 to 3, ADV-2026-12-10-03 items 3 to 5; 4, ADV-2026-12-10-01 item 5; 5 to 8, the fourth to seventh of ADV-2026-11-23-39 item 5, unchanged; 9 and 10, ADV-2026-12-10-01 item 6. ADV-2026-12-10-03 replaces items 3, 4 and 7 of ADV-2026-12-10-01.

6. **Why its first bullets differ from ADV-2026-11-23-39 item 5** (paraphrase of the rulings):
   - The first: a recorded filter step holds the combined filter and no clause, so the filter comes back as one clause; and what comes back is what the session itself set.
   - The second: at a project's open, an offered record is listed as found with no look at the data, so Discard alone is right only at a start, for a session that never saved.
   - The bullet after it is new: a project opened in a later run, changed and lost to a crash before a save there is offered at a start as a session that never saved.
   - The one after that, the third of ADV-2026-11-23-39: Recover is also refused right after an open when the changes were recorded for other data, as the words of R-S10 now say.

7. **The operator Part is Part AI.** Its body is the fence of section 1 of `state/drafts/2026-12-10-b2-piece-1c-step-3-recovery-offer-operator-part-redraft-to-adv-2026-12-10-03-lead-data.md` with the replacements of ADV-2026-12-10-04 items 2 to 7, made by script, each Old found once: 14924 bytes, sha256 484d0c26e5606db9a74f9cf8d8c44a360540e1496d4d53070f0613d1859d4f48. Its rows AI1 to AI6 are OP-R1 to OP-R5 and OP6 of §9; AI7 and AI8 are added by ADV-2026-12-10-03 items 15 and 16. The row AI4 names OP-R4 by its id alone, so the label of ADV-2026-12-10-01 item 13 stands in no row; it is that OP-R4 is run at a start, for a session that never saved.

8. **Part AD's sentence** `OP6 joins this Part with step 3.` becomes (ADV-2026-12-10-01 item 15):

````text
OP6 is run in Part AI, the recovery offer's Part, and not in this one.
````

9. **The ADR-036 note** lands as ADV-2026-11-23-38 item 8 and Amendment 13 item 4 give it, with the date of its commit.

10. **A fault the words name and this piece does not correct:** the last three sentences of item 70. It is on main already, and the PLAN node `reopened-project-starts-from-its-saved-filter` corrects it next (ADV-2026-12-10-03 item 10). The case of the third bullet of item 76 has the node `reopened-project-lost-before-a-save-is-offered-as-that-project`.

11. **The order:** this amendment; one words commit, with the comments of the three items by its worker (ADV-2026-12-10-01 items 10 and 18); then each gate reads once (its item 19). A tester tries the start, the crash line and the restart of Part AI before the human runs it; that does not hold the commit (ADV-2026-12-10-04 item 8).

Read the last amendment first.

Nothing above is edited.

## Amendment 83 — 2026-12-10 — the custodian's, written after the piece's outcomes were seen: the words of ADV-2026-12-10-05 as they land (KNOWN-LIMITATIONS items 4, 10, 70 and 76, row AI7, two source comments), and the removal of K-C51

*Written after the piece's outcomes were seen, and before the commit that lands the words. The head is fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8. The texts are byte copies made by script; nothing above is edited.*

1. **The ruling** is ADV-2026-12-10-05 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-05-pr-370-the-words-after-both-narrow-gates-item-76-bullets-2-3-and-7-items-4-and-10-and-the-order.md`), on the two narrow gates: the architect at 093668a59e17226615bef1a67ffcc774b88ee9e2 (`state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-093668a5-architect.md`, row 1049) and the reviewer at the head (`state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-fa063c1c-reviewer.md`, row 1050). The words are the advisor's or a gate's, not the human's. Each Old stands once in its file at the head.

2. **What this replaces in Amendment 82:** in the fence of its item 5, bullets 2 and 3 whole and the first condition of bullet 7; in its item 7, the size and the sha256 of Part AI. The rest of Amendment 82 stands.

3. **Item 76, bullet 2, whole** (ADV-2026-12-10-05 item 1):

````text
    - At a start, a session that never saved whose data file cannot be found can only be discarded, and no re-link is offered. One whose file is found is listed with Recover, and Recover is refused if the file cannot then be opened. That is always so for a file that was opened by row position because its id column cannot serve (item 3): Recover does not offer that choice, so those changes can only be discarded. The changes of a session that had saved a project are offered when that project has been opened, on the data that open found, also when the file was chosen where it is now, as item 73 says.
````

   That Recover is refused at a start for a file opened by row position rests on reading. No test shows it.

4. **Item 76, bullet 3, whole** (ADV-2026-12-10-05 item 2):

````text
    - A project that was opened in a later run of the app and then changed counts as a session that never saved, as long as the project is not saved in that run. It also counts as one after a save there, while the project's earlier offer is unanswered or another window of the app holds its history (item 70). Its changes are offered at a start, under the data file's name. Recover there opens the data file and not the project, and brings back only the changes made after the project was opened. A filter or a style value that the project file holds and that was not changed after the open does not come with them; a filter that was changed comes back whole, with any condition of the project's filter it still held. The project file is not changed. Once changes offered when the project was opened have been recovered there, the project no longer counts as such a session: later changes in that run are kept with the recovered ones, a start does not list them after a crash, and they are offered when the project is next opened.
````

5. **Item 76, bullet 7, its first condition** (ADV-2026-12-10-05 item 3, the reviewer's sentence):

   Old:

````text
while another window of the app holds a saved project's session history made from the same data at the same place,
````

   New:

````text
while another window of the app holds the session history of the project that session had open, or of a copy of that project, with the data at the same place,
````

6. **Item 76, its comment** (ADV-2026-12-10-05 item 4): four changes.

   The rulings it names; the custodian words this clause, in the form the comment uses:

   Old:

````text
and ADV-2026-11-23-39 item 5 (bullets 5 to 8); bullet 9 is the sentence
````

   New:

````text
and ADV-2026-11-23-39 item 5 (bullets 5 to 8), and changed in ADV-2026-12-10-05 items 1 to 3 (bullets 2, 3 and 7); bullet 9 is the sentence
````

   For bullet 2, the architect's W-5:

   Old:

````text
whichever place the open found the data at).
````

   New:

````text
whichever place the open found the data at); StepRecorder::adopt_new in recovery.rs (opens with set_aside_file_id false, so a file opened by the row position choice is refused) and RecoveryOffer (shows the refusal and no choice).
````

   For bullet 3:

   Old:

````text
(give such an open a record of its own, an unsaved- one);
````

   New:

````text
(give such an open a record of its own, an unsaved- one), which StepRecorder::adopt_project there cannot move at a save while the project's folder of an earlier run is there; StepRecorder::adopt_bound and StepRecorder::push in recovery.rs (a Recover at the project's open binds that open to the project, so record_step continues the project's record, which walk does not take at a start and at_open offers at the next open); changeClauses and commitFilterChange in App.tsx (a change to the cards records the whole combined filter as one filter.apply step);
````

   For bullet 7, the architect's W-4:

   Old:

````text
Verdict::Locked when probe finds the project record's history locked by another handle,
````

   New:

````text
only for a project record whose locations file, which holds the dataset's identity and its path, equals the session's byte for byte, as a copy of the project can also have: Verdict::Locked when probe finds the project record's history locked by another handle,
````

7. **Item 4** (ADV-2026-12-10-05 item 5; the comment is the architect's W-1):

   Old:

````text
Nothing restores them from the session record.
````

   New:

````text
After a crash, Recover brings back from the session record the filter, as one card, and the style values that were set, but not the view (item 76).
````

   The comment:

   Old:

````text
The session record is unchanged. -->
````

   New:

````text
The paragraph's last sentence is replaced since b2-piece-1c-step-3-recovery-offer, the advisor's wording and not the human's; where the code does it: read_kept_intents in kernel/src/recovery.rs and handleRecovered in frontends/shell/src/App.tsx. -->
````

8. **Item 10** (ADV-2026-12-10-05 item 6, the architect's W-2):

   Old:

````text
Nothing reads them back.
````

   New:

````text
After a crash, Recover at a start of the app (item 76) opens the file at that path with that assertion and that declaration, without asking.
````

   The comment:

   Old:

````text
which replaces the admitted dataset as every open does). -->
````

   New:

````text
which replaces the admitted dataset as every open does). The sentence on Recover is the advisor's wording since b2-piece-1c-step-3-recovery-offer, not the human's; where the code does it: StepRecorder::adopt_new in kernel/src/recovery.rs. -->
````

9. **Item 70's comment, its part (7)** (ADV-2026-12-10-05 item 8, the reviewer's finding 5):

   Old:

````text
judge in recovery.rs gives Say::Only for a record with no kept step, one a later version wrote and one with no recorded place,
````

   New:

````text
judge in recovery.rs gives Say::Only for a record that cannot be read, one with no kept step, one a later version wrote, one with no recorded place and, at a project's open, one with no step kept after its last saved-here mark that clearable did not clear,
````

10. **One blank line fewer** between the comment of item 76 and item 77 (the reviewer's finding 6).

11. **Row AI7 of Part AI** (ADV-2026-12-10-05 item 7, the architect's W-6):

   Old:

````text
In the Inspector's Style tab, move **Fill opacity** to a value you can tell from the one shown, and do not save.
````

   New:

````text
In the Inspector's Style tab, open **▸ Style** if it is closed, move **Fill opacity** to a value you can tell from the one shown, and do not save.
````

   Part AI, cut as in Amendment 82 item 7, is then 14960 bytes, sha256 8d32cb2daadf77cd873f87e894552b0d1223c8e42b5de8eb9fe6fe74bf5e9977.

12. **Two source comments, with no ruling** (ADV-2026-12-10-05 item 9; the architect's S-1 and S-2). In `kernel/src/session_history.rs`:

   Old:

````text
//! [`recover`] and `locations.json` are a producer ahead of its consumer,
//! `b2-piece-1c-save-and-reopen`'s recovery offer (the human's round 8 exemption).
````

   New:

````text
//! The recovery offer (`crate::recovery`) reads `locations.json`, and reads a history through its
//! locked handle with `recover_bytes`. [`recover`] reads a history by its folder; only tests call
//! it, for example `an_aborted_process_keeps_every_step_it_was_told_was_recorded` in
//! `kernel/tests/session_history_crash.rs`, which must read what the shipped writer left on disk.
````

   In `frontends/shell/src/style/document.ts`:

   Old:

````text
 * and no `localStorage` or session-recoverable copy of it exists.
````

   New:

````text
 * and no `localStorage` copy of it exists. The style values a session sets are recorded as steps in the
 * kernel's session history, and Recover brings them back after a crash (`App.tsx`'s `handleRecovered`).
````

13. **K-C51 and `HELD_FOR` are gone,** removed at the head by one commit that only deletes, as item 4 of ADV-2026-12-07-18 ruled beforehand (ADV-2026-12-10-05 item 10).
    - The architect showed that the green could fail on a correct build: the test could miss the moment it waits for.
    - The order inside `adopt_bound`, the twin search before the gate is let go, now rests on review and on the guard that `adopt_bound` takes by value. No row tests it. M-K51 has no row to fail and is not run.
    - Amendment 79's K-C51 and M-K51, and Amendment 81's copy of items 2, 3 and 5 of ADV-2026-12-07-18, describe a row that no longer exists.

14. **The order** (ADV-2026-12-10-05 items 11 to 13): this amendment; one words commit with items 3 to 12 and nothing else; then each gate reads that commit once, narrowly and with no run, and gives a verdict. The architect also reads the removal, and reads bullets 2, 3 and 7 and the sentences of items 4 and 10 against the code. The reviewer reads for its findings 1 to 6. A finding on a word of the advisor goes back to the advisor.

Read the last amendment first.

Nothing above is edited.

## Amendment 84 — 2026-12-10 — the custodian's, written after the piece's outcomes were seen: both narrow gates at d30a1681, the words commit of ADV-2026-12-10-07, what the closing amendment owes, and the place of PR 370 in the merge order

*Post-result. Written after the piece's outcomes were seen. The head is e42bb55abf397f0db12152130d338f3185483201. Nothing above is edited.*

1. **The gates at d30a168175eda789547da835f7547c7a45507477** (Amendment 83 item 14) both end PASS WITH NOTES: the architect (`state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-d30a1681-architect.md`, row 1052) and the reviewer (`state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-d30a1681-reviewer.md`, row 1053). The report on the commit they read is `state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-words-after-the-narrow-gates-worker-report.md`.

2. **The ruling** on their notes is ADV-2026-12-10-07 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-07-pr-370-one-sentence-of-item-76-one-clause-of-its-comment-and-its-place-in-the-merge-order.md`). Its item 2 replaces the second sentence of bullet 3 of KNOWN-LIMITATIONS item 76, which Amendment 83 item 4 gives; the new sentence is the one in the report of the architect, byte for byte, by script. Its item 3 takes N-2 of that report, one clause of the comment under item 76, as given there.

3. **The words commit** is e42bb55abf397f0db12152130d338f3185483201: the two replacements in KNOWN-LIMITATIONS.md and nothing else (`state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-words-after-the-second-narrow-gates-worker-report.md`). No further read follows it. The branch is not touched again until its turn.

4. **Known and not said in item 76** (ADV-2026-12-10-07 item 2): another window of the app held the history of the project and then crashed. Its folder stays, so a later save in this session is refused as well, and the session goes on counting as one that never saved.

5. **Known in the comment under item 76:** it names ADV-2026-12-10-05 items 1 to 3 as the last ruling on bullets 2, 3 and 7. The second sentence of bullet 3 is now that of ADV-2026-12-10-07 item 2. The commit was held to the two replacements, so the comment does not say so.

6. **What the closing amendment owes:**
   - by ADV-2026-12-07-18 item 12 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-18-pr-370-part-2-k-c51-a-timed-row-in-another-shape-the-words-class-8-the-route-note-the-trailers-and-g3-on-pr-365.md`): M-K41 also fails K-C24; `known` has no row; the edit applied for K-C40; the fixture of K-C9, with the answer of the reviewer that no gate of Part 1 rested on it; K-C11 observed red by the reviewer; M-K36 named in its Part 2 form; the red of K-C34 on macOS and Linux, still owed; the stop of item 1 that the worker missed;
   - by item 11 of the same ruling: the class 8 counts, read again at the final head;
   - by ADV-2026-12-10-01 item 13 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-01-pr-370-part-2s-words-the-new-items-bullets-the-operator-parts-body-drafted-first-and-the-order.md`): the label of the row for OP-R4 differs from the one in §9;
   - by ADV-2026-12-10-03 item 15 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-03-pr-370-the-operator-parts-eight-points-words-changed-for-two-cases-and-a-kernel-piece-after-it.md`): row AI7 was added by that item and is not one of §9;
   - by ADV-2026-12-10-04 item 9 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-04-pr-370-the-operator-part-lands-with-twelve-replacements-and-a-tester-tries-its-start-lines.md`): the filter half of ADV-2026-12-10-03 item 5 is shown by no row;
   - by ADV-2026-12-10-05 item 1 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-05-pr-370-the-words-after-both-narrow-gates-item-76-bullets-2-3-and-7-items-4-and-10-and-the-order.md`): that Recover is refused at a start for a file opened by row position rests on reading, with no test;
   - by ADV-2026-12-10-05 item 10: the removal of K-C51, what the order inside `adopt_bound` rests on since, and M-K51 not run (Amendment 83 item 13);
   - by ADV-2026-12-10-07 item 2: the case of item 4 above.

7. **The place in the merge order** (ADV-2026-12-10-07 item 4). PR 370 is in the order again, behind every piece its branch holds that main does not. At its turn: main merged in; the narrow read of that merge by the reviewer; one e2e series of every suite at that head, which is the final candidate; the closing amendment; the merge request. A red suite blocks. A void run goes to the advisor. The move of the `unsaved-` folders stays where ADV-2026-12-01-07, approved by the human, puts it.

Read the last amendment first.

## Amendment 85 — 2026-12-11 — the custodian's, class 9, with class 8 declared before the code, under ADV-2026-12-11-27: the merge at d6e35f56 did not hold; a Recover's own mark and its line; four tests with their mutations; the reviewer's F2 to F5; the order to the retry

Made after the reviewer's narrow read of the main-in merge `d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2`, DOES NOT HOLD (`state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-merge-d6e35f56-reviewer-narrow-read.md`, its findings F1 to F5), and before any change to the branch after it. The suites that start no app at that head are `state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-d6e35f56-tester-report.md`, 7 of 8 green, with clippy red in `publish.rs` alone, as on main. The ruling is `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-27-pr-370s-main-in-the-five-findings-taken-in-one-round-a-recover-gets-a-mark-of-its-own.md`, items 1 to 10. The words below are the custodian's on the ruling's substance, not the advisor's and not the human's.

1. **The merge at d6e35f56 was read and did not hold** (the ruling's item 1). It is git's merge of `2d67f8a944bd6adf2f8f97caac89aabc3a657d3e` into the branch, with the README as ADV-2026-12-11-26 rules. What it composes is new: main's not-applied mark in `App.tsx` does not know the branch's `handleRecovered`, so after a reopen whose saved filter was refused, a Recover's filter is shown under "Saved with the project, not applied to the map". The reviewer's row is the gate log's 1081st (reviewer, attempt 8, FAIL).
2. **A Recover's own mark (class 9; the ruling's item 2).**
   - The mark carries where its filter came from: the project, at a reopen, or a recovery.
   - Where `handleRecovered` writes a filter step's filter into the view's filter, it writes the mark for that filter and the dataset the steps apply to, with the origin "recovery". A step whose filter is null, or no dataset, ends the mark. This holds in both arms: the record that opens its own data (`next !== null`, after `handleAdmitted`) and a project's record (`next === null`).
   - The mark ends as the reopen's does, by the same code: an issued map request that carries that filter, a committed filter change, another admitted open. Nothing new ends it.
   - For a mark of a recovery, the Filter section shows this line in place of the "Applied:" line, in the element and with the class the reopen's line uses:

````text
Recovered, not applied to the map: {predicate}
````

   - The reopen's line and the "Applied:" line do not change by a byte.
   - **R-S14** joins §2.8's strings by this amendment; §2.8 is not edited. It is the line above, in `frontends/shell/src/filter/FilterPanel.tsx`, the Filter section's line for a recovery's mark. Its words are the advisor's under the delegation (the ruling's item 2), not the human's. It comes before the human's sight with the piece's other strings.
   - **Part AI** of `frontends/shell/MANUAL-WALKTHROUGH.md` gains one row for that line, after its last, in the worker's draft. Both gates read it.
   - The code, its comments and the row are the worker's. If a word of KNOWN-LIMITATIONS item 76, or of the e2e README's Recovery offer section, is made untrue by this item, the worker stops and reports. No such word changes in this round.
3. **The four tests (class 9; the ruling's item 3).** Each has one recorded mutation and a predicted red before the code, observed once by the worker. Their names and text are the worker's, to these descriptions.
   - **T1, the reviewer's case.** A reopen whose saved filter's first look is refused; then Recover of the project's record, whose filter step holds another filter; that filter's request is issued. The test asserts no "Saved with the project" line, and "Applied:" with the recovered filter.
     - **Predicted red at the tests' commit:** at the absence of the "Saved with the project" line, which the code at d6e35f56 shows with the recovered predicate.
     - **Mutation:** the mark's write for a recovered filter removed from the project's-record arm. Expected failure: the "Saved with the project" line is there.
   - **T2.** The same, with the recovered filter's request refused. The test asserts the "Recovered, not applied to the map:" line with the recovered filter, and no "Saved with the project" line.
     - **Predicted red:** at the absence of the new line.
     - **Mutation:** the panel shows the "Applied:" line for a recovery's mark, as for no mark. Expected failure: no "Recovered, not applied to the map:" line.
   - **T3, the branch's test** `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` in `frontends/shell/src/App.recover.test.tsx`. Its last display assertion becomes the new line, and no "Applied:" line. Its name does not change. Its other assertions do not change.
     - **Predicted red:** at the absence of the new line, where the code at d6e35f56 shows "Applied:".
     - **Mutation:** the mark for a recovered filter written with the origin of a reopen. Expected failure: the "Saved with the project" words in place of the new line.
   - **T4, the arm that opens its own data.** Two cases. A first look refused shows the new line, and an issued one shows "Applied:".
     - **Predicted:** the refused case red at the absence of the new line; the issued case green before the code and after it.
     - **Mutation:** the mark's write removed from that arm. Expected failure: the refused case shows "Applied:".
   - **Where they go.** T1, T2 and T4 are in `App.recover.test.tsx`, or T1 and T2 in `frontends/shell/src/App.reopenNotApplied.test.tsx` if its harness is the one that gives a reopen a refused first look. The worker names which file and why. No other test that stands changes, in its assertions or its arm; if one must, the worker stops and reports.
4. **F2 and F3 (class 9; the ruling's item 4).** The reviewer's pairs as its report gives them.
   - F2: `protocol/skp/tests/conformance/fixtures/refusals-any-layer.json`, its one Old.
   - F3: `frontends/shell/src/admission/RefusalBlock.test.tsx`, its Old three times.
5. **F4 (class 9; the ruling's item 5).** The reviewer's three pairs in `App.tsx`, as its report gives them.
   - The comments that call the mark the reopen's, or say what writes and what ends it, are made true of item 2 in the same commit.
   - The worker drafts those words. Each gate reads each clause against the code.
6. **F5 (class 9; the ruling's item 6).** The reviewer's pair in the doc of `recover_session` in `frontends/shell/src-tauri/src/commands.rs`, as its report gives it. No further note is added.
7. **Files and ceilings (class 8, declared before the code).**
   - **Files the round may change:**
     - `frontends/shell/src/App.tsx`;
     - `frontends/shell/src/filter/FilterPanel.tsx` (new to the piece's scope, by the ruling's item 2);
     - `frontends/shell/src/App.recover.test.tsx`;
     - `frontends/shell/src/App.reopenNotApplied.test.tsx` (new to the scope, only as item 3 says);
     - `frontends/shell/src/admission/RefusalBlock.test.tsx`;
     - `protocol/skp/tests/conformance/fixtures/refusals-any-layer.json`;
     - `frontends/shell/src-tauri/src/commands.rs`;
     - `frontends/shell/MANUAL-WALKTHROUGH.md` (Part AI's row).

     Any other path stops the worker.
   - **How they are counted.** After the main-in, `97e2156d...<head>` takes in main's lines. So the command is Amendment 74 item 6's, with the main-in's second parent in place of `97e2156d`: `git diff --numstat 2d67f8a9...<head>`, insertions plus deletions. The rest of item 6 stands. "Before" is that count at d6e35f56, by the filing script.

| Group | Figure | Before | The round (estimate) | After | Class 8 |
|---|---|---|---|---|---|
| shell product | 528 | 403 | item 2's code, with the panel's line and its prop's doc, +30 (+16 to +48); item 5's comments +14 (+6 to +24); total +44 (+22 to +72) | 403 + 44 = 447 (425 to 475) | within |
| shell tests | 550 | 628 on §2.11's list | T1 +35 (+25 to +50); T2 +30 (+20 to +45); T3 +2 (0 to +6); T4 +40 (+25 to +60); total +107 (+70 to +161) | 628 + 107 = 735 (698 to 789) | passed, Amendment 74 item 5 |

   - **Small changes, each counted by the reviewer at the round's head:** F2 +2 (0 to +2), in conformance and fixtures; F3 +6 (0 to +6), with the literal; F5 +1 (+1 to +5), in src-tauri; the Part AI row +2 (+1 to +4), in records.
   - **Whole of the piece.** By `git diff --shortstat 2d67f8a9...d6e35f56` (the reviewer's section 8) the piece is 50 files, 5,953 insertions and 210 deletions. The whole's figure is 6,060 lines and 50 files (Amendment 21 item 2). The round adds `FilterPanel.tsx`, and `App.reopenNotApplied.test.tsx` if item 3 takes it. That passes the 50 files. It is declared here before the code, and no figure is moved. The reviewer records the form's own count at the round's head.
   - A count above the top of its range stops the worker, and the count goes to the advisor.
8. **The order (the ruling's item 7).**
   1. This amendment, on main.
   2. One worker round on the branch, from `d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2`, with no main taken in:
      - first the four tests, committed alone and run at that commit. Each red is as item 3 predicts. If one is not red by behaviour, or fails at another assertion, the worker stops and reports what it showed.
      - Then one commit with items 2, 4, 5 and 6 and Part AI's row. At the head, the four tests are green, and each mutation is run red once and restored, not committed.
   3. The suites that start no app run again at the round's head, by the tester's steps of `state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-d6e35f56-tester-report.md`. Those steps do not run the protocol, kernel and engine crates' tests. For those, the push run of Product CI's Rust workspace at the round's head is read job by job, as it passed at d6e35f56 on the three systems.
   4. Then both gates, each with a verdict and a row (ADV-2026-12-10-23 item 5).
      - **The reviewer** reads the merge and the round together. Its verdict closes its own row of the merge, the 1081st.
      - **The architect** reads the round.
      - Each gives the three posture sentences in so many words (docs/09; ADR-019 and ADR-020; the page calls).
   5. No suite that starts an app runs for this round. The port series is Amendment 84 item 7's, at the piece's own turn.
9. **What stands.**
   - **Amendment 84 item 7's final candidate** is not settled now (the ruling's item 8). At PR 370's turn, if main has changed no path of the piece since `2d67f8a944bd6adf2f8f97caac89aabc3a657d3e`, the series runs at the round's head; otherwise item 7 runs as written.
   - **The retry** is cut from the round's head after both gates pass it, not from d6e35f56 (the ruling's item 9). Until then its worker is not dispatched.
   - **The two red runs at d6e35f56** (the ruling's item 10) go to the advisor with their causes read from their logs. Neither is run again before that.
   - The pull request's body gains one line naming this amendment and the round. The custodian makes that edit after the worker's push.
   - The closing amendment records this amendment's counts and both gates' references.

## Amendment 86 — 2026-12-12 — the custodian's, class 9, with class 8 declared before the code, under ADV-2026-12-12-11: the reviewer's F1 at 16e91a5f, the mark's end rule at the tile requests; three tests with their mutations; F2; the gates and the series

Made after both gates' reads of the main-in merge `16e91a5f885a354e3dc1f233d30b633d4196a44f`, and before any change to the branch after it. The architect's addendum is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-addendum-at-16e91a5f-architect.md`, PASS, the gate log's 1092th row. The reviewer's narrow read is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-narrow-read-at-16e91a5f-reviewer.md`, BLOCK on its F1, with F2, the gate log's 1093th row. The ruling is `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-11-pr-370s-f1-fixed-now-the-marks-end-rule-at-the-tile-requests-f2-rides-the-gates-and-the-series.md`, items 1 to 11. The words below are the custodian's on the ruling's substance, not the advisor's and not the human's.

1. **F1 (the ruling's item 1).**
   - **Places:** `frontends/shell/src/App.tsx`, `handleRecovered`'s arm for a project's record (`next === null`), and `endMarkIssued`; `frontends/shell/src/residency/candidateArmSession.ts`, `reissueUnrestricted` and `handleViewportChange`; `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `clearAll` and `onCameraChange`.
   - `reissueUnrestricted` records its filter before the untiled request, and a refusal does not take it back. `clearAll` keeps the grid frame. On a project's record the session and its frame are the open's own. So after a refused request for the recovered filter, a later camera change plans and issues tile requests under that filter while the line of Amendment 85 item 2 stands, and nothing ends the line.
   - After `engine.connections_exhausted`, a later tile request can be admitted and draw that filter, and the line is then untrue.
   - The finding is this piece's, not the merge's and not main's. The behaviour is the same at `b4d174974c1c4641a182c85e053d4ae7c4538046`.
2. **Row C5 of the reopen line's form** (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`, §2.4, row C5).
   - Its premise, verbatim: "A frame follows an issued first look, which has already cleared the mark".
   - Its decision for the tile site, verbatim: "not hooked: this site never carries a marked filter".
   - The premise holds for a reopen, which starts with no frame. It does not hold for the project's-record arm this piece adds.
   - That form is not amended. From this round's code on, the tile site is hooked, as item 3 says.
3. **The change (class 9; the ruling's item 2).**
   - Amendment 85 item 2's end rule, verbatim "an issued map request that carries that filter", holds at the tile requests. An issued tile request that carries the marked filter ends the mark by `endMarkIssued`, with the two tests it has at the untiled site: the filter is the marked object, and the dataset is the mark's and the admitted one.
   - "Issued" means what it means at the untiled site: the kernel admitted the request. A tile that is planned or queued, or whose request is refused, ends nothing.
   - The session tells `App.tsx` of an issued tile request at least once for each generation, with the filter that request carried. The seam is the worker's to choose, in `candidateArmSession.ts`, and both gates read it.
   - **Nothing else changes.** Which requests go out, when, and under which filter stay as they are at 16e91a5f, and the line's words stay. If the change cannot be built without changing a request, the worker stops, and that goes to the advisor (the ruling's item 3).
   - **Comments (the ruling's item 5).** The doc comments on the mark in `App.tsx`, and any comment in the changed places that says the tile site is not hooked or that only an untiled outcome ends the mark, are brought to the code in the same commit. The worker drafts the words. Each gate reads each clause against the code.
4. **Not taken (the ruling's item 3):** restoring the session's filter on a refusal, and planning no tiles after a refused look or under a marked filter.
5. **The three tests (class 9; the ruling's item 4).**
   - Each is committed before the code and run at that commit. Each mutation is run red once at the round's head and restored, not committed.
   - Their names and text are the worker's, to these descriptions. They go in `frontends/shell/src/App.recover.test.tsx`.
   - **T5.** A project's record recovered onto an open that has a frame; the recovered filter's request refused with `engine.connections_exhausted`; then a camera change whose tile request is issued. The test asserts no "Recovered, not applied to the map:" line, and the "Applied:" line with that filter.
     - **Predicted at the tests' commit:** red, at the presence of the not-applied line.
     - **Mutation:** the tile site's report removed. Expected failure: the not-applied line still stands.
   - **T6.** The same, with every tile request refused. The test asserts that the not-applied line stands.
     - **Predicted:** green before the code and after it.
     - **Mutation:** the report moved from the issue to the plan. Expected failure: the line is gone.
   - **T7.** Two cases: an issued tile request that carries another filter object, and one that comes for a dataset no longer admitted. Each ends nothing.
     - **Predicted:** green before the code and after it.
     - **Mutation:** the tile site's report gives the mark's own filter in place of the filter its request carried. Expected failure: in the other-filter case the line is gone.
   - No other test that stands changes in its assertions or its arm. If one must, the worker stops and reports.
6. **F2 (the ruling's item 6).** The reviewer's pair in `frontends/shell/src/console/surfaceRegistry.ts`, the doc of `ClassARow.command`, as its report gives it. It is a words commit of its own, checked against the report by the custodian's script, with no re-gate (the human's rule of 2026-10-11 item 2).
7. **Files and ceilings (class 8, declared before the code).**
   - **Files the round may change:**
     - `frontends/shell/src/App.tsx`;
     - `frontends/shell/src/residency/candidateArmSession.ts` (new to the piece's scope, by the ruling's item 2; it joins the shell product group);
     - `frontends/shell/src/App.recover.test.tsx`;
     - `frontends/shell/src/console/surfaceRegistry.ts` (F2).

     Any other path stops the worker.
   - **How they are counted.** Amendment 85 item 7's command, with this main-in's second parent: `git diff --numstat f2156722...<head>`, insertions plus deletions. "Before" is that count at 16e91a5f, by the filing script.

| Group | Figure | Before | The round (estimate) | After | Class 8 |
|---|---|---|---|---|---|
| shell product | 528 | 458 | item 3's seam in `candidateArmSession.ts` with its doc +12 (+6 to +20); `App.tsx`'s report and comments +10 (+5 to +18); F2 0 (one line for one); total +22 (+11 to +38) | 458 + 22 = 480 (469 to 496) | within |
| shell tests | 550 | 710 by §2.11's list | T5 +45 (+30 to +65); T6 +30 (+20 to +45); T7 +45 (+30 to +65); total +120 (+80 to +175) | 710 + 120 = 830 (790 to 885) | passed, Amendment 74 item 5 |

   - **Whole of the piece.** By `git diff --shortstat f2156722...16e91a5f` the piece is 51 files, 6,078 insertions and 233 deletions. The round adds `candidateArmSession.ts`, one file more. That is declared here before the code, and no figure is moved. The reviewer records the form's own count at the round's head.
   - A count above the top of its range stops the worker, and the count goes to the advisor.
8. **The order (the ruling's items 7, 8 and 10).**
   1. This amendment, on main.
   2. One worker round on the branch from 16e91a5f, with no main taken in:
      - first T5 to T7, committed alone and run at that commit, each as item 5 predicts. If one is not as predicted, the worker stops and reports what it showed;
      - then one commit with item 3's code and comments. At its head T5 to T7 are green, and each mutation is run red once and restored;
      - then F2's words commit.
   3. Both gates, each with a verdict and a row on the round alone (ADV-2026-12-10-23 item 5), and each with the three posture sentences at the round's head (docs/09; ADR-019 and ADR-020; the page calls).
      - **The reviewer** says in so many words whether F1 is closed, and answers the question of ADV-2026-12-11-28 item 5 again.
      - **The architect** says whether a reopen can ever reach the tile site with a frame. If it can, the fix covers that case too.
   4. Then the series of Amendment 84 item 7, at the head the gates passed, as the reviewer's item 6 has it: every suite, the shell's vitest and type check, and the host crate's tests run. Clippy is run and what it gives is recorded; it is not a check of this piece, and an error on a line this piece adds goes to the advisor as a finding (ADV-2026-12-12-05 item 3).
   5. The retry (PR 405) stays behind, and takes the round when it takes main in.
9. **What stands.**
   - The walkthrough's row P1 standing twice is main's, and goes to the daily batch.
   - The pull request's body gains one line naming this amendment and the round. The custodian makes that edit after the worker's push.
   - The closing amendment records this amendment's counts and both gates' references.

## Amendment 87 — 2026-12-12 — the custodian's, class 8 only, under ADV-2026-12-12-12: T8 for the terminal report; T7 typed; the comment's words; the reviewer's read alone

Made after both gates' reads of Amendment 86's round at `771bc2791d95d81fea1895df8da452a4fa964335`, and before any change to the branch after it. The architect's read is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`, PASS WITH NOTES, the gate log's 1094th row. The reviewer's read is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-reviewer.md`, FAIL on its E1, with D1, the gate log's 1095th row. The ruling is `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-12-pr-370s-e1-by-amendment-87-the-reviewers-comment-words-f4-after-the-merge-f3-in-the-round-the-reviewer-reads-alone.md`, items 1 to 9. The words below are the custodian's on the ruling's substance, not the advisor's and not the human's. No product behaviour changes under this amendment.

1. **T8 (the ruling's item 1; the reviewer's E1 and the architect's F2, one finding).**
   - **Place:** `frontends/shell/src/App.recover.test.tsx`, beside T5.
   - T5's arrangement, but the tile request's stream ends with a Completed terminal and no batch. The test asserts no "Recovered, not applied to the map:" line, and the "Applied:" line with that filter.
   - **Predicted at its commit:** green, since the code is already there at 771bc279.
   - **Mutation:** the call in the stream manager's terminal callback that reports the issued tile request, removed. Expected failure: the not-applied line still stands. It is run red once at the round's head and restored, not committed.
   - Its name and text are the worker's, to this description.
2. **T7 typed (the ruling's item 4; the architect's F3).**
   - In the same test file, the stand-in's recorded deps are typed by the session's own parameter type, as the architect's F3 gives it, and T7 calls the seam through that type.
   - T7's mutation of Amendment 86 item 5 is then run red once more at the round's head and restored, since T7's text changed.
   - If the typing needs a change outside the test file, or does not pass the type check as the note gives it, T7 stays as it is at 771bc279. The worker says so in its report and goes on; that is not a stop. The closing amendment then records F3 as left, not before the merge, in the architect's own class.
3. **The comment (the ruling's item 2; the reviewer's D1).** In `frontends/shell/src/App.tsx`, the comment above the candidate session's `onTileRequestIssued`, in the `[admitted]` effect.
   - Old, verbatim from the reviewer's D1:
````text
        // A tile request the kernel admitted ends the mark of the filter it carried, as `reissue` below does for an untiled one (same guard as the callbacks above).
````
   - New, verbatim from the reviewer's D1, whole:
````text
        // A tile request the kernel admitted ends the mark of the filter it carried when the session reports it (its stream's first batch or its terminal; one cancelled before either ends nothing), as `reissue` below does for an untiled one (same guard as the callbacks above).
````
   - The words are the reviewer's, by the ruling's item 2, and not the human's. They go in as a words commit of their own in the same round, checked against the reviewer's report by the custodian's script. The architect's F1 is closed by them.
4. **Files and ceilings (class 8, declared before the code).**
   - **Files the round may change:** `frontends/shell/src/App.recover.test.tsx`; `frontends/shell/src/App.tsx`, by that comment alone. Any other path stops the worker.
   - **How they are counted.** As Amendment 86 item 7: `git diff --numstat f2156722...<head>`, insertions plus deletions. "Before" is that count at 771bc279, by the filing script.

| Group | Before | The round (estimate) | After |
|---|---|---|---|
| shell product | 474 | the comment, one line for one: 0 (0 to +2) | 474 + 0 = 474 (474 to 476) |
| shell tests | 829 | T8 +30 (+20 to +45); T7's typing +4 (+2 to +10); total +34 (+22 to +55) | 829 + 34 = 863 (851 to 884) |

   - A count above the top of its range stops the worker, and the count goes to the advisor.
5. **The order (the ruling's items 6 to 8).**
   1. This amendment, on main.
   2. One worker round on the branch from 771bc279, with no main taken in:
      - first T8 and T7's typing, in one commit, run at that commit: T8 and T7 green. If one is not, the worker stops and reports what it showed;
      - T8's mutation, and T7's if T7 changed, each run red once at the round's head and restored;
      - then the comment's words commit.
      - Each check runs in the foreground, its output goes to a file in the worker's own folder, and its exit code is printed in the same call. The exit code is read from the run, never inferred from a PASS line (ADV-2026-12-12-10 item 5; the ruling's item 6).
   3. The reviewer alone, with a verdict and a row at the new head. Its report says in so many words: that E1 is closed; T8's mutation by its own run, red at the expected assertion, and restored; that the product files at the new head equal 771bc279's but for the one comment, by its script, and that the comment equals D1's New byte for byte; and the three posture sentences at the new head (docs/09; ADR-019 and ADR-020; the page calls). The architect does not read again: its PASS WITH NOTES at 771bc279 carries to the new head on the reviewer's statement that the product code is unchanged but for the comment.
   4. Then the series of Amendment 86 item 8 step 4, at the head the reviewer passes.
   5. Then the closing amendment, and the merge request with the strings table of ADV-2026-12-06-40 item 4. The retry (PR 405) stays behind.
6. **What stands.**
   - This piece does not amend the reopen line's form. After the merge, with the piece's closing records, the custodian appends one amendment to that form, records only, under the ruling's item 3.
   - The pull request's body gains one line naming this amendment and the round. The custodian makes that edit after the worker publishes.
   - The closing amendment records this amendment's counts, the reviewer's reference, and that the comment's words are the reviewer's, by the ruling's item 2.

## Amendment 88 — 2026-12-12 — the custodian's closing amendment: PR 370 at b6681e74, for the merge request

*References only, and the words the rulings place here. Nothing above is edited. The custodian wrote it from a Sonnet worker's draft (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-closing-amendment-draft-worker-report.md`), each claim checked against its source, and completed it (ADV-2026-11-18-02 item 2 (b)).*

1. **The final head** is b6681e744ce399ac940a127c3373c61be1d95024 (Amendment 87 item 5).
   - **The reviewer's gate** of Amendment 87's round: PASS WITH NOTES, the gate log's 1096th row (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-reviewer.md`).
   - **The architect's gate** of Amendment 86's round at 771bc2791d95d81fea1895df8da452a4fa964335: PASS WITH NOTES, the 1094th row (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`). It carries to the final head by Amendment 87 item 5 step 3, on the reviewer's statement, in its section 3, that the product files equal those at 771bc279 but for the one comment.
   - **The piece's rows** since Part 1's closing amendment (Amendment 71): 1029 to 1033, 1045 and 1046, 1049 and 1050, 1052 and 1053, 1081 to 1083 and 1092 to 1096.
2. **The series at the final head** (Amendment 84 item 7; Amendment 86 item 8 step 4; Amendment 87 item 5 step 4) is one series in five parts (ADV-2026-12-12-16 item 6): `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md`, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-second-part-tester-report.md`, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-third-part-tester-report.md`, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fourth-part-tester-report.md`, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fifth-part-table-tester-report.md`. The suites that start no app are in `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-b6681e74-tester-report.md`.
   - **The exes** (ADV-2026-12-12-20 item 5). Suites 1 to 3 (the first part, whose start of suite 4 ended VOID) and the second part's nine suites from suite 4 and the debug instrument, ran on the debug exe 626408bb5b0d3b588b485f42c8da2e7caca479c7f8ff444c7029a25d896b55ed, which the first part's warm-up built. Suite 14, open-fills-fit-view (the third part), and suite 18 (the fourth part) ran on the measure exe 664bee3a351c851b9a1e5368ab88c2a6e425cca3e24b331492b53a3892711e73, which the third part's measure build made. Suite 15, pan-anchor (the third part), suites 16, 17 and 19 to 30 (the fourth part) and table's run of the fifth part ran on the debug exe d5d21b64fa2a97c8cc6532ead9e436d6a258cd0bfb551bb7b075dcab6f2c61d4, which suite 15's own dev launch built. Every one of them was built from the tree at b6681e74 with an empty porcelain.
   - **Console** (ADV-2026-12-12-19 item 1). Console went red at REGRESS', at one step of the nested admission run, TEXTID-C1 (1); the cause is in the suite's step and not in the piece; the finding is the node console-nested-admission-textid-c1-save-before-camera. Its row stays red, and it does not hold back the merge request (the ruling's item 2). That node is done with `{pr: 407}`, merged as 4d0863c64fbed830a6d80518b64d9443da998157.
   - **Table** (ADV-2026-12-12-21 item 4). Table's row in the series is the fifth part's: it ran once more, alone and whole, and it was green. The fourth part's row for table stays as it ended, at PC-E1's check of its own input, with its cause in that part's brief.
   - **The rest.** Every other suite of the series ended green, and the two instruments at exit 0, as the five reports give them.
   - **The suites that start no app,** by that report's first line: 7 of 8 green. The one step not at exit 0 is clippy, at exit 101, with its two errors in `frontends/shell/src-tauri/src/publish.rs`, a file the piece does not change. Clippy is not a check of the piece (ADV-2026-12-12-05 item 3, as Amendment 86 item 8 step 4 takes it).
3. **The counts at the final head** (ADV-2026-12-07-18 item 11; Amendment 74 item 5; Amendments 85 to 87), by `git diff --numstat f21567224223d8616399c9b3a2d0548c1e33b6f6...b6681e744ce399ac940a127c3373c61be1d95024`, insertions plus deletions; f2156722 is the second parent of the last main-in, 16e91a5f.
   - Kernel product (4 files) 1,810; kernel tests 1,712; protocol 332; shell product (8 files) 474; shell tests (4 files) 841; src-tauri (`commands.rs`, `lib.rs`) 246; e2e (`recover.mjs` and the e2e README) 316.
   - **The whole,** by `git diff --shortstat` over the same range: 52 files, 6,223 insertions and 235 deletions, 6,458 lines.
   - **Shell tests** stand below the bottom of Amendment 87 item 4's range, which stops only above its top. The reason is the reviewer's D-1 (row 1096, section 6).
   - **Part 2's kernel product** past its figure is class 8, recorded in Amendment 81 (ADV-2026-12-07-18 item 11). No figure of §7 is moved.
   - **Each round's counts at its own head** are in its gate's report: Amendments 74 to 76 at d8bde50c (row 1029, section 2, Part 1 as a whole among them); Amendment 78 at 377173e7 (row 1033, section 4); Amendment 85 at 0f55de41 (row 1082, section 6); Amendment 86 at 771bc279 (row 1095, section 8); Amendment 87 at the final head (row 1096, section 6).
   - **Amendment 77's commit,** 2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5, changes `frontends/shell/src/App.tsx` alone, 1 insertion and 1 deletion by numstat.
   - **The form's own count beside the reviewer's** (ADV-2026-12-11-28 item 6): by `git diff --shortstat 2d67f8a9...0f55de41`, 51 files and 6,305 lines, the reviewer's figure (row 1082, section 6).
4. **Amendment 77 and S-15** (ADV-2026-12-06-36 items 1 and 3; Amendment 77 item 4).
   - **L5 and L8,** the reviewer's two references, from its D-1 at row 1029 (`state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-reviewer.md`), byte for byte: L8, "New stands at d8bde50c up to whitespace (rustfmt); whitespace-free match once"; L5, "mutation words the worker's under item 3; the rest byte for byte".
   - **What stands of S-15** is as ADV-2026-12-06-36 item 3 gives it. S-16, on the candidate arm, came after it by Amendment 78.
5. **Class 2's fit** (the same report's D-2) is answered by ADV-2026-12-06-36 item 4: class 9.
6. **The S-16 comment** (ADV-2026-12-06-43 item 7; the architect's report at row 1032) landed at 3989179e03b4406460f4de1bf0fc33467f19ca7e, which changes `frontends/shell/src/App.recover.test.tsx` alone.
7. **Part 2's closing list** (ADV-2026-12-07-18 item 12, as Amendment 81 item 12 gives it; the architect's D-5 at row 1045 and the reviewer's items 6 and 9 at row 1046), in that item's words: M-K41 also fails K-C24; `known` has no row; the edit applied for K-C40; K-C9's fixture, with the reviewer's answer that no Part 1 gate rested on it; K-C11 observed red by the reviewer; M-K36 named in its Part 2 form; K-C34's red on macOS and Linux still owed; the worker's missed stop of item 1.
   - **K-C9's fixture** (Amendment 80 item 4): Part 1's fixture at 3989179e had no torn line; commit R, a9f17b6a71c3c9186b46b2323a4b8411c73f96a8, added it. The reviewer's answer is its section 4 (row 1046).
   - **The re-observed Part 1 rows** are the worker's K-C5, K-C6, K-C24, K-C36 and K-C41, and K-C11, observed red by the reviewer (row 1046, its item 6).
   - **The words not at C** (the architect's D-5, last bullet) were read at the narrow gates after Part 2's words, rows 1049, 1050, 1052 and 1053.
8. **Amendment 84 item 6's other entries,** by ADV-2026-12-10-01 item 13, ADV-2026-12-10-03 item 15, ADV-2026-12-10-04 item 9, ADV-2026-12-10-05 items 1 and 10 and ADV-2026-12-10-07 item 2, are recorded here in that item's words. The order inside `adopt_bound` is not counted as tested (the reviewer's report at row 1050).
9. **ADV-2026-12-11-28 item 6.** The nine pairs landed at b4d174974c1c4641a182c85e053d4ae7c4538046 alone (`state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-words-round-adv-28-worker-report.md`). The reviewer's observation of M4 for D2 is its M4 line at row 1082 (`state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-reviewer.md`). The form's own count beside the reviewer's is in item 3 above. The architect's missing path label is as that item names it, in the report at row 1083 (`state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-architect.md`).
10. **Amendments 85 to 87.** Amendment 85's round: rows 1082 and 1083, above. Amendment 86's round: rows 1094 and 1095 (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-reviewer.md`). Amendment 87's round: the reviewer alone, row 1096. The comment above the candidate session's `onTileRequestIssued` is in the reviewer's words (its D1 at row 1095), by ADV-2026-12-12-12 item 2, at the final head. T7 was typed at b62b0ed4cef35a486b8998efc031d64e99dfa217 (row 1096, section 4), so the architect's F3 is not left (Amendment 87 item 2).
11. **CI at the final head,** read by gh before this amendment (ADV-2026-11-28-10): every run completed with success: pull_request DCO sign-off 48958410148; pull_request Exposure scan 48958410153; pull_request Governance CI — plan, queue, site 48958410112; pull_request Ported notices 48958410147; pull_request Product CI — Rust workspace 48958410144; pull_request Product CI — shell 48958410140; pull_request Rust fmt 48958410128; push Ported notices 48958405666; push Product CI — shell 48958405669.
12. **The posture.** For the piece, Amendment 71 item 9. For each round since, each gate gives its three sentences (docs/09; ADR-019 and ADR-020; the page calls) in its report. At the final head they are the reviewer's section 8 (row 1096), and the architect's at 771bc279 (row 1094) carried to it.
13. **Next:** the merge request to the advisor at the final head, with the strings table of ADV-2026-12-06-40 item 4 (Amendment 87 item 5 step 5). The retry (PR 405) stays behind. After the merge, the closing records: this node done with `{pr}`; one records-only amendment to the reopen line's form (ADV-2026-12-12-12 item 3; Amendment 87 item 6); the worktree and its build folder removed (ADV-2026-11-14-11).

## Amendment 89 — 2026-12-12 — the custodian's, records only: the reviewer's addendum on the five things of the human's approved ADV-2026-11-27-39 item 3, by ADV-2026-12-12-23

*References only, by ADV-2026-12-12-23 item 4 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-23-pr-370s-merge-check-the-reviewers-words-on-the-five-things-of-adv-2026-11-27-39-item-3-one-addendum.md`). Nothing above is edited.*

1. **The addendum** is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-five-things-of-adv-2026-11-27-39-item-3-reviewer-addendum.md`, sha256 51da3fd35904393b1438c52316e0b9094a7b22aa05f6e45a52fc8a9ab2a5e902. It is the reviewer's, reading only, over `f2156722...b6681e74`, beside its report at the gate log's 1096th row, with no verdict and no row. Each of the five things holds, in its words.
2. **It completes item 12 of Amendment 88** for the human's condition (ADV-2026-11-27-39 item 3), for Part 2 and every round since. Part 1's is Amendment 71 item 8 (i), with the reviewer's addendum of 2026-12-03.
3. **The head stays b6681e74;** the series, the gates and Amendment 88 stand (ADV-2026-12-12-23 item 6).

## Amendment 90 — 2026-12-12 — the custodian's, records only: seven test names the node's done flip made binding, pinned as superseded

With the node done ({pr: 370}), verify-test-claims read seven lines of this form that name a test by a name that no longer stands. Each is pinned below at main 597d0a32, with its own line's sha256, and the name its test carries is given. No line above changes, and no test, code or claim changes.

1. **Line 277 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:277` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:7ce1ab673f65c8b680d0c49ae4e49d1f88dd986af0c720b5dcc149130f5143e9. Its test is K-C5, renamed by the form (its line 707; the row at line 661): `the_offer_states_found_or_not_found_data` in `kernel/tests/recovery.rs`.
2. **Line 281 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:281` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:d73ed6c294a68fdcc5250731996546979985988448e64dd244b10412c49b404f. Its test is K-C9, as the form's row at line 1192 names it: `a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer` in `kernel/tests/recovery.rs`.
3. **Line 658 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:658` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:718c445dbfd87c9727682b37366a657bd15be7e85a3ec59ec180556b599c0197. Its test is K-C5, renamed by the form (its line 707; the row at line 661): `the_offer_states_found_or_not_found_data` in `kernel/tests/recovery.rs`.
4. **Line 679 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:679` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:75371764a60f7cd9afeba0b1646e1dc553947fd1611242361a5f3d0b938be8f0. Its test is K-C17, as the form's row at line 1169 names it: `the_listing_states_found_from_metadata_alone` in `kernel/tests/recovery.rs`.
5. **Line 1166 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:1166` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:3aa4e2dfe038771d31b3d3eb668188d35df39161e2214e50fdad46639cb6d2c0. Its test is K-C17, as the form's row at line 1169 names it: `the_listing_states_found_from_metadata_alone` in `kernel/tests/recovery.rs`.
6. **Line 1189 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:1189` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:d73ed6c294a68fdcc5250731996546979985988448e64dd244b10412c49b404f. Its test is K-C9, as the form's row at line 1192 names it: `a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer` in `kernel/tests/recovery.rs`.
7. **Line 2905 is superseded:** `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:2905` @ 597d0a32f690703bd33b929b49122e7c2591529c sha256:f67e8d0ddc6ce0419fa94eb63315f3ce29d5ce395c58da92f803645c94074016. Its test is S-9, by the name its test carries at b6681e744ce3: `a_refused_recover_or_a_describe_refused_after_it_logs_one_line_with_its_code_and_bounded_message_and_a_success_logs_none` in `frontends/shell/src/project/RecoveryOffer.test.tsx`.
