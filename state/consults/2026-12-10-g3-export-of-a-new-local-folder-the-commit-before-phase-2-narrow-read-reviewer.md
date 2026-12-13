# G3, the commit before phase 2 at 66b0a9fb: the narrow read of the reviewer, HOLDS with six findings, no gate verdict

*Filed by the custodian. The narrow read by the reviewer (Opus), asked for by Amendment 4 item 9; it is no gate verdict; by the facts script its first call was at 2026-12-10T06:47:38.735Z and its last at 2026-12-10T07:07:30.262Z, on claude-opus-5-5 alone, its calls Bash 78, Read 2, SubagentHandback 1; the 39 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T07:08:33Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15728 bytes, sha256 d5097adeeec2c35494ca93129358195b81f2405f3e98306f3ca0ac70669e0a77). Nothing is changed. The facts script counts most calls twice (ledger 1210k), so its counts are too high.*

*The custodian's check: both test logs and both mutation logs were read, and they say what the report says. Findings 1, 2 and 4 are taken up by ADV-2026-12-10-14 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-14-g3-the-leftover-grant-and-the-dangling-link-in-one-host-commit-amendment-5-first.md`).*

---

NARROW READ OF 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c: HOLDS; posture, none seen outside the eight points; findings: 6, of which before phase 2: 0

cut/g3-export-of-a-new-local-folder @ 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c, parent 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31. This is a narrow read and no gate verdict. Everything is paraphrase unless marked verbatim.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-the-commit-before-phase-2-narrow-read-reviewer.md

Short names: `publish.rs` is frontends/shell/src-tauri/src/publish.rs; `rv` is D:/wt-data/g3-fixread-1210/rv; "main" is 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65.

## 1. Amendment 4, items 4 to 8

| Clause | Borne out by | Result |
|---|---|---|
| Removals A, B, C | `with_registered_cancel`, `RunningPublishes::insert` and `ShellPickerApproval::new` are gone. A search of the shell crate's Rust files finds no use left. | HOLDS |
| Finding 1, removal D | `Authority` is gone. `export_with_progress` hands `boundary::execute` `&local` and nothing else. | HOLDS; see findings 1 to 3 |
| Finding 2 | `resolved.exists() \|\| picked.exists()` in `export_with_progress` | HOLDS |
| Finding 6 | The docs of `row_scope_sentence` and of its test name ADV-2026-12-07-13 items 1 and 5. | HOLDS |
| Finding 7 | M3's comment is rewritten from a new observation. | HOLDS |
| Item 5, R13 and R14 | The two new tests | HOLDS (part 4) |
| Item 6, three mutations | The comments at R11, the key-gone test and M3 | HOLDS (part 4) |
| Item 7, R3's deviation | A record clause; the commit has nothing to do for it. | HOLDS |
| Item 8, the marks due now | `PLAIN_CLASS_WORDS` (S-1) and `OUTCOME_SUMMARY` (S-11). By script, each equals the prefix plus the parent's text, and that text stands in the form. | HOLDS |
| Nothing else | One file changed and no Cargo file. The diff shows no other product string changed. | HOLDS |

Some tests changed only because the removed functions are gone: `try_insert` replaces `insert`, and R6 uses a struct literal.

## 2. The grant

**One export, and each point where the shared set is touched** (all in `export_with_progress`)

| Step | Shared set |
|---|---|
| Picker answer, `resolve_destination`, taken-name check, digest, pin, `preflight` | Not touched |
| Mint: `DestinationScope::exact(&resolved)` resolves the parent folder a second time | Not touched |
| Lock 1: `prune_expired`, then `add` | Changed, then released |
| `AuditLog::open_for`. Only if it fails, lock 2: `consume_grant` | Changed, then released |
| Lock 3: `find`, copy into `local`, `remove_matching` | Read and changed, then released |
| `boundary::execute` with `&local` | Not touched |

