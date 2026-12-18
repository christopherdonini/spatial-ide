WIRE TWIN BUILD: PUBLISHED 3e83f456473c336244feea36eea68d65556d7745; base 1ead5893d5a5bbe1f74596594087c9f23ce761c8; +298/-45 over 13 files; patch applied yes; mutations as predicted 10 of 10; byte check all EQUAL (55 EQUAL, 0 DIFFER); tests engine 0 kernel 0 skp 0; clippy new findings 0 (the one -D line is explained below); fmt check 0; cites 0; quotes 0

**Item 1 reads** (w-54-head.txt, w-55-por.txt, both rc=0):
- HEAD printed 3e83f456473c336244feea36eea68d65556d7745.
- `git status --porcelain` printed nothing (0 bytes).

**The M-18 script difference**
- `w-47-mut.mjs` is a copy of `w-40-mut.mjs`, changed in M-18's spec only. `w-48-diff.txt`, whole (diff rc=1, meaning the files differ). Only the line numbers and the start and end of the two changed lines are shown here; the middle of each, the long text `"refused: columns cannot be an empty list ... columns: null"` and its Old, is the same on both sides and is cut:
```
35c35
<   "M-18": arm("M-18", '"refused: columns cannot be an empty list ([]). ...
---
>   "M-18": { ...arm("M-18", '"refused: columns cannot be an empty list ([]). ... value is `columns: null`"'), file: SKP },
```
- `w-40-mut.mjs` and `w-46-mut-M-18.log` stay as the failed record.

**The five mutations** (script `w-47-mut.mjs`; each in its own hold; each log ends rc=0; porcelain empty afterwards)

| M | log | file | sha256 before and after | failing test | first panic |
|---|---|---|---|---|---|
| M-18 | w-49-mut-M-18.log | kernel/src/skp.rs | aa292c9701ef5d26d91137dd02a83bca964a2a6859bc17339104540db57e9141, EQUAL | `every_live_projection_refusal_equals_its_committed_error_fixture` | kernel\tests\skp_projection.rs line 842, "v0-error-projection_empty_list: the live refusal must equal the committed fixture" |
| M-19 | w-50-mut-M-19.log | engine/src/attributes.rs | c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69, EQUAL | same kernel test | line 842, "v0-error-projection_too_many_columns: ..." |
| M-20 | w-51-mut-M-20.log | engine/src/attributes.rs | same hash, EQUAL | same kernel test | line 842, "v0-error-projection_type_not_admitted: ..." |
| M-16b | w-52-mut-M-16b.log | engine/src/attributes.rs | same hash, EQUAL | `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply` | engine\src\attributes.rs line 1106, the third `assert_eq!` (`"abc", Some("ab"), None`). The head's line list for that text includes 1106 |
| M-17b | w-53-mut-M-17b.log | engine/src/attributes.rs | same hash, EQUAL | `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma` | engine\src\attributes.rs line 1127, the second `assert_eq!` (`["a,b"]`). The head's line list includes 1127 |

- Each log's "PREDICTION" line reads "AS PREDICTED (named test failed)".
- Each log reads the `assert_eq!(` line at the panic location in the mutated file. In all five the mutation does not move the panic line: the kernel test file is unmutated, and the engine mutations sit above the tests but replace text of equal line count.
- For the head, the logs list every line whose text equals the assertion's. For M-18, M-19 and M-20 the list includes 842, so the head's line equals the mutated run's.
- For M-16b and M-17b the head's list includes the same number as the mutated run's (1106, 1127).
- Earlier runs, stand as in my second report: M-13 to M-15 each failed the kernel test at line 842 (w-41 to w-43). M-16 and M-17 each failed the kernel test at 842 and their engine test at 1085 and 1118 (w-44, w-45).
- All 10 mutations were observed by applying the change, running the test, recording its failure and restoring the file. No `verify-mutation` was run.

