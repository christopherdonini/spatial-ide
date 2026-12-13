# v0.2 item 76: the reviewer's gate at 20d4d1c2 (PR 401): PASS WITH NOTES; 16 of 16 clauses signed; D1 and D2 to the advisor

*Filed by the custodian. The report of the reviewer (Opus), the only gate of the five-line form (ADV-2026-12-10-39 item 5), on pull request 401 at 20d4d1c2 against release/v0.2; read only, in the branch's worktree and a read worktree of main at b84c7674; by the facts script its first call was at 2026-12-11T01:21:49.209Z and its last at 2026-12-11T01:26:58.947Z, on claude-opus-5-5 alone, its calls Bash 50, Read 14, SubagentHandback 1; the 25 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T01:28:42Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20975 bytes, sha256 cd39088107fe056c269ff25a52538a4cfb629e5e4072480a95ab714734dc60fc). Nothing is changed.*

*Gate-log row 1066, PASS WITH NOTES.*

---

VERDICT: PASS WITH NOTES — cut/v0-2-known-limitations-item-76-online-only-first-open @ 20d4d1c2b03f04e0a6f1b7dc124da4d053185de2: the diff is the ruled item, byte for byte, and each clause holds against AD2 and the code on `release/v0.2`; two Documentation notes go to the advisor; clauses signed 16 of 16; posture (a) changes nothing (b) changes nothing (c) changes nothing

Gate range: BASE 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f (it is origin/release/v0.2, the merge of PR 396) ... 20d4d1c2b03f04e0a6f1b7dc124da4d053185de2. The form, rulings and records were read at MAIN b84c7674f7182131dc144e556aae253baac4ab5b.

## Check 1: the diff is the form's change

Command (in D:/wt/v02kl76): `git rev-parse HEAD && git diff --numstat BASE...HEAD && git diff BASE...HEAD`
Output (verbatim, the first two lines):
```
20d4d1c2b03f04e0a6f1b7dc124da4d053185de2
4	0	KNOWN-LIMITATIONS.md
```
The diff has one hunk at the end of the file: one empty added line, then item 76's three lines. No line is removed.

Command: a byte check on the two blobs (`git show <rev>:KNOWN-LIMITATIONS.md` piped to `wc -l`, `wc -c`, `sed -n '570,572p' | sha256sum`, `sed -n '569p' | wc -c`, `sha256sum`, `head -c 262037 | sha256sum`, `tail -c 1 | od -c`, and `grep -c $'\r'`), plus `git log` and `git diff --stat` over BASE..HEAD.
Output (verbatim):
```
base lines: 568  head lines: 572
base bytes: 262037 head bytes: 263817
item 570-572 sha: d54c78730765a9041e28eb49bc476fcff9b0a1ee66ad5a6e3359b30e7433dd17 *-
line 569 bytes: 1
base sha: 54f10aec2c3684850e544cbf28bc683b6bdda958387a075410bcf23aeb5fc76e *-
head first 262037 bytes sha: 54f10aec2c3684850e544cbf28bc683b6bdda958387a075410bcf23aeb5fc76e *-
head sha: adb44ee8a00bb0dc57374cdd2ca1dc9af4473fac381d1b3f418d21c8b5aa16db *-
0000000  \n
0
```
- The three item lines with their final newline hash to the ruled sha256 d54c7873…33dd17.
- In MAIN, the form's fenced block (`sed -n '/^````text/,/^````$/p' <form> | sed '1d;$d' | sha256sum`) gives the same hash: `d54c78730765a9041e28eb49bc476fcff9b0a1ee66ad5a6e3359b30e7433dd17 *-`. The fence of ADV-2026-12-10-39 item 4, read by eye, matches the form's fence.
- The head's first 262037 bytes equal the base exactly.
- 263817 − 262037 = 1780 bytes, which is the 1-byte empty line plus the 1779-byte item. No other byte changes.
- The file has no CR, and it ends in LF.
- There is one commit, parent BASE, with a Signed-off-by trailer. `--stat` shows 1 file and 4 insertions.

