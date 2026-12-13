# G3, phase 2: the narrow read of the host commit of Amendment 5 at d6f3ba6c by the reviewer: it holds, seven findings, no gate verdict

*Filed by the custodian. The narrow read by the reviewer (Opus) that Amendment 5 item 6 asks for; it is no gate verdict; by the facts script its first call was at 2026-12-10T09:18:51.522Z and its last at 2026-12-10T10:33:09.738Z, on claude-opus-5-5 alone, its calls Bash 102, SubagentHandback 1; the 51 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T10:34:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19776 bytes, sha256 bdbbc0ea671f5586611e804aa82b5af7476834e2e10dd759c5446498844ae241). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check: the logs of the fallback run (61 passed) and of RC9's mutation (failed, with the message the report gives) were read, and each Old of the report stands once at d6f3ba6c, by script. The advisor ruled on the findings (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-17-g3-no-grant-is-built-for-another-folder-test-r16-the-words-no-separate-narrow-read.md`).*

---

NARROW READ OF d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5: HOLDS; posture, none seen; findings: 7, of which before the e2e part: 0

cut/g3-export-of-a-new-local-folder @ d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5, parent 2ecf25d571375a426eecf2ce9b7932ddf43972e5. This is a narrow read and no gate verdict on the piece. Everything is paraphrase unless marked verbatim.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-2-the-host-commit-of-amendment-5-narrow-read-reviewer.md

**Main points**
- The host commit does what Amendment 5 declares, and the leftover grant is gone.
- **Three findings are due before the build gates:**
  1. Section 8 item 15 is still not met as written: the grant for the other folder is still built, then dropped.
  2. The fix means R13 no longer catches a return of the old fallback to the shared set.
  3. RC9's recorded line is wrong: its mutation fails, it does not survive.

Short names: `publish.rs` is frontends/shell/src-tauri/src/publish.rs; `rv` is D:/wt-data/g3-hostread-1210/rv; "lock 1" is where the grant is added to the shared set, and "lock 3" is the critical section before the boundary.

## 1. Amendment 5, items 3 and 4

| Clause | Borne out by | Result |
|---|---|---|
| `publish.rs` alone | The diff has one file, +55/-6, and equals host.patch | HOLDS |
| Finding 1: added only if the scope equals step 2's destination | `kept` in the mint's closure, and `if kept` at lock 1 | HOLDS |
| Finding 1: otherwise the local set stays empty and the boundary refuses with two records | R13: `NoGrant`, an intent and an outcome record | HOLDS |
| R13's former assertions stand byte for byte | The diff removes no line of any test | HOLDS |
| Finding 2: the comment takes the New | The comment above lock 3; only a line break differs | HOLDS |
| Finding 4: both paths, by a call that does not follow a link | `resolved.symlink_metadata().is_ok() \|\| picked.symlink_metadata().is_ok()` | HOLDS |
| Item 4: R13's assertion, R15, R14's new observation | The three tests and their Observed lines | HOLDS |
| Nothing else | Beyond the clauses there are only a phrase in the doc's step 2 and two short comments, all about the fixes | HOLDS |

## 2. The grant

**Every return after the mint**

| Return | Can the shared set still hold a grant of this call? |
|---|---|
| The mint fails | No. There is no grant. |
| `held.add` refuses at the ceiling | No. The grant is dropped. |
| `AuditLog::open_for` fails | No. `consume_grant` removes a kept grant; one that was not kept was never added. |
| Every arm of the last match: `Success`, `SucceededUnaudited`, `NameRefused`, `SummaryChanged`, both `refused` | No. Lock 3 removed it before the boundary ran. |
| A panic between lock 1 and lock 3 | Only in theory, and only a grant with the right scope. |

- **The panic case:** only `open_for` and `confirmation_phrase` run between the two locks, and I found no panicking call in what I read of them. If one did panic, `run_export` would return an error. The kept grant would stay until it is pruned or removed. A grant for another folder is never in the set.
- The fix leaves no other place where a grant stays.

