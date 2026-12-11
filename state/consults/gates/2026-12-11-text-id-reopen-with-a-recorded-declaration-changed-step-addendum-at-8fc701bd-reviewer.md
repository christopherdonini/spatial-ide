# PR 369: the reviewer's addendum on the changed step TEXTID-C1 at 8fc701bd: PASS with notes; the tree is the head's; one Documentation finding for the closing amendment

*Filed by the custodian. The report of the reviewer (Opus) on the changed step TEXTID-C1 at 8fc701bd, with both parts of the tester's report, under ADV-2026-12-10-32 item 11 and ADV-2026-12-10-40 item 5; no run and no mutation; by the facts script its first call was at 2026-12-10T23:04:20.647Z and its last at 2026-12-10T23:11:10.223Z, on claude-opus-5-5 alone, its calls Bash 78, SubagentHandback 1; the 39 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T23:12:21Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18916 bytes, sha256 20f4209f1a8cc4bb05711afd80bc2f0d5590e7b7956ca12c5602d0af02f3a14e). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1062, PASS WITH NOTES. Its finding 1 is taken into the form's Amendment 16 in its own words.*

---

VERDICT: PASS WITH NOTES: the reviewer's addendum on the changed step TEXTID-C1, PR 369, at 8fc701bda6c60594a32f3ae8de563b89635d6185; tree is H's: yes; asserts all of F's step: yes; E-R1 and M-RD8 bear out §4 and §5: yes; findings: 1, of which before the merge: 1. Reviewed: cut/text-id-reopen-with-a-recorded-declaration @ 8fc701bda6c60594a32f3ae8de563b89635d6185

There are no Correctness findings and no Evidence findings. There is one Documentation finding, about the words of the closing amendment.

## 1. The tree is H's (ADV-2026-12-10-40 item 5)

**The checkout**
- At the start, HEAD in D:/wt/c1rd was 8fc701bda6c60594a32f3ae8de563b89635d6185.
- `git ls-remote origin refs/heads/cut/text-id-reopen-with-a-recorded-declaration` printed the same id.
- `status --porcelain` printed nothing.
- At the end, HEAD and the porcelain were the same.

**The two files, worktree against `git show H:<path>`**
- `frontends/shell/src/admission/AdmissionPanel.tsx`: d4aad4c0b428e02b2516c7d0294b029ea3a3591eb3bcacbf729ebe916c80e9a0 on both sides. The blob is 3caaaeeb on both sides, and core.autocrlf is false.
- `frontends/shell/e2e/admission-remediation.mjs`: 5e431e44487d52dd0224578439069cfb8e4aad58f6b11b21fb9107115b7de494 on both sides.
- Both testers saved the panel before mutating it: `er1-1210/er/er-06-AdmissionPanel.orig.tsx` and `mrd8-1210/er/er-02-AdmissionPanel.orig.bin`. Both have sha256 d4aad4c0…, H's blob. The mutation scripts only apply when the file equals HEAD's blob.

**The exe both runs used**
- File: `D:/wt/c1rd/target/debug/spatial-ide-shell.exe`.
- sha256 fd730e9b5b4968a3a7e2d252da5a4d9120463f0734a3a9027378798274e7f78e, 91893248 bytes.
- Modification time 2026-12-10 23:25:10.766481100 +0100, which is 22:25:10Z.

**What the files show**
- `er-01-before.txt`, at 22:06:54Z: HEAD was H and the porcelain was empty.
- `warm-t0.txt`: the warm-up started at 22:20:23Z.
- `er-04-warm.log` shows the warm-up compiled:
  - it compiled spatial-skp, spatial-ide-shell, spatial-engine and spatial-kernel from D:\wt\c1rd;
  - it printed Finished in 4m 13s, then Running the exe.
- `warm-answer.txt`, at 22:25:24Z: the exe's time was 22:25:10Z and the port answered 200.
- The same sha256, size and time are recorded three more times:
  - in the custodian's `mrd8-1210-ref.txt` at 22:46:33Z;
  - in part 2's `er-03-recheck.txt` at 22:48:45Z (SHA-SAME, SIZETIME-SAME);
  - in `er-09-after.txt` at 22:50:48Z.