Number and place (command: `git show HEAD:KNOWN-LIMITATIONS.md | grep -nE '^[0-9]+\. '`, then a check for duplicate numbers and a filter on 70 to 89, and a count). Paraphrase of the output, kept short to avoid path-and-line forms:
- No number is duplicated.
- The numbered items are 85 (line 232), 70 to 75 (lines 546 to 566), and 76 (line 570, the last item of the file).
- 72 numbered items at the head (71 at the base, plus this one). No other item numbered from 76 to 84.
- 76 was free on the branch.

The worker's report agrees with all of this: 568 lines, item 75 at 566, item 85 at 232, the base and head byte counts and hashes, and numstat 4 0.

## Check 2: each clause of the item

The evidence for every clause:
- **AD2:** row AD2 of `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md`. Verbatim: "AD2: app closed and started again, no Ctrl+R. The copy was online-only. Open project… on the AD2 folder was refused with engine.source_changed, detail "a notification arrived for this source before admission", then the line "The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None was typed here." and the block "The source file changed while it was open. What this canvas had read from it has been cleared…". No map. The file went from online-only to local during the try."
- **The walkthrough:** Part AD of `frontends/shell/MANUAL-WALKTHROUGH.md` on the branch, rows AD2, AD3 and AD5, and the "Before AD2 to AD5" paragraph.
- **The code:** on the branch, by symbol.

| # | Clause (paraphrase) | Signed | Evidence |
|---|---|---|---|
| C1 | The first open of an online-only file can be refused | signed | AD2: refused at the first open after the file was made online-only. "Can" rests on one sighting. The human's approved ADV-2026-12-06-37 item 3 asks for this sentence. |
| C2 | …in words that are not true of an open | signed | C11 to C14 below. |
| C3 | Seen once, at the 2026-12-05 sitting, on one computer | signed | One row (AD2) of one sitting. No computer is named in the record. "One computer" follows from one try. |
| C4 | Open project was refused for a project whose data file was online-only in a OneDrive folder | signed | AD2: "Open project… on the AD2 folder was refused", and "The copy was online-only". OneDrive is in the walkthrough, not in the answer row: walkthrough step AD2 on the branch puts the copy in "the second empty OneDrive folder" and runs Free up space. The approved ADV-2026-12-06-37 also calls it "the open of an online-only file, which I met at AD2". |
| C5 | The refusal had the code `engine.source_changed` | signed | AD2 (quoted above). |
| C6 | no map was shown | signed | AD2: "No map." |
| C7 | during that try the file went from online-only to being on the computer | signed | AD2: "The file went from online-only to local during the try." |
| C8 | The app starts to watch a file for changes before it reads it | signed | See (i) below. |
| C9 | …and refuses the open when a change is reported before the open is accepted | signed | See (ii) below. |
| C10 | Whether the download was the change reported is not established | signed | Nothing in AD2 or the approved drafts establishes it. ADV-2026-12-06-37 item 4 calls the lab's results leads. `PlatformWatch` in engine/src/watch.rs watches the parent directory with ReadDirectoryChangesW (file name, size and last-write filters) and gives `WatchSignal::Change` when the file name matches. Nothing ties the notification to the hydration. |
| C11 | The refusal says the source file changed while it was open | signed | See (iii) below. |
| C12 | …and that what the canvas had read from it has been cleared | signed | See (iii) below. |
| C13 | Neither was so: the file had not been opened | signed, as an operator sees it (note D1) | The open was refused before admission. No `SessionRef` was minted and no `OpenRecord` was inserted. The app's own line says the project was not opened. In the engine's sense, though, `Catalog::open_cancellable` (kernel/src/lib.rs) had run `Dataset::open_cancellable`, whose `open_inner` calls `read_kv_metadata` and `probe_schema`. It returned Ok and inserted the dataset, which `open_under` then removes with `self.catalog.remove`. That can only be seen with instrumentation, so under the wording-blocks rule it does not block; it is named in D1. |
| C14 | …and nothing read from it was on the canvas | signed | AD2: the app was closed and started again, and "No map." On the refusal path no generation is minted (`mint_for_open` is not reached), so no ticket can stream. |
| C15 | Not on record from that sitting: what a second try gives once the file is on the computer | signed, on one reading (note D2) | The human's record goes on, verbatim: "Second try on the same folder, file now local:" / "AD3: Open cancelled". Walkthrough AD3 has the operator click Cancel as soon as the button reads `Opening project…`. `OpenFailure::Cancelled` comes only when the token is cancelled (the closure in `Projects::open_project`, and the `map_err` after `open_under`). So the only second try was ended by the operator's Cancel, and what an open that is not cancelled gives is not on record. A literal reader of the record would see that a second try with the file local is on record. |
| C16 | …and whether Open GeoParquet on such a file is refused in the same way | signed | No row records Open GeoParquet on an online-only file. D5's "opened filter-zoned.oparquet again" is AD5's step on `filter-zoned.parquet`, and nothing says that file was online-only. AD2's Open GeoParquet came before Free up space. |