**The comparison is right.** For an exact scope, `kept` is the same path equality that `find` applies through `covers`. So it refuses nothing that was not refused before. I ran a probe with the kernel's two functions copied (rv/r-17-probe.txt).

| Form | False "not equal"? | False "equal"? |
|---|---|---|
| Verbatim prefix, forward slashes, lower-case drive letter | No (run) | No |
| Parent in another case | No (run): both sides take the case on disk | No: the comparison is case-sensitive |
| Short name in the parent | No (run, on C:) | No |
| Short name as the last component | No, by reading: both sides keep it as picked | No |
| Trailing dot or space, in the name or the parent | No (run) | No |
| A junction as the parent, or a drive root | No (run) | No |
| A share | None expected, by reading: the second resolve starts from the first one's answer. **Not run.** A distributed share that answers differently each time would be refused. | No |

- **The folder renamed by case alone during the pin:** not equal, and the export is refused. It was refused before this commit too.
- **Another real folder put at the same path:** equal. The scope is a path and not a folder's identity, so this is the grant the form asks for.
- **A name such as `c:out`:** not equal, and refused, as before. I would not expect the Save picker to return such a name.

**After the comparison** no change can put a wrong grant in front of the boundary.
- `facts` and the kept grant both name step 2's path. If the path leads elsewhere by then, the boundary refuses with a scope mismatch.
- Another export's grant can still be taken if its scope is equal, as my last read said.
- The window after the boundary resolves the path is the one main has.

**Section 2 H-b, a grant remembered across calls: met, the replaced-folder case included.** R13's new assertion shows that case.

**Section 8 item 15: not met as written in the replaced-folder case.** The item speaks of a grant *minted*. `PublishGrant::new` still builds one with the other folder's scope, and it is then dropped. Nothing can use it. The smallest change that meets the item compares first and builds nothing:
```rust
    let minted = DestinationScope::exact(&resolved).and_then(|destination| {
        // Where the path leads now: a grant is minted only if that is the destination step 2 resolved.
        if destination != DestinationScope::Exact(resolved.clone()) {
            return Ok(None);
        }
        PublishGrant::new(/* as now */).map(Some)
    });
```
- Lock 1 then has `if let Some(grant) = grant` in place of `if kept`. By reading, the outcome, the records and every assertion of R13 stay the same. I did not run it.
- The other way is a ruling that a grant built and dropped inside the call is not "minted". I recommend the code change, because the item is block-on-sight.

## 3. The words

**Finding 2's comment holds at this head.**

| Clause | Result |
|---|---|
| Replaced folder | Holds. The cause is the same; the grant is now absent instead of present and not matching. |
| Expired | Holds. `find` refuses an expired grant. |
| Removed by another export with the same facts | Holds: its lock 3, or its `consume_grant`. |
| The export lands nowhere | Holds. An empty set never passes the boundary. |

One case needs timing inside the call: if the folder vanishes between the mint and the boundary, the boundary refuses before its step 4 and writes no records. That does not block.

**The doc of `export_with_progress`:** steps 1 to 4 and 6 hold. **Step 5 does not** in the replaced-folder case.

Pair A, if the code stays (shown without line breaks):
- Old: `The grant, minted from facts the host holds and scoped `DestinationScope::exact` to the destination step 2 resolved, for [`EXPORT_GRANT_LIFETIME`].`
- New: `The grant, minted from facts the host holds and scoped to where the destination step 2 resolved leads now, for [`EXPORT_GRANT_LIFETIME`]. It is put in the shared set only if that is still the destination step 2 resolved; otherwise it is dropped.`

Pair B, if item 15's change is taken:
- Old: the same sentence.
- New: `The grant, minted from facts the host holds and scoped `DestinationScope::exact` to the destination step 2 resolved, for [`EXPORT_GRANT_LIFETIME`]. If that path leads to another folder by now, no grant is minted.`