- I re-read them now with sha256sum and ls, and they are unchanged.
- So the exe was built by the warm-up from this worktree between 22:20:23Z and 22:25:10Z. It was not rebuilt after that, through the end of part 2.
- Part 2's checkout was H with an empty porcelain at 22:48:23Z (`er-01-before.txt`), at 22:48:45Z and at 22:50:48Z.

**What the files cannot show**
- No file records HEAD or the porcelain between 22:06:54Z and the build. The two production builds and the warm-up start fall inside that gap. Only the tester's report states H and an empty porcelain at the warm-up's start.
- A porcelain check shows neither ignored inputs nor a change that was later reverted.
- The exe carries no commit id. The link to H is by the time window.
- The 8-second mutation in part 1 (22:42:01Z) came after the exe's time, and the time never moved, so the mutation is not in the exe.
- Under `tauri dev`, the panel's TypeScript is served by vite from the worktree at each launch. It is not taken from the exe, so the exe's history bears only on the Rust side. The panel that each run served is shown by these:
  - the porcelain checks around each run;
  - the saved originals equal to H's blob, at 22:42:01Z (just after E-R1) and at 22:48:56Z (just before M-RD8);
  - E-R1's PASS note, equal byte for byte to H's return string (item 3).

## 2. The step as corrected, against the step of F

I diffed `stepTextidC1` at F (saved as `g-01-step-at-F.mjs`) against H. Every assertion at F has an assertion at H that carries it. Where H differs, it is stricter.

**Step (1)**
- `openPath` must return kind `refused`, code `engine.identity_unusable` (fails with "(1): expected {kind:"refused"…"). Unchanged.
- `choose("(1)")` is unchanged; its body at H equals F's. Text-id's `waitForClose` change is in `stepTextid`'s own `choose`, not this one. Its three checks:
  - the choice is offered and enabled within 10 s;
  - the label equals ROW_POSITION_LABEL;
  - the summary carries SET_ASIDE_CHOICE_LINE within 120 s.
- The save must answer `asked` within 60 s. Unchanged.

**Step (2)**
- Exactly one `"identity": null` line, with the same edit, copy and write. Unchanged.

**Step (3)**
- `openAnotherAndWaitForClose(…"(3)")` is unchanged. It is called without `replaced`, which takes the default branch:
  - the predicate `!known.includes(row.request)` is F's;
  - the fail message's inserted fragment is empty;
  - the checks are the same: the Console expands within 10 s, `openPath` admits, and a new `close_dataset` at ok appears within 30 s.
- The control's answer must be `engine.identity_unusable` within 120 s. Unchanged.
- `identity_source` must be `"file:id"`, with the same condition and fail line. At H it is read from the panel's own block, after a wait of up to 10 s for that block's code (`shownRefusal`). If no block shows, the step fails with a new named line.
- `choose("(3)")`: unchanged.

**Step (4)**
- The open and its checks are unchanged: the Console expands and `openPath` admits.
- The close: at F, any new `close_dataset` at ok. At H, the `close_dataset` at ok whose request equals the request of the control's `describe` row.
  - The control's open stays in the window until this open replaces it, so its close cannot already be on the page.
  - So H's predicate accepts only rows that F's would also accept.
  - The fail line gains "that names the replaced open".
- `rmSync(first)`: unchanged.

**Step (5)**
- The answer must be neither `question` nor `skp.project_open_elsewhere`, then must equal `engine.identity_unusable`. Unchanged.
- `column` must be `id`, `identity_source` must be `mapped:id`, and the owner line must be R-ENG. The conditions and fail lines are unchanged; the reads are under the panel, after the wait.
- `offered()` must be null, with the same document-wide read and line.
  - At H, `RowPositionChoice` is rendered only by `AdmissionPanel`, by grep over `frontends/shell/src`.
  - So this read is in effect a read under the panel.

**Return string**
- Only D1's words differ ("the same folder" became "a copy of the saved folder"). It asserts nothing.

**What H asserts that F did not**
- (a) At (3) and (5), the refusal block read is the panel's own, and it must show within 10 s.
  - F's `readRefusal` built `fields` from every `.admission-refusal-fields dt` on the page. The Console's refused rows render the same classes, and later blocks override earlier keys.
  - So at F, a Console row could have supplied `identity_source`. At H it cannot.
- (b) At (4), a new named assertion. Within 10 s the Console must show the first `open_project` at ok whose request's `folder` equals the first folder, followed by a `describe` at ok. Its fail line is "the Console showed no describe row at ok for the control's open within 10s".
- (c) At (4), the close waited for is that specific open's close.

