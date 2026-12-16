G-N2 TWIN BUILD: PUBLISHED 41462a14b88711b8ce91bece9683b68c01cf6c37; +46/-19 over 10 files; byte check exit 0; mutations as predicted 5 of 5; verify exit 0; cargo test exit 0; fmt check exit 0; cites exit 0

**Base and numstat.** Base is 768930568a9418002d0bcd0ffae04ab1e39e4e1b. I checked it after the fetch: origin/release/v0.2, HEAD and an empty porcelain all agreed. The numstat (ins/del) is wkb.rs 4/4, MANUAL-WALKTHROUGH.md 2/2, App.command.test.tsx 10/1, DescribeSummary.test.tsx 5/0, DescribeSummary.tsx 14/2, CommandBar.tsx 2/2, ToolSwitch.test.tsx 2/2, ToolSwitch.tsx 5/4, stepRecorder.test.ts 1/1, stepRecorder.ts 1/1. That is 65 changed lines, against the 130 ceiling.

**Cross-module seam.** Not applicable. I added no callback, option, `pub` item or code path. The only edits are literals, comments and tests, and the unknown-command note, the click hints, the step notice and the Extent row are existing callers.

**Before step 1.** The six w-00 copies were compared by sha256 with their `git show`: all EQUAL (w-01-cmp.log). D: 220092 MB and C: 42136 MB free.

**Step 2** (script w-05-texts.mjs, log w-05-texts.log, files in w). The sitting script at MAINREF equals the one at 1b044372, sha256 98fc2927b2403bf88b27396114cb7a92ecbda92ecac5c8d5c99e2b84cbe502bf. The six Newes:

| file | bytes | sha256 | above U+007F |
|---|---|---|---|
| w-05-new-navigate.txt | 61 | 4c65caef13347ab19a4e75d104c787e97bcf975cbd86c65a17453d0f2695ee71 | none |
| w-05-new-select.txt | 55 | c51a6853bfbcf50fee71dfbd6f7718d267035656b87a4bed1732337d5a992d2c | none |
| w-05-new-n4.txt | 45 | a0ae36600d6de59ccb0cf78583bd2b083d1999ae9fc592b2ba5ace5a47f951bd | none |
| w-05-new-n5.txt | 115 | 8fe67c1e17bfd6dc4e85c9439e7cfff836c05279ae7d9928b704a7b766ce3c75 | none |
| w-05-new-n6.txt | 86 | d2545dd63b1c63a4a9f255563479d7fef98666f4d162e5f958001e383294f193 | none |
| w-05-new-extent.txt | 264 | 56be9078f5cf31658da06d50b7deacc57af4fcc5bde2eab91be9aac44924cef7 | U+2014 only |

Each New also equals a fence in the twin form and in G-N2's form. The text files:

| file | bytes | sha256 |
|---|---|---|
| w-05-toolswitch-comment.txt | 166 | 9e522f4697c422c5eada6ebc865a089b1163bbc4b20ebc8ef2793a119c520238 |
| w-05-commandbar-comment.txt | 221 | 99803fe0a1409694a9edef4520458d29503bffadf6d5e3dd358e04e1eea1069f |
| w-05-ab11-new.txt | 269 | 257dba5f02f39ebaeb802feecfdcd0d9d16939f0b52fd121df60a9e70b1d4bb8 |
| w-05-w11-new.txt | 420 | b0ece84f49f5ce832d4603a7b50c9cb87838bbadd4b8867df544b60657e51cde |
| w-05-wkb-comment.txt | 127 | 73f306c74cc84af58730bb1aee2da3bcc3988a4fef4d54875bb4eed343257432 |
| w-05-describesummary-comment.txt | 1089 | eb123db0c089eddfe33179da545b59870565604103f02ed9747a17422ef66d94 |

- The three advisor fences each equal a fence in G-N2's form (lines 249, 260, 337).
- W11's New is line 16 of the -15-12 file. Its sha256 with the newline is f2b3b2033e1671a7eaf9da0ea1e8800c1d452866b4da90261c564da7597e0091, which matches Amendment 1 item 5, and it equals the twin form's fence (line 223).
- For information: the branch's own sitting script copy is not byte-equal to the 1b044372 copy. All six spans are present in it.
- w-04-texts.mjs is an abandoned first draft that never ran. I wrote w-05 under a new name instead of overwriting it.

**Step 3.** Script w-06-apply.mjs wrote ten files (log w-10-apply.log). `cargo fmt --all -- --check` exited 0 (w-11-fmt1.log) with no layout change needed. `wkb.rs` ends up with the same blob hash as main's (a67aeac51).