With pair B, finding 2's comment changes too:
- Old: `That happens when the folder the grant was minted for is no longer the folder this export resolved (the grant names where the path leads now, `facts` names where it led at the picker), when the grant has expired by now,`
- New: `That happens when the path led to another folder at the mint than at the picker, so that no grant was minted, when the grant has expired by now,`

R13's doc, its comment above the new assertion and its mutation line would then also need new words, and its mutation a new run.

## 4. The tests

- **R13's new assertion and R15 assert what their rows say.** Neither rests on timing, a retry or the order of threads. The pin calls R13's swap back on the same thread.
- **R15 cannot pass without the link.** `make_link` asserts that `mklink` succeeded, and the test then asserts that the link is there and leads nowhere.
- **The link is removed without being followed:** `LinkGuard` uses `remove_dir`. After my mutated run the link was gone.

**Mutations repeated,** each alone, by exact name:
- **R13** (`if kept` set to `if true`): exit 101, at the new assertion. Verbatim:
```
assertion `left == right` failed: a grant for another folder was kept
  left: 1
 right: 0
```
- **R15** (the check put back to `exists()`): exit 101, at the outcome. Verbatim:
```
got Refused { message: "publish.destination_not_writable: refused: `\\\\?\\D:\\wt-data\\g3-hostread-1210\\tmp\\spatial-ide-shell-publish-tests\\72948\\name-held-by-a-dead-link\\held` is not writable (os error Some(5): Access is denied. (os error 5))" }
```

**One more mutation, not asked for.** I put back the fallback that R13 was first written to catch: with an empty local set, the boundary is handed the shared set. At this head **it survives: all 61 tests under `publish::` pass.** After the fix the shared set is empty in R13, so the fallback finds nothing (finding 2).

## 5. The comments commit

- **Comment lines alone:** all 61 changed lines begin with `//`, and no other line changed.
- **M-T1 to M-T3d:** all seven say what their patch and log show. The file they ran on equals `publish.rs` at 5857fa847db85ea15b1142a02f8e6d835aa5e09f.
- **The TypeScript lines:** by script I checked all 18 that carry a failed observation at c8810488412f344d42b8afdaba216fcc8058c02e. Each message and test name is in its log. Three leave out the closing `// Object.is equality`, which changes nothing.
- **Three other places do not hold:** RC9 (part 6), one sentence at RB12g and the snippet at P9 (findings 5 and 6).
- **RB12a, RB12c, RB12d, RB12e, RB12f, RCV1, RCV3:** each names its test as it is now called, and each mutation can still be made. Part A's log shows all seven tests failing. For RCV1 and RCV3 it ran a slightly different form of the recorded mutation.

## 6. RC9

**The recorded mutation fails at this head. It does not survive.** I ran it once, RC9 alone: exit 1. Verbatim:
```
AssertionError: nothing is exported: expected 1 to be +0 // Object.is equality
```
- **The assertion can fail,** so no other mutation is needed.
- **Why the log shows a pass:** mut-others.log was last written at 08:42:27, and mut.py was changed at 08:42:46. So the logged pass probably belongs to an earlier form of the mutation, and the later failing run was not logged. This is inferred from the file times.
- **Which earlier form:** probably `reveal()` calling `handleExportClick()`. By reading, that one survives because `reveal` is rebuilt only when `expanded` changes, so it holds a handler that has no summary yet.
- The panel and RC9's body are the same at c8810488412f344d42b8afdaba216fcc8058c02e and at this head. The line was therefore untrue there as well.

Replacement:
- Old: `// AT c8810488412f344d42b8afdaba216fcc8058c02e this mutation survives: "RC9: /export opens the Inspector and its Layer tab, expands Export and focuses .publish-open, and publishExport is not called" passed (1 of 1, run by name).`
- New: `// OBSERVED AT d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5: FAILED -- "RC9: /export opens the Inspector and its Layer tab, expands Export and focuses .publish-open, and publishExport is not called": AssertionError: nothing is exported: expected 1 to be +0 // Object.is equality. Reverted after observing.`