- **The mutex is never held while the boundary runs.** Lock 3's guard ends with its block, before the attempt is built.
- **Can the boundary act on a grant that is not this export's own? Yes, but only on one of equal scope.** `find` matches on name, content hash and destination, not on identity.
  - This needs the same file open under two dataset handles, both exported to the same destination. Either export can then take the other's grant, and `remove_matching` removes both. The second export is refused with `NoGrant`.
  - One handle cannot do this, because `run_exclusive` refuses the second export.
  - It gives no wider authority. Each export still needs its own picker answer and its own digest, and the boundary resolves the destination again.
- **Cancel.** During the pin there is no grant yet. After the mint, the grant is consumed at lock 3 and the kernel answers `publish.cancelled`.
- **Expiry and prune.** A grant that expires before lock 3 is not found, or another export has pruned it. The local set is then empty and the export is refused. It fails closed.

**The known leftover**
- **What can use it:** only `export_with_progress`, reached through `binding_publish_export` or the debug seam. No other code reads the set.
- **When:** within 60 s, for an export of the same name and content hash, picked to exactly the other folder and name. That export has its own picker accept and mints an equal grant, so the leftover authorizes nothing new.
- **What it can do:** the later export may take the older grant. Its audit record then shows a smaller `grant_remaining_s`. If the leftover expires between lock 3 and the boundary's checks, that export is refused without need.
- **Judgement: fix in phase 2.** It is no security fault, but section 2 H-b says the export may not remember a grant across calls, and this case does. The fix is in finding 1.

**A change of the folder after the grant was found**
- **Before the boundary resolves the path:** the boundary's facts name the new folder and the local grant names the old one. It refuses with `GrantScopeMismatch`, and nothing is written.
- **After the boundary resolved it:** `publish_prepared`, `Staging::create` and `finalize` use the picked path, so a write would follow the replaced folder. This window is possible. Main has the same one: the kernel's write path is unchanged, and main also passed the picker's own path.

## 3. The taken-name check

I ran a small program on D: (rv/r-03-probe.rs, output r-04-probe.txt).

| Picked form of an existing name | Caught? | By |
|---|---|---|
| Same name, or another case | Yes | Both paths |
| Trailing dot, trailing space, or a mix | Yes | `picked.exists()` alone |
| Short name | Cannot say from a run: the guessed short name did not exist on D:. By reasoning yes, because the file system resolves it on either path. | |
| Dangling junction | No | Both answer false |

**What the user gets for the dangling junction:** the export runs to its end and is then refused.
- In the probe, the final rename onto the junction gave "Access is denied" and the junction stayed.
- By reading, the kernel reports that as `DestinationNotWritable`, removes its staging folder and leaves a record pair.
- Nothing is replaced, so it is no wrong result (finding 4).

## 4. The tests

| Test | Asserts its row? | Comment agrees with the worker's log? |
|---|---|---|
| R13 | Yes. Three assertions that the swap happened come before the outcome, and the comment says so. | Yes |
| R14 | Yes; the outcome is first. | Yes |
| R11 | Yes | Yes |
| Key-gone test | Yes; it keeps its three outcomes and its assertions. | Yes |
| M3 | Yes | Yes |

- **Timing:** neither R13 nor R14 uses a sleep, a retry or a second thread. The pin calls R13's callback on the same thread, after its first read.
- **Plain build:** R13 calls `export_with_progress` directly, with no test hook. Both commands reach the same function through `run_export`.
- **The link:** `LinkGuard` removes the junction with `remove_dir` and does not follow it. In my mutated run the other folder held a full bundle, and it was still there afterwards.

**The two mutations I repeated,** each alone, by the test's exact name:
- **R13, the fallback put back.** Exit 101, at the outcome assertion. Verbatim, cut at `…`: `got Success { bundle_path: "D:\\wt-data\\g3-fixread-1210\\tmp\\spatial-ide-shell-publish-tests\\51568\\folder-replaced-during-pin\\picked-in\\out", …`. The bundle was in `elsewhere/out`.
- **M3, the removal moved to after the boundary.** Exit 101, at the last assertion. Verbatim:
```
assertion `left == right` failed: C's grant must have survived A's consumption
  left: 0
 right: 1
```

