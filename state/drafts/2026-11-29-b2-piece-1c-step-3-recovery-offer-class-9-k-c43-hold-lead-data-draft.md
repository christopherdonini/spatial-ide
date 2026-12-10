*Filed by the custodian: lead-data's draft of the recovery offer's class 9 amendment under ADV-2026-11-29-01 items 3 and 7, its REPORT PATH. Lead-data (claude-opus-5-5) was dispatched before 2026-11-29T14:29:31Z (date -u, taken after the dispatch). By the facts script its records run from 2026-11-29T14:29:24.496Z to 2026-11-29T14:37:21.012Z, every one on claude-opus-5-5; it made 48 Grep calls, 40 Read calls, 6 Glob calls and its hand-back, and none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed: 24392 bytes, sha256 74517a3edade5061266e4858b32b457c3f112988b808ea49727e441c46a7403e. Its words are lead-data's. Its amendment is the form's Amendment 35, and the custodian's pins are Amendment 36. Its item 7 gives the hash c4c4a04e… beside the red commit's filed report: that hash is of the hand-back's 5053 bytes as Amendment 33 item 1 records them, not of the filed file.*

---

SUMMARY
- On Windows, K-C43 now opens the store's folder itself, with list access and share mode 0, as the engine's `an_unlistable_directory_arms_checks_only_with_its_reason` does. It holds the handle through step (3) and drops it before step (4). On Linux and macOS the mode stays as it is.
- `set_readable`'s Windows form goes. Its Unix form and the Unix guard stay as they are. The guard `Unreadable` gets a Windows form with the same name and the same two methods, so K-C43's test body (lines 931-976 at 66c94986) is not edited.
- H4 gains one sentence, and I13 is read to cover the laptop shell. Step (3) is not red before its code, because e8bee5ba already holds the kernel change. The evidence instead is M-K43 in the worker's shell and K-C43 green on all three CI entries at the head.
- One line of SKP-V0 §13.3 changes, to the ruling's item 7 text. Amendment 31 item 9 (a) gains the OS error 267 fact. `folder_names`'s doc names the file case, with no test.
- The count adds about 22 lines and no file: Part 1 goes to about 5,125 over 46 files, against 5,200 and 47. No blocking question.

ITEM 1. THE ROW'S MEANS ON WINDOWS
Old, verbatim from the form's Amendment 31 item 4, K-C43's row:
```text
To make the folder unreadable: on Windows, `icacls <store> /deny *S-1-1-0:(RD)`, removed with `/remove:d *S-1-1-0`; on Linux and macOS, mode `0o000`, restored to `0o755`.
```
New (my words): see the amendment, item 2. It is the same open as the engine test: access `1`, share mode `0`, flag `0x0200_0000`, through `OpenOptionsExt`, with the constants written as plain integers. The test opens the folder before step (3), holds the handle through it and drops it before step (4). Linux and macOS are unchanged.

ITEM 2. THE GUARD
Old, verbatim from the same row:
```text
Each status is checked, and a guard's `Drop` restores access even if the test panics, as `DenyGuard` (`kernel/tests/session_history.rs`, lines 605-629 at ffef5945) and `readable` (`kernel/tests/project_reopen.rs`, lines 1173-1192 at ffef5945) do.
```
New: see the amendment, item 2. On Windows the guard holds the handle, and the handle's drop gives access back.

Shape, all in `kernel/tests/recovery.rs` at 66c94986:
- `set_readable`'s Windows form (lines 870-880) goes.
- Its Unix form (lines 881-886) keeps its shape: the mode is still the means there, and Amendment 33 item 2 observed it.
- The guard (lines 888-919) keeps its shape as the Unix form, under `#[cfg(unix)]`. A mode is not restored by a drop, so `restored` and `Drop` must stay.
- The Windows form of `Unreadable` holds an `Option<File>`. Its `restore` drops the handle, and the `File`'s own drop covers a panic, so it needs no `Drop` of its own.
- K-C43 calls only `Unreadable::new` (line 949) and `restore` (line 968), so its body is not edited.
- `OpenOptions` is already imported (line 13).

