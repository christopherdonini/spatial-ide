WIRE TWIN BUILD: STOPPED: step 9, mutation M-18. My mutation script `w-40-mut.mjs` failed on M-18 before it applied any change, because its spec for M-18 names `engine/src/attributes.rs`, but the 18 literal is in `kernel/src/skp.rs`. Under ADV-2026-12-18-10 item 6, and the ruling ADV-2026-12-18-21 item 5, I did not edit or re-run it. The build commit exists locally and is NOT pushed.

Head 3e83f456473c336244feea36eea68d65556d7745, base 1ead5893d5a5bbe1f74596594087c9f23ce761c8; +298/-45 over 13 files; patch applied yes; mutations observed 5 of 10 so far (M-13 to M-17), as predicted; byte check not run; tests engine 0, kernel 0, skp 0; clippy new findings 0 against the plain base, and one finding in the `-D warnings` comparison, explained under Step 8; fmt check 0; cites and quotes not run.

**Item 1 reads** (ADV-2026-12-18-21 item 3; each rc=0, outputs in w-23-a.txt, w-24-b.txt, w-25-c.txt)
- `rev-parse HEAD` printed 1ead5893d5a5bbe1f74596594087c9f23ce761c8, the base.
- `status --porcelain` listed exactly the 13 paths, each " M".
- The listing of w showed no w-17 or w-18 file (grep rc=1).

**Step 4 scripts**
- `w-14-step4.mjs` and `w-15-step4.out` stay as the failed record. Its output is in my first report.
- `w-20-step4b.mjs`, written with the file tool, ran once, rc=0. It writes `w-22-step4b.out`.
- `w-21-diff.txt` (diff rc=1, meaning the files differ), whole:
```
7c7
< const por = git("status", "--porcelain").trim().split("\n").map((l) => l.slice(3));
---
> const por = git("status", "--porcelain").trimEnd().split("\n").map((l) => l.slice(3));
```
- `w-22-step4b.out`, whole:
```
EQUAL porcelain lists only the 13 paths, count 13
EQUAL engine/src/attributes.rs working 127/30 pr444 127/30
EQUAL engine/tests/b1_projection_hostile_names.rs working 2/0 pr444 2/0
EQUAL kernel/src/skp.rs working 6/6 pr444 6/6
EQUAL kernel/tests/skp_projection.rs working 153/1 pr444 153/1
EQUAL protocol/skp/SKP-V0.md working 2/0 pr444 2/0
EQUAL protocol/skp/tests/data/v0-error-projection_column_duplicated.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_geometry.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_identity.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_column_unknown.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_empty_list.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_too_many_columns.json working 1/1 pr444 1/1
EQUAL protocol/skp/tests/data/v0-error-projection_type_not_admitted.json working 1/1 pr444 1/1
EQUAL files outside the 13: 0
EQUAL total in 298 out 45 changed 343 files 13 (declared 298 in, 45 out, 343 over 13)
```
- The fmt check (`cargo +1.100.0 fmt --all -- --check`, rc=0) stands as in w-16-fmt.log.

**Step 6, the commit**
- The commit is 3e83f456473c336244feea36eea68d65556d7745, made with `git commit -s -F w-26-commitmsg.txt`.
- Its subject begins `feat:`. The 13 files were staged by path.
- `git show --stat` printed 298 insertions and 45 deletions over 13 files.
- The commit message says in words that 343 is met, not exceeded, so there is no class 8.
- Porcelain after the commit is empty.

**Step 7, tests at the build commit** (all rc=0, no failures)
- Engine: `w-30-test-engine.log`, 55 suites, 504 passed, 0 failed, 20 ignored.
  - `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... ok`
  - `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... ok`
- Kernel: `w-31-test-kernel.log`, 62 suites, 521 passed, 0 failed, 47 ignored.
  - `every_live_projection_refusal_equals_its_committed_error_fixture ... ok`
- skp: `w-32-test-skp.log`, 4 suites, 63 passed, 0 failed.
  - `every_new_projection_error_fixture_round_trips ... ok`

**Step 8, clippy at the build commit** (compared by `w-35-clippycmp.mjs`, a script of mine)
- Plain: `w-34-head-clippy-plain.log` rc=0.
  - `w-37-cmpP.out`: base findings 9 (8 distinct), head findings 9 (8 distinct); new findings 0; base findings absent at head 0.