## 5. Posture, an early word

None seen. This commit narrows what the boundary can read, and it moves the trailing-dot case under point 3. The five effects named in the read of phase 1 stand as they were.

## 6. S-3

**Yes,** provided phase 2 draws `class_line` as it is sent, with no prefix and no text-changing style.
- **This head:** `compose_summary` sends the operation, class and reversibility constants, joined by ` — class ` and ` — `.
- **Main:** the host sent the same three kernel constants as separate fields, and `PublishDialog` joined them with the same bytes. The dash is the same three bytes on both sides.
- Both give: publish-static-bundle — class 3 — irreversible.
- Main's stylesheet sets only a bold weight on that line and has no `text-transform` anywhere. The weight may differ under Details; the text does not.

## 7. The runs at this commit

| Command | Exit | Result | Log in rv |
|---|---|---|---|
| `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml` | 0 | 93 passed (91 lib, 2 in sole_caller_scan), 0 failed | r-01-host-tests.log |
| `cargo test --locked -p spatial-kernel` | 0 | 540 passed, 0 failed, 48 ignored, 64 result lines | r-08-kernel-tests.log |

No test was red. The host run used a test binary already built in the shared target. Its time is later than the source file's, and both new tests ran in it.

## 8. The count

The output is rv/r-02-count.txt. The script's size and sha256 match Amendment 4 item 2, and every file equals git's numstat.

| Range | Product | Tests | Sum | Files |
|---|---|---|---|---|
| 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65 to 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c | +650/-1089 | +1005/-699 | +1655/-1788 | 11 |
| 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 to 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c | +36/-96 | +167/-16 | +203/-112 | 1 |

## Findings

1. **Correctness, low. Fix in phase 2.** `export_with_progress`, the mint and lock 1.
   - **What goes wrong:** when the folder is replaced during the pin, the minted grant names the other folder. It stays in the shared set until a later export prunes it. In that case it is also not the scope that section 8 item 15 asks for.
   - **Smallest fix:** compute `DestinationScope::exact(&resolved)` first. Add the grant to the shared set only if that scope equals `DestinationScope::Exact(resolved.clone())`. The local set then stays empty, and the refusal is still `NoGrant` with its record pair, so no row of the form changes.
   - **Test:** R13 gains an assertion that the shared set is empty. It would be red today: the worker's probe log shows `shared_len=1`.
2. **Documentation. Fix in phase 2.** The comment above lock 3 gives one cause for a grant that is not found. There are two more: expiry, and another export with the same facts.
   - Old: `That happens when the folder the grant was minted for is no longer the folder this export resolved (the grant names where the path leads now, `facts` names where it led at the picker), and the export lands nowhere.`
   - New: `That happens when the folder the grant was minted for is no longer the folder this export resolved (the grant names where the path leads now, `facts` names where it led at the picker), when the grant has expired by now, or when another export with the same facts has removed it. In each case the export lands nowhere.`
   - Both texts are shown without the comment's line breaks.
3. **Correctness, a note.** A grant that expires between the mint and lock 3 is now refused and recorded as `NoGrant`. The fallback gave `GrantExpired`. It needs 60 s between two adjacent steps, and nothing is written. Only the stated reason is less exact.
4. **Correctness, a note.** A dangling link at the picked name passes the check and is refused only at the end, with a record pair (part 3). Testing `picked.symlink_metadata().is_ok()` in place of `picked.exists()` would catch it early. The probe shows that call sees the junction.
5. **Correctness, a note; the same on main.** If `new.` is picked and nothing exists, Windows creates the folder `new`. The success path and the audit record would say `new.`. The path shown still opens the folder. The folder's name was seen in the probe; the rest is by reading.
6. **Documentation, a note.** R3's recorded mutation quotes the check as it was, `if resolved.exists()`. It names its own commit, so it is true as history. Deleting only that half today would leave R3 green, because `picked.exists()` also catches its case.

