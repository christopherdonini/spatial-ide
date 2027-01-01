A SAVE OVER A CHANGED FILE at 44bd68926: E-UNANSWERED PASS; reopen 13 of 13, recover 5 of 5; the button seen without scrolling at 1366 no, at 1024 no; other suites 5 of 5 passed; VOID 0; windows lost none.

**For the advisor, before the sight:** in P1 (1366 x 768, Layers and Inspector open) the button is wholly below the strip's visible part. This replaces part one's NOT MEASURED lines.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-runs-tester-report.md

## The stop after reopen (part one)
- The program's time changed in reopen's launch, 07:49:53.887Z to 07:51:46.988Z on 2027-01-01, both 92,764,672 bytes (no checksum). I stopped. The coordinator then ordered the rest on the 07:51:46 program, reopen not run again.
- That compile inside reopen's launch was a build. The floor was first read after it at the end of hold h1, and both drives were above it.
- `spatial-ide-shell` alone was rebuilt. Likely cause, an inference: its compile-time macro wrote an asset file into OUT_DIR after that compile had begun, so the next cargo call saw it as newer.
- That all thirteen steps ran on the 07:51:46 program is shown by the times and by the suite's one start of the app, not by a printed line: the suite prints no time for its first step.

## Runs (times UTC; all exit 0)
| Run | Start to end | Result as printed |
|---|---|---|
| warm-up (h1) | 07:35:41 to 07:50:09 | page up; "the window stayed: true" |
| reopen (h1) | 07:50:15 to 07:54:12 | PASS R1 to R10, E-CHANGED, E-REFUSED, E-UNANSWERED |
| pictures (h2) | 08:02:12 to 08:03:34 | "the window stayed" |
| recover | 08:03:40 to 08:05:43 | PASS RUN-1, RECOVER, DISCARD, A1, A2 |
| project | 08:05:46 to 08:06:32 | PASS 13 of 13, OPEN to E-1 |
| recording | 08:06:36 to 08:06:51 | PASS OPEN, APPLY, STYLE, RESET, RECORD |
| conditions | 08:06:55 to 08:07:20 | `==== 15/15 PASS ====` |
| regression | 08:07:24 to 08:12:34 | 17 PASS, 0 FAIL, NET' INFO |
| publish | 08:12:43 to 08:21:54 | PASS OPEN, APPROVED', TAKEN', CHANGED', FILTERED' |

- The suites print no line about the window; no log reports a lost page. Full lines are in D:/wt-data/ed-build-0101/runs/logs.
- E-UNANSWERED as printed: `[E-UNANSWERED] PASS (48837ms): the line stood over the changed copy; a save before an answer left modified_ns not-reported; it stood again; the button's filter and match steps were ok and it went; after that save, no notice`

## Step 3: rows and `observed`
These come from my picture run, which repeats the step's hooks and buttons, not from the suite's E-UNANSWERED run, which prints none of them. Rows: the page's Console. `observed`: the project file in my run's own project folder. No audit file was written for either run (runs/audit holds publish.jsonl only).

**New `record_step` rows after the press: 2** (2 in the Console before, 4 after), as form section 10 says. The step itself asserts one of each kind, not the count.
1. outcome ok; intent `filter.apply`, predicate `"zone" = 'residential'`, dialect duckdb-expr/0.
2. outcome ok; intent `style.set`, property `fillColor`, a match on column `zone` (one case, residential).

`observed`:
- First save: byte_size 409872, modified_ns "1786639825057995700", footer_length 4191, a footer hash.
- Save before an answer: modified_ns is `{"state":"not-reported","basis":"no modification time is recorded: the filesystem reported none for this file when it was opened, or a save left it out because a filter or a colour match had not been set since an open that found the file changed"}`. The other members are equal.
- Save after the press: modified_ns "1786639885057000000" (the moved time). The other members are equal. The next open showed no notice.

