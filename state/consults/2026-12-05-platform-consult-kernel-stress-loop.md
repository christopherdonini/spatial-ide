**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/CONSULT-KERNEL-STRESS-LOOP-2026-12-05.md` (18938 bytes, sha256 80dab528b5243cb024e6329f321d5779ed1a6ae1a9ef3ff14f8b1255776ff0b2; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 5: session sesn_01SpcF3dRSj7ssz8fsPESUiu, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 6.83, 865 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte. Its consult node closes on it by the advisor's ruling after the advisor has read it, done with this path if it gives what the item asks for, or kept proposed with what is left (ADV-2026-12-05-31 item 3). No node is written from it alone. Its 99 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Consult: a stress loop for the kernel (research only), 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01SpcF3dRSj7ssz8fsPESUiu) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$6.83 of a US$20.00 limit, 865 active seconds. The request is in `REQUESTS.md` (run 5). The report below the rule: 17907 bytes, sha256 bf905dce16613d740db9f3062c3e99cbb7f9452b4de506c0a719a42e3b0308b9. It is a reading and a lead, not a gate and not a ruling.

---

Commit checked out: `710cfbc4f9bbf02f0dbc3b9ffd125d543fdbaaf4` (head of main, 2026-12-05).

# Kernel stress loop: consult for approval

Every `path:line` below is @ 710cfbc4. Nothing was built or run. I read code and records, and made one check in my own sandbox (a 1 MB tmpfs mounts and refuses a 2 MB write). GitHub's documentation was unreachable from here, so the runner figures are from memory and marked as estimates.

## What waits for you

1. The wording of the five invariants, and the number of seconds in invariant 3.
2. The budget: 58 runner-hours and a US$70 cap for seven nights.
3. A new CI workflow for the loop, and whether `strace` may be used on the runner.
4. The two path lists for fixes.

## Three things the reading found

- **Rows with an empty covering box are probably never drawn, and nothing says so.**
  - Confirmed by reading: the viewport filter is a plain comparison on the covering columns (`engine/src/stream.rs:1608`, `:1626`), and the open accepts empty values there (`engine/src/dataset.rs:1846-1848`).
  - Suspected, not run: a row whose covering value is NULL fails the comparison, so it is left out while the stream ends "completed".
  - I found no entry for this in `KNOWN-LIMITATIONS.md`, though I only searched it by keyword.
- **The first part of an open cannot be cancelled** (confirmed by reading).
  - The footer key-value read and the schema probe take no cancel token (`engine/src/dataset.rs:1082`, `:1115`, called at `:357`, `:431`).
  - The first cancellable step is `:434`. The descriptor read (`:572`) takes no token either.
  - The key-value read loads every pair into memory with no ceiling in that function (`:1092-1105`).
  - Whether a real file makes this window long is suspected only.
- **Only one moment of a save is crash-tested** (confirmed for the file named).
  - The test aborts after the temp file is written and before the rename, and calls `store::stage` directly (`kernel/tests/project_save_crash.rs:35-38`).
  - `Projects::save` also writes two machine files, then the project file, then the history (`kernel/src/project/mod.rs:402-408`, `:420`).
  - I found no kill test at those points, but did not search every test file.

## 1. Ways in without the app window

| Way in | Where | Reaches | Limit |
|---|---|---|---|
| SKP host, in process | `kernel/src/skp.rs:1063` new, `:1108` open, `:1361` describe, `:1433` viewport query, `:1600` cancel, `:1614` close | What the shell calls; cancelling an open by its key (`:1118-1134`, `:1605-1607`) | A Rust API only. No binary speaks SKP, so the loop is Rust test code. |
| Data plane, loopback WebSocket | `protocol/data-plane/src/server.rs:286`; frames `wire.rs:23-32`; terminal `transport.rs:77-85` | Batches, credit, CANCEL, the terminal | Client helpers are test code (`kernel/tests/end_to_end.rs:54-104`, `:237`). |
| `slice-host` binary | `kernel/src/main.rs:12-16`, `:103-106`, `:167-175` | A separate process to kill | One file, opened at start; that open is not cancellable (`kernel/src/lib.rs:182-184`); no SKP (`kernel/README.md:163-164`). |
| Catalog and engine direct | `kernel/src/lib.rs:198`, `:219`; `engine/src/dataset.rs:296`; `engine/src/stream.rs:919` | Fastest sweep of a corpus | As `engine/tests/admission_p4_corpus.rs:15-19` does. |
| Save and reopen | `kernel/src/project/mod.rs:296`, `:433`, `:703`; `store.rs:116`, `:147`, `:180` | Project file, machine store, lock | Test rig: `kernel/tests/project_reopen.rs:555-656`. |
| Session history | `kernel/src/session_history.rs:290`, `:1235` | Record and recover | |
| Publish and verify | `kernel/src/bin/publish-bundle.rs:7-17`; `kernel/src/permission/boundary.rs:321`; `kernel/src/publish/mod.rs:605`, `:632` | Bundle write, staging, audit | The verifier is an example run as a subprocess (`kernel/tests/verify_bundle.rs:12-17`). |
| Child-process crash pattern | `kernel/tests/project_save_crash.rs:48-55`; `session_history_crash.rs:33-77`; `project_lock_crash.rs:4-9` | Abort with no destructor | Fixed kill point. |
| In-tree file writer | `engine/src/fixture.rs:998`, `:1029` (feature at `kernel/Cargo.toml:38`) | Valid files of any size, some faults | Cannot write what only a foreign writer can. |

## 2. Invariants proposed

**1. When the app says a project is saved, opening it again gives the same filter, style and view on the same data; if a save fails or the app dies during it, the project you had is still whole.**
- Checked by: `Projects::save`, then `open_project` in a fresh process, comparing `Opened.workspace` and `check` (`kernel/src/project/mod.rs:537-549`), and the previous file's bytes after a failed save.
- Broken looks like: `SAVE-REOPEN MISMATCH member=filter seed=…`; `PREVIOUS FILE CHANGED AFTER FAILED SAVE`; the app refusing a file it wrote.
- Already covered in part: `kernel/tests/project_save.rs:263`, `:52`; `project_save_crash.rs:34`; `project_lock_crash.rs`; `project_reopen.rs`.
- Yours to settle: a save can succeed with the history mark withheld (`kernel/src/project/mod.rs:157-166`, `:447-450`). Does "the same" include it?

**2. A file is either fully drawn, or the app says it is not and says why.**
- Checked by: draining a viewport query to its terminal and comparing rows and ids with the corpus manifest, or with an independent read as `engine/tests/admission_property_campaign.rs:21-23` does.
- Broken looks like: `COMPLETED BUT SHORT delivered=99,990 expected=100,000`; a stream with no terminal; a boxed query returning fewer features than the unboxed one inside the same box.
- Already covered in part: `kernel/tests/end_to_end.rs:277`, `:575`; `engine/tests/stream_fetch_overflow.rs:4-11`; null id and null geometry end the stream (`engine/src/stream.rs:2673`, `:2749`).
- Limit: the loop sees the kernel's terminal, not what the window shows.
- Yours to settle: "fully" relative to the query's box, filter and limit.

**3. Cancel always gives control back within N seconds, during an open, a draw, a reopen or a publish.**
- Checked by: `SkpHost::cancel` with an open's key or a stream handle; the CANCEL frame (`protocol/data-plane/src/wire.rs:30`); the reopen's key (`kernel/src/project/mod.rs:711-718`).
- Broken looks like: `CANCEL NOT RETURNED in 5.0 s op=open file=…`; a cancel that returns but leaves a lock, a lease or a staging folder.
- Already covered in part: `kernel/tests/end_to_end.rs:386-466` (5 s bound at `:432`, `:466`); `skp_filter_cancellation.rs:118`; `skp_cancel_terminal_without_credit.rs:263`, `:270`; `publish_cancellation.rs:211`, `:446`; `project_reopen.rs:1452`; `engine/src/dataset.rs:2286`.
- What the repository says today:
  - The 100 ms budget is scored on requested-to-observed, at p50 and p95 (`docs/08_Testing.md:8`; `kernel/CANCELLATION-AND-TRACING.md:52`).
  - Observed-to-finished is "not bounded and cannot be made so" (`:106`), and several sections are unbounded external (`:90-95`).
  - So N is a worst-case promise the documents do not make yet.
- The loop can start with a 5 s alarm and report the spread. A time taken on a shared runner is not a measurement (`.github/workflows/product-ci-rust.yml:22-27`).

**4. No file, however broken or large, crashes or freezes the app: it opens, or it is refused with a reason that names what is wrong.**
- Checked by: open, describe and close per file, one child process per file, with a timeout and a memory cap.
- Broken looks like: a child ended by a signal or panic; a timeout; memory over the cap; a refusal coded as an internal inconsistency.
- Already covered in part: `engine/tests/admission_p4_corpus.rs:4-24` (17 files, ignored, corpus untracked); the decoder's unit refusals (`engine/src/wkb.rs:80-115`).
- Limit: DuckDB's memory is outside every declared ceiling (`kernel/README.md:79`); the connection sets no memory limit (`engine/src/pool.rs:185-187`).

**5. The app never changes a file you open, and anything it stops writing halfway (cancel, crash or full disk) is never left looking finished.**
- Checked by: hashing the source before and after; after a kill or a full disk, running `recover`, `open_project` and the bundle verifier on what is left.
- Broken looks like: a changed source hash; a destination folder after a failed publish; a step reported recorded but absent; a lock held after the process died.
- Already covered in part: `kernel/tests/session_history_crash.rs:80`; `publish_cancellation.rs:587`; `verify_bundle.rs:4-10`; `kernel/src/session_history.rs:2034` (every truncation of a history).

## 3. Faults and how they go in

| Fault | How, through the entry points above | Not possible without new code |
|---|---|---|
| Huge files | The in-tree writer; the 5 GB spec (`kernel/tests/support/mod.rs:506`); a sparse file made by the harness | More than 2³¹ rows: needs the corpus |
| Broken and truncated | The harness cuts or flips bytes of any base, as the form's mutation table did (`governance/forms/engine/ADMISSION-PREREGISTRATION.md:125-129`) | Lies that need a foreign writer: corpus |
| Cancel mid-load | A second thread calls `SkpHost::cancel` with the open's key after a seeded delay | Aiming at a phase: `open_inner` has no observer (`engine/src/dataset.rs:312-614`); the index build has one (`engine/tests/index_build_cancellation.rs:14-24`) |
| Cancel mid-draw | CANCEL after k batches, or before any credit | — |
| Killed mid-save | Child process, parent kills at a seeded delay (`kernel/tests/project_save_crash.rs:62`) | An exact kill point: the only seam is private (`kernel/src/project/store.rs:152`). A syscall tracer could do it; that is your call. |
| Full disk | Every root is a parameter or a variable (`kernel/src/project/mod.rs:239`, `:300`; `kernel/src/session_history.rs:259`; `kernel/src/permission/audit/log.rs:82`); point them at a tiny filesystem | DuckDB's spill folder cannot be aimed (`kernel/CANCELLATION-AND-TRACING.md:207`). Windows needs a small virtual disk; not checked. |
| Not injectable at all | — | A slow or stalled disk; a read error mid-file; what the window shows; watcher signals off Windows (`kernel/README.md:188`) except through the test arm (`kernel/tests/injected_watch/mod.rs:4-11`) |

## 4. Where it runs

| | Cloud agent session | GitHub Actions runner |
|---|---|---|
| Cold build | 740 s, measured (`state/cloud/wave1/D.md:36`; 4 cores, 15 GB, `:28`) | Windows 41 min cold, 5–7 min cached, measured in August (`.github/workflows/product-ci-rust.yml:109-111`). Linux: 15–25 min, estimate. |
| Disk | 30 GB free in my sandbox today. A session ran out with 26.8 GB of build output (`state/cloud/wave3/W3-B.md:155`). | 14 GB (estimate, from memory). The workspace build alone is 9.8 GB (same line), so no 5 GB fixture there. |
| One pass | About 60 min, estimate | Same |
| A night | About US$88 for 8 h at the ledger's rate, if a session survives unattended (unknown) | US$0 on a public repository (estimate, from memory); about US$2.40 if billed |
| Fit | Triage: read failures, shrink them, write the proposal | The soak itself |

The comparison points to the runner for the running and a cloud session for reading the results; the choice is yours. One risk on record: on 2026-08-06 no runner was assigned and the cause was never established (`.github/workflows/product-ci-rust.yml:59-75`).

**Arithmetic, all estimates.**
- One pass:
  - corpus sweep, 400 files × 3 s = 20 min;
  - cancel sweep, 10 files × 30 delays × 2 s = 10 min;
  - save-and-kill, 500 rounds × 2 s = 17 min;
  - full disk, 30 cases × 5 s = 3 min;
  - one 1 GB file = 10 min.
- Cloud rate: the three ledgers total US$58 (`state/cloud/wave1.md:9-16`, `wave2.md:19`, `wave3.md:33`) over 16 sessions and about 5.2 session-hours. That is about US$11 an hour and US$3.63 a session. The credit behind those figures has expired (`wave3.md:33`), so today's price is unknown to me.
- If Actions billed at the list rates I remember: Linux 300 min × $0.008 = $2.40 a night; Windows 180 min × $0.016 = $2.88.

**Budget proposed, as caps.**
- Calibration: one Linux run, 2 runner-hours.
- Seven nights: Linux 5 h and Windows 3 h each, 56 runner-hours.
- Triage: up to seven cloud sessions at US$10 each, US$70.
- Total: 58 runner-hours and US$70. If Actions bills after all, add about US$38 (2,220 Linux minutes × $0.008 + 1,260 Windows minutes × $0.016).

Windows is in because the product ships there and renames, locks and the watcher differ.

## 5. Fixes

**The loop may change by itself (new files, deleted to undo):**
- `kernel/tests/stress_*.rs`, `kernel/tests/stress/**`, `engine/tests/stress_*.rs`: its own harness, seeds, and a skip list that is printed on every run.
- `target/**`: scratch, corpus cache and reports.
- Merging still follows the single-gate rule for tests (`governance/AUTONOMY.md:334-357`).

**Come to you as proposals:**
- `engine/src/**`, `kernel/src/**`, `protocol/**`, `renderer/**`, `frontends/**`.
- Any existing test: assertions, time bounds, `#[ignore]` marks, golden files (`kernel/tests/data/**`, `engine/tests/data/**`) and the frozen harnesses (`kernel/tests/support/mod.rs:15-19`).
- `Cargo.toml`, `Cargo.lock`, `.cargo/**` (`governance/AI_DEVELOPMENT.md:48-51`).
- `.github/workflows/**`, `scripts/**`, `tools/**`, `.claude/**`.
- `docs/**`, `KNOWN-LIMITATIONS.md`, `README.md`, `governance/**`.
- Never edited at all: `state/**`, `governance/forms/**`.

## 6. Bad files missing from the lab's classes

Each file needs a manifest line with its hash, its base, its fault and the truth (row count, ids), following `tools/corpus/README.md:8`.

| # | File property | Code it exercises | Invariant |
|---|---|---|---|
| A1 | Covering box NULL on some rows, geometry valid | `engine/src/stream.rs:1608`, `:1626`; `engine/src/dataset.rs:1846-1848` | 2 |
| A2 | Covering box that does not cover its geometry (zeros, swapped, rounded inward) | same | 2 |
| A3 | One bad geometry at row 0, just after the first 64 KiB, and in the last row of a 100,000-row file | `engine/src/stream.rs:68`, `:2749`; `kernel/src/lib.rs:701-705` | 2 |
| A4 | Declared geometry types that the rows contradict late in the file | `engine/src/dataset.rs:372`; `engine/src/wkb.rs:91-95` | 2 |
| A5 | Footer of exactly 8 MiB, 8 MiB + 1, and 64 MiB | `engine/src/descriptor.rs:42`, `:144-157` | 3, 4 |
| A6 | One key-value entry of 256 MB to 1 GB, under `geo` and under another key | `engine/src/dataset.rs:1092-1105`; `engine/src/geoparquet.rs:373` | 3, 4 |
| A7 | Two `geo` keys that disagree (the first wins, `engine/src/dataset.rs:1070-1072`); `geo` with duplicate members, deep nesting, `1e999` | `engine/src/dataset.rs:1069-1078` | 4 |
| A8 | The column's `bbox` member with six values, xmin > xmax, strings, or five values | `engine/src/geoparquet.rs:478-486`, `:616-622` | 4 |
| A9 | Parquet's own GEOMETRY or GEOGRAPHY type on the column, with and without `geo` | `engine/src/dataset.rs:1076-1078`, `:2226-2233` | 4 |
| A10 | Geometry stored as fixed-length bytes, dictionary-encoded, or inside a struct | `engine/src/dataset.rs:2188-2235`; `engine/src/stream.rs:2748-2764` | 2, 4 |
| A11 | Encrypted footer; plain footer with encrypted columns | `engine/src/descriptor.rs:135-140`; `engine/src/dataset.rs:357`, `:2064` | 4 |
| A12 | Two columns with exactly the same name; a real column named `file_row_number` | `engine/src/dataset.rs:1144-1170`, `:2003`; `engine/src/identity.rs:77` | 2, 4 |
| A13 | More than 2³¹ rows in a small file (one repeated geometry) | `engine/src/dataset.rs:2064-2096`; `engine/src/stream.rs:71`, `:171-174` | 3, 4 |
| A14 | A small file that unpacks to gigabytes | `engine/src/stream.rs:49`, `:2490`; `engine/src/pool.rs:185-187` | 4 |
| A15 | Sparse file of 100 GB or more with a valid footer | `engine/src/pin.rs:66-100`; `kernel/src/publish/mod.rs:605` | 3, 5 |
| A16 | Page checksums present and wrong | `engine/src/dataset.rs:1957` | 2 (suspected value) |
| A17 | Pairs to swap mid-draw: same size and footer with different coordinates | `engine/src/descriptor.rs:269`, `:310`; `engine/src/stream.rs:1750` | 2; declared not detected (`governance/forms/engine/ADMISSION-PREREGISTRATION.md:25`, `:128`) |
| B1 | `project.spatial` with Windows line endings, a byte-order mark, merge-conflict markers, duplicate keys, `1.0` for `1`, 1 MiB + 1 | `kernel/src/project/file.rs:32-38`, `:153`; `kernel/src/project/strict_json.rs:8-14` | 1 |
| B2 | Locators with `..`, an absolute path, a link, 65 segments | `kernel/src/project/resolver.rs:165`; `kernel/src/project/file.rs:34` | 1 |
| B3 | Torn `locations.json` or `folders.json`; 257 folders; leftover `project.spatial.tmp-…` and near-miss names | `kernel/src/project/store.rs:34`, `:196-209`, `:399`, `:483` | 1, 5 |
| B4 | History or lineage over its size limits, or reached through a link | `kernel/src/session_history.rs:47-49`, `:1628`, `:1731` | 5 |

The loop can derive most of B1–B4 from files it saved itself; the lab is needed only for the hand-made ones.

**First ten to run:**
1. A1, NULL covering values.
2. A3, bad geometry in the last row.
3. A cut file, last 1,024 bytes gone (lab class). Its outcome is already registered (`governance/forms/engine/ADMISSION-PREREGISTRATION.md:125`), so it checks the loop itself.
4. A lying row count (lab class).
5. A5, footer just over 8 MiB.
6. A13, more than 2³¹ rows.
7. A7, two `geo` keys.
8. A zero-row file (lab class).
9. B1, project file with Windows line endings.
10. B3, a leftover temp file beside a torn `locations.json`.

A valid control file for the cancel, kill and full-disk runs comes from the in-tree writer.

## Gaps in this consult

- Nothing was run, so every outcome above is from reading.
- GitHub's runner size, job limit and prices were not checked today.
- A cloud session's current price and whether it lasts a night are unknown.
- Full disk on Windows was not examined.
- I did not check whether `project.spatial` has an every-truncation test like the history's.
- The lab's corpus size (400 files) is my assumption.
