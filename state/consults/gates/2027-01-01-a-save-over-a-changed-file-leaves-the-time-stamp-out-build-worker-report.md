BUILT at 44bd68926: lines 963 of 1,100 (tests 716 of 720), files 21 of 22; kernel tests 681 of 681; engine descriptor 13 of 13; whole vitest 2065 of 2065 in 167 files; mutations red 27 of 27

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-worker-report.md

Head 44bd6892677ed5670291b167ac637cefdc9a4b95. No line changed and no commit in this part; status empty after the run. Build folder D:/wt-targets/ed-b-0101, through tmp/env-b.sh. The old folder was not read, written or listed.

Hold (UTC 2027-01-01): asked 07:12:03, begin 07:12:06, end 07:29:46. No wait.

Floor readings, both drives: first held; after the engine build held; after npm run build held; last held.

Exit codes: engine test build 0 (compiler line `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`); engine descriptor tests 0; npm run build 0; whole vitest 0; release 0.

Unit run by `date -u`: begin 2027-01-01T07:27:34Z, end 2027-01-01T07:29:44Z.

Counts:
- engine descriptor: 13 passed, 0 failed, 0 ignored (9 in descriptor::tests, 2 + 1 + 1 in three integration files); the other tests are filtered out by the name.
- vitest: 167 of 167 files, 2065 of 2065 tests.
- App.reopen 15 of 15
- App.reopenNotApplied 8 of 8 (no time limit passed)
- App.recover 18 of 18
- App.recording 4 of 4
- App.conditions 14 of 14

Skipped tests: none, in either run.

Compiled in the new folder: 179 "Compiling" lines, 171 names; of this workspace only spatial-engine. Names: adler2 ahash aho-corasick allocator-api2 approx arrow arrow-arith arrow-array arrow-buffer arrow-cast arrow-data arrow-ipc arrow-ord arrow-row arrow-schema arrow-select arrow-string atoi autocfg base64 bitflags block-buffer bumpalo byteorder bytes cast cc cfg-if chrono comfy-table cpufeatures crc32fast crossbeam-deque crossbeam-epoch crossbeam-utils crossterm crossterm_winapi crypto-common digest duckdb earcut either equivalent fallible-iterator fallible-streaming-iterator filetime find-msvc-tools flatbuffers flate2 float_next_after foldhash generic-array geo geo-traits geo-types geographiclib-rs getrandom half hash32 hashbrown hashlink heapless heck http httparse i_float i_key_sort i_overlay i_shape i_tree indexmap integer-encoding itoa jobserver lexical-core lexical-parse-float lexical-parse-integer lexical-util lexical-write-float lexical-write-integer libduckdb-sys libm lock_api log memchr miniz_oxide num-bigint num-complex num-integer num-traits num_enum num_enum_derive once_cell ordered-float parking_lot parking_lot_core parquet paste percent-encoding pkg-config proc-macro-crate proc-macro2 quote rand rand_core rand_pcg rayon rayon-core regex regex-automata regex-syntax ring robust rstar rustc_version rustls rustls-pki-types rustls-webpki rustversion ryu scopeguard semver seq-macro serde serde_core serde_derive serde_json sha2 shlex sif-itree simd-adler32 smallvec snap spade spatial-engine stable_deref_trait strum strum_macros subtle syn tar thiserror thiserror-impl thrift toml_datetime toml_edit toml_parser twox-hash typenum unicode-ident unicode-segmentation unicode-width untrusted ureq ureq-proto utf8-zero vcpkg version_check webpki-roots winapi windows-link windows-sys winnow wkb zerocopy zerocopy-derive zeroize zip zlib-rs zmij zopfli

Logs: D:/wt-data/ed-build-0101/logs/four/ (hold.log, engine-build.log, engine-test.log, npm-build.log, vitest.log).

What this part does not show:
- No app was started: E-UNANSWERED and its mutation, reopen.mjs, recover.mjs, the pictures and walkthrough Part AS are owed.
- Only engine tests whose name holds "descriptor" ran; no protocol crate tests; no clippy.
- The kernel tests were not run again; they stand from the earlier hold on this head.
- The shell mutations were run before main came in and were not repeated.
- The unit run stands in for the kernel with mocks, so it does not show the seam between kernel and shell.

Nothing of mine runs and no hold of mine stands.

No call was refused.

---

