Read: the branch cut/b2-piece-1c-step-3-recovery-offer at d54f74f9c85e117abe4759d0b2a880786247daeb, in D:/wt/recov, by git alone, with its logs in D:/wt/recov-logs and the form and the rulings at main 9973f0196fff455c41c1d449ee964941f648c80e in the read checkout D:/wt/read-1129k, read only. This is the custodian's filing note, 2026-11-29: the reviewer's narrow read of the commit against the recovery offer form's Amendment 35, the read its item 10 places after the commit and its push runs; dispatched at 2026-11-29T19:58:42Z and received at 2026-11-29T20:04:07Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T19:58:34Z to 2026-11-29T20:03:26Z, 44 records on claude-opus-5-5; Bash 50, SubagentHandback 1; the main checkout only as the shell's starting folder, in 25 calls, with no path in it. It is no gate verdict and takes no gate-log row (Amendment 38). Below the rule, the reviewer's report as handed back (saved by Write with the harness's indent removed; 9895 bytes, sha256 6e2d7235128483040aaba2067451ea814385ef304daa90144714152f8dfcce75), byte for byte.

---

NARROW READ: d54f74f9 against Amendment 35: held; findings 1 — cut/b2-piece-1c-step-3-recovery-offer @ d54f74f9c85e117abe4759d0b2a880786247daeb

Precondition: D:/wt/recov HEAD is d54f74f9c85e117abe4759d0b2a880786247daeb, the porcelain status is empty, and its parent is 66c94986. The read checkout D:/wt/read-1129k is at 9973f0196fff455c41c1d449ee964941f648c80e. I read the form's Amendments 37, 36, 35, 34 and 33, ADV-2026-11-29-01 and the worker's report, plus the logs kh-*, cp-04 and cr-06/cr-07 in D:/wt/recov-logs. Nothing was built or run, and nothing was written.

## Correctness
None.

## Evidence
None.

## Documentation (must be fixed before the merge; does not block)

**D-1. The Windows guard's doc says more than the hold does** (`kernel/tests/recovery.rs:913-920` @ d54f74f9). The doc says (verbatim) "so any other open of it, `std::fs::read_dir`'s among them, fails while the guard lives". Two parts of that are wrong:
- **"any other open":** share mode 0 refuses only other opens that ask for read/list, write or delete access. An open that asks only for attributes, such as `metadata` or `exists`, still succeeds.
- **"while the guard lives":** after `denied.restore()` (line 993) the guard is still alive until the function ends, but it holds no handle, and step (4) lists the folder.

Correcting it changes no code. These are the worker's own words, not the human's, and Amendment 35 item 2 left the doc to the worker. Exact pair: the old text is lines 914-916, which occur once in the file; the new text keeps each line at 100 columns or fewer.

Old:
```
/// access and share mode `0`, so any other open of it, `std::fs::read_dir`'s among them, fails
/// while the guard lives. The handle is closed by `restore` or when the guard is dropped, a
/// panic included, so nothing stays locked. This is the means of
```
New:
```
/// access and share mode `0`, so another open of it that asks to read, write or delete it,
/// `std::fs::read_dir`'s among them, fails while the handle is held. The handle is closed by
/// `restore` or when the guard is dropped, a panic included, so nothing stays locked. This is
/// the means of
```
Each clause checked against the code and evidence:
- **List access and share mode 0:** lines 933-934 (`access_mode(FILE_LIST_DIRECTORY)`, `share_mode(0)`).
- **`read_dir` fails:** cp-04-probe-output.txt records `read_dir Err kind=Uncategorized raw=Some(32)`, and M-K43's log shows `records: []` at step (3).
- **"while the handle is held":** `restore` runs `drop(self.held.take())` (line 941), and step (4) lists the folder again.
- **"nothing stays locked":** a panic drops the `File`, and the OS closes the handle when the process exits.

## The checks, item by item

**1. The commit's shape.** numstat for 66c94986..d54f74f9:
```
3	1	kernel/src/recovery.rs
39	14	kernel/tests/recovery.rs
1	1	protocol/skp/SKP-V0.md
```
These are the three things Amendment 35 item 10 names: the changed K-C43 helpers, `folder_names`'s doc sentence and §13.3's line. No other file changed.

**2. Amendment 35, item by item.**

The helpers (item 2):
- **`set_readable`:** its Windows `icacls` form is removed. Its doc (lines 866-869) now covers only Linux and macOS, and its Unix body (lines 870-875) is unchanged.
- **The Unix guard:** `Unreadable`'s struct, `impl` and `Drop` are now under `#[cfg(unix)]` (lines 879, 885, 904), and their bodies are unchanged. The diff touches only the attributes.
- **The Windows guard** (lines 921-944): with its `#[cfg(windows)]` lines taken out, the block matches Amendment 35 item 2's block byte for byte (diff over `git show`: SAME, sha256 0a65f687…dac9 for both).
  - It opens the folder through `std::fs::OpenOptions` with `OpenOptionsExt`. The access is `FILE_LIST_DIRECTORY` (1), the share mode is 0 and the flag is `FILE_FLAG_BACKUP_SEMANTICS` (0x0200_0000), which is needed to open a directory. A refused open panics at its `expect` rather than returning early.
  - There is no `Drop` of its own: the `Option<File>` closes the handle in `restore` or when the guard is dropped, including during a panic's unwind.
  - A run cannot leave the folder locked. A Windows handle never outlives its process, unlike the `icacls` deny it replaces, which stayed on the folder.
  - `OpenOptions` is imported at line 13 and also used at line 288, so the Unix build has no unused import.