**No loosening.** A `JSON.parse` that throws inside (b) would fail the step without a name, never pass it. It parses only rows that are `open_project` at ok. Their text is `JSON.stringify(request, null, 2)`, which is shown whole up to 80 000 bytes (`MAX_ENTRY_RENDER_BYTES` in `console/recorder.ts`). That limit is far above a request that holds one folder path.

## 3. E-R1 at H (part 1)

**The log:** `er1-1210/er/er-05-admission-ER1.log`, last written at 22:41:24Z.
- It holds 14 `[<id>] PASS (` lines, and 0 lines with FAIL or SKIPPED.
- The Summary table repeats them, with 14 PASS rows.
- The steps run in the order of `main`'s list in the step file: ASSERT' through OVERBOUND', with TEXTID-C1 eighth, after TEXTID' and before DUPKEY'.

**The report's quote against the log**
- Line 17 of the log equals the report's quoted TEXTID-C1 line byte for byte. `cmp` gives no difference, and both have sha256 fcbccc893f95828bb5be7ce7cdcdf43bbd41ca577e3e676bab48bdbda27cbde5.
- With its `[TEXTID-C1] PASS (2112ms): ` prefix removed, the note equals the template literal of H's `return` in `stepTextidC1`, which has no interpolation. So the line came from H's step file, not F's: F's return says "the same folder".