## 7. The run at this commit

`cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml`: exit 0, 97 passed (95 lib, 2 in sole_caller_scan), 0 failed. The crate was compiled in this run. Log: rv/r-01-host-tests.log.

## 8. Posture, an early word

None seen.
- A dead link at the picked name now falls under point 3: refused before approval, with no record.
- The fix only narrows what the shared set can hold.

## 9. The count

The output is rv/r-02-count.txt. Every file equals git's numstat.

| | Product | Tests | Sum | Files |
|---|---|---|---|---|
| As the script prints it | +1248/-1731 | +196/-11 | +1444/-1742 | 25 |
| With `*.test.ts` and `*.test.tsx` under tests (Amendment 5 item 2) | +548/-1002 | +896/-740 | +1444/-1742 | 25 |

## Findings

1. **Architecture, low. Before the build gates.** `export_with_progress`, the mint.
   - When the folder is replaced during the pin, a grant for the other folder is still built and then dropped. Section 8 item 15, as written, does not allow that.
   - Take the change in part 2, or a ruling on the word "minted".
2. **Evidence. Before the build gates.** R13.
   - No test now fails if the boundary is given the shared set again. That is the property removal D of Amendment 4 brought in.
   - **Suggested test, not run:** R13's case, with a grant for the other folder's `out` (same name and content hash) already in the shared set. Assert `Refused`, nothing written in the other folder, and that grant still there. `grant_for` can make it from a second, pinned open of the same file.
   - By reading, the fallback would then export into the other folder.
3. **Evidence. Before the build gates.** RC9's recorded line says that its mutation survives. It fails (part 6, with the pair).
4. **Documentation. Before the build gates, with finding 1.** Step 5 of the doc of `export_with_progress` is not true in the replaced-folder case (part 3, pairs A and B).
5. **Documentation. Before the merge.** RB12g, in App.selection.test.tsx. This commit changed "above" to "below", so the sentence now points at pass 3's failure. By reading, the double mutation fails earlier, at the first pass's cancels list. The observation it used to point at was removed.
   - Old: `With that line also removed, RB12g fails as observed below.`
   - New: `With that line also removed, RB12g failed there at the cancels list, as first observed at b258dff0620ea5e46a6a53856b8c70d4c0ce8781 (expected [ Array(1) ] to deeply equal [ …(2) ]).`
6. **Documentation. Before the merge.** P9, in App.selection.test.tsx. The recorded snippet passes `ended: settled`, but `askSummary` has no `settled`. The mutation that ran was a different one.
   - Old: ``(`onExportRunning({ cancel: () => publishCancel(prepareCancelKey(datasetHandle)), ended: settled })`)``
   - New: ``(`onExportRunning` is called with the export's cancel, and with the summary call's promise mapped to `picker-cancelled` as `ended`)``
7. **Documentation. Before the merge; outside these two commits.** kernel/src/permission/grant.rs, two sentences that the piece wrote or re-pointed. The texts are shown without line breaks.
   - **`prune_expired`.** The grant is minted before the prune.
     - Old: `calls this once per `binding_publish_export`, directly before it mints that export's grant.`
     - New: `calls this once in each export that has minted its grant, directly before that grant is put in the set.`
     - With finding 1's change, "has minted its grant" becomes "reaches its grant step", and "that grant is" becomes "a grant is".
   - **`remove_matching`.** The removal comes before the boundary runs.
     - Old: `calls this once `export_with_progress` reaches a terminal outcome.`
     - New: `calls this directly before `boundary::execute` runs, and when the audit log cannot be opened.`

## Where I differ from the worker's report

I wrote my answers to items 1 to 4 into rv/r-15-own-answers.txt before I opened the report. We agree on the returns, finding 2's clauses, step 5, the counts, the test totals and both mutations.
- **RC9:** the worker says the mutation survives. It fails.
- **Item 15:** the worker leaves the reading open. I read it as not met.
- **RB12g:** the worker calls the sentence history and left as it was. The diff shows that one word of it changed.
- **Not in its report:** findings 2, 6 and 7.
- **A commit id:** it writes 71b7c301; the code has 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31.