- With `-D warnings`: `w-33-head-clippy-D.log` rc=101, `w-36-cmpD.out`.
  - The comparison prints one NEW finding: `["warnings","engine/src/app_dirs.rs","variant name ends with the enum's name"]`, at head line 39. The enum_variant_names lint at `MacOs`.
  - The finding is not new from the piece.
    - The base `-D warnings` log (w-11) stopped at the spatial-renderer error before compiling spatial-engine, so it holds no engine findings.
    - The same warning is in the plain base log (w-12) at engine\src\app_dirs.rs:39.
    - The piece does not touch that file; `git diff --stat` from the base to HEAD on it is empty.
  - Under §6 this reads as a finding already at the base, reported and not fixed.

**Step 9, mutations** (script `w-40-mut.mjs M-xx`, each run in its own hold, logs `w-41` to `w-46-mut-*.log`)
- The porcelain was empty (0 lines) after each run. Each log shows the file's sha256 before and after as EQUAL: `c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69` for `engine/src/attributes.rs`.
- All five runs below ended rc=0.

| M | log | failing tests | first assertion |
|---|---|---|---|
| M-13 | w-41-mut-M-13.log | `every_live_projection_refusal_equals_its_committed_error_fixture` | kernel\tests\skp_projection.rs line 842, "assertion `left == right` failed: v0-error-projection_column_duplicated: the live refusal must equal the committed fixture" |
| M-14 | w-42-mut-M-14.log | same kernel test | line 842 |
| M-15 | w-43-mut-M-15.log | same kernel test | line 842 |
| M-16 | w-44-mut-M-16.log | kernel test, and `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply` | kernel line 842; engine panic line 1085 in the mutated file (the head's line for that text is among the candidates the log prints) |
| M-17 | w-45-mut-M-17.log | kernel test, and `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma` | kernel line 842; engine panic line 1118 in the mutated file |

- Each log's "PREDICTION" line reads "AS PREDICTED (named test failed)".
- The head line for the kernel assertion is 842, the same line as in the mutated run; the file is not mutated.
- For the engine assertions the head's numbers for the same text are in the log's candidate list. The list is noisy because it matches the text only, and the log does not narrow it to one line.
- M-18 (`w-46-mut-M-18.log`, rc=1), the first lines:
```
M-18 file engine/src/attributes.rs sha256 before c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69
edit find found 0 time(s): "\"refused: columns cannot be an empty list ([]). To request no attribut"
M-18 file engine/src/attributes.rs sha256 after c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69 EQUAL
Error: find not exactly once
```
  - The defect is in my script's spec for M-18, not in the product. No mutation was applied. The file is unchanged and the porcelain is empty.
  - M-19, M-20, M-16b and M-17b are not run. Their specs target `attributes.rs`, which looks right, but I have not seen them find their text.

**What the custodian decides**
- M-18 needs a spec that names `kernel/src/skp.rs`. Under the failed-check rule I did not edit `w-40-mut.mjs`, and I do not know whether a new script `w-47-mut.mjs` is allowed.
- A resume would run the remaining five mutations (M-18, M-19, M-20, M-16b, M-17b), then step 10 (byte check, script `w-10-bytecheck.mjs` written, not run), step 11 (verify-cites and verify-quotes) and step 12 (push).
- Nothing has been pushed, and no ls-remote was run.

**Other items**
- df: C: above the floor and D: above the floor at the last check (after step 1).
- Files read: the form at M (whole), the ruling ADV-2026-12-18-21 (printed to a width of 900 columns), main's form §4.4, the reviewer's build gate (parts), and `engine/src/attributes.rs` and `kernel/src/skp.rs` (parts).
- Departures from the brief: the stop; the commit trailer carries a `Claude-Session` line from the harness reminder, and `git commit -s` added the sign-off.
- Paths needed and not given: none. Off-scope noticed: base `-D warnings` clippy fails in spatial-renderer; the app_dirs.rs lint above.
- Model: Sonnet 5.5, no override. I received no context handoff and produced none.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-build-worker-report-2.md

Refusals: none in this stretch; the only refusal is the one in my first report. The stop is by the failed-check rule, not by a check's refusal.