## Pictures (D:/wt-data/ed-build-0101/runs/out)
- **P1-strip-1366x768.png**, 73,878 bytes. The strip holds the data line and L1, with a scrollbar. L1's last row is cut at the bottom edge. No button is seen.
- **P2-strip-1024x768.png**, 62,500 bytes (height 768 was my choice). The data line, then L1 cut after "The app cannot". No button.
- **P3-problems-1366x768.png**, 107,048 bytes. The strip says the project was saved, "1 more in Problems". Problems holds the data line, L1 and the button.
- **P4-export-1366x768.png**, 102,351 bytes. Export open: L2 under the selection sentence, the summary's begin below it, L1 still in the strip.
- **P5-after-press-1366x768.png**, 90,680 bytes. The strip holds the data line alone (66 px high); L1 and the button are gone.

| At strip scroll 0, CSS px, scale 1 | P1 | P2 |
|---|---|---|
| Layers / Inspector width, both open | 260 / 340 | 226 / 306 |
| Strip box x, y, width, height | 266, 40, 754, 128 | 232, 40, 480, 128 |
| Scroll height / client height | 184 / 128 | 247 / 128 |
| Visible from y to y | 40 to 168 | 40 to 168 |
| L1 box y to bottom | 110 to 173 | 131 to 236 |
| Button box x, y, width, height | 294, 191, 337.56, 21 | 260, 254, 337.56, 21 |
| Whole button visible; height shown | no; 0 | no; 0 |

- **P3 also:** at 1366 x 768 the button is not in view in Problems either without scrolling (L1 is). I scrolled Problems for the picture.
- **P4 against the order:** "summary not yet asked for" could not be had. The app takes the summary itself when the section opens. Export is enabled.
- Each picture shows the start of the data path under D:. None shows a profile path or an account name.

## Form, section 11
- Row 1 (the trace does not survive): **not met**. E-UNANSWERED passed, and my picture run showed the same `observed` values and line. K1 green is the builder's report; I did not run it.
- Row 2 (both operator projects pressed alike): **not judged**; the operator's row was not run.

## Build, holds, what is left
- `npm run build` 07:34:59 to 07:35:40, exit 0, not made again.
- Warm-up proof: program time 07:49:53.887 inside it; 8,313 files listed, naming `spatial-ide-shell`, `spatial-kernel` and `libduckdb-sys` (compiler `Some(clang-cl)`). 375 fingerprint names; of this workspace: spatial-data-plane, spatial-engine, spatial-ide-shell, spatial-kernel, spatial-renderer, spatial-skp.
- Program time before and after: reopen changed as above; every h2 run 07:51:46.988Z both times.
- **A build inside h2:** publish.mjs itself calls `cargo build` and `cargo run` for its verify-bundle example. I had not seen this before the hold. It wrote 85 fingerprint names, `libduckdb-sys` among them (compiler `Some(clang-cl)`), and no shell program. The floor was first read after it when the publish run had ended, not directly after the build; both drives were above.
- h1: asked 07:34:55, begin 07:34:58, end 07:54:20, released. h2: asked 08:02:08, begin 08:02:11, end 08:21:59, released. Every floor reading was above on both drives.
- app.log 0 bytes, so nothing can be said of panic lines. The reopen and picture runs each had one console error, a 404, not traced.
- Nothing of mine runs, no hold stands, nothing listens on 9223 or 5180. HEAD unchanged, status empty. Suite outputs lie in the checkout's ignored folders; stores and my scripts in runs/tmp; the build folder is kept.

## Departures
- SPATIAL_E2E_DEADLINE_MS=1500000 was set for reopen too. Each run had an outer time limit of mine.
- I listed all file names in the `manual-walkthrough` fixtures folder, and read .claude/agents/tester.md under C:/dev/spatial-ide as my launch requires.
- After h1's stop and after h2 I read build file times, sources and suite outputs, without build or launch.
- I added the row count to pictures.mjs before its first run. It ran once; the allowed second start was not used. A second background call gave me the notice of its end.
- Pictures were taken in the order P1, P2, P4, P3, P5.
- Regression and publish left their apps open. Each was ended by its launch id with its children (19 processes each), the id found by parent ids from the listeners.

## Not shown
Walkthrough Part AS; macOS; how the native pickers behave (hooks stand in); anything of the map's view.

## Model and harness
- Observed model claude-sonnet-5-6; no override seen; no context handoff.
- (1) Real buttons; open and save go through test hooks in a dev build. (2) Result claims rest on the logs named above and runs/facts. (3) No results file was written. (4) Each suite printed its PASS lines; both strip measurements were reached.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