*2027-01-01, by ADV-2027-01-01-31: one later build of this piece, the engine's, ended under the floor of its drive. Its output was not used. Everything after the kernel's tests was built and run in a new, empty build folder.*

*The earlier hand-back of the same worker follows, as given before that new folder. Joined by the custodian; both stand unchanged.*

---

STOPPED at 44bd6892677ed5670291b167ac637cefdc9a4b95: lines 963 of 1,100 (tests 716 of 720), files 21 of 22; kernel tests 681 of 681; engine descriptor not run; whole vitest not run; mutations red 27 of 27 run
REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-worker-report.md

## The stop
- Hold asked 06:24:18, begin 06:24:20, end 06:53:21 (UTC). Floor: both above at the start and after the kernel build. After the engine's test build: C above, **D UNDER** (exit 95). Last reading the same. Released, exit 0.
- By the brief's rule the engine build's output is not used. The engine descriptor tests were not run. Step 7 (npm run build, whole vitest) was not started, and I asked for no other hold.
- The kernel tests ran after a build whose floor held; the next reading was the one that found D under.
- That build compiled the bundled database a second time (13 min). That it took D under is my inference, not measured. I removed nothing and did not read the floor again.
- Left to do: `cargo test -p spatial-engine --locked descriptor`, and step 7 (script ready: D:/wt-data/ed-build-0101/tmp/stepB2.sh).

## Read again at the base 7bac2b20b
All stood as the form has them:
- kernel/src/project/mod.rs: save 297, linked 353, open_project 705, check 855, reopened call 876.
- kernel/src/dataset_ref.rs: NOT_REPORTED 74, linked 216, check 321, expect_state 488, parse_observed 619.
- kernel/src/session_history.rs: Open 136, record_step 308, observed 323, linked 328, reached.note 354, reopened 411.
- kernel/src/recovery.rs: adopt_new 1074, adopt_bound 1133, bindable 1169.
- engine/src/descriptor.rs: of 102, differing_components 432.
- frontends/shell/src: App.tsx send 904, handleReopened 1294, strip 2682, Problems 2820; project/reopenNotices.ts 39, 43; project/openProject.ts reopenApply 141; conditions/ConditionView.tsx 21, 57; conditions/ProblemsTab.tsx 15.
- protocol/skp/SKP-V0.md "Every save" 1553; docs/09 "Threats we design for" 23; KNOWN-LIMITATIONS items 76 at 607, 132 at 750.

## Already there and used
SourceObservation::recorded; DatasetRef::linked; the RefCheck that open_project already replies; the spot after rec.reached.note; the step queue; notAppliedMarkRef; styleTransitions; the reopen-notice condition, ConditionView and ProblemsTab; PublishPanel's controls; the reopen tests' rig and helpers; the suite's hooks.

## Commits
79636a6c5 tests first; 0a7c321cc kernel (its message says it was not compiled then); 85423bfaf shell; 3b91943fc documents; 3809ad487 window suite (its message still says Part AR); 44bd68926 main (e65fe7d8d) taken in, my walkthrough part is now AS.

## Built, lines (section 12's figure)
- kernel/src/dataset_ref.rs 22 (22): without_time, the basis text, the header.
- kernel/src/session_history.rs 48 (46): Unanswered, reopened's new argument, the ending in record_step, leaves_time_out.
- kernel/src/project/mod.rs 21 (30): save asks; open_project passes file_differs; comments.
- engine/src/descriptor.rs 2 (2): a doc line.
- frontends/shell/src/project/unanswered.ts 51 (85), new.
- App.tsx 36 (45); ConditionView.tsx 7 (16); ProblemsTab.tsx 5 (5); PublishPanel.tsx 8 (14).
- SKP-V0.md 6 (8); ADR-036 9 (14), Amendment 5; docs/09 2 (4); KNOWN-LIMITATIONS.md 6 (8).
- MANUAL-WALKTHROUGH.md 22 (10); e2e/README.md 2 (4); e2e/reopen.mjs 55 (60).
- project_reopen.rs 285 (235); unanswered.test.ts 61 (70); App.unanswered.test.tsx 288 (230); ConditionView.test.tsx 16 (18); PublishPanel.test.ts 11 (14).