**Step 8 under ADV-2026-12-18-11 item 6 as ADV-2026-12-18-01 reads it, from what `w-36-cmpD.out` and `w-37-cmpP.out` printed**
- Plain logs (`w-37-cmpP.out`): base findings 9 (8 distinct), head findings 9 (8 distinct). New findings 0; base findings absent at head 0. The two runs without `-D warnings` hold the same findings.
- `-D warnings` logs (`w-36-cmpD.out`): base 2 findings, head 3 findings. One finding is at the head and not in the base `-D` log: `engine/src/app_dirs.rs`, "variant name ends with the enum's name", head line 39.
  - That finding stands in the base plain log (`w-12-base-clippy-plain.log`, `engine\src\app_dirs.rs:39:5`, same text). The base `-D` run stopped at the spatial-renderer error before it compiled spatial-engine, so it holds no engine findings.
  - So under "every finding in either head log stands in at least one of the two base logs, by lint, file and text", every head finding stands in a base log.
  - By file: `git diff --stat` from the base to HEAD on `engine/src/app_dirs.rs` is empty, and no clippy finding is in a changed line of the piece's files.
  - I did not rerun clippy or my comparison and did not edit `w-35-clippycmp.mjs`. One caveat: my script keys by the lint name it finds in the log, and for those findings the lint is `?` (not found); the file and text are matched.
  - Clippy logs: `w-11`, `w-12` (base), `w-33`, `w-34` (head). `-D` rc=101 at both base and head (the spatial-renderer errors at the base; one error in `spatial-engine` at the head). Plain rc=0 at both.

