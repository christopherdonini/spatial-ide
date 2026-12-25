V0.2 TWIN 3, THE APP'S RUNS at 79730ba29: ground, A1 3008 of 3008 in view, A2 537 of 3008 in view; head, A2 refused yes, the message as the form has it yes, columns listed file_row_number, declared again refused yes, A1 3008 of 3008 in view; admission green, regression green, selection green; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), per the system prompt. No model override, no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: the product's own `openPath` hook and `attachOrLaunch` of e2e/lib.mjs, plus the real form's radio and submit button. Nothing went around the product.
- Result claims: every claim below points to a file in D:/wt-data/twin3-r5-1224/t. Pictures are named.
- Operator lines: each says what was measured at 79730ba29 and at the base put over the three product files.
- Assertions reached: the driver asserts nothing. I read its lines against the predictions. The three suites reached their own summaries. No suite is claimed to reach this refusal.

## R5, the ground (base b4ce48ea over the three product files)
- Product files put back to base (from the diff, under engine/src, kernel/src or protocol/skp/src): engine/src/dataset.rs, engine/src/error.rs, engine/src/identity.rs. The status showed those three alone (t-03-ground-put.log).
- Shell's own files: base and head are the same. The diff touches only `frontends/shell/src/skp/__tests__/fixtures.test.ts` (a test file) in the shell.
- Build: `cargo build --no-default-features --locked` exit 0, 13m 20s (t-04-cargo-ground.log). It shows `Compiling spatial-ide-shell v0.2.0 (D:\wt\twin3-1224\frontends\shell\src-tauri)`.
- Exe sha256 (t/ground/): f108b38be1732e58ffe8e42eb896bf519ac4934331615c0fb42f2d8093562a80.
- Driver: t/drive-ground.mjs, exit 0, log t-05-drive-ground.log.
- Open and canvas lines, verbatim:
  - A1: `FRNAPP|A1|1 open|openPath answer whole|{"kind":"admitted"}`
  - A1: `FRNAPP|A1|2 canvas|cells|in the view=3008|drawn=3008|not drawn=0`
  - A2: `FRNAPP|A2|1 open|openPath answer whole|{"kind":"admitted"}`
  - A2: `FRNAPP|A2|2 canvas|cells|in the view=3008|drawn=537|not drawn=2471`
- A2 is 537 of 3008, the same as on main. Every pick in A2 read `id 7`. After "Zoom to layer" A2 had 4096 in view and 537 drawn.
- Pictures (t/ground/): A1-open.png, A2-open.png, A2-zoomed.png. I did not view them; the counts come from the driver's pixel sampling.
- Put back by `git checkout --` of the three files. HEAD 79730ba2 and an empty status (t-06-ground-back.log).
- Stop "all squares of A2 drawn": not hit.

## R5, the head
- Build: exit 0, 3m 02s (t-07-cargo-head.log). The shell crate compiled from `D:\wt\twin3-1224\frontends\shell\src-tauri`.
- Exe sha256 (t/head/): 15fd7297bcd7b01a747bbbb591e401e4882d1e0a4d3767930445697cdc4d7358. It differs from the ground's.
- Driver: t/drive-head.mjs, exit 0, log t-08-drive-head.log. It opened A2 first, then A1.
- A2 open answer, verbatim: `{"kind":"refused","code":"engine.identity_unusable","message":"refused: the file holds a column of its own named `file_row_number`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position"}`. This is "refused: " plus S-1, as the form's section 2.2 has it.
- Panel text after the open, whole (`.admission-panel` innerText, verbatim, no path in it):

```
Open GeoParquet…Open project…
engine.identity_unusable

refused: the file holds a column of its own named `file_row_number`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position

candidate_columns
file_row_number
column
file_row_number
detail
the file holds a column of its own named `file_row_number`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position

Declaring a column here triggers a whole-dataset uniqueness check when this file is opened. A wrong declaration is refused only after that full scan of the dataset runs -- retrying a failed declaration is not free. Nothing is saved: reopening this file will ask you to declare again.

64-bit integer columns, schema order, unranked
file_row_number
Or type a column name

Other integer-width columns, not listed above, may also be admissible by name -- the candidate list above names only 64-bit integer columns.

Declare this column
```

- Declaration form columns listed (`candidates`): `["file_row_number"]` alone.
- Picture t/head/A2-head-refused.png, full page. I viewed it: the left panel shows the red refusal block with the code, the message and the three fields. The map is empty and the Layer tab reads "Nothing to show until a dataset is on the map."
- Declaring `file_row_number` (radio picked, "Declare this column" pressed), then the panel's text again. The refusal now reads, verbatim: `refused: `file_row_number` cannot serve as stable feature identity — 4096 rows carry only 1 distinct values, so at least two features share an identity. ADR-010 rule 2 resolves a pick through this id, and a shared id returns a wrong-but-plausible feature with nothing raised. Synthesizing a row ordinal instead is the hazard ADR-010 rule 2 exists to prevent`
  - The form is still shown. The rest of that panel text is in t-08-drive-head.log, which is untruncated.
  - Picture t/head/A2-head-declared.png, full page. I did not view this one.