## Where I differ from the worker's report

I wrote my answers to items 1 to 5 into rv/r-05-own-answers.txt before I opened the report. The counts, the test totals and the results of R13 and M3 agree.
- **Section 8 item 15:** the worker says it holds. It does not in the replaced-folder case (finding 1). The worker describes the leftover but draws no finding from it.
- **Tests that used `insert`:** the worker says four and counts the key-gone test among them. The diff shows three tests with four call sites. The key-gone test used `with_registered_cancel`.
- **A commit id:** its section on the five mutations writes 71b7c301. The comments in the code have the right id, 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31.
- **Not in its report:** the equal-scope case in part 2, and findings 2 to 6.

## Runs, mutations and state

**Holds:** four, each taken and released (rv/m-01-hold.txt to m-04-hold.txt). The first waited for another run of this project.

**Mutated runs,** both `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml --lib -- --exact publish::tests::<name>`:

| Mutation | Test name | Exit | Patch and log in rv | Revert |
|---|---|---|---|---|
| R13 | `a_destination_whose_folder_is_replaced_during_the_pin_is_refused` | 101 | r-09-mut-r13.patch, r-10-mut-r13.log | `git apply -R`, porcelain empty |
| M3 | `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption` | 101 | r-11-mut-m3.patch, r-12-mut-m3.log | `git apply -R`, porcelain empty |

**At the end:** HEAD is 66b0a9fb22efe948a275b4c81d51d8f8438c7b2c, the porcelain is empty, and `publish.rs` has the committed blob's hash. The last host test binary in D:/wt-targets/g3 was built with M3's mutation. The reverted source is newer, so the next cargo run should rebuild it.

**Free space**

| | C: | D: |
|---|---|---|
| Start | 47725 MB | 78632 MB |
| End | 47718 MB | 78095 MB |

**Read whole:** `publish.rs`, commit.patch, boundary.rs, adv-09.md, adv-10.md, read.md, the worker's report and its five mutation patches.

**Read in part**
- form.md: the header to section 1, the host part of section 2, sections 4 to 10, the strings, parts of Amendment 1, and Amendment 4 whole.
- grant.rs (the product part), approval.rs (a search for its check), permission/error.rs and publish/error.rs.
- Kernel publish/mod.rs: the write path and staging. Kernel lib.rs: the catalog.
- audit/log.rs; the kernel's product diff from main; the hash loop in engine/src/index.rs; `make_link` in kernel/tests/project_resolver.rs.
- `commands.rs`: the export commands.
- On main: `PublishDialog.tsx` from its phase hook to the end, the prepare and execute parts of `publish.rs`, and searches in styles.css and types.ts.
- The worker's mutation logs and its probe log: the result parts.

**Not read:** Amendments 2 and 3, the rest of Amendment 1, the rest of the files above, count.mjs as text (I checked its hash and ran it), the page beyond the searches, the e2e suites, the documents, and any transcript or task output file.

**Departures**
- I compiled and ran the probe of part 3 with `rustc` outside a hold, because the brief names only cargo commands as heavy. Its first run (r-03-probe.txt) failed to make the junction because of a forward slash, so I ran it again as r-04 and rely on that for the junction.
- While the first run waited, I looked at its hold file twice, between reading steps. There was no loop and no watcher.
- My first revert command for R13 used a relative patch path and failed. The same command with the full path reverted it.
- The harness saved one large output to a file of its own. I did not open it and read commit.patch again in parts.
- The probe's files and folders stay in rv, and the test workspaces stay in the tmp folder.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-the-commit-before-phase-2-narrow-read-reviewer.md

No call was refused.