ITEM 3. H4 AND I13
- H4's added sentence (my words, not a quote): on windows-latest and in the worker's shell on the laptop, a folder the test holds open with list access and share mode 0 makes `std::fs::read_dir` of it fail with a kind other than `NotFound`.
- Its discriminator is the changed K-C43's runs: the windows-latest entry at the head, and the worker's shell.
- The probe (Amendment 34 item 8: `Err`, `Uncategorized`, OS error 32) is its only earlier observation, and it was made in that shell only.
- H4's run at a62e72d7 stays recorded as observed (Amendment 33 item 2): the deny took on all three runners, and the list from before the code answered `Ok` with no record.
- I13 reads to cover a runner or the worker's shell where the changed step (3) cannot make the folder unreadable. On Windows that means either the guard's open is refused (it panics at `expect`; it does not return early) or step (3)'s reply names the record. Either goes to the advisor.

ITEM 4. WHAT STAYS (checked against `kernel/tests/recovery.rs` at 66c94986)
- No early return: the body (lines 931-976) has no `cfg` and no `return`.
- Step (3)'s assertions are at lines 950-966: the `Ok` arm panics at 953; the code at 955; the keys at 956-957; the `read_dir: ` prefix at 959; no path and no record name at 960-964; the message at 965-966. They match the row.
- The two mutations, and where each fails, match the row and the doc at lines 926-929: M-K43 at step (3)'s refusal, M-K43-A at step (1), line 941. M-K43-A was observed there at 66c94986 (Amendment 34 item 3).

ITEM 5. RED BEFORE CODE
- e8bee5ba holds Amendment 31 item 2's kernel change, so the changed step (3) is not red before its code. The amendment says so before the test's commit.
- The evidence instead: M-K43 run in the worker's shell at the changed test's commit, giving `Ok` with `records: []` and `more: false`; and K-C43 green on the three CI entries at the head.
- M-K43 Old, verbatim (`kernel/src/recovery.rs`, line 363 at 66c94986, in `walk`; it stands once in the file): `walked.unreadable = Some(e);`. New: `drop(e);`.
- My draft also runs M-K43-A again at the new head, since that commit becomes Part 1's head. This is for the gates.