**Step 10, byte check** (`w-60-export.sh` exports, each rc=0, `w-61-export.log`; script `w-10-bytecheck.mjs`, output `w-62-bytecheck.out`, rc=0). Whole output (the 15 echo lines for Display literals and the 5 engine literals are omitted; the script printed them in the file). Lines are as the script printed them:
```
EQUAL (a) 13 source=v0-error-projection_column_duplicated.json message got_bytes=76 want_bytes=76
EQUAL (a) 14 source=v0-error-projection_column_is_geometry.json message got_bytes=115 want_bytes=115
EQUAL (a) 15 source=v0-error-projection_column_is_identity.json message got_bytes=92 want_bytes=92
EQUAL (a) 16 source=v0-error-projection_column_name_not_addressable.json message got_bytes=213 want_bytes=213
EQUAL (a) 17 source=v0-error-projection_column_unknown.json message got_bytes=96 want_bytes=96
EQUAL (a) 18 source=v0-error-projection_empty_list.json message got_bytes=97 want_bytes=97
EQUAL (a) 19 source=v0-error-projection_too_many_columns.json message got_bytes=63 want_bytes=63
EQUAL (a) 20 source=v0-error-projection_type_not_admitted.json message got_bytes=208 want_bytes=208
kernel test function lines 719..861
kernel test refused literals: 8
EQUAL (b) 18 source=skp_projection.rs line 784 (v0-error-projection_empty_list) got_bytes=97 want_bytes=97
EQUAL (b) 19 source=skp_projection.rs line 790 (v0-error-projection_too_many_columns) got_bytes=63 want_bytes=63
EQUAL (b) 17 source=skp_projection.rs line 796 (v0-error-projection_column_unknown) got_bytes=96 want_bytes=96
EQUAL (b) 14 source=skp_projection.rs line 802 (v0-error-projection_column_is_geometry) got_bytes=115 want_bytes=115
EQUAL (b) 15 source=skp_projection.rs line 808 (v0-error-projection_column_is_identity) got_bytes=92 want_bytes=92
EQUAL (b) 13 source=skp_projection.rs line 814 (v0-error-projection_column_duplicated) got_bytes=76 want_bytes=76
EQUAL (b) 20 source=skp_projection.rs line 820 (v0-error-projection_type_not_admitted) got_bytes=208 want_bytes=208
EQUAL (b) 16 source=skp_projection.rs line 826 (v0-error-projection_column_name_not_addressable) got_bytes=213 want_bytes=213
skp.rs refused literals in viewport_query_build_error_of: 1
EQUAL (c) 18 source=kernel/src/skp.rs line 1786 got_bytes=97 want_bytes=97
Display impl lines 214..325
EQUAL (d) 13 source=attributes.rs line 287 got_bytes=80 want_bytes=80
EQUAL (d) 14 source=attributes.rs line 265 got_bytes=115 want_bytes=115
EQUAL (d) 15 source=attributes.rs line 272 got_bytes=98 want_bytes=98
EQUAL (d) 19 source=attributes.rs line 221 got_bytes=71 want_bytes=71
EQUAL (d) 20 source=attributes.rs line 296 got_bytes=219 want_bytes=219
16 New split into 3 sentences
EQUAL (d) 16 prefix source=attributes.rs line 321 got_bytes=9 want_bytes=9
EQUAL (d) 16 s1 source=attributes.rs line 310 got_bytes=75 want_bytes=75
EQUAL (d) 16 s2 source=attributes.rs line 316 got_bytes=79 want_bytes=79
EQUAL (d) 16 s3 source=attributes.rs line 320 got_bytes=50 want_bytes=50
16 joiner literal " " present: true
EQUAL (d) 17 s1 source=attributes.rs line 247 got_bytes=50 want_bytes=50
EQUAL (d) 17 s2 source=attributes.rs line 251 got_bytes=22 want_bytes=22
17 list joiner literal ", " present: true
EQUAL (e) 17 advisor source=ADV-2026-12-15-07 line 51 vs attributes.rs line 256 got_bytes=55 want_bytes=55
(e) advisor literal begins with exactly one space: true
EQUAL (f) 16 engine test full source=attributes.rs line 1100 got_bytes=213 want_bytes=213
EQUAL (f) 16 engine test s1+s3 source=attributes.rs line 1104 got_bytes=133 want_bytes=133
EQUAL (f) 16 engine test s2+s3 source=attributes.rs line 1108 got_bytes=139 want_bytes=139
EQUAL (f) 17 engine test list+advisor source=attributes.rs line 1125 got_bytes=144 want_bytes=144
EQUAL (f) 17 engine test empty list source=attributes.rs line 1129 got_bytes=100 want_bytes=100
New 13 bytes=76
New 14 bytes=115
New 15 bytes=92
New 16 bytes=213
New 17 bytes=96
New 18 bytes=97
New 19 bytes=63
New 20 bytes=208
merge-base origin/release/v0.2 HEAD = 1ead5893d5a5bbe1f74596594087c9f23ce761c8
EQUAL port engine/src/attributes.rs head_lines=157 head_bytes=8895 head_sha256=ef2acdc609a3f398ee59de5f145ca808cc9d7b0f6cc893d7f07dc3cb793b744a main_lines=157 main_bytes=8895 main_sha256=ef2acdc609a3f398ee59de5f145ca808cc9d7b0f6cc893d7f07dc3cb793b744a
EQUAL port engine/tests/b1_projection_hostile_names.rs head_lines=2 head_bytes=62 head_sha256=aebc45cea2211b772daa16c16d44e702e6e3595e17e941c5ab7f59777d5d4c03 main_lines=2 main_bytes=62 main_sha256=aebc45cea2211b772daa16c16d44e702e6e3595e17e941c5ab7f59777d5d4c03
EQUAL port kernel/src/skp.rs head_lines=12 head_bytes=1101 head_sha256=63354e77aad9fa09a11acd813cd84a894f3eac04adc8bf95b2beb0eb36eb8747 main_lines=12 main_bytes=1101 main_sha256=63354e77aad9fa09a11acd813cd84a894f3eac04adc8bf95b2beb0eb36eb8747
EQUAL port kernel/tests/skp_projection.rs head_lines=154 head_bytes=6868 head_sha256=aeaddeec7427542c9648ae62d01aefe2bb805cdd28851b9359e950c43b1b3777 main_lines=154 main_bytes=6868 main_sha256=aeaddeec7427542c9648ae62d01aefe2bb805cdd28851b9359e950c43b1b3777
EQUAL port protocol/skp/SKP-V0.md head_lines=2 head_bytes=642 head_sha256=e1266323c7c9a4ac0dc6d9d5dab2a328de3f7f40c3199fecdd6dfba29a19c9c8 main_lines=2 main_bytes=642 main_sha256=e1266323c7c9a4ac0dc6d9d5dab2a328de3f7f40c3199fecdd6dfba29a19c9c8 (excepted span: the dated note's date, masked in 1 head line(s) and 1 main line(s))
EQUAL port protocol/skp/tests/data/v0-error-projection_column_duplicated.json head_lines=2 head_bytes=169 head_sha256=d872960c8cb2167d1d882374ab92d1b2d71372ab878c21c2d805f6cdccb8e2dd main_lines=2 main_bytes=169 main_sha256=d872960c8cb2167d1d882374ab92d1b2d71372ab878c21c2d805f6cdccb8e2dd
EQUAL port protocol/skp/tests/data/v0-error-projection_column_is_geometry.json head_lines=2 head_bytes=225 head_sha256=153ad167b306a04a4a72eeb8c466587ec1389030f6a8cb534ba9eb7bc5d6f326 main_lines=2 main_bytes=225 main_sha256=153ad167b306a04a4a72eeb8c466587ec1389030f6a8cb534ba9eb7bc5d6f326
EQUAL port protocol/skp/tests/data/v0-error-projection_column_is_identity.json head_lines=2 head_bytes=266 head_sha256=52a60cbafee63575376a6815f57540891f736cf73c12665a4abec773672694c4 main_lines=2 main_bytes=266 main_sha256=52a60cbafee63575376a6815f57540891f736cf73c12665a4abec773672694c4
EQUAL port protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json head_lines=2 head_bytes=518 head_sha256=a1104afbaad13d6911d90bc9657e3a5ac277e079c6822f2b84473f21074c041a main_lines=2 main_bytes=518 main_sha256=a1104afbaad13d6911d90bc9657e3a5ac277e079c6822f2b84473f21074c041a
EQUAL port protocol/skp/tests/data/v0-error-projection_column_unknown.json head_lines=2 head_bytes=219 head_sha256=9674d05e732501aedd8fa23a7be1ed49b89f86b1243aa87b3abd98c4941527c0 main_lines=2 main_bytes=219 main_sha256=9674d05e732501aedd8fa23a7be1ed49b89f86b1243aa87b3abd98c4941527c0
EQUAL port protocol/skp/tests/data/v0-error-projection_empty_list.json head_lines=2 head_bytes=248 head_sha256=d506eb3a604270fb193964a9449faee3a2c4e4ca38a1501bd5f63869515b4fe9 main_lines=2 main_bytes=248 main_sha256=d506eb3a604270fb193964a9449faee3a2c4e4ca38a1501bd5f63869515b4fe9
EQUAL port protocol/skp/tests/data/v0-error-projection_too_many_columns.json head_lines=2 head_bytes=183 head_sha256=7273c74b3c21594e2caf07ba315ed10d9741a17446c294f0eb8949b8e2c8fa4d main_lines=2 main_bytes=183 main_sha256=7273c74b3c21594e2caf07ba315ed10d9741a17446c294f0eb8949b8e2c8fa4d
EQUAL port protocol/skp/tests/data/v0-error-projection_type_not_admitted.json head_lines=2 head_bytes=457 head_sha256=220f279f9467986fe9c354dfed8a94f152e93a035af3bc421c04bcc876c2d760 main_lines=2 main_bytes=457 main_sha256=220f279f9467986fe9c354dfed8a94f152e93a035af3bc421c04bcc876c2d760
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_duplicated.json head_bytes=182 head_sha256=417a47d9fc48b7ab6839ee490f1b22335db1833008ffd9ff19696e9df456cd9d main_bytes=182 main_sha256=417a47d9fc48b7ab6839ee490f1b22335db1833008ffd9ff19696e9df456cd9d
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_is_geometry.json head_bytes=226 head_sha256=5ddbe18ad71a6d122964e346605444282ae66335ea348c48c2a5f1cef7f506b6 main_bytes=226 main_sha256=5ddbe18ad71a6d122964e346605444282ae66335ea348c48c2a5f1cef7f506b6
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_is_identity.json head_bytes=220 head_sha256=3944745622a471f3fdec01943cda8ba95f5048a87de3509cb20edde64359128e main_bytes=220 main_sha256=3944745622a471f3fdec01943cda8ba95f5048a87de3509cb20edde64359128e
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json head_bytes=576 head_sha256=5bfe94b3970ef47435f934924dfd5626781e60dc2fd0774d2f5e6ae7a635acf6 main_bytes=576 main_sha256=5bfe94b3970ef47435f934924dfd5626781e60dc2fd0774d2f5e6ae7a635acf6
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_unknown.json head_bytes=245 head_sha256=9f2e4c108cea1e13b9ffe9ea3d3e0b941305384ff1e0912181dbfaba9b58d4a9 main_bytes=245 main_sha256=9f2e4c108cea1e13b9ffe9ea3d3e0b941305384ff1e0912181dbfaba9b58d4a9
EQUAL fixture protocol/skp/tests/data/v0-error-projection_empty_list.json head_bytes=172 head_sha256=e4584e6623a37d17d375290bcb54fcf599d5db9a09cef8795857c0721c86767e main_bytes=172 main_sha256=e4584e6623a37d17d375290bcb54fcf599d5db9a09cef8795857c0721c86767e
EQUAL fixture protocol/skp/tests/data/v0-error-projection_too_many_columns.json head_bytes=182 head_sha256=2a49126680c756c10297a6d48a03b27a92bbbe9a3aa98102fe1570d1611bf302 main_bytes=182 main_sha256=2a49126680c756c10297a6d48a03b27a92bbbe9a3aa98102fe1570d1611bf302
EQUAL fixture protocol/skp/tests/data/v0-error-projection_type_not_admitted.json head_bytes=543 head_sha256=d1f967433fc6e942a8e621138437b59ee2949629d693670508340ea34dc0ed16 main_bytes=543 main_sha256=d1f967433fc6e942a8e621138437b59ee2949629d693670508340ea34dc0ed16
summary EQUAL=55 DIFFER=0
```
- The port-equality exception is the dated note's date span in `protocol/skp/SKP-V0.md`, masked on both sides by the script. Everything else in that file's added lines is equal.

