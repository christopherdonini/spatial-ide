*The architect's read on finding D of the sitting's Part AD, an online-only file refused at its open. Its dispatch is noted at 2026-12-05T20:13:31Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T20:20:57Z (date -u, the hold note), with the harness's two-space indent removed (19654 bytes, sha256 d1fd71c0aaab6cc962366675eb27afd1c6c8e49b45b08aa4ff39332fa5b2a9ae); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:13:24.744Z to 2026-12-05T20:19:57.124Z, the model claude-opus-5-5 only (95 records); tool_use items Glob 6, Read 50, Grep 62 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a read for the advisor, not a gate verdict.*

---

FINDING D: The kernel's admission check in `SkpHost::open_under` refuses the open, because the engine's source watch delivered a change notification for the data file's name after the watch was armed and before admission. The only download in that window is the one the open's own first read starts (the cloud client hydrating the placeholder). So the open's own fetch can cause this refusal, and nothing else in the code explains it. Whether the platform's hydration raises such a notification is not established by any record. This sitting's observation fits it.

Read: `release/v0.2` @ 7402b645 (D:/wt/read-1205r); main @ 4c949646 (D:/wt/read-1205m). This is a read-only consult, not a gate, so it gives no verdict. Quotes marked verbatim are byte-copied from Read output. Everything else is paraphrase.

## 1. What refuses, and at which point of the open

Paraphrase of the chain, by symbol, on the branch:

**Shell to kernel**
- `admitProject` (frontends/shell/src/project/openProject.ts) calls the SKP client's `openProject`.
- The Tauri command `commands::open_project` (frontends/shell/src-tauri/src/commands.rs) runs `Projects::open_project_command` off the main thread, which runs `Projects::open_project` (kernel/src/project/mod.rs).

**In `Projects::open_project`**
- Step 1 registers the cancel key (`begin_open`) and reads `project.spatial`.
- Step 2 places the folder.
- Step 3 runs `release_ended` and takes the identity's `ProjectLock`.
- Step 4 reads the lineage.
- Step 5 finds the data path. For AD2's project-relative copy this goes through `resolver::check_inside`, which uses canonicalize and symlink_metadata only.
- Step 5 then calls `host.open_under(req, &cancel)`.

**In `SkpHost::open_under` (kernel/src/skp.rs)**
- It builds a latch in `LatchState::PreAdmission`.
- It arms the watch with `self.arm.arm(...)` (product arm: `PlatformWatch`). This happens before `self.catalog.open_cancellable(...)`, by design (SOURCE-WATCHER-PREREGISTRATION §2b).
- `open_cancellable` runs the engine's whole open (`Dataset::open_inner`): `parquet_kv_metadata`, the schema probe, the identity work and `SourceDescriptor::of`.
- Only then does admission run, in the `ArmOutcome::Watching` arm. If the latch holds a recorded signal, or `watch.resolves_unchanged()` is false:
  - the catalog entry is removed;
  - the watch is dropped;
  - the open returns `error_of(&engine_error_of_pre_admission_signal(signal))`.
- For `WatchSignal::Change`, that function builds `EngineError::SourceChanged` with this detail (verbatim): `"[P6 placeholder] a notification arrived for this source before admission"`.
- `error_of` maps it to the code `engine.source_changed` with a `detail` field.
- The message is the engine's `Display` (engine/src/error.rs), paraphrased: "refused: the source file changed while it was open (<detail>). This check does not establish snapshot consistency…".

**Back in `open_project`**
- Because the token was not cancelled, the error becomes `OpenFailure::Open(e)`.
- `open_error_of` passes it through unchanged.
- The local `lock` drops on return.