## Section 2, row by row
K = kernel/src/session_history.rs, M = kernel/src/project/mod.rs, A = App.tsx, U = unanswered.ts.
| row | answered by | held by |
|---|---|---|
| 1 | M 361, K 448, K 469 | K1 |
| 2 | A 2473 on, K 369 | K2, A2 |
| 3 | M 888 sets again at each open | reading |
| 4, 5, 6 | K 369-372, M 359-360 | K3, A5 |
| 7 | M 359-360 | K3, K4 |
| 8 | K 469 arguments false | K4 (i) |
| 9 | K 469 only reads | K1 |
| 10 | K 373; ending only after the append (366 on) | K1, K2, A5 |
| 11, 14, 16 | M 888, no branch by route | K5 (copy, re-link); `same` not tested |
| 12, 13 | the existing check | K2, K3, K1 |
| 15 | not built | none |
| 17 | require_live, unchanged | reading |
| 18, 19 | recovery.rs never calls record_step; untouched | reading |
| 20 | no difference, no mark | K4 (iii) for an unchanged file |
| 21 | M 889, observed non-empty | U1; kernel by reading |
| 22 | U standing reads the match in force; M 359 | U3; reading |
| 23 | nothing to do | none |
| 24 | comments at M save and K leaves_time_out | no test, as the form says |
| 25 | existing comparison | K6 |
| 26 | not-reported either way | not run |

## Tests
Kernel: base 79636a6c5, head 3809ad487 (50 of 50), mutations on 3809ad487. Lines are in kernel/tests/project_reopen.rs. At 44bd68926 the file is again 50 of 50.
| test | base | mutation (changed line) | failing line |
|---|---|---|---|
| K1 | red 2206 first save | M: `if false && ...leaves_time_out(..)` | 2206 |
| K2 | red 2225 after a refused step | (i) K filter arm `=> {}` | 2227 after a recorded step |
| | | (ii) K filter ended also before prepare | 2225 |
| K3 | red 2243 ul-k3-filter | (i) filter arm ends both | 2243 ul-k3-filter |
| | | (ii) match arm ends both | 2243 ul-k3-match |
| K4 | red 2261 case (ii) | (i) K condition drops `&& filter`, `&& colours` | 2258 (i) |
| | | (ii) K `filter: file_differs && filter.is_some()` | 2261 (ii) |
| | | (iii) M passes `true` | 2264 (iii) |
| K5 | red 2284 after a re-link | (i) M `relink.is_none() &&` | 2284 |
| | | (ii) M `answer.is_none() &&` | 2302 after the answer copy |
| | | (iii) M writes the old dataset entry | 2284 |
| K6 | (i) green, (ii) red 2325 | (i) descriptor.rs gone-time arm `=> {}` | 2318 (i) |
| | | (ii) as K1 | 2325 (ii) |

Shell: base = the tests' commit; head = single files at 44bd68926 (unanswered 4/4, App.unanswered 5/5, ConditionView 24/24, PublishPanel 58/58); mutations before main came in.
| test | base | mutation | failing line |
|---|---|---|---|
| U1 | file not loadable, no module | claims counted in unansweredAtReopen | unanswered.test.ts:24 |
| U2 | as U1 | afterRecorded drops the dataset compare | :35 |
| U3 | as U1 | standing ignores what is in force | :41 |
| U4 | as U1 | (i) drops `&& applied` | :54 |
| | | (ii) drops both answered flags | :55 |
| A1 | red, line absent | ProblemsTab does not pass beside | App.unanswered.test.tsx:202 |
| A2 | red, no button | press also clears the state | :213 |
| A3 | red, no button | send ends the part in finally | :230 |
| A4 | red, 0 buttons | (i) applied always true | :239 |
| | | (ii) sessionEnded not read | :252 |
| A5 | red, no lines | (i) send drops afterRecorded | :286 |
| | | (ii) export prop ignores the match | :273 |
| C1 | red, ConditionView.test.tsx:265 | beside in the strip only | :265, problems |
| P1 | red, PublishPanel.test.ts:437 | the line's element removed | :437 |
| E-UNANSWERED | not run | K1's mutation, not run | none |

## The two texts and ruled sentences
Script output (D:/wt-data/ed-build-0101/logs/compare.log), at the documents commit: SAME for both form blocks against the approved draft (1478 B, 312 B); ADR above the append, and the appended text; one newline at end; the docs/09 note and the rest of docs/09; item 132's bold clause and the rest (1437 B); item 76's line (410 B); L1, the button and L2 against section 4. Last line: ALL SAME. Main since added its own changes to KNOWN-LIMITATIONS in other places.