**(i) The order of the arming and the engine's open in `open_under` (kernel/src/skp.rs).**
- `let arm_outcome = self.arm.arm(Path::new(&req.path), sink);` runs before `self.catalog.open_cancellable(handle.as_str(), &req.path, …, cancel)`, which reaches `Dataset::open_inner`'s reads.
- Both commands reach `open_under`: `SkpHost::open_dataset` (Open GeoParquet) and `Projects::open_project` in kernel/src/project/mod.rs (Open project).
- Before that call, `Projects::open_project` touches the data path only through `data_at`: `check_inside` in kernel/src/project/resolver.rs (canonicalize of the folder, `symlink_metadata` per segment), or `std::fs::metadata` on the machine-recorded path. These are metadata calls; none reads the file's bytes.

**(ii) The refusal.**
- The sink records the first signal in `LatchState::PreAdmission { recorded }`.
- At admission, the `ArmOutcome::Watching` arm refuses when `recorded.is_some() || !resolves_unchanged`. It drops the watch, reads the latch again, and returns `error_of(&engine_error_of_pre_admission_signal(signal))`.
- The `ArmOutcome::ChecksOnly` arm does the same when a signal is recorded.
- In `engine_error_of_pre_admission_signal`, `WatchSignal::Change` maps to `EngineError::SourceChanged` with detail "[P6 placeholder] a notification arrived for this source before admission" (verbatim from the code). `error_of` maps `SourceChanged` to `source_changed`.

**That the refusal seen can come from no other place.**
- `git grep -n 'notification arrived' -- ':!*.md'` outside tests finds the detail text only in skp.rs, twice. The first is the `Change` arm of `engine_error_of_pre_admission_signal`. The second is the `None` fallback in `open_under`, which is `SourceCoverageLost` (a different code) with a longer detail. The third hit is a test doc comment.
- The other places that produce `SourceChanged` give a different detail. `SourceDescriptor::refuse_if_changed` and `refuse_if_changed_or_unreadable` in engine/src/descriptor.rs give the differing components, or "the source could not be re-read". The post-query and stream paths are kernel/src/lib.rs and the skp.rs arms for `SessionEndReason::ObservedChange`, which are after admission.
- So the refusal AD2 records, with code `engine.source_changed` and that detail, comes only from the `Change` arm of `engine_error_of_pre_admission_signal` inside `open_under`.
- The record leaves out the "[P6 placeholder] " prefix. That does not affect the identification.

**(iii) The two texts.**
- The `Display` arm `Self::SourceChanged { detail }` in engine/src/error.rs reads, verbatim: "refused: the source file changed while it was open ({detail}). …"
- `refusalGuidance` in frontends/shell/src/admission/formatRefusal.ts, for `"engine.source_changed"`, returns, verbatim: "The source file changed while it was open. What this canvas had read from it has been cleared, and features here can no longer be identified; reopen the dataset to continue."
- `RefusalBlock` withholds guidance only for `ASSERTION_GUIDANCE_CODES`, which holds `engine.crs_assertion_conflict` alone. So the guidance shows at a reopen, as AD2 records.

**No word rests on the lab or on main's code.**
- Every clause is backed by AD2, the walkthrough on the branch, or code on the branch.
- The item names no lab result, does not name PR 397, and says nothing of main.

## Check 3: the comment, symbol by symbol, on the branch

