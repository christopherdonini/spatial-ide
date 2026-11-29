*Filed by the custodian: the hand-back of the reviewer's narrow read of milestone 5's PR A at 4caf319de88ca663ee791d64b8d107fcaa7696f7 against the form's Amendment 30 and ADV-2026-11-29-24, with §7's count, read at main dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2 in the read checkout D:/wt/read-1129ac. It is no gate verdict and takes no gate-log row. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-29T23:03:07Z and received at 2026-11-29T23:07:45Z (date -u). By the facts script, its records run from 2026-11-29T23:02:59Z to 2026-11-29T23:06:39Z, 33 on claude-opus-5-5; its calls: Bash 38, SubagentHandback 1; 19 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 12838 bytes, sha256 f46d5330fa91186cffe6815cc4af8f5cf2233420b62067db8097d69538eb6ee9. Its words are the reviewer's.*

---

NARROW READ: 4caf319d against Amendment 30: held; section 7 within under both readings; findings 1; rows free under ADV-2026-11-29-24 item 9 — cut/shell-migration-milestone-5-pr-a @ 4caf319de88ca663ee791d64b8d107fcaa7696f7

**Not a gate verdict, and no gate-log row.** Main's records were read at D:/wt/read-1129ac @ dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2. That checkout is detached and I only read it.

## 0. Preconditions
- `git -C D:/wt/m5a rev-parse HEAD` gives 4caf319de88ca663ee791d64b8d107fcaa7696f7. Its parent is 093a5c6da71633c0bc6b969f918a8746b5ccb1b2.
- `git status --porcelain` is empty, both before and after my checks.
- I did not check the push runs at 4caf319d. I have only the brief's statement that Product CI shell and Ported passed.

## 1. The commit's shape
`git show --numstat 4caf319d` (verbatim):
```
1	1	frontends/shell/e2e/README.md
4	4	frontends/shell/e2e/conditions-baseline.mjs
1	1	frontends/shell/e2e/conditions.mjs
```
That is three files, 6 lines added and 6 removed. No product file or test file is touched. This matches the worker's report.

## 2. Each pair, by byte (checked by node)
**Method:**
- I took the Olds and News from the filed bytes:
  - E-1 and the two D-1 pairs: the backtick spans on lines 130–131 and 137–140 of the narrow read of 093a5c6d.
  - The item 3 and item 5 pairs: the fence lines of the ruling ADV-2026-11-29-24.
- Each pair was compared with Amendment 30's fence. E-1 and items 3 and 5 are byte-identical to it.
- Each Old and New was counted in `git show 093a5c6d:<file>` and `git show 4caf319d:<file>`.
- Then all six replacements were applied to 093a5c6d's three blobs. The result is byte-identical to 4caf319d's blobs:
  - conditions-baseline.mjs: 19,780 bytes
  - conditions.mjs: 15,665 bytes
  - README.md: 113,190 bytes

| Pair | File | Same as filed | Old at parent | Old at 4caf319d | New at 4caf319d | Line at 4caf319d |
|---|---|---|---|---|---|---|
| E-1 | conditions-baseline.mjs | same (read and Amendment 30) | 1 | 0 | 1 | 171 |
| D-1 header | conditions-baseline.mjs | same | 1 | 0 | 1 | 17 |
| D-1 README | e2e/README.md | same | 1 | 0 | 1 | 931 |
| item 3 | conditions-baseline.mjs | same (ruling and Amendment 30) | 1 | 0 | 1 | 153 |
| item 5 | conditions-baseline.mjs | same (ruling and Amendment 30) | 1 | 0 | 1 | 245 |
| item 5 | conditions.mjs | same | 1 | 0 | 1 | 210 |

The worker's after-hashes in D:/wt/m5a-logs/wk3-01.log match `sha256sum` of the three blobs at 4caf319d:
- e214c9c8… for the baseline suite
- 08f64994… for conditions.mjs
- f11945c5… for the README

## 3. E-1's VOID text
- **The string now names both causes.** It names the missing log or marker, and a file that is not the one read at the write. It prints `logPathAtWrite`, then the path read after the settle (or `none in <dir>`).
- **`logPathAtWrite` cannot be null at :171.** It is set at :162. :160 throws a Void when the read at the write gives null, and `sessionLogLines` sets the path whenever it returns lines (:89–90).
- **The VOID path asserts the same as before.** The condition at :171 (null log, a changed path, or no `canvas-refusal` line) is byte-identical to 093a5c6d. Section 2's apply check proves this: every byte outside the pair is unchanged.

