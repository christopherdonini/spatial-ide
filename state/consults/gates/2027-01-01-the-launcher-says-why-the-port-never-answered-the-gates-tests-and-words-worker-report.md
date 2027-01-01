THE GATE'S TESTS AND WORDS, at fdac1bdbb: tests 33 of 33; the two unseen changes red 2 of 2, the older ones red 4 of 4; lines 90 of 100, files 2 of 2.

REPORT PATH: state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-the-gates-tests-and-words-worker-report.md

**Commits** (both signed off, none amended, nothing published)
- 448aa4e17, tests alone: the five N1 pairs, taken by script from in/gate-reviewer.md.
- fdac1bdbb, words alone: the N3 pair, one comment line of lib.mjs.

**Pairs**
- N1.1: the one `test("a_last_ask_cut_short_…")` line became a `for` over two cases, that test (wait 2000, `refused it`, 2 asks) and `a_silent_ask_of_full_length_replaces_a_refusal` (wait 7000, silent for 5000 ms, 3 asks); bound 15 s.
- N1.2: `the next ends only by its own signal` became `each later one ends only by its own signal`.
- N1.3: wait `2000` and `met: "refused it"` became `wait` and `met`.
- N1.4: `asks, 2` became `asks, count`.
- N1.5: the source test's pattern now also requires `throw new Error` with `${words}` after `killTree`.
- N3: after `tells less than the answer before it` the comment adds `; a port that turned silent only in the last 5.5 s is so told as it was before.`

The file has no "RECORDED MUTATION" comments, so I added none.

**Changes,** each alone in lib.mjs on fdac1bdbb; `git diff` empty after each. "Line" is the line of scratchStore.test.mjs that the run names.
- (a) `limit < ASK_LIMIT_MS && ` removed: `a_silent_ask_of_full_length_replaces_a_refusal` red (line 233), `refused it` where silent for 5000 ms was expected. pass 32, fail 1.
- (b) `${words}` removed from all three errors: `each_launcher_reads_the_words_before_it_stops_the_process` red (line 229), nothing found where 3 were expected. pass 32, fail 1.
- 1, signal removed from `fetch`: `one_ask_of_a_silent_port_ends_at_its_limit` (line 217) and `an_ask_ends_no_later_than_the_whole_wait` (line 218) timed out; both line-233 tests red with `failed with TypeError`. pass 29, fail 2, cancelled 2.
- 2, kinds swapped: lines 217, 218, `a_port_that_nobody_holds_is_told_as_refused` (219) and the full-length test (233) red. pass 29, fail 4.
- 3, exit code left out: `the_words_for_a_process_that_ended_with_a_code` red (line 226). pass 32, fail 1.
- 4, `last = next;`: both line-233 tests red (silent for 1492 ms where `refused it` was expected; for 985 ms where 5000 ms was). pass 31, fail 2.

**Checks at fdac1bdbb**
- `node --test frontends/shell/e2e/scratchStore.test.mjs`: exit 0, 33 of 33.
- `node --check` on the 40 files that import lib.mjs: 0 failed.
- `git diff --check` against merge base b80a701ad: exit 0.
- `git diff --numstat` against it: lib.mjs 36 added, 16 removed; the test file 37 added, 1 removed.
- `waitForCdpUp` still has the three launchers as its only callers outside the test.
- `git status --porcelain` empty; floor above on both drives.

**Not established**
- No launcher was run, and `npm run verify` and CI were not run.
- The merge base is against the local `main`; I fetched nothing.
- N2 and N4 are not mine and are not done. For N4: the piece now has ten new tests.

Model: Sonnet 5.6, no override; no context handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