**In the shell**
- `admitProject` catches the `SkpCallError`, bounds it with `shownRefusal(formatRefusal(...))` and logs `reopen-refused`.
- `reopenRefusalPlace` returns `ENGINE_REFUSAL_NOTICE` for any `engine.*` code. That is the "The project was not opened in this window. The claims…" line the human reports.
- `AdmissionPanel` renders `RefusalBlock` with `reopen` set and that owner line.
- `RefusalBlock` adds `refusalGuidance(code)`, which is withheld at a reopen only for `engine.crs_assertion_conflict`.

**The point in the open:** step 5, inside the host's admission. The engine's open of the file has completed and returned Ok. No generation or `SessionRef` has been minted yet.

**The code admits no other source for this detail.** It is produced only by `engine_error_of_pre_admission_signal` on a `Change`. That function is called only from `open_under`'s two arms (Watching, and ChecksOnly with a recorded signal), and no other code produces that string.

**Could not tell from reading:** the human typed the detail without its `[P6 placeholder] ` prefix, which the code sends. Whether the block showed the prefix, or the human left it out, is not knowable from reading. The sitting's session log holds the `reopen-refused` line with the message, and would tell.

**Main:** the same. `open_under`, `engine_error_of_pre_admission_signal`, `open_project`'s step 5 and its error mapping, `reopenRefusalPlace`, `RefusalBlock` and `refusalGuidance` are identical in the parts read. Main's `admitProject` adds `describeOpened`, which runs only after an `opened` reply, so it is off this path.

## 2. Can the open's own fetch be the notification?

**What the watch is armed on, and when.** Paraphrase of `windows_watch::arm` (engine/src/watch.rs):
- It canonicalizes the data path.
- It opens the parent folder (for AD2, the project folder itself) and spawns a thread whose first `ReadDirectoryChangesW` is issued before `arm` returns. The filter, verbatim: `FILE_NOTIFY_CHANGE_FILE_NAME | FILE_NOTIFY_CHANGE_SIZE | FILE_NOTIFY_CHANGE_LAST_WRITE;`
- Unless the parent is a volume root, it also opens the grandparent with `FILE_NOTIFY_CHANGE_DIR_NAME`.
- All of this runs in `open_under` before `open_cancellable`.

**What counts as a change.** In `map_completion`:
- Any record in the parent folder whose name matches the file's long or 8.3 name, with any action (added, removed, modified, renamed-old, renamed-new, unknown), is a `Change`.
- In the grandparent, a record matching the parent folder's name is a `Change` labelled "directory-renamed".
- An overflow, a failed read or a failed re-issue is `CoverageLost`, which is a different code.
- Attribute-only changes are not in the filter.
- The action label is carried in `WatchSignal::Change` but dropped at this refusal: it is not in the detail and is not logged.

**Where the download starts.**
- Before arming, the open touches the file only through `symlink_metadata` (in `check_inside`) and `std::fs::canonicalize` (in `arm`).
- The O0 run (state/consults/2026-11-10-b2-piece-1c-save-and-reopen-o0-custodian-run.md, "Against H1") observed that `symlink_metadata` and a directory walk did not start the download, and that an open by path with read access did.
- The engine's first read-access open is DuckDB's `parquet_kv_metadata` in `Dataset::open_inner`. That runs after arming and before admission.
- So the hydration falls inside the window in which any matching notification refuses.

**Not established, and what would tell:**
- Whether the platform's hydration of a placeholder raises a record under that filter for the file's name. No record in the repository observes it.
- Whether `canonicalize`'s access-0 open can itself start hydration. If it could, part of the download would precede arming.
- Which action fired.
- Evidence would come from one of two things. Neither is proposed to run here: the advisor's word is needed, and not while the human sits.
  - A std-only probe that arms the same filter on a cloud-synced folder, reads an online-only file, and prints each record's action and name.
  - Or a product change that logs the pre-admission action label.
- Another process touching the file in that window cannot be ruled out by reading. Nothing else in the open writes into the project folder before admission, and the match is on the data file's name only.