## 4. The item 3 wait (conditions-baseline.mjs:153), read as code
- **Order of evaluation.** The closure is created in `run`, so `read` is the module's `read` (:96–113), not `waitFor`'s parameter of the same name. `found: existsSync(SESSION_STORE)` is evaluated first, then `await read(page)` is spread in. `read` returns no key named `found`, so the spread cannot overwrite it. Its keys, :102–111, are `stripShown`, `topClasses`, `othersText`, `occurrencesLine`, `sessionEnded`, `recordNotices`, `refusals`, `problemsSelected`, `rows` and `panelText`.
- **When the folder is found:** the closure returns an object with `found: true` plus the whole reading. The predicate `(r) => r.found === true` holds, so `waitFor` returns it (:72).
- **When the folder is not found:** the object has `found: false`. `waitFor` keeps polling every 200 ms. At WAIT_TIMEOUT_MS (90,000) it throws `Void` with the last reading as JSON (:78). That reading is now the whole strip and Problems reading, not only `recordNotices`.
- **When `read(page)` rejects:** the closure rejects, `waitFor` records `{ readFailed }` (:73–74), and polling continues. The Old awaited `read(page)` in the same place, so this behaviour is unchanged.
- **What the caller does with each.**
  - After a return, the caller discards the value (:153) and goes on to `settle` (:154) and a fresh `read(page)` (:155).
  - After a Void, `main`'s `catch` sets `voided` (:243), the `finally` runs, and the run exits 2 (:258).
- **Nothing reads a missing field.** No check reads the wait's result. The check at :156 reads `recorded.recordNotices` from its own read at :155. No field has been removed or renamed, and `recordNotices` is still in the reading.
- **`node --check`** passes on this suite (section 8). No run stands behind the pair, as the ruling's item 3 says.

## 5. The item 5 comments
- **Same comment in both suites.** The comment is byte-identical in conditions.mjs:210 and conditions-baseline.mjs:245, and each sits inside that suite's `finally` (conditions.mjs:209, baseline :244).
- **True of the code beside it.**
  - The trace write is attempted only in that `finally` (conditions.mjs:211–218, baseline :246–253).
  - The `finally` closes the `try` around the suite's one `await run(...)` (conditions.mjs:206, baseline :241). Every return from `run`, or anything it throws (Void or other), reaches it.
  - No `process.exit` is called inside `run` in either suite. The exits are at conditions.mjs:192, 201, 223, 226 and 227, and baseline :226, 236, 258, 261 and 262. All are in `main` and outside the `try`, and the two before the `try` come before the console handle exists. So "at no other [end]" holds.
  - Nothing in frontends/shell/e2e handles a signal (section 6). A Ctrl+C, a kill or a runner timeout on the suite's node process therefore skips the `finally`, and the parenthetical holds.
  - A failed write is logged and not thrown (conditions.mjs:217, baseline :252).
  - `console.mjs` writes its ledger the same way, in a `finally` with try/catch (console.mjs:1265–1276).
- **Reading note, not a finding.** If the app process alone is stopped, the suite's next `page.evaluate` rejects. `run` then throws, or ends by a waitFor Void, into the `finally`, and a trace is written. That is an end that `run` throws to the `finally`, so the main clause covers it. The parenthetical speaks of the suite's own run being stopped. Both are ruled text.

## 6. Nothing else changed
- The section 2 apply check proves that outside the six pairs not one byte of the three files differs from 093a5c6d. Every check and step that Amendment 30 does not name is byte-for-byte unchanged.
- `git grep -c 'process\.on(\|process\.once(\|SIGINT\|SIGTERM' 4caf319d -- frontends/shell/e2e` exits 1: there are no matches. No signal handler was added, as the ruling's item 6 requires.
- `git diff --numstat 093a5c6d HEAD` lists only the three files in section 1.

## 7. §7's count
Commands I ran:
- `git -C D:/wt/m5a diff --numstat 6bc401267d2ea4532215397b79264869b4c83570...HEAD -- frontends/shell ':(exclude)frontends/shell/MANUAL-WALKTHROUGH.md' ':(exclude)frontends/shell/e2e/README.md'`, summed with awk.
- The same command with `...093a5c6da71633c0bc6b969f918a8746b5ccb1b2` in place of `...HEAD`.
- `git merge-base --is-ancestor 6bc40126… HEAD` exits 0, so the base is an ancestor.

| Count | Added (4caf319d) | Added + removed (4caf319d) | At 093a5c6d (added / added + removed) | Ceiling |
|---|---|---|---|---|
| conditions.mjs | 230 | 230 | 230 / 230 | 480 |
| conditions-baseline.mjs | 265 | 265 | 265 / 265 | none of its own (as the 093a5c6d read records) |
| A-E (these two files) | 495 | 495 | 495 / 495 | 620 |
| PR A (24 files, 130 removed) | 2,446 | 2,576 | 2,446 / 2,576 | 3,094 |

- Nothing moved. Every pair changes a line in place, and the README is excluded from the count. This matches the ruling's item 8 expectation and the worker's figures.
- Both groups are within §7 under both readings.

