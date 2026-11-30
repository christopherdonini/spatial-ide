Read: the branch in its worktree by git alone, and main at 34fa8d3b499af474684ebbe5cec83cdd24def642 in the read checkout D:/wt/read-1129x, read only. This is the custodian's filing note, 2026-11-29: milestone 5's PR A, the branch cut/shell-migration-milestone-5-pr-a: the reviewer's narrow read of 093a5c6da71633c0bc6b969f918a8746b5ccb1b2 against the form's Amendment 27, with §7's count (ADV-2026-11-29-19 item 7). Dispatched at 2026-11-29T21:22:05Z and received at 2026-11-29T21:29:19Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T21:21:57Z to 2026-11-29T21:26:36Z, 41 records on claude-opus-5-5; Bash 40, Read 4, Grep 2, SubagentHandback 1; main-checkout calls: 20, each only as the shell's starting folder. It is no gate verdict and takes no gate-log row.

Below the rule, the reviewer's report as handed back (saved by Write with the harness's indent removed; 12976 bytes, sha256 35808fd29c5c3456a7d92d7b7b6d1efa2cfbd23a10a1f668c73aa0b2f75c5224), byte for byte.

---

NARROW READ: 093a5c6d against Amendment 27: held; section 7 within under both readings; findings 4 — cut/shell-migration-milestone-5-pr-a @ 093a5c6da71633c0bc6b969f918a8746b5ccb1b2

I read the branch by git alone. At the start, HEAD was 093a5c6da71633c0bc6b969f918a8746b5ccb1b2 and its parent was f1a32558196209a0e276726501a261fcd5c94cde. `git status --porcelain` printed nothing, and I made no git write. I read main's records in D:/wt/read-1129x at 34fa8d3b499af474684ebbe5cec83cdd24def642, read only. Every code line I cite is a line at 093a5c6d unless I say otherwise. Nothing here is a quotation unless it is marked verbatim. Everything else is paraphrase.

## 1. The commit's shape

`git show --numstat 093a5c6d`:
- frontends/shell/e2e/README.md: 1 added, 1 removed
- frontends/shell/e2e/conditions-baseline.mjs: 6 added, 5 removed
- frontends/shell/e2e/conditions.mjs: 4 added, 4 removed

These are the three named files and nothing else, and none is a product file. The three blobs' sha256 values match the "after" hashes in the worker's log wk2-01.log. All three are LF only.

## 2. Each pair, by byte

Method: node took each Old and New from the filed bytes. The narrow-read pairs came from the f1a32558 narrow read in read-1129x, by its backtick spans. Item 4's pair came from the ruling's fence. Node counted each Old and New in `git show f1a32558:<file>` and `git show HEAD:<file>`. It then applied all eleven pairs to f1a32558's three files and compared the result with HEAD's blobs. All three were byte-identical.

| Pair | File | Same | Old at parent | Old at HEAD | New at HEAD | Line |
|---|---|---|---|---|---|---|
| E-1 (1st) | baseline | same | 1 | 1 (*) | 1 | :161-162 |
| E-1 (2nd) | baseline | same | 1 | 0 | 1 | :171 |
| E-2 | baseline | same | 1 | 0 | 1 | :153 |
| D-1 | conditions | same | 1 | 0 | 1 | :127 |
| D-2 | conditions | same | 1 | 0 | 1 | :5 |
| D-2 | baseline | same | 1 | 0 | 1 | :5 |
| D-3 | baseline | same | 1 | 0 | 1 | :15 |
| D-4 | conditions | same | 1 | 0 | 1 | :17 |
| D-4 | README | same | 1 | 0 | 1 | :929 |
| item 4 | conditions | same | 1 | 0 | 1 | :210 |
| item 4 | baseline | same | 1 | 0 | 1 | :245 (was :244) |

(*) E-1's first Old is the first line of its own New: the pair inserts a line after it. It stands once, as intended.

Same sentence as item 4 (Amendment 27 item 6): no. D-1 to D-4 sit at conditions.mjs:5, :17 and :127, conditions-baseline.mjs:5 and :15, and README:929. Item 4 sits only in each `finally` (conditions.mjs:210, conditions-baseline.mjs:245). The README has no render-trace sentence. Nothing needed to go to the advisor.

## 3. E-1 (Amendment 27 item 4), in conditions-baseline.mjs