- **K-C43's body:** unchanged. Lines 920-976 at 66c94986 and lines 945-1001 at d54f74f9, doc included, have the same sha256, 90c70518…9700.
- **What K-C43 asserts at step (3):** an `Err`, the code `skp.session_history_unwritable`, the keys exactly `["detail"]`, and a `detail` that starts `read_dir: `, names neither the path nor the record, and appears in the fourth string.
- **Can step (3) pass without the hold?** No:
  - If the open is refused, the `expect` panics.
  - If the hold does not stop the listing, the walk lists the record and the test panics at line 978.
  - The `read_dir: ` prefix comes only from `unreadable_store` (kernel/src/recovery.rs:397). It is reached only when `walk`'s `folder_names(root)` call returns `Err` (lines 364-365 and 563-565).

The doc sentence (item 6, last bullet; ADV-2026-11-29-01 item 7):
- **Words:** they differ from the amendment's sentence, which item 6 permits ("in its own words"). The amendment's span (verbatim) "a file at the store's path makes `read_dir` fail with OS error 267, a kind other than `NotFound`" stands once, by grep -F over the joined doc lines 339-342.
- **"A kind other than `NotFound`, so a start's list is refused":** this matches the code. `folder_names` maps only `NotFound` to an empty list (line 346); any other error reaches `walked.unreadable` and then `Err(unreadable_store(e))` at line 565.
- **The 267 fact itself:** it rests only on the red commit's filed hand-back (its line 24: kind `NotADirectory`, os error 267). The probe's source, cr-07-probe.rs, is saved, but its output was not. Amendment 35 item 6 says this and that no test asserts it. I record it as an observation, not a finding.
- **Code:** no line of `kernel/src/recovery.rs` other than a doc comment changed (0 non-`///` lines in the diff).

§13.3's line (item 6): `protocol/skp/SKP-V0.md:1559`. Both texts are byte-compared with `[ = ]` over `git show` output, with the form's 5-space indent removed:
- The new line equals Amendment 35 item 6's New: **same**. Its sha256 with LF is bf88adac99c049d6bd7438de9f891ce3db7383733df48a5f07d774622a7e23be, which equals Amendment 36 item 2's figure and the bytes of ADV-2026-11-29-01 item 7's fence.
- The old line at 66c94986 equals item 6's Old: **same**. Its sha256 is 85f72e52…cb86, which equals Amendment 36's figure.
- The bullet stands once in the file, and line 1560 is unchanged.
- **Clause check:**
  - The first sentence is unchanged.
  - "When nothing is there at the store's path … an empty list with `more` `false`" matches the `NotFound` branch at line 346, and K-C43 step (1) asserts it at line 966.

The mutations (item 5):
- **M-K43** (Old `walked.unreadable = Some(e);` → New `drop(e);`), log kh-16-m-k43.log.
  - It panicked at `kernel\tests\recovery.rs:978:18`, which is step (3)'s `Ok` arm at d54f74f9; at 66c94986 that arm was line 953. So the run used the changed test. It printed `records: [], more: false`.
  - It cannot pass for another reason. Under the mutation, `records: []` can come only from the root listing failing, because the record's own lock-file open is not blocked by a share mode on its parent. If the hold had not taken, the reply would name the record, which is I13's case, and the printed text tells the two apart.
- **M-K43-A** (the `NotFound` arm removed), log kh-17-m-k43-a.log.
  - It panicked at `966:5`, which is step (1)'s assertion at d54f74f9, with `Err(… os error 3)`.
  - It does not depend on the hold.
- **Revert:** the worker's script (kh-15) exits 3 unless the Old text stands exactly once. The report records a revert by `git checkout --` and an empty porcelain status, and the tree is clean now.
- **K-C43 at d54f74f9:** green in kh-14, and again in kh-18 (recovery: 27 passed).

**3. Nothing else changed.**
- Every changed line falls under items 2 and 6.
- No product line's behaviour changed. `kernel/src/recovery.rs` changes doc-comment lines only.
- The count is about 43 lines added and 16 removed. Against item 8's estimate, kernel tests are +25 (the estimate was about +20), kernel product +2 and protocol 0. The worker's count is 5130 lines over 46 files, against 5200 lines and 47 files.

**4. Platforms.**
- **Linux and macOS:** K-C43 uses the unchanged mode 0o000 guard, restored to 0o755, with its `Drop`. Amendment 33 item 2 records that this means took on ubuntu-24.04 and macos-latest.
- **Windows:** the hold is used. CI's Rust matrix (`.github/workflows/product-ci-rust.yml:202-208`) runs `cargo test --workspace --locked` on windows-2022 (the job keeps the name "windows-latest", as its comment says), ubuntu-24.04 and macos-latest. This matches Amendment 35 items 2 and 3.
- Amendment 37 item 3 records the push runs at d54f74f9 as successful. I did not re-read them; this read was by git alone.

**5. The light checks.** Nothing was built, tested or run. Every whole-file read came from `git show` through a pipe or from the read checkout.

Paths read: D:/wt/recov (kernel/tests/recovery.rs, kernel/src/recovery.rs, protocol/skp/SKP-V0.md at d54f74f9 and 66c94986); D:/wt/read-1129k/governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md; D:/wt/read-1129k/state/consults/2026-11-29-b2-piece-1c-step-3-recovery-offer-k-c43-holds-the-folder-open-on-windows-worker-report.md; D:/wt/read-1129k/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-01-the-recovery-offers-k-c43-on-windows-a-hold-in-place-of-the-deny-after-one-probe-class-9-by-lead-data.md; D:/wt/recov-logs (kh-06, kh-14, kh-15, kh-16, kh-17, kh-18, cp-04, cr-06, cr-07).