## Runs, mutations and state

| Run | Exit | Log in rv | Patch in rv |
|---|---|---|---|
| Host tests, as in part 7 | 0 | r-01-host-tests.log | none |
| R13, `--lib -- --exact publish::tests::a_destination_whose_folder_is_replaced_during_the_pin_is_refused` | 101 | r-07-mut-r13.log | r-06-mut-r13.patch |
| R15, `--lib -- --exact publish::tests::a_name_held_by_a_link_whose_target_is_gone_is_refused_before_any_grant_or_audit_record` | 101 | r-09-mut-r15.log | r-08-mut-r15.patch |
| The older fallback, `--lib -- publish::` | 0 | r-11-mut-fallback.log | r-13-mut-fallback-2.patch |
| RC9, `npx --no-install vitest run src/App.command.test.tsx -t "RC9:"` | 1 | r-14-mut-rc9.log | r-12-mut-rc9.patch |
| The probe, compiled by `rustc` in a hold, then run | 0, 0 | r-16-probe-build.log, r-17-probe.txt | source r-03-probe.rs |

- The R13, R15 and fallback rows ran the part 7 cargo command with the arguments shown.
- **Reverts:** each by `git apply -R` of its own patch, with the porcelain empty after it.
- **Holds:** six, each taken and released (m-01-hold.txt to m-06-hold.txt). No exit code 96 to 99.
- **At the end:** HEAD is d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5, the porcelain is empty, and both mutated files have their committed blobs' hashes.
- **The shared target:** the last host test binary in D:/wt-targets/g3 was built with the fallback mutation. The reverted source is newer, so the next cargo run should rebuild it.

| Free space | C: | D: |
|---|---|---|
| Start | 47156 MB | 72333 MB |
| End | 47140 MB | 46955 MB |

Most of D:'s fall came while my first run waited and ran, and by the end of R13's run. I did not look for what used it.

**Read whole:** host.patch, comments.patch, adv-14.md, read-2.md, count.mjs, the worker's report, mut.py, mut-rust.log, mut-rows.log, mut-others.log, run-mut.sh, old-lines-cmd.txt, and the .out files of M-T1, M-T2a and M-T2b.

**Read in part**
- form.md: section 2 H-b, the start of H-c, sections 8 and 9, parts of Amendment 1, the end of Amendment 4, and Amendment 5 whole.
- `publish.rs`: the summary's end to `run_export`, the pin functions, the test helpers, R3, R13, R15, M3 and parts of other tests.
- Kernel: grant.rs, boundary.rs and audit/log.rs (product parts); publish/mod.rs (preflight and staging); normalize.rs (the start).
- Page: PublishPanel.tsx (the component); App.tsx (the export, ask and scope parts); App.command.test.tsx and App.selection.test.tsx (the harness and the tests named here); scope.ts; StudioLayout.tsx (the action runner).
- Part A's seven mutation patches. In the host worker's folder: the failing lines of its three mutation logs and the totals of its vitest log.

**Not read:** the rest of those files, the .out files of M-T3a to M-T3d (their results are in mut-rust.log), the e2e suites, the documents, and any transcript or task output file.

**Departures**
- The fallback mutation and the probe go beyond the items.
- The first form of the fallback patch (r-10-mut-fallback.patch) always took the lock. I replaced it in the tree while its run still waited for the hold. The log did not exist yet, so nothing was compiled with the first form.
- I looked at my own hold file four times while runs waited, between reading steps. There was no loop and no watcher.
- The patches were made by a script from copies in rv, and applied with `git apply`. The copies, the probe's folders and the test workspaces stay in rv and tmp.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-2-the-host-commit-of-amendment-5-narrow-read-reviewer.md

No call was refused.