- **`open_under` in kernel/src/skp.rs:** present (`pub(crate) fn open_under`). It arms the watch before the engine's open, as (i) above shows. It refuses through `engine_error_of_pre_admission_signal` when a change was recorded before admission, as (ii) shows, in both arms. The `None` fallback, which refuses as `SourceCoverageLost`, is not a recorded change, so the comment's wording holds. Holds.
- **"The SourceChanged arm of the engine's error message in engine/src/error.rs":** present, in the `Display` impl's match. It says "the source file changed while it was open". Holds.
- **`refusalGuidance` in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed:** present, and it returns the "has been cleared" sentence. Holds.
- **The record references:** ADV-2026-12-10-39 item 4, the approval of ADV-2026-12-06-37 item 3 typed on 2026-12-10, and row AD2. They resolve to files on main under state/directives, and the comment carries no line cite.

No symbol needs a replacement. The comment's only proposed change is the optional addition in D1 and D2 below, which goes to the advisor.

## Check 4: the form's other lines

- **Scope:** 1 file, 4 added and 0 removed. Matches.
- **Change:** an empty line plus the three lines, appended after the line that closes item 75's comment. Matches.
- **Tests and mutation:** none, words only. That fits: no code changed.
- **Out-of-scope:** nothing from main is merged (the branch's one commit has BASE as its parent), and no other item changes (proved by the base-prefix hash).
- **May claim:** that v0.2's list says the first open of an online-only file can be refused, as seen once. The item says that and no more.
- **May not claim:**
  - A cause of the refusal: none is claimed. The C8 and C9 sentence states the code's mechanism, and C10 leaves the change's origin open.
  - That a retry exists or helps: not claimed (C15).
  - The labs, durations, rates or performance, or main: none.
- **The pull request holds no record:** the diff is only `KNOWN-LIMITATIONS.md`. The form, this gate and the ledger stay on main.
- **"One commit, signed off":** met.

## Check 5: posture

The diff is one Markdown file with 4 lines added: no code, no command, no `capabilities/` path, no `protocol/`, `kernel/`, `engine/` or `src-tauri/` path. Read against docs/09 (whole) and the Status and Context of ADR-019 and ADR-020:

Posture (a): changes nothing. The diff touches nothing docs/09 covers (grants, threats, the loopback data plane's token and Origin admission, predicate admission, telemetry). It is one KNOWN-LIMITATIONS item that states a refusal and no security property.
Posture (b): changes nothing. No data-plane code, ticket, Origin or token path is touched, so how the data plane admits a consumer under ADR-019 and ADR-020 is unchanged.
Posture (c): changes nothing. No Tauri command and no file under `capabilities/` is in the diff, so what the page may call is unchanged.

## Findings

**Correctness:** none.

**Evidence:** none.

**Architecture:** none.

**Documentation.** Neither of these fails the gate. Both concern the advisor's ruled wording, so each goes to the advisor (ADV-2026-12-10-39 item 5). I propose no words for the item's sentence lines, only for its comment. If the advisor takes them, they are fixed in this pull request before the merge.

- **D1 (C13, "the file had not been opened").** True in the operator's frame: the open was refused before admission, and the app itself says the project was not opened. But on the branch, `Catalog::open_cancellable` (kernel/src/lib.rs) has already run `Dataset::open_cancellable`, whose `open_inner` calls `read_kv_metadata` and `probe_schema`. It returned and inserted the dataset before `open_under`'s refusal calls `self.catalog.remove`. That can only be seen by instrumentation, so under the wording-blocks rule it is named for the source comment rather than blocking.
- **D2 (C15, "what a second try gives").** The human's record holds a second try "on the same folder, file now local", ended "Open cancelled": the walkthrough's AD3 step, where the operator clicks Cancel. The clause is true when read as "an open that is not cancelled". Read literally against the record, a second try is on record. Naming it in the comment makes the reading resolvable.

Proposed comment change for D1 and D2 together, to the advisor. The Old appears once in the head file: `grep -c` on the head blob returns 1.
- Old: `refusalGuidance in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed. -->`
- New: `refusalGuidance in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed. "Had not been opened" is said as the operator sees it: the open was refused before admission; Catalog::open_cancellable in kernel/src/lib.rs, called by open_under, had opened the dataset in the engine (Dataset::open_inner reads the file's footer metadata and schema) before the refusal removed it from the catalog. The second try at that sitting, with the file on the computer, is walkthrough row AD3, in which the operator clicks Cancel; it ended with Open cancelled, so what an open that is not cancelled gives is not on record. -->`

Clause check of the New (each against the branch):
- `Catalog::open_cancellable` is in kernel/src/lib.rs and is called by `open_under`. It runs `Dataset::open_cancellable` and then `insert`.
- `Dataset::open_inner` in engine/src/dataset.rs calls `read_kv_metadata` and `probe_schema`.
- On the refusal arms, `open_under` calls `self.catalog.remove(handle.as_str())`.
- Walkthrough AD3 on the branch: "click Cancel as soon as the button reads `Opening project…`".
- The record reads "AD3: Open cancelled".

These sentences are not the human's wording. The item is the advisor's, under the delegation.

**Considered and not raised:**
- The comment's "The number is the last". 85 is the file's highest number, but item 75's comment at BASE uses the same words for the last-placed item, and 76 is last in the file.
- The commit's Signed-off-by trailer carries the git identity's email address, added by `commit -s` because the form asks for "signed off". It cannot change without rewriting the pushed commit (a red line), and nothing in the gate turns on it. It is noted for the custodian only.

## Files read

MAIN, D:/wt/read-1211s:
- governance/forms/root/KNOWN-LIMITATIONS-V0-2-ITEM-76-ONLINE-ONLY-FIRST-OPEN-PREREGISTRATION.md, whole.
- state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-39-the-three-approvals-read-as-filed-the-retrys-node-placed-and-the-v0-2-item-76.md, whole.
- state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-36-the-humans-three-approvals-placed-once-filed-the-crates-docs-09-and-the-retry.md, whole (item 4 used).
- state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md, whole (rows AD2, AD3 and D5 used).
- state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md, whole.
- state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md, whole (items 3 and 4 used).
- state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-for-the-humans-approval-release-v0-2-pull-requests-the-final-merge-a-note-on-adr-020-not-the-humans-words.md, whole (items 1 and 4 used).
- state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md, whole (item 2 used).
- docs/09_Security_and_Privacy.md, whole.
- docs/adr/ADR-019-control-plane-admission-tickets.md: Status block and Context.
- docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: Status block and Context.

BRANCH, D:/wt/v02kl76, at the head unless noted:
- KNOWN-LIMITATIONS.md, by `git show` at BASE and at the head: the byte checks, item numbers and the added lines.
- kernel/src/skp.rs: `OpenRecord` to the `ChecksOnly` arm of `open_under`, including `LatchState`, `reason_of_signal`, `engine_error_of_pre_admission_signal`, `SkpHost::open_dataset`, `begin_open` and `open_under`; the `SourceChanged` arm of `error_of`; grep hits for the detail text and for `SourceChanged`.
- kernel/src/project/mod.rs: `Projects::open_project`, `open_project_command`, `open_error_of` (head) and `data_at`.
- kernel/src/project/resolver.rs: `check_inside` and the first test after it.
- kernel/src/lib.rs: `Catalog::open_cancellable`, `get` and `remove`.
- engine/src/error.rs: the `SourceChanged` variant's doc and the `Display` arms around it.
- engine/src/descriptor.rs: `refuse_if_changed` and `refuse_if_changed_or_unreadable`.
- engine/src/dataset.rs: grep for `open_inner`, `read_kv_metadata`, `probe_schema` and `SourceDescriptor::of`.
- engine/src/watch.rs: grep for `WatchSignal`, `arm`, `PlatformWatch`, the ReadDirectoryChangesW filters and `resolves_unchanged`.
- frontends/shell/src/admission/formatRefusal.ts: the `refusalGuidance` doc and cases.
- frontends/shell/src/admission/RefusalBlock.tsx: grep for `ASSERTION_GUIDANCE_CODES`.
- frontends/shell/MANUAL-WALKTHROUGH.md: Part AD and its result log.
- `git grep` hit lists across kernel, engine and frontends/shell for the symbols above.

REPORT PATH: state/consults/gates/2026-12-11-v0-2-known-limitations-item-76-online-only-first-open-gate-reviewer.md

No call was refused.