**Byte check** (w-13-bytecheck.mjs, log w-13-bytecheck.log, exit 0, BYTE CHECK ALL PASS, whole output in the log).
- Departure: w-12-bytecheck.mjs, my first run, exited 1 with two FAILs, both defects in my script, not in the code.
  - It treated the base's sitting-script copy as a requirement. That comparison is information only.
  - It compared the `wkb.rs` comment with its leading `//` marker still on.
  - I fixed both in w-13 under a new name and kept the w-12 log.
- Steps 1 to 6 all pass, including each of the ten files' changed lines equalling main's diff 147b3a0a..7395d5ac. `DescribeSummary.tsx`'s comment is the one exception. The walkthrough equals the base with exactly the AB11 and W11 replacements, one each. Main's W11 and AB11 added lines also equal the twin's.

**Step 5** (w-14-checks.mjs, log w-14-checks.log, exit 0). Only the ten files changed, at 65 lines. §8 item 3's files (`OpenDuringExportAsk.tsx`, `App.selection.test.tsx`, `App.tsx`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `clickEffect.ts`, `commandDraft.ts`, `KNOWN-LIMITATIONS.md`) are equal at the base and in the tree. `[P6 placeholder]` counts (base to tree):
- `wkb.rs` 30 to 28. One mark is removed from the N6 literal. The count falls by 2 because one removed assert line also held a mark.
- `CommandBar.tsx` 12 to 11. The mark goes from the `COMMAND_UNKNOWN_NOTE` literal.
- `ToolSwitch.tsx` 3 to 2. The mark goes from the hint template line.
- `MANUAL-WALKTHROUGH.md` 22 to 22. The W11 and AB11 lines changed, with their marks kept.
- The other five files are unchanged: `App.command.test.tsx` 1, `DescribeSummary.test.tsx` 2, `DescribeSummary.tsx` 4, `ToolSwitch.test.tsx` 1, and 0 each in `stepRecorder.ts` and `stepRecorder.test.ts`.