- A1: `{"kind":"admitted"}`, `FRNAPP|A1|2 canvas|cells|in the view=3008|drawn=3008|not drawn=0`. Picture t/head/A1-open.png. It is 10385 bytes, the same as the ground's A1 picture.
- Stop "A2 opens": not hit.
- Selectors, from the shell's src and e2e/admission-remediation.mjs:
  - `.admission-panel`
  - `.admission-refusal`
  - `.identity-declaration-form`
  - `.identity-declaration-candidate` (the radio's label, `input` inside)
  - `.identity-declaration-form button[type=submit]`
  - `.admission-open-liveness` (the in-flight marker)
- Driver diffs: t/drive-ground.diff (sha256 102cd95b68d2643b354e4a84174ba91626ebc260d2b66c208ff67eeadfa2b9a0, 3516 bytes) and t/drive-head.diff (sha256 6b336a7c460ae77af71ec21e4000a779eaa18a06afcee5265a0910d28f0f9115, 7281 bytes), each against t/drive.mjs (a copy of the earlier driver). t/make-drivers.mjs applied each replacement exactly once and threw otherwise. Changes:
  - SHELL, RUN, the pictures' folder (`PICS`, t/ground and t/head) and the files' folder.
  - The dev server, exe and browser start replaced by `attachOrLaunch({timeoutMs: 300000})`, and its stop by `launch.stop()`.
  - The log folder printed as count plus newest name.
  - The watchdog raised from 1100 s to 1700 s (see departures).
  - Head only: `headA2` and `headA1` replace the two `oneFile` calls.
- Instruments: neither driver needed a mend. The `openPath` fallback was not used. Drawn counts come from the driver's pixel sampling on both sides.
- app.log: the e2e/out/app.log copies (t/ground/, t/head/) are 0 bytes on every run, so I have no app stderr to show. A new session log did appear each time.

## R6, the suites beside (head, each once, each in its own hold)
No input beyond the brief's was needed. Optional ones (`SPATIAL_E2E_DEADLINE_MS`, `SELECTION_EXPORT_TODAY`) were unset. The 13 fixtures the three suites name were present and hashed before.

| Suite | Command | Exit | Log, bytes, sha256 | Summary |
|---|---|---|---|---|
| admission | `npm run e2e:admission` | 0 | t-09-admission.log, 6083, 7bdc3f724468cce5dac6c26f9ba0d67469b6cea88325782871cb7bd2abd17505 | 11 of 11 steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND' |
| regression | `npm run e2e:regression` | 0 | t-10-regression.log, 12204, 59331c5f29539eb2d3efadbe4060346a8860b089732b213e1c9e03a8560c2372 | 19 steps PASS (A1' to C2'/C3'), NET' INFO |
| selection | `npm run e2e:selection` | 0 | t-11-selection.log, 14516, b5eb7ad3d2da9763005d73bfa7ccd6b239638c727037da1ed3e65a140b8bb1a2 | `[selection] 18 PASS, 0 FAIL: ...`; EXPORT-TODAY SKIP, the suite's own recorded skip |

- K7 sentence read (regression), verbatim: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." The step asserted it equal to that text after the 15 zoom-out notches, and passed (137978 ms).
- Copies right after each suite: t/admission/, t/regression/, t/selection/ (render-trace json, app.log of 0 bytes, tauri.e2e.conf.json). They are cumulative copies of e2e/out.
- Surprises:
  - Each suite leaves its launched app running ("it stays RUNNING on CDP port 9223"). I stopped each by its roots before the next hold.
  - The selection suite writes under `D:\wt\twin3-1224\target\e2e-selection-out`. The porcelain stayed empty.
  - A2's declared-again text reads "1 distinct values", which is existing wording.
- What the runs do not show: none of the three suites reaches this refusal. R5 is one launch a side, no repeats. No speed is claimed.

## Builds, holds, checks
- Builds: shell `npm run build` exit 0 (t-02-shell-build.log); cargo at the ground exit 0; cargo at the head exit 0.
- Holds, all exit 0, with floor.sh before and after the run: m-01 (shell build), m-02 (cargo ground), m-03 (driver ground), m-04 (cargo head), m-05 (driver head), m-06 (admission), m-07 (regression), m-08 (selection). m-02 and m-08 show waiting turns of the other project before the hold came. Nothing exited 94, 95 or 96 to 99. appfree.sh passed before every app run.
- Opening check (t-01-before.log): HEAD 79730ba29d4ade202b73ac7c708282e42d459a9b, empty porcelain, floors above, no spatial-ide-shell.exe, nothing LISTENING on 5180 or 9223, log folder count 2461 with newest session-1798161539.log.
- Closing check (t-12-after.log): HEAD 79730ba2, empty porcelain, floors above, no app, no listeners, the 13 fixture hashes identical to before, log folder count 2466 (five new names, one per app run), newest session-1798167475.log.
- Processes stopped, by command-line listing, roots with `taskkill //T //F //PID`:
  - After admission: 77388 (cmd, `npx tauri dev`), 71552 (vite) and 55188 (spatial-ide-shell.exe). The first took the whole tree, including 55188; 71552 and 55188 were already gone when I called on them (not-found errors).
  - After regression: 73768 (cmd, `npx tauri dev`), 53344 (vite) and 80588 (spatial-ide-shell.exe).
  - After selection: 53884 (cmd, `npx tauri dev`), 8660 (vite) and 10980 (spatial-ide-shell.exe).
  - The ground and head drivers stopped their own apps (STOP lines, shellProcs=0).
  - I stopped no bash.exe or powershell.exe.

## Choices and departures
- Choices: the head driver does only the canvas step for A1. The ground driver does all five steps for both files, A1 first as in the earlier driver.
- Departures from the brief:
  - The driver's watchdog was raised from 1100 s to 1700 s, so the 300 s launch wait fits under the 1800 s outer bound. No suite bound was raised.
  - The app.log files are empty on all runs, so no app stderr could be read.
  - Otherwise none.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-the-apps-runs-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived, (11245 bytes, sha256 3607fe887829ccb77d34edd2b0eba11a69831b53768ea13bfc9feb218c023a2b). It is with the reviewer's build gate as a lead.