ITEM 6. SKP-V0 §13.3 AND ITEM 9 (a)
- Old (`protocol/skp/SKP-V0.md`, line 1559 at 66c94986; it stands once in the file) and New (the ruling's item 7 fence) are in the amendment, item 6, both byte-copied and marked verbatim.
- Line 1560 stays.
- The text appended to Amendment 31 item 9 (a) is in the same item.
- The OS error 267 fact rests only on the red commit's hand-back (Amendment 33 item 1). That hand-back calls the kind `NotADirectory`. The probes' outputs were not saved, so the output hashes that ruling item 2 asks for cannot be given for the two earlier probes. Amendment 34 item 8 records this. It is named, not blocking.

ITEM 7. THE FINDING
Ledger text, for the custodian to stamp:
**Finding: the recovery offer's K-C43 in the worker's shell on the laptop** (ADV-2026-11-29-01 item 5; `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, Amendment 33 item 4, Amendment 34 item 2 and Amendment N).
- The test: `a_start_whose_session_store_cannot_be_read_is_refused_and_one_with_no_store_lists_nothing` (`kernel/tests/recovery.rs`, on `cut/b2-piece-1c-step-3-recovery-offer`).
- The revision: a62e72d757bb50c09936c6a7f377f748e6ee3d2b, the red commit. The same failure was seen at e8bee5ba and 66c94986.
- The assertion: step (3)'s refusal match, `kernel/tests/recovery.rs`, line 953 at a62e72d7. It panicked with a reply that named the record; steps (1) and (2) had passed.
- The run's evidence: the red commit's hand-back, `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-correction-red-commit-worker-report.md` (sha256 c4c4a04e81a522beed5b692d0437df028a3c62759ffa9853aa6b7e8d413cfa4e). Its log `cr-05-kc43-red.log` and the probes `cr-06-probe.mjs` and `cr-07-probe.rs` are in the worker's log folder on D: and are not filed. The probes' source hashes are in Amendment 34 item 8; their outputs were not saved.
- The cause as observed: in that shell (High Mandatory Level, Administrators group, by the worker's report), the `icacls` deny of Everyone's list-folder right was set, by its checked status. It did not stop `std::fs::read_dir` or node's `readdirSync` from listing the folder. On windows-latest at the same commit the deny took (Amendment 33 item 2).
- Why it does not take there is not established. The worker's reading (backup semantics, and the backup privilege of an administrator's token) is untested. Its guess that the Windows runner would behave the same way was not borne out.
- The response: on Windows, K-C43 now holds the folder open with share mode 0 instead of the deny. It adds no retry, wait or skip.

Node:
- id: `recovery-offer-k-c43-deny-not-taken-in-the-laptop-shell`
- title: "The recovery offer's K-C43 in the worker's shell on the laptop: a folder's icacls deny was set and did not stop the test's own listing (a62e72d7); on Windows the test now holds the folder open with share mode 0 (ADV-2026-11-29-01 item 5)"
- closes: when K-C43, as Amendment N changes it, is green at Part 1's head in the worker's shell on the laptop and on each of Product CI (Rust workspace)'s three entries.

ITEM 8. SCOPE AND COUNT
| File | In Part 1's Scope | Lines (about) |
|---|---|---|
| `kernel/tests/recovery.rs` | yes, kernel tests | +20 (about 12 removed, about 32 added, in a file Part 1 creates) |
| `kernel/src/recovery.rs` | yes, kernel product | +2 (doc) |
| `protocol/skp/SKP-V0.md` | yes, protocol | 0 (it edits a line Part 1 added) |

The starting figures are the worker's counts at 66c94986:
- kernel tests: 1299 → about 1319 of 1510;
- kernel product: 1440 → about 1442 of 1460;
- protocol: 325 of 330;
- Part 1: 5103 → about 5125 over 46 files, against 5,200 and 47. Not passed.

Shared paths: `protocol/skp/SKP-V0.md` is named under the relink branch and under PR 353's `protocol/` row (rule (00)). The other two files are not named. I rule nothing on this.

THE AMENDMENT

````text
## Amendment N — DATE — class 9 under ADV-2026-11-29-01 items 3 and 7: K-C43's folder held open on Windows; SKP-V0 §13.3's bullet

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
````

FILES READ (Read, Grep or Glob)
In D:/wt/read-1129d (main b9d3c785):
- `kernel/README.md` (owner's index) and `engine/README.md` (owner's index)
- `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`: §2.11 (lines 203-232), §5 (lines 298-315), Amendment 2 N-7 (lines 745-760), Amendment 10 item 2 (lines 2003-2032), Amendments 27 to 34 (lines 3042-3396), and greps for H4, I13, K-C43, M-K43, 5,200 and the headings
- `state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-01-...-class-9-by-lead-data.md` (whole)
- `state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-15-...-one-byte-in-skp-v0-10-3.md` (lines 13-28, item 1; grep)
- `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-correction-worker-report.md`
- `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-k-c43-hold-probe-worker-report.md`
- `state/consults/gates/2026-11-29-b2-piece-1c-step-3-recovery-offer-part-1-correction-red-commit-worker-report.md` (the source of the OS error 267 fact)
- `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-read-part.md` (grep hit only, not read)
- `engine/tests/source_watch_adapter.rs` (lines 555-634)
- `.claude/agents/architect.md`
- `governance/PLAN.yaml`, `state/CUT-STATE.md`, `governance/AUTONOMY.md`, `governance/AI_DEVELOPMENT.md` (greps only); `governance/*` and `.claude/agents/*` (glob)

In D:/wt/read-recov66 (66c94986):
- `kernel/tests/recovery.rs` (lines 36-105 and 855-977; greps for the imports and `crashed`)
- `kernel/src/recovery.rs` (lines 326-575; grep)
- `protocol/skp/SKP-V0.md` (grep, lines 1559-1560)

Not read: `docs/PREREGISTRATION-TEMPLATE.md`, since this is an amendment, not a new form. Nothing in or under the main checkout was read, no command was run, and no hook refused a call.

RESULT: the class 9 amendment is drafted, ready to append, with the ledger text and one plan node.
BLOCKING QUESTIONS: none.
REPORT PATH: state/drafts/2026-11-29-b2-piece-1c-step-3-recovery-offer-class-9-k-c43-hold-lead-data-draft.md
SHA256: not computed. I wrote no file and have no hashing tool, so the custodian hashes the bytes as filed.