**Step 11**
- `w-63-cites.log`: verify-cites rc=0, "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)". The only advisory line touching a piece file's name is about `protocol/SKP-V0.md` cited in a draft under `state/drafts/post-tag/`, not a file the piece changes.
- `w-64-quotes.log`: verify-quotes PASS line, "167 checked, 136 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors". Its one line naming a piece file is in `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md`, which the piece does not change. I ran it twice, because the first run's exit code was lost in a backgrounded call: `w-66-quotes-rc.txt` prints `quotesrc=0` (log `w-65-quotes-rc.log`).
- No failing line falls in a file the piece changes.

**Step 12**
- The push exited with no error output beyond GitHub's "Create a pull request" message. I opened no pull request.
- ls-remote: `3e83f456473c336244feea36eea68d65556d7745	refs/heads/cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2`
- `git status --porcelain` prints nothing (0 lines).

**Other items**
- df at the last check: C: above the floor, D: above the floor.
- Files read: the form at M (whole), the ruling ADV-2026-12-18-21 (printed to a width of 900 columns), main's form §4.4, the reviewer's build gate (parts), and `engine/src/attributes.rs`, `kernel/src/skp.rs` (parts).
- Departures from the brief: none beyond the stops and resumptions already reported.
- Off-scope noticed: base `-D warnings` clippy fails in spatial-renderer; the `app_dirs.rs` lint above is in the plain base too.
- Paths needed and not given: none.
- Model: Sonnet 5.5, no override. No context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-build-worker-report-3.md

Refusals: none in this stretch. The only refusal in the whole run is the one in my first report.
