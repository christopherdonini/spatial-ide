THE LAUNCHER SAYS WHY, at a11d40c93: tests 31 of 31, new 8; mutations red as named 3 of 3; lines 76 of 80, files 2 of 2.

REPORT PATH: state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-worker-report.md

**Please decide on one wording.** The form says "took it and said nothing". The code says "did not refuse it and said nothing for N ms", because `fetch` does not tell whether the port took an ask that the end of the wait cut to a few ms. A `node:http` version that keeps "took" passed its tests (uncommitted), but the piece then stood at 100 lines.

**Messages** (old words first, unchanged; `{url}` is the port's address, `{T}` the whole wait)
- attachOrLaunch: `attachOrLaunch: {url}/json/version never came up within {T}ms -- see e2e/out/app.log; the last ask: the port <met>; the command that runs tauri dev, and not the app, <ran>`
- attachOrLaunchExe: `attachOrLaunchExe: {url}/json/version never came up within {T}ms -- see e2e/out/measure-app.log; the last ask: the port <met>; the app <ran>`
- attachSecondApp: `attachSecondApp: launcher failure (b): app B never answered on {url} within {T}ms -- see e2e/out/second-app.log; the last ask: the port <met>; the app <ran>`
- `<met>`: `refused it` | `did not refuse it and said nothing for N ms` | `answered with status S` | `failed with <code or name>` | `was never asked` (a whole wait of 0 or less)
- `<ran>`: `still ran` | `had ended with exit code C` | `had been ended by SIG`

**Code**
1. `askCdp` is `fetch` with `AbortSignal.timeout`; the body is not read.
2. `waitForCdpUp` gives each ask the smaller of 5000 ms and the time left, keeps the last result, and keeps the 500 ms pause.
3. `gaveUpWords` builds the words from the child's `exitCode` and `signalCode`.
4. Each of the three launchers reads the words before `killTree`.
5. The three functions are exported for the test; `cdpIsUp` is gone.

**Mutations** (each alone on a11d40c93, restored, tree clean)
1. Removed `, { signal: AbortSignal.timeout(limitMs) }`: `one_ask_of_a_silent_port_ends_at_its_limit` timed out at 10000 ms and `an_ask_ends_no_later_than_the_whole_wait` at 4000 ms (shown as cancelled 2, pass 29).
2. Swapped `"ECONNREFUSED"` and `"TimeoutError"` in the two catch lines: those two tests and `a_port_that_nobody_holds_is_told_as_refused` failed (fail 3).
3. `had ended with exit code ${exitCode}` became `had ended`: `the_words_for_a_process_that_ended_with_a_code` failed (fail 1).

The first test takes about 5 s, which is the ask's limit; its bound is 10 s.

**Checks at a11d40c93:** test file 31 pass; `node --check` on 40 files that import lib.mjs, 0 failed; `git diff --check` clean; floor above on both drives.

**Callers:** `waitForCdpUp` has three, the launchers; each takes `{ up, met }` and goes on only when `up` is true. `askCdp` and `gaveUpWords` are called in lib.mjs and the test. The first look by `connectOverCDP` is unchanged. A comment in residency-harness.mjs cites `waitForCdpUp` by an old line range; it was stale before this piece.

**Commits** (signed off; `git status --porcelain` empty)
- f6abae189: tests first. Seen red: the file failed at import.
- a7cf9d506: tests shortened and reworded. Not run alone.
- a11d40c93: code.

My first code draft brought the diff to 100 lines. I cut it before committing the code, by restoring lib.mjs from HEAD and writing the smaller version, and did not treat it as a stop.

**Chosen where the form was open:** "the last ask:" as the lead-in; the time in the silent words; a source test that all three launchers read the words before `killTree`.

**Already there:** I used `fetch`, `AbortSignal.timeout` and the child's own exit fields; no new dependency. I saw nothing in frontends/shell that already does this.

**Not established**
- No launcher was run to its give-up: the wiring rests on the source test and `node --check`. No test drives a real child process into `gaveUpWords`.
- The last ask can be cut to a few ms by the end of the wait. A closed or erroring port may then read as silent; only N shows it.
- `cdpVersion`'s asks in attachSecondApp have no 5 s limit, and its "not two browsers" error has no new words. I left both as outside the wait.
- `npm run verify` was not run (not mine).

Model: Sonnet 5.6, no override; no context handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