## Section 11
- Trace lost (E-UNANSWERED or K1 on the final build): K1 green; E-UNANSWERED not run.
- People pressing without looking: operator row, Part AS, not run.
- Time stamp alone making the line routine: not seen by any test here; nothing weakened.
- Same time and footer kept, or row 25 common: the limit is named in item 132.
- Stops: no new member or literal; no part ends without a written step (K2); my diff changes no styles.css, look.css or condition store; the human's sentence file is not in the diff; I met no second row like 25, and did not search beyond the form's.

## Section 13
- Records beside the button: it computes nothing over records, shows no count; L2 changes no scope.
- Scrolling: one button, holds no value.
- Map: the press sends steps only; A2 asserts no map request and no fit. When the line goes the strip shrinks and the map grows; not tested.
- ADR-006: an answer is a recorded step, not called undoable. docs/01 principle 4: a script sends the same steps.

## Amendment, note and items: true of this build?
- Amendment 1: true (K1, K3, K4). 2: true for the equal value and for save (K2, K1); the recovered-step clause by reading. 3: true (K1, K6). 4: no member or state word added, true; the older version's behaviour is the form's comparison, not run.
- docs/09 note: first sentence true (K1); second is a "can"; third true (K1).
- Item 132: used as saved, true; left out and comes again, true in the kernel (K1, K2), whole window path not run; counts only once kept, true (K2, A3); no-time-stamp case, true (K6); time stamp alone, true (K2, K3); the "does not come" list and the one-card sentence, by reading.
- Item 76: the added sentence true by reading, not run.

## Four clauses I doubt
My context was compacted and I could not re-read my part one report; where these differ, that report holds.
1. L1's ask to check the map, when the filter is marked as not applied: the map does not show it.
2. Item 132, until answered and saved: for that filter there is no button; only Clear or a change answers.
3. Item 132, removal of an off card counting: not run.
4. Item 76, recover first then press: not run.
No word was changed.

## Texts in my own words
Walkthrough Part AS; the e2e/README paragraph; SKP-V0 section 8's dated note; item 132's source comment except the three form sentences; the dataset_ref.rs header bullet; code and test comments, among them ConditionView's head exception; the suite step's messages; commit messages. L1, button, L2, ADR, note and ruled sentences are not mine.

## Checks
| check | result |
|---|---|
| cargo fmt --all --check (44bd68926) | exit 0 |
| clippy | not run, as ordered |
| cargo test -p spatial-kernel --locked | exit 0; 681 passed, 0 failed, 60 ignored, 83 result lines; logs/three/kernel-test.log |
| engine descriptor | not run |
| protocol crate tests | not run, not ordered; no Rust changed there |
| tsc --noEmit | exit 0 |
| npm run build; whole vitest; App.reopen, reopenNotApplied, recover, recording, conditions | not run |
| vitest, extra: ProblemsTab | 5/5 |
| verify:adr-index | exit 0 |
| verify-cites, six documents | exit 0 each; one old advisory, walkthrough line 915 |
| node --check e2e/reopen.mjs | exit 0 (before main) |
| git diff --numstat e65fe7d8d...HEAD | 963 lines, 21 files |

## Posture
- docs/09: gains the approved dated note; no existing sentence changes.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

## Left the form or brief
- K4 (ii) mutation narrows the filter mark only: reopened is not given the file's colours.
- "save does not ask" written as `if false &&`.
- Each build step ran as `--no-run`, a floor reading, then the test command.
- E-UNANSWERED takes no picture; section 10's three pictures are owed by the runs.
- ProblemsTab.test.tsx was not needed.

## Not shown; the tester looks first
1. Whether the button is seen without scrolling the strip at 1366 x 768 with Layers and Inspector open, and at 1024 px. The new element has no style rule of its own.
2. E-UNANSWERED, whole reopen.mjs and recover.mjs, the three pictures.
3. Rows 18, 19, the `same` answer, card removal, the Recover sentences; no test holds a step that passes prepare and then fails to be written.

Worktree D:/wt/ed-build-0101 on the branch, status empty. Nothing of mine runs, no hold of mine stands, nothing published. Model observed: claude-sonnet-5-6, no override.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
