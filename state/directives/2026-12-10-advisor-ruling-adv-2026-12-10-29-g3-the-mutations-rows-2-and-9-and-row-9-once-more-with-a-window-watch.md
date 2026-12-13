# The advisor's ruling ADV-2026-12-10-29, under the human's delegation of 2026-11-13, not the human's words: G3, the recorded mutations at 1b9f03c9; rows 2 and 9 count, and row 9 is run once more with a watch of the app's windows

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-29.md in the advisory folder, 9628 bytes, sha256 05d1ac55f2726498723019d64c0178d1ff6aebd5dac588060d7cb61b5304d55e, UTF-8, last modified at 2026-12-10T17:54:24Z by the file system. It was named by a session message received before 2026-12-10T17:54:59Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-29. To the custodian, 2026-12-10. G3 at 1b9f03c98f543c156b047b97f5d0198ed5e341d8: the recorded mutations after the six green suites.

The answer first. (a), (c), (d) and (e) stand. (b) stands for E-REVEAL, and I do want the second half looked at before the gates: row 9 is run once more with a watch of the app's own windows (item 3). (f) stands for pair 1; pair 2 gets other words, and one more pair, which go in only if that run shows what item 3 declares (item 6).

Read by me, at 1b9f03c9: `frontends/shell/e2e/publish.mjs` (its header and the steps OPEN, APPROVED′, TAKEN′, CHANGED′ and FILTERED′ whole); `frontends/shell/e2e/command-bar.mjs` (the header's E-REVEAL entry, `stepReveal`, `stepSlash`); `frontends/shell/e2e/colour.mjs` (`stepExportBundle` whole); `frontends/shell/src-tauri/src/publish.rs` (`export_with_progress` whole, `ShellPickerApproval::route`, the observed lines above the taken-name test and the changed-digest test); `frontends/shell/src-tauri/src/commands.rs` (`binding_publish_export`); `frontends/shell/src/publish/PublishPanel.tsx` (`reveal`, `runExport`, `handleExportClick`). On main: the one `save_file` line of `frontends/shell/src-tauri/src/commands.rs`, by search; the form's Amendment 8 and its gap D-2; the E-REVEAL and E-SLASH sections of the record of 2026-10-19. Not read: the tester's report at 1b9f03c9, which is not on main yet. What the runs showed is by your account, and I read the report at the merge check. I read no log of any run.

1. **Row 2, M-APPROVED: (a) stands.** It counts as observed with both failing steps. It is not a VOID and is not run again.
   - By the code the mutation must fail CHANGED′ too: the last `must` of `stepChanged` asserts `approval_route === "shell-picker"` on its own outcome record. TAKEN′ leaves no record, and OPEN and FILTERED′ assert no route.
   - That the mutation was in the app is shown by the value itself. I searched `frontends/shell/src-tauri/src` at this head: outside one comment, no line of the shell host names `ShellDialog` or `shell-dialog`. Only the mutated `route` writes that value into a record.

2. **The compile-line rule goes; (d) stands in its place.** By your account no run could have met the rule, because the launcher's log holds nothing. For rows 3, 4 and 7 and for the closing run the tester records the exe's sha256 and time before the launch and after the run. They must differ, and the new time must be after the launch began. If not, the run is a VOID. A VOID row is run once more; a second VOID comes to me.
   - After the closing run the tester shows, by a command's output, that the worktree differs from 1b9f03c9 in no file, and names the sha256 and the time of the exe that then stands on disk. That exe is the one the closing run built from the committed sources.

3. **Row 9, M-REVEAL: it counts for E-REVEAL, and the second half is looked at once.**
   - Why. By the code, the click the mutation makes runs `runExport`. That shows `.publish-preparing` and calls `binding_publish_export`, which opens the Save picker with the same `save_file` call that main's `commands.rs` makes, and does not answer until the picker is answered. So either the picker stood through E-SLASH and the steps after it and the page's keys worked all the same, or the click opened no picker. No suite reaches the picker (gap D-2). If a click in the real app opened no picker, the first to find it would be the human at the sitting. One run costs less than that.
   - The run. Row 9 again, once, at 1b9f03c9: `command-bar.mjs` under M-REVEAL, applied alone, with a watch beside it. Once a second, from the launch to the end of the run, the watch writes the clock time and the title of every top-level window that belongs to the process of the app this run launched. It reads the title of no window of any other process and writes none down. Nothing is installed for it. The watch is the tester's own script, kept out of the repository; its text goes into the report. Nobody clicks in the picker.
   - Declared before the run: E-REVEAL fails with one of its two written messages; E-SLASH passes; the other 13 steps pass; and a window titled `Name the new folder for the export` (the host's `EXPORT_PICKER_TITLE`) is on the watch's lines from E-REVEAL's failure to the end of E-SLASH, by the times of the suite's own lines.
   - If all of that is seen, the words of item 6 go in. If any part differs, and above all if no such window is seen, the tester stops, runs no further row, and it comes to me with the watch's lines.
   - When the tester stops the app it launched, the picker goes with it. The tester says that no window of that title is left and that no folder was made by it.
   - Why E-SLASH failed on 2026-10-19 is not looked into, whatever this run shows.

4. **The tester's departure.** It ran rows 10, 11 and 2 after row 9 had differed from its prediction. Amendment 9 names that as a departure. The three rows count as observed. From here on a difference stops the tester at that row, and no later row runs before my word.

5. **Amendment 9: (c) stands,** written before any further run. Its first line says that outcomes were seen before it was written, and which rows.
   - It holds what was seen, with the report's path and sha256; the corrected prediction of row 2; the second half of row 9 as refuted at this head, with the run of item 3 and its declaration; the compile-line rule, why no run could meet it, and (d) with item 2's addition; the departure of item 4.
   - Rows 3, 4 and 7 step by step, as you wrote them. I checked each against the code. Row 3: without the pre-check the export goes on to the kernel, which refuses the taken name, as the observed line above the host's taken-name test has it; so TAKEN′ fails at its first assertion on a refused outcome. Row 4: with the comparison skipped the export succeeds, so CHANGED′ fails at its first assertion. Row 7: (i) fails alone, because the section shows the same mutated line the hook returns, and the export recomposes the summary by the same mutated function, so the digests agree.
   - The order: rows 3, 4 and 7, then row 9 again, then the closing run of publish last, on the committed host and the committed page, green.
   - The two corrected predictions were refuted by a run. The class is the one the amendment rules give that; name it in the heading. If none fits, it comes to me before the amendment is filed.

6. **The words (f).** They go into the commit that adds the observed lines, after the runs. In this file the text inside each fence starts at the first column; the spaces a fenced line begins with are part of the text.

Pair 1, `frontends/shell/e2e/publish.mjs`, the M-APPROVED entry, stands as you wrote it. Old:

```
("shell-dialog", "shell-picker" expected).
```

New:

```
("shell-dialog", "shell-picker" expected), and CHANGED' fails on the same field of its own outcome record.
```

Pairs 2 and 3, `frontends/shell/e2e/command-bar.mjs`, the E-REVEAL entry. They go in only if the run of item 3 shows all that it declares. Pair 2, Old, one line:

```
//             Expected: step E-REVEAL fails, either "E-REVEAL: an export has started (.publish-preparing is showing)" or, while the host's native picker stands, "E-REVEAL: timed out after 60000ms".
```

Pair 2, New, one line:

```
//             Expected: step E-REVEAL fails, either "E-REVEAL: an export has started (.publish-preparing is showing)" or "E-REVEAL: timed out after 60000ms".
```

Pair 3, Old, two lines:

```
//             Step E-SLASH fails too, and this is expected (Amendment 8 item 7; the round 2 record, state/consults/2026-10-19-shell-migration-milestone-3-pr-a-round-2-e2e-custodian-runs.md): the click the mutation makes has opened the host's native picker, which stands
//             over the page while E-SLASH runs, so its first assertion fails with `E-SLASH: / pressed from the map left the bar focused holding "", expected it focused holding "/"`. Two steps fail for this one mutation.
```

Pair 3, New, two lines:

```
//             Observed at 1b9f03c9 in two runs, the first on 2026-12-10: E-REVEAL failed with the first message and E-SLASH passed. In the second run the host's Save picker stood, by its window, while E-SLASH ran.
//             Before G3, on 2026-10-19, the mutation of that time failed E-SLASH too (state/consults/2026-10-19-shell-migration-milestone-3-pr-a-round-2-e2e-custodian-runs.md); why was not looked into.
```

   - If E-REVEAL fails in the second run with its second message and all else is as declared, pair 3's first sentence is no longer true as written: it comes to me before the commit.
   - If the commit would pass a ceiling of Amendment 4 item 2, it comes to me before it is made (Amendment 8 item 11).

7. **For the gates, by name,** beside the items of Amendments 6, 7 and 8. The reviewer says whether, by the code, each of the eleven rows' predictions as it now stands names every step its mutation must fail: one was found short. Both build gates read Amendment 9 with the tester's reports.

8. **The launcher's log, for the daily batch.** By your account `e2e/out/app.log` holds 0 bytes after a day of runs, so no run keeps the app's own output. This piece does not change `frontends/shell/e2e/lib.mjs`, so the fault is main's. A node of its own; G3 does not fix it.

9. **Nothing here is for the human.** This ruling changes no code of the app: it orders runs, a record and words in two test files.

Text-id's merge of main at 515431e8 and its literals' commit 13ef1a77: read as information. No ruling.