**My read of 2026-11-26** (state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md, finding B, second candidate line):
- It noted that the reopen arms before the engine opens the file, and named the same filter.
- It said, verbatim: "If rehydration during the open shows up as one of those, the new open's session ends at once."
- That holds only for a notification after admission. A notification before admission refuses the open, as here. No session ever exists, so none ends. Its Free up space chain (an old open's watcher fired after a reload) needed a reload. The human excludes that here, so that chain does not apply. Its open question about Free up space on a held file is not engaged, because the app was closed.

**Main:** the same. Main's `watch.rs` (`arm`, `P_FILTER`, `map_completion`, `names_match` in the parts read) and `open_under`'s ordering are unchanged.

## 3. Is the block's sentence true here?

**What chooses it.** `refusalGuidance("engine.source_changed")` (frontends/shell/src/admission/formatRefusal.ts), chosen by the code alone. `RefusalBlock` renders it on every block carrying that code, including `AdmissionPanel`'s open and reopen refusal. Its words, verbatim: `"The source file changed while it was open. What this canvas had read from it has been " + "cleared, and features here can no longer be identified; reopen the dataset to continue."`

**What its source comment claims.** Its comment says it is true because the session-ended route clears: `ViewportStreamManager`'s source-changed branch, `candidateArmSession`'s `endCandidateSession`, and `handleSessionEnded` in App.tsx. None of these runs on an open refusal.

**What was in fact open and read** (paraphrase):
- In the kernel, the engine had opened the file and read its footer metadata, schema, identity and descriptor. The catalog held the entry until the refusal removed it.
- No handle, session or byte reached the shell.
- The window had no dataset open (fresh start, per the row and the human).
- So nothing had been read by the canvas, nothing was cleared, and no feature was ever identifiable.
- "Changed while it was open" asserts a change. The kernel knows only that a notification arrived, and a hydration need not be a content change.

**Judgement.** At this refusal the sentence's second and third clauses are untrue, and its first claims more than the code knows.
- This is an untrue claim in shown text, so Correctness by the proportional-gates paragraph, not documentation.
- The sentence is the human's (round 5, item 1, sighted at P6 per its source comment), so I propose no rewording. The fix in item 6 withholds it on this route and leaves its words intact.
- The same holds for a plain Open GeoParquet refused this way: `AdmissionPanel`'s block renders the guidance with `reopen` false.
- A lesser note for the advisor: `ENGINE_REFUSAL_NOTICE` speaks of "claims this refusal names". This refusal names none, so the line is beside the point here, though not false.

**Main:** the same. `refusalGuidance`, `RefusalBlock`'s `ASSERTION_GUIDANCE_CODES` and `ENGINE_REFUSAL_NOTICE` are identical.

## 4. The second try

**The human's words.** Their line 5, verbatim: "Second try on the same folder, file now local:", followed by "AD3: Open cancelled". Their words do not say the second try opened. ADV-2026-12-05-43 item 2 reads it as AD3's try, ending "Open cancelled".

**What the first try left behind** (paraphrase, from `open_under`'s refusal arm and `open_project`):
- Watch: dropped. `SourceWatch::drop` cancels, joins and closes both directory handles.
- Catalog: the entry was removed.
- Admission: the latch never reached `Admitted`; no `SessionRef` or generation was minted and no `OpenRecord` was inserted, so no `dataset_session_ended` event was sent.
- Lock: the step-3 `ProjectLock` is a local of `open_project` and drops on the error return (its doc: "Every refusal after step 3 frees the lock").
- Cancel key: `OpenGuard` freed it.
- Kernel project state: nothing was pushed to `saved`.
- Machine store: at most, step 3's `folders.json` write if the folder was not yet remembered.
- Shell: the panel's refused state and one `reopen-refused` log line. `heldProjectRef` is unchanged.
- The only lasting difference is outside the app: the file is now hydrated.

**What a second try does.** With the file local, the engine's reads start no download. Absent another writer, no notification arrives before admission, so the open is admitted.
- kernel/tests/source_watch_ordering.rs `a_signal_between_arming_and_admission_refuses_the_open` (K6) proves this shape by injection: a refused open leaves no catalog entry and emits nothing, and a signal-free second open of the same path is admitted.
- The reopen check (`check` on the project file's dataset) may then add the changed-data line if hydration moved the modified time. That is not established, and the human did not report it.
- If AD3 was the second try, a Cancel can be seen either at a `live()` check or at the engine's bound queries. Also, `open_project` turns any `open_under` error into `OpenFailure::Cancelled` once the token is cancelled. So "Open cancelled" cannot show whether that open would have been refused again.

**Main:** the same.

## 5. KNOWN-LIMITATIONS

**On the branch, nothing says this.** By item:
- Item 75 says only that a Cancel during an online-only download has not been observed.
- Items 23 to 28 and item 57 describe the watch after admission, ending a session.
- Item 19 covers the detector.
- No item says that an open can be refused because of a notification before admission, that the open's own download can cause one, or that the session-ended sentence shows at an open refusal.

**Main says no more.** Its item 75 is the same text, and its item titles add nothing on this.

## 6. The smallest piece

**Two faults, one root.**
- (a) A user whose data file is online-only is refused at the first open.
- (b) The refusal block states a clearing that did not happen.
- They can be one piece across kernel/ and frontends/shell/, or two. Neither touches protocol/, adds an SKP code or changes MCP (docs/10).

**(a) Kernel: one retry of a pre-admission `Change`.**
- What it changes: in `SkpHost::open_under`, when the admission check finds a recorded `WatchSignal::Change` and the token is not cancelled, the attempt is discarded exactly as today. The whole arm, `open_cancellable` and admission sequence then runs once more under a fresh handle, latch and watch. A second recorded signal refuses as today.
- Why this keeps the guarantee: every admitted open still read everything under a watch armed beforehand that saw nothing. It is the user's own second click (K6's clean retry), done once by the kernel.
- It covers Open project and Open GeoParquet alike.
- What it leaves: the filter, the codes and the message, `CoverageLost` before admission, behaviour after admission, the descriptor check and the shell.
- Files:
  - kernel/src/skp.rs (about 30 to 40 lines, using a typed internal result rather than matching on `SkpError` text);
  - kernel/tests/source_watch_ordering.rs, where K6 must fire on two arms to keep its refusal, plus a new test in which one pre-admission `Change` is followed by an admission, no event and one catalog entry (about 50 lines, with the injected arm gaining a fire-on-two-arms setter);
  - one end-to-end test from the real shape: a test-only `SourceWatchArm` that delegates to the real `PlatformWatch` and touches the file once after arming, driven through `Projects::open_project` on Windows (about 40 lines);
  - a form for the piece, which amends SOURCE-WATCHER-PREREGISTRATION §2b admission step 1 by its own text (that form is immutable).
- Perf: on the refusal path only, the open's reads before admission, the identity work among them, run twice. No docs/08 claim is made.

**(b) Shell: withhold the session-ended guidance at an open.**
- What it changes: `AdmissionPanel` tells `RefusalBlock` that its block is an open's refusal, and `RefusalBlock` withholds `refusalGuidance("engine.source_changed")` there. The session-ended block (App's `attention.sessionEnded`) and the filter panel are unchanged.
- No new string, and the human's sentence is not reworded.
- Files: frontends/shell/src/admission/RefusalBlock.tsx and AdmissionPanel.tsx (about 6 lines), and RefusalBlock.test.tsx or the AdmissionPanel test (about 20 lines). The end-to-end test renders `AdmissionPanel`'s refused outcome of that code and asserts the guidance is absent while the session-ended block keeps it.

**Main** has the same fault in all four places, and the same piece fits both. Whether it goes into v0.2 is the human's (ADV-2026-12-05-43 item 4).

**Questions the piece leaves**
- For the advisor:
  - whether a kernel retry amending §2b is acceptable;
  - one retry or none for a pre-admission `CoverageLost`;
  - whether a probe of hydration notifications runs, and when;
  - a KNOWN-LIMITATIONS item for the residual: two notifications in a row still refuse, and if hydration is partial, later reads could end the session after admission (unestablished);
  - whether ADR-035's text constrains the change. I did not read ADR-035, so the piece's own architect gate should check it.
- For the human:
  - whether an open refused this way should carry an owner line of its own (words at P6);
  - whether the engine's "changed while it was open" should stay for a notification-only refusal (engine words, round 7);
  - whether AD2 is sat again;
  - v0.2.
- No ADR skeleton. This is a rule of a preregistration, not an architectural decision.

## Files read
- D:/wt-data/findd-1205/ref/: human-part-ad-answers-2026-12-05.md (whole), ADV-2026-12-05-43.md (whole), SIZES.txt (whole).
- D:/wt/read-1205m/state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md (whole).
- Branch D:/wt/read-1205r:
  - frontends/shell/MANUAL-WALKTHROUGH.md (Part AD, rows AD0 to AD5 and the result log);
  - engine/src/watch.rs (module through `arm`);
  - kernel/src/skp.rs (`OpenGuard` through `open_under`; `error_of`'s `SourceChanged` arm; the `SourceChanged` sites in queries, by grep);
  - kernel/src/project/mod.rs (`open_project`, `open_project_command`, `open_error_of`);
  - kernel/src/project/resolver.rs (grep: its opens and metadata calls);
  - kernel/src/lib.rs (`Catalog::open_cancellable`, `remove`, `names`);
  - engine/src/dataset.rs (`open_inner` head; the `SourceDescriptor::of` call site);
  - engine/src/descriptor.rs (module doc through `of`'s head);
  - engine/src/error.rs (`SourceChanged`, its `Display`);
  - frontends/shell/src/project/openProject.ts (whole);
  - frontends/shell/src/project/reopenNotices.ts (R-ENG and R-CODE constants);
  - frontends/shell/src/admission/formatRefusal.ts (whole);
  - frontends/shell/src/admission/RefusalBlock.tsx (whole);
  - frontends/shell/src/admission/RefusalBlock.test.tsx (the source_changed test);
  - frontends/shell/src/admission/AdmissionPanel.tsx (grep: its `RefusalBlock` render);
  - frontends/shell/src/App.tsx (`handleSessionEnded`'s doc);
  - frontends/shell/src-tauri/src/commands.rs (grep: `open_project`);
  - kernel/tests/source_watch_ordering.rs (K6, GS1/GS2 head);
  - KNOWN-LIMITATIONS.md (items 23 to 26, 57, 74, 75; titles by grep);
  - state/consults/2026-11-10-b2-piece-1c-save-and-reopen-o0-custodian-run.md (whole);
  - spikes/b2-1c-onedrive-probe/src/main.rs (grep: its open and read);
  - governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md (grep);
  - governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md (grep: H1, H5, K-2, K-3, K-O15).
- Main D:/wt/read-1205m:
  - engine/src/watch.rs (`NameSet`, `names_match`; grep: `P_FILTER`, `arm`, `resolves_unchanged`);
  - kernel/src/skp.rs (grep: the pre-admission refusal and arm order);
  - kernel/src/project/mod.rs (`open_project` head; grep: lock and `open_under`);
  - frontends/shell/src/project/openProject.ts (`admitProject`, `reopenRefusalPlace`);
  - frontends/shell/src (grep: guidance, `ASSERTION_GUIDANCE_CODES`, `ENGINE_REFUSAL_NOTICE`);
  - KNOWN-LIMITATIONS.md (items 74, 75; titles by grep).

REPORT PATH: state/consults/2026-12-05-part-ad-finding-d-online-only-open-refused-architect-read.md

No call was refused.