## 8. Light checks
`node --check` was run from D:/wt/m5a/frontends/shell:
- `e2e/conditions.mjs`: exit 0
- `e2e/conditions-baseline.mjs`: exit 0

Nothing else was run.

I read the worker's wk3 logs only:
- wk3-03 shows 76 passed and 0 failed, plus residencyTrace with 1 pass.
- wk3-04 shows 623 tests passed and 0 failed.
- wk3-05 ends with a verify:test-claims PASS.
- wk3-06 ends with a passing s5d-verdict test.
- No `not ok` or `✖` appears in wk3-03, wk3-04 or wk3-06.
- wk3-02-*.log are 0 bytes. A clean `node --check` prints nothing, and the logs do not record its exit code.

## Findings

### Correctness
None.

### Evidence
None.

### Documentation (must be fixed before the merge)

**D-1. The exit-2 lists read as complete and are not.** This is not new in 4caf319d: the lines are byte-identical at 093a5c6d. It is outside the scope of Amendment 30.
- **What is missing.** Each suite's header and README:933 list the VOID causes as the arm, the fixture and any other wait that timed out. Both suites also exit 2 on other ends:
  - their other `throw new Void` lines: baseline :135, :160, :165, :171, :186 and :219; conditions.mjs :82, :124, :131, :143, :161 and :185;
  - an app already listening on the CDP port (baseline :236, conditions.mjs :201);
  - a fatal error (baseline :243 and :258, conditions.mjs :208 and :223).
- **What it touches.** The README's line 931 now names a session-log VOID that line 933's list leaves out.
- **Correction.** Words only, no code change. The README paragraph is marked as the build worker's (README:927), and the headers are the worker's. None of these words is the human's.
- **Rows.** Under ADV-2026-11-29-24 item 9 this finding does not hold the rows. It goes into the one words commit after they run.
- **Pairs.** Each Old occurs once at 4caf319d, checked by node. Each New occurs zero times.
  - README.md:933
    - Old: `and 2 when the run is VOID (the arm, the fixture, or any other wait that timed out).`
    - New: `and 2 when the run is VOID: the arm, the fixture, any other wait that timed out, any other `throw new Void` in the suite, an app already listening on the CDP port, or a fatal error.`
  - conditions-baseline.mjs:20
    - Old: `2 VOID (the arm pin, the fixture, any other wait that timed out).`
    - New: `2 VOID (the arm pin, the fixture, any other wait that timed out, any other `throw new Void` below, an app already listening on the CDP port, or a fatal error).`
  - conditions.mjs:19
    - Old: `2 VOID (a precondition failed: the arm, the fixture, any other wait that timed out).`
    - New: `2 VOID (the arm, the fixture, any other wait that timed out, any other `throw new Void` below, an app already listening on the CDP port, or a fatal error).`
- **Clause check.**
  - "the arm": baseline :128 and :130, conditions.mjs :120.
  - "the fixture": baseline :226, conditions.mjs :192.
  - "any other wait that timed out": `waitFor` (baseline :78, conditions.mjs :70) and `settle` (baseline :83, conditions.mjs :75).
  - "any other `throw new Void`": each is caught at baseline :243 or conditions.mjs :208, and the run exits 2 at baseline :258 or conditions.mjs :223.
  - "an app already listening": baseline :236, conditions.mjs :201.
  - "a fatal error": a non-Void error sets `voided = "fatal: …"` and exits 2 at the same lines.
  - The already-listening exit prints no VOID line, the same as the missing-fixture exit that the existing text already calls VOID.

### Ruled text
No clause of a ruled text is at fault.
- The item 3 pair is true of the code (section 4).
- The item 5 comment is true of the code (section 5). One wording point: it says "written" where the ruling's item 4 says "tries the write". The same sentence goes on to say that a failed write is logged, so the comment is not untrue. I propose no words for ruled text.

Files read:
- D:/wt/m5a/frontends/shell/e2e/conditions-baseline.mjs
- D:/wt/m5a/frontends/shell/e2e/conditions.mjs
- D:/wt/m5a/frontends/shell/e2e/README.md
- D:/wt/m5a/frontends/shell/e2e/console.mjs
- D:/wt/m5a/frontends/shell/e2e/lib.mjs (read through `git show` and `git grep` at 4caf319d)
- D:/wt/read-1129ac/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md (Amendments 29 and 30, and §7)
- D:/wt/read-1129ac/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-24-milestone-5s-pr-a-one-more-worker-commit-before-the-rows-c-e-k-corrected-a-second-time-a-rule-ends-the-words.md
- D:/wt/read-1129ac/state/consults/gates/2026-11-29-shell-migration-milestone-5-pr-a-test-commit-093a5c6d-reviewer-narrow-read.md
- D:/wt/m5a-logs/wk3-01.log, wk3-03.log to wk3-06.log