- The path is taken at the write. `sessionLogLines()` (:87-91) sets the module's `sessionLogPath` (:89). :159 reads the log, :160 is a VOID when the read gives null, and :162 pins `logPathAtWrite`. All of this comes before `utimesSync` (:164).
- The path is read again after the settle. After the session-ended wait (:167), the settle (:168) and the DOM read (:169), :170 calls `sessionLogLines()` again.
- A different path is a VOID. :171 adds `sessionLogPath !== logPathAtWrite` to the VOID condition. The VOID text is the same as for a missing marker. Verbatim, from `git show`: `no session log of this launch with a canvas-refusal line: ${sessionLogPath ?? `none in ${APP_LOG_DIR}`} (Amendment 26, C-E1-4)`. See finding E-1.
- The path is reachable: it runs whenever the second read picks a different `session-<digits>.log`.
- It counts nothing as 0. The throw at :171 comes before `sourceChangedTerminals` (:172), so no count is taken.
- What names the log file in the app at 093a5c6d:
  - `SessionLog::open` (frontends/shell/src-tauri/src/state.rs:41-56) names the file `session-<unix seconds>.log` from `SystemTime::now()` at the open.
  - The open is called once per process, in `setup` (frontends/shell/src-tauri/src/lib.rs:326-335), and the log is managed at lib.rs:466.
  - The only other `SessionLog::open` call is a test (commands.rs:727).
- In a normal run, one launch writes one file, so a different file cannot appear between the two reads. A different file needs a second process with the same identifier that writes a newer-named file in the inherited `dev.spatialide.shell/logs` folder between :159 and :170. Two examples are a `tauri dev` restart of the Rust app, or another instance started by hand. Neither is ordinary use of a port that runs one app at a time. In such a case the VOID is correct.
- Residual cases the pin cannot see, both outside ordinary use:
  - A second instance started after the launch but before the write is chosen at both reads.
  - Two processes started in the same second share one file name.
  - In both cases the `canvas-refusal` marker is the only remaining guard.

## 4. E-2 (Amendment 27 item 3)

- :153's read now returns `{ found: existsSync(SESSION_STORE), recordNotices: (await read(page)).recordNotices }`, and its predicate is `r.found === true`.
- At the bound, `waitFor` (:66-79) throws a Void whose text holds the JSON of the last reading (:78), so the VOID shows `found` and the record-notice count.
- A found folder's path changes nothing the suite asserts. The wait's return value is discarded. The record-notice check (:156) uses a fresh read (:155), taken after the settle (:154).
- One change in behaviour, outside ordinary use. The wait now also needs `page.evaluate` to succeed. A read failure records `{readFailed}` and drops `found` (:73-75). A page that cannot be read ends VOID either way, because :155 would then fail as a fatal VOID, so no outcome changes.
- See finding D-2 on "the strip's reading".

## 5. C-E-K as corrected (Amendment 27 item 5)

- The trace write's try/finally opens after `attachConsole`: conditions.mjs:203-222 and conditions-baseline.mjs:238-257.
- These ends come before the handle exists, and the corrected text names each one:
  - the fixture is missing: conditions.mjs:190-193, conditions-baseline.mjs:224-227;
  - an app is already listening: conditions.mjs:198-202, conditions-baseline.mjs:233-237;
  - `attachOrLaunch` rejects, with no catch: conditions.mjs:197, conditions-baseline.mjs:232;
  - `attachConsole` throws, outside the try: conditions.mjs:203, conditions-baseline.mjs:238.
- Every end inside `run` passes through the `finally`: pass, fail, Void or fatal. `run` calls no `process.exit`.
- The suites match the corrected reading, and the item 4 comment (conditions.mjs:210, conditions-baseline.mjs:245) says the same thing. One gap remains: finding D-3.

## 6. Nothing else changed

This is proven by byte-identity after the eleven pairs (section 2): no line changed outside them. Two pairs touch code:
- E-1's second pair adds one VOID condition (Amendment 27 item 4).
- E-2 changes what the wait reads, not what is asserted.

Every other pair is comment or README words. No other check, step or wait changed in what it asserts.

## 7. §7's count

Command run: `git -C D:/wt/m5a diff --numstat 6bc401267d2ea4532215397b79264869b4c83570...HEAD -- frontends/shell ':(exclude)frontends/shell/MANUAL-WALKTHROUGH.md' ':(exclude)frontends/shell/e2e/README.md'`. I summed it with awk.

| Count | Added | Added plus removed | Ceiling | Ruling item 6 figure |
|---|---|---|---|---|
| conditions.mjs | 230 | 230 | 480 | — |
| conditions-baseline.mjs | 265 | 265 | none of its own (class 8 against 0, Amendment 12 item 7) | — |
| A-E (only these two e2e files) | 495 | 495 | 620 | 494 |
| PR A (24 files, 130 removed) | 2,446 | 2,576 | 3,094 | 2,575 |

- Both groups are within §7 under both readings.
- The +1 against the ruling's figures is E-1's inserted line (:162).
- The ruling's 2,575 is the added-plus-removed reading.
- The worker's 2,446 and 2,576 agree with mine.

Against Amendment 26's predictions:
- This commit alone: conditions.mjs 4 added (8 in all), conditions-baseline.mjs 6 added (11 in all). README (1/1) is outside the count.
- Cumulative from d6c2daf6 (`git diff --numstat d6c2daf6 HEAD`): conditions.mjs 31 added (50 in all), against about 15 to 20; conditions-baseline.mjs 53 added (74 in all), against about 30 to 40.
- These remain the record of ruling item 6 and Amendment 27 item 8, not class 8 against §7's own lines.