**§4's row for E-R1, against the step's code**
- P2, opened through Open project: the hook `e2eOpenProjectFolder` runs `handleProjectPick`, the button's own handler, with the folder in the picker's place (`AdmissionPanel.tsx`, the reopen's DEV hooks).
- Refused, with `identity_source` `mapped:id`, R-ENG, and no S-1: these are the (5) checks.
- The control: TEXTID' (d) is green in the same run, with "the reopen refused with the choice's button present". TEXTID-C1 (3) is also green, with `file:id` and the choice offered.
- §5's prediction "no S-1 at P2 and S-1 at E-1 (d)" is borne out.

## 4. M-RD8 at H (part 2)

**The mutation**
- `mrd8-1210/er/er-04-mutation.diff` changes one line in `rowPositionOffer`. The check `fieldValue(state.refusal, "identity_source") !== "file:id"` becomes `false && …`, which removes it.
- This is M-RD5's mutation, "the `identity_source` check removed" in §4's S-R1 row. It is the mutation the step's comment, §4's E-R1 row and Amendment 15 item 5 name.
- The diff is byte-identical to part 1's `er-06-mutation.diff` (sha256 72a96778…6486).

**The failing line**
- Line 17 of `er-05-admission-MRD8.log` reads, verbatim (byte-copied from the log, with the `[TEXTID-C1] FAIL (2059ms): ` prefix cut off): `TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of `id``
- It equals byte for byte the string thrown at the `offered()` check in H's step. Both sha256 are 27442ff41b3bb1559d74d083fd4be3646feec03890fc15e4a615fe4d779d62fb (`g-02`, `g-03`).
- That string is thrown in one place only.
- It contains the step comment's declared span, "the choice to open by row position was offered".
- The Summary row, line 35, repeats it.
- The other 13 steps are PASS, before and after TEXTID-C1.

**Did (1) to (4) pass? By the code at H, yes.**
- `stepTextidC1` is one async function made of sequential awaits. Each check is an `if (…) throw`.
- Its only `try` is a `try/finally`, and the `finally` only removes the two folders, so it catches nothing.
- `runStep` records the first error that leaves the function.
- A timeout of the runStep's 600 s bound would have printed "TEXTID-C1: timed out after 600000ms", not this line. The step took 2059 ms.
- The `offered()` check is the last statement before `return`. A failure carrying this line is printed only if all of these completed without a throw:
  - (1): the refusal, choose, and save;
  - (2): the single `"identity": null` line, the copy and the write;
  - (3): the open and close, the control's code, `file:id`, and choose;
  - (4): the describe row, the open and the named close, and the removal;
  - (5): the answer, the panel's block, `column` `id`, `mapped:id`, and R-ENG.
- The tester's caveat, that the suite prints no line per sub-step, is answered by this order.

**The revert**
- `er-09-after.txt`, at 22:50:48Z: HEAD is H, 0 porcelain lines, and the exe is unchanged.
- Now, AdmissionPanel.tsx has H's sha256 (item 1).
- The revert's own "matches HEAD: true" output is in the report only, not in a file.

## 5. The departure in part 1

Part 1's mutation was applied for about 8 seconds, then reverted, with no launch. By the files, it cannot bear on either run.

**It came after E-R1 was complete.**
- The E-R1 log was last written at 22:41:24.24Z, with all 14 PASS lines in it.
- The mutation's original was saved at 22:42:01.20Z and its diff at 22:42:01.31Z, 37 s later.
- That saved original equals H's blob, so the panel was H's when E-R1 ended.

**It cannot reach part 2.**
- The exe's time stayed at 22:25:10Z, so nothing was rebuilt with the mutation.
- At 22:48:23Z and 22:48:45Z there was no `spatial-ide-shell.exe` and nothing listening on 5180 or 9223. The log says "This run launched the app", so part 2 did not attach to an older app.
- The panel was H's again before part 2's apply. The apply checks the file against HEAD, and the saved `.orig.bin` equals H's blob.
- Part 2's vite started after 22:48:53Z, by the report's process list, and serves the source per request.

**What the files cannot show**
- The listener count at 22:42Z is in the report only.
- No file shows whether E-R1's leftover app and vite were already stopped at 22:42:01Z.
- Even if they were still up, nothing read from them afterwards, and E-R1's log was already final.

## 6. §4 and §5 at H

Yes. For TEXTID-C1, E-R1 is 14 of 14 green with the step's (5) assertions met, and the control is shown at TEXTID' (d) and at (3). Under M-RD8 the step fails at its (5) with the declared line, after (1) to (4) by the step's own order, and the other 13 steps pass. That is §4's row, §5's predictions and Amendment 15 item 5.

## Findings

**1. Documentation. Must-fix before the merge, words only, not the human's wording.**
- **Place:** PR 369's closing amendment, in the clause that says whether the suite's launch rebuilt the exe (ADV-2026-12-10-40 item 4). The basis the tester gave is in the filed part-2 report, under "M-RD8".
- **What goes wrong:**
  - The part-2 report gives two grounds for "reused": the suite log has no cargo Compiling or Finished line, and the exe's sha256, size and time are unchanged.
  - The first ground carries no information. `attachOrLaunch` in `frontends/shell/e2e/lib.mjs` sends the launched `tauri dev` output to `e2e/out/app.log`, never to the suite log.
  - That `app.log` is 0 bytes and still dated 2026-12-01, so neither run's app output was kept at all.
  - The conclusion stands on the second ground alone.
- **For which input:** any record that repeats the first ground as evidence.
- **The fix:** a filed report is not edited. If the closing amendment states the reuse, it uses these words:
  - New: `The suite's launch did not rebuild the exe: its sha256 fd730e9b…7f78e, size and time were the same at 22:46:33Z, 22:48:45Z and 22:50:48Z (the custodian's ref file, er-03-recheck.txt, er-09-after.txt). The suite log holds no app output, which the launch writes to e2e/out/app.log.`
  - There is no Old: the amendment is not yet written. This is not the human's wording, so it goes in with no re-gate and the PR body lists it.

**Observations, not findings, outside this piece's diff**
- `e2e/out/app.log` stayed empty through two launches that `lib.mjs` points at it.
- Both testers also found the store the suite named "(kept)" missing from tmp.
- Neither bears on the claims above.

## Commands that matter to a claim
- `git -C D:/wt/c1rd rev-parse HEAD`, `ls-remote origin refs/heads/cut/…`, `status --porcelain`: at the start 8fc701bd…, 8fc701bd…, empty. At the end 8fc701bd…, 0 lines.
- `sha256sum` of the two files against `git -C D:/wt/c1rd show 8fc701bd…:<path> | sha256sum`: equal, d4aad4c0… and 5e431e44…. `git -C … rev-parse H:<panel>` and `hash-object` both gave 3caaaeeb…. `git -C … config core.autocrlf` gave false.
- `sha256sum` of the two saved originals: both d4aad4c0….
- `git -C D:/wt/c1rd show f7770e1a…:frontends/shell/e2e/admission-remediation.mjs`, saved as `g-01-step-at-F.mjs`; `sed` of `stepTextidC1` at F and at H.
- `ls --time-style=full-iso` and `sha256sum` of the exe: fd730e9b…, 91893248, 23:25:10.766481100 +0100. The same for `e2e/out`: app.log 0 bytes, 2026-12-01.
- `cmp` of the M-RD8 log's line 17, prefix cut, against the code's thrown string at H (`g-02`, `g-03`): equal, 27442ff4….
- `cmp` of the report's quote against the E-R1 log's line 17 (`g-04`, `g-05`): equal, fcbccc89…. `cmp` of the PASS note against H's return template (`g-06`, `g-07`): equal, with 0 `${` in it.
- `grep -c` on the E-R1 log: 14 PASS, 0 FAIL or SKIPPED. On the M-RD8 log: 13 PASS, 1 FAIL, 0 SKIPPED.
- `cmp` of the two mutation diffs: equal, 72a96778….
- `ls --time-style=full-iso` of part 1's er-05 and er-06 files: the log at 22:41:24.24Z, the orig at 22:42:01.20Z, the diff at 22:42:01.31Z.
- `grep` in `frontends/shell/src` for `admission-row-position-choose`, `<RowPositionChoice`, `<RefusalBlock`, `admission-panel`, `renderSkpRequest`, `MAX_ENTRY_RENDER_BYTES` and `e2eOpenProjectFolder`.

## Disk
- Start: C: 47013 MB free, D: 35985 MB free.
- End: C: 47009 MB free, D: 35985 MB free.

## Files read
- **Ref folder:** `SIZES.txt` (whole; each file's sha256 matched it), `adv-32.md`, `adv-40.md`, `step-f7770e1a-to-head.patch`, `narrow-read-reviewer.md`, `tester-part1-e-r1.md` and `tester-part2-m-rd8.md`, all whole.
- **`form.md`:** headings by grep; §4 and §5 whole; Amendments 9 to 15 whole.
- **`er1-1210/er`:**
  - whole: `er-04-warm.log`, `er-05-admission-ER1.log`, `er-05-out-tauri.e2e.conf.json`, `er-06-mutate.mjs`, the t0 files, `warm-answer.txt`, and `m-03`, `m-04` and `m-05-hold.txt`;
  - `er-01-before.txt`: its section headers, its first 20 lines and its tail;
  - `er-02-build-viewer.log` whole; `er-03-build-shell.log`, its tail;
  - `er-06-mutation.diff` and the orig, by sha256 and cmp.
- **`mrd8-1210/er`:**
  - whole: `er-02-mutate.mjs`, `er-03-recheck.txt`, `er-09-after.txt` and `m-05-hold.txt`;
  - `er-05-admission-MRD8.log`, by its step and summary lines;
  - `er-01-before.txt`, its head;
  - the diff and orig by sha256 and cmp; `er-07-out-tauri.e2e.conf.json` by sha256.
- `mrd8-1210-ref.txt`, whole.
- **The checkout, at H:**
  - `admission-remediation.mjs`: `withTimeout` through `openAnotherAndWaitForClose`, `stepTextidC1` whole, `runStep` and the run list, and the refusal selectors by grep;
  - `AdmissionPanel.tsx`: `rowPositionOffer`, the panel's JSX and the reopen's DEV hooks;
  - `RefusalBlock.tsx`, its render;
  - `e2e/lib.mjs`: `OUT_DIR` and `attachOrLaunch`'s spawn;
  - `console/render.ts`, `console/recorder.ts`, `console/ConsolePanel.tsx` and `e2e-test-surface.ts`, by grep.

**Not read:**
- the session logs and the render traces;
- the rest of the before files (fixture and session-log listings);
- `er-06-leftover-candidates.txt` and `er-06-stopped.txt`;
- the fix and fx lists;
- the form outside §4, §5 and Amendments 9 to 15;
- the e2e README.

## Departures from this brief
- I used read-only tools beyond the brief's list: `cmp`, `cut`, `wc`, `head`, `tail`, `cat -A` and `ls --time-style`.
- I ran some of the non-git reads with the checkout as the working folder.
- I wrote `g-01` to `g-07` in my data folder. I wrote nothing in TMP.
- The logs carry the user name. I did not reproduce it.

REPORT PATH: state/consults/gates/2026-12-11-text-id-reopen-with-a-recorded-declaration-changed-step-addendum-at-8fc701bd-reviewer.md

No call was refused.