The N6 literal is on line 304 of the tree file, on one line, with no `\`.

**Changed hunks.** `git diff 768930568a9418002d0bcd0ffae04ab1e39e4e1b HEAD` is saved whole in w-30-diff.txt, 21028 bytes. Two lines are cut in this report; read the file for them: the changed CommandBar header-comment line and the W11 and AB11 rows.
- `engine/src/wkb.rs`: the comment becomes `// A NaN in either coordinate (WKB writes an empty Point with NaN coordinates). It is` and then `// refused, never drawn, dropped or skipped.` The literal becomes `"a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)".into(),`. PE-4's two asserts become one `assert_eq!(d, "<the same N6 text>");`.
- `ToolSwitch.tsx`: the comment now reads `... (Amendment 1 A11); the two click lines are the sitting script's replacement words,` and `* which the human said yes to at the sitting of 2026-12-05 (N3; approved with ADV-2026-12-06-14 item 4).` The two `click:` strings are the Navigate and Select Newes, and the template line becomes ``{`${entry.label} (${entry.bareKey?.letter.toUpperCase()}): ${click}`}``.
- `ToolSwitch.test.tsx`: the two `toContain` lines become `toBe("Navigate (N): a click on a feature inspects it, unless a feature is pinned.")` and `toBe("Select (S): a click on a feature applies the mode to the selection.")`.
- `CommandBar.tsx`: `COMMAND_UNKNOWN_NOTE = "No command matches that. Type ? for the list."`, and the header comment's last sentence is the advisor's third fence.
- `stepRecorder.ts` and `stepRecorder.test.ts`: the notice ends `... still waiting to be sent or answered.` (the test's literal has 64).
- `App.command.test.tsx`: the import gains `COMMAND_UNKNOWN_NOTE`, and the new RC-UNKNOWN test has a 10-line hunk.
- `DescribeSummary.test.tsx`: the new test is a 5-line hunk.
- `DescribeSummary.tsx`: 12 comment lines carry the twin's text, and the `<dd>` takes the Extent New on two lines.

**Tests changed or added, names verbatim.**
- `states in one line what a click does in each tool, and each button points at its own line`
- `R2: at its bound, sends nothing and reports the change as not sent`
- `a_point_with_a_nan_in_either_coordinate_is_refused`
- `RC-UNKNOWN: Enter on a word no command matches shows the sitting script's line for it`
- `the Extent row holds the sitting script's replacement words`

The two added tests carry RECORDED MUTATION comments naming M-N4 and M-EXT and the predicted failure, with no commit id.

**Mutations at head 41462a14b88711b8ce91bece9683b68c01cf6c37.** Each run had its mutation applied (Old found once), the test run, and the file restored.

| id | exit | log | failing test, assertion | stay-green | sha256 before = after |
|---|---|---|---|---|---|
| M-N3 | 1 | w-21-mut-M-N3.log | `states in one line what a click does in each tool, and each button points at its own line`, line 71, Select's `toBe` (`expected 'Select (S): a click on a feature chan…' to be 'Select (S): a click on a feature appl…'`) | the other two ToolSwitch tests pass (4 passed, 1 failed) | aea76fe6ccc5ac5f89e398f1b57d8062e42b7bb88ed3c8b4e72e6b36e6589de8 |
| M-N4 | 1 | w-22-mut-M-N4.log | `RC-UNKNOWN: Enter on a word no command matches shows the sitting script's line for it`, line 309 col 76, the equality of the note with the New | RC8, RC8 case b and both UC1 tests pass (28 passed, 1 failed) | 312f8708de6bdabba8d17a35fb29efe31bcbf2ed731cc2fb0b57f95f71d41660 |
| M-N5 | 1 | w-23-mut-M-N5.log | `R2: at its bound, sends nothing and reports the change as not sent`, line 62, its `toBe` | R1 passes (1 failed, 1 passed) | b1a745a387efb2ee4e1af38b38016e7b2ed0da3ec10dfb784314f5d42a79a890 |
| M-EXT | 1 | w-24-mut-M-EXT.log | `the Extent row holds the sitting script's replacement words`, line 71, its `toBe` | the four existing DescribeSummary tests pass | a6dbc4676b93704876da18d03267f82baa3c77b5fffc3dc4b33e9fcc73a496c6 |
| M-N6 | 101 | w-21-mut-M-N6.log (the log name is `w-21-` because the script numbers within a run; the file is distinct) | `wkb::tests::a_point_with_a_nan_in_either_coordinate_is_refused`, panicked at `engine\src\wkb.rs:1071:13`, the `assert_eq!` (left was the mutated text) | `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` ok (213 passed, 1 failed) | 5263dedef845ad1ed253ac8e39e295d5fefbb32cf2ae3ac66f7ff3a4fc805363 |

The scripts' own logs are w-20-mut-a.log (exit rc=0) and w-25-mut-b.log. The porcelain was empty after the mutations. This is an observation of each mutation, made by applying it, running the test and restoring the file, not a `verify-mutation` run.

**Other heavy runs.**
- `npm ci` in bundle-viewer: exit 0, log w-02-npmci-bv.log.
- `npm ci` in shell: exit 0, log w-07-npmci-shell.log.
- `npm run build` in shell: exit 0, log w-08-build-shell.log.
- `cargo test --locked -p spatial-engine --no-run`: exit 0, log w-09-cargo-norun.log.
- `npm run verify`: exit 0, log w-15-verify.log, Test Files 123 passed (123), Tests 1573 passed (1573).
- `cargo test --locked -p spatial-engine`: exit 0, log w-16-cargo-test.log, 55 result lines, 502 passed and 0 failed by the sum I read off the log.
- Porcelain was empty after the installs and build.

**fmt checks.** Both `cargo fmt --all -- --check --color never` runs exited 0 with empty output (w-11-fmt1.log before, w-17-fmt2.log at the final text).

**Cite check** (w-19-cites.log). It ended `verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (268 loose reference(s) advised above.)` and `rc=0`.

**Commit.** One commit, 41462a14b88711b8ce91bece9683b68c01cf6c37, made with `-s` and the Co-Authored-By trailer in the message body. Message file: w-18-commitmsg.txt.

**Publish.** The push was its own call and exited 0. Porcelain after the publish was empty. `git ls-remote origin refs/heads/cut/strings-g-n2-twin-on-release-v0-2` prints `41462a14b88711b8ce91bece9683b68c01cf6c37	refs/heads/cut/strings-g-n2-twin-on-release-v0-2`. No pull request was opened.

**df -m.**

| point | D: free | C: free |
|---|---|---|
| start | 220092 | 42136 |
| after step 1 | 211997 | 42099 |
| end | 203462 | 43385 |

**Files read.**
- The six w-00 copies.
- The w-05 outputs.
- The branch's ten product and test files and its sitting script copy.
- `git show` and `git diff` at 147b3a0a, 7395d5ac, 1b044372, MAINREF and the base.
- All my own w logs.
- `w-refusal-1.txt`, the first worker's, read only.

**Paths I needed and was not given.** None.

**Departures from the brief or the form.**
- The coordinator's note says the API spend limit cut me off at about 2026-12-15T15:37Z. I resumed at step 9, after the M-N6 hold had finished; its log already existed, with rc=101 for the test and rc=0 for the script. I re-ran no completed step, and read M-N6's result from w-21-mut-M-N6.log. Steps 10 and the report followed.
- w-04-texts.mjs, an unfinished draft, was left in w. The w-12 byte-check script was corrected in w-13, as described above.
- The brief's "walkthrough W11/AB11 tracked against main" was information only. The twin's W11 equals main's line at 7395d5ac.
- The form's open point 8 (Governance CI) and the PR are the custodian's.
- Ceiling: 65 of 130 lines, so no class 8.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-twin-on-release-v0-2-build-worker-second-attempt-report.md

No call was refused.