The base:
- 6bc40126 is an ancestor of HEAD (`merge-base --is-ancestor` rc 0).
- It is not on main (rc 1 against 34fa8d3b).
- The merge-base of HEAD and main is 0bcf543452af79df6251cc7d86ab9f2cf644fcc2, which is an ancestor of 6bc40126.
- `git log --merges 6bc40126..HEAD` is empty across 21 commits, so the branch has taken nothing from main since the base, and the count carries no drift from main. The two-dot and three-dot numstats of the two suites agree.

## 8. The light checks

From D:/wt/m5a/frontends/shell, with the tree equal to HEAD:
- `node --check e2e/conditions.mjs`: rc=0
- `node --check e2e/conditions-baseline.mjs`: rc=0

Nothing else ran. I read the worker's logs: wk2-01 holds the once-counts and hashes, wk2-02 shows 623 node tests passing, wk2-03 shows verify-test-claims passing, and wk2-04 holds the verify output. They agree with the report's paraphrase.

## Findings

Correctness: none.

### Evidence (does not block: it bears on reading a VOID, not on a false pass)

**E-1. The new VOID's text names the wrong cause.** Its correction changes code (one string).
- When the path changes at :171, the message still reports no session log with a canvas-refusal line. It names only the second path, and the file read at the write is printed nowhere (:256 prints the last path read). A tester cannot tell a path change from a missing marker.
- This is unreachable in ordinary use (section 3). Not the human's wording.
- Old (verbatim, occurs once, :171): `no session log of this launch with a canvas-refusal line: ${sessionLogPath`
- New: `no session log of this launch with a canvas-refusal line, or not the file read at the write (${logPathAtWrite}): ${sessionLogPath`
- Clause check: `logPathAtWrite` is in scope (:162, same function). It is never null there, because :160 throws when the first read gives null, and `sessionLogLines` sets a path whenever it returns lines (:89-90).

### Documentation (must be fixed before the merge)

**D-1. The header and README do not name E-1's VOID.** No code change. These are the worker's words, not the human's (README:927 marks the paragraph as the build worker's).
- Header. Old (verbatim, occurs once, conditions-baseline.mjs:17): `the run is VOID with no such log file or no `canvas-refusal` line in it, never a count of 0 (Amendment 26, C-E1-4);`
  New: `the run is VOID with no such log file, with a different file after the settle than at the write, or no `canvas-refusal` line in it, never a count of 0 (Amendment 26, C-E1-4; Amendment 27, item 4);`
- README. Old (verbatim, occurs once, README:931): `The run is VOID when no session log of this launch holds its own canvas-refusal line.`
  New: `The run is VOID when no session log of this launch holds its own canvas-refusal line, or when the log read after the settle is not the file read at the write.`
- Clause check: :159, :162, :170-171.

**D-2. A ruled clause reads wider than the pair.** Ruled text, so I propose no words.
- The ruling's item 2 (E-2), carried by Amendment 27 item 3, says the folder wait's VOID carries the strip's reading together with the count of record notices.
- The ruled pair carries only `recordNotices` and `found`, not the rest of `read(page)`: the top, S-3, S-5 and the rows.
- Either the clause is read as meaning only that count, or a code change (spreading the whole reading) would make it true. This is the advisor's to say.

**D-3. The corrected C-E-K, and the item 4 comment, still cover one end they do not hold for.** Ruled text, so I propose no words.
- A run that reached its console handle but is stopped from outside writes no trace: Ctrl+C, taskkill, or the tester's runner timing out. Neither suite has a signal handler, so the `finally` does not run.
- A tester can reach this in ordinary use. My earlier read listed it, and the correction does not name it.

### Placement note (no finding)

Ruling item 1 limits this commit to E-1, E-2, D-1 to D-4 and the item 4 pair. The words in E-1 and D-1 above would therefore be a further commit. Where they go is for the custodian and the advisor. None of them changes what a row asserts.

Files:
- D:/wt/m5a/frontends/shell/e2e/conditions-baseline.mjs
- D:/wt/m5a/frontends/shell/e2e/conditions.mjs
- D:/wt/m5a/frontends/shell/e2e/README.md
- D:/wt/m5a/frontends/shell/src-tauri/src/state.rs
- D:/wt/m5a/frontends/shell/src-tauri/src/lib.rs
- D:/wt/read-1129x/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md
- D:/wt/read-1129x/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-19-milestone-5s-pr-a-one-worker-commit-before-the-rows-c-e-k-corrected-d-6-a-record.md
- D:/wt/read-1129x/state/consults/gates/2026-11-29-shell-migration-milestone-5-pr-a-test-commit-f1a32558-reviewer-narrow-read.md
