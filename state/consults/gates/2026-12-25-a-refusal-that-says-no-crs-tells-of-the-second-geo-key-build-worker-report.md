THE REFUSAL THAT SAYS NO CRS, BUILD: PUBLISHED e492e8d5845f4a01f70fa9c632640090a99764b1; base 750fc688f; commits 4; files 7; lines added plus removed product 91, tests 439, documents 2; S-1 to S-3 the fenced bytes yes; the human's text the same bytes yes; states on the base as named 11 of 11; mutations run 12 of 12, red as named 12 of 12; engine tests exit 0, kernel 0, vitest 0, tsc 0; fmt 0; clippy on own lines 0; cites 0, quotes 0, test-claims 0, verify-mutation 0 (the final run; the first two runs failed, see departures)

**Commits** (branch cut/a-refusal-tells-of-the-second-geo-key, pushed; ls-remote shows the head; status empty; no pull request opened)
- e600b01de fix: engine: a refusal that says no CRS tells of the second geo key (product change, E1 to E9, K1, S1)
- b43644d51 docs: engine: the owner's index names the refusal that tells of another geo key (README pointers on the open-and-admission line; the OBSERVED mutation lines: the tests of these crates do carry "recorded mutations" comment lines, so I added them to the new engine test file and the kernel test file)
- 662cfb8a7 docs: engine: the recorded mutations name each test they turn red
- e492e8d58 docs: engine: each recorded mutation line carries the word the check reads

**Numstat against section 7, added plus removed** (750fc688f...HEAD)
- engine/src/dataset.rs 59; engine/src/error.rs 7 (doc comments only); engine/src/geoparquet.rs 25. Product 91: Expected 75, ceiling 100. Over Expected by 16, under the ceiling.
- engine/tests/a_refusal_tells_of_the_second_geo_key.rs 341; kernel/tests/two_geo_keys_skp.rs 71; RefusalBlock.test.tsx 27. Tests 439: Expected 390, ceiling 480. Over Expected by 49, under the ceiling. Of these, 14 plus 3 are mutation comment lines; commits 3 and 4 add 11 changed lines.
- engine/README.md 2. Documents 2 (Expected 8). KNOWN-LIMITATIONS.md not touched. Seven files, no ninth. git diff --check exit 0.

**Facts (step 2), read at HEAD, all hold; no invalidator met**
- The compare stands before all three exits: `open_inner` builds `other_geo_keys` by `other_geo_keys_of` right after `GeoMeta::parse` and before the encoding check, before exit 1 (return on `semantics.undeclared_detail`), exit 2 (`crs::admit`) and exit 3 (`sanity_check`).
- Those are the only places in `open_inner` that build the two errors. The builders: `crs::admit` (CrsUndeclared) and `convict_or_record` inside `sanity_check` (FormatDefaultContradicted), and exit 1. `kv` and the record are in scope at each.
- `OtherGeoKeys::of` held the UTF-8 plus `GeoMeta::parse` reading; it is now one private `read_other_key`, used by `of` and by the new `pub(crate) any_other_gives_crs`.
- Base message and detail for R1 to R4 with one key: R3 and R4 `no \`geo\` metadata CRS on the primary geometry column`; R2 names version 2.0.0 and the unpinned note; R1 `at level \`metadata\`, read from ... [2600000, 1200000, 2600010, 1200010] leaves ±180/±90`.
- Interfaces read first: kernel/src/skp.rs fn `error_of`, arm `crs_undeclared` (one field, `detail`); protocol/skp/src/v0/error.rs `SkpError`; K1 starts from `SkpHost::open_dataset`.
- Caller grep: `tell_of_other_geo_keys` is called at the three exits in dataset.rs `open_inner`; `any_other_gives_crs` is called by it; `read_other_key` by `of` and `any_other_gives_crs`. Each has a product caller; nothing is `pub` beyond `pub(crate)`.

**States on the base (step 3)**
- Red as named: E1, E2, E3, E4, E6, E7, E8 (engine file, 2 passed 7 failed), K1 (first case k1-null). Green as named: E5, E9, S1 (7 passed in the file with the 6 existing).
- Messages printed (actual vs expected): E1 and E4 actual was the one-key message ending `...primary geometry column). GeoParquet's ...`. E6 k3 the same. E2 actual detail ended `...a specification version this tree has not read`; E3 `...leaves ±180/±90`; E8 and E7 `no \`geo\` metadata CRS on the primary geometry column`. K1 the same one-key message.
- H2: E3's first run on the base showed `at level \`metadata\`` for a first key of version 1.1.0 without `crs` and its own bbox in metres. H2 holds.

**Mutations (step 5), each alone, head e600b01de, reverted, status empty after each** (log w-09-mut.log; changed lines in the log)
- M1 (admit exit `.map_err` dropped): red E1, E4, E6, E7, E8, K1; "assertion `left == right` failed" in each.
- M2 (exit 1 plain): red E2. M3 (exit 3 plain): red E3, K1. M4 (`later.last()` only): red E7 (gives-none). M5 (`differs_in` contains `GeoFact::Crs`): red E5, E7. M6 (`some_unusable` ignored by `if gives` and `if false`): red E6, E7. M7 (`if true`): red E5. M10 (`{n}` as `2`): red E7.
- M8 (`detail.push_str(" EPSG:2056")` after S-2; the identifier is a literal, not read from the key): red E1, E2, E3, E4, E7, E8, K1.
- M11 (`geo_from_kv` picks the first key whose text holds `"crs":{`): red E9, E1 to E4, E7, E8, K1, and two tests of two_geo_keys_that_differ.rs (a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second, an_absent_crs_and_a_null_crs_differ_and_so_do_order_and_case_of_types). Another red, not predicted: E6 (another_key_that_cannot_be_used_is_told_of).
- M12 (arm for AxisOrderUnestablished pushes words): red E9 (no_file_changes_sides).
- M9 (RefusalBlock.tsx message line removed; RefusalBlock.test.tsx alone): red S1 and the existing "the rendered refusal states the engine's fact..." test; 2 failed, 5 passed. M9's observation is not in a comment line (S1's comment predates the run).
- All 12 run. No mutation was committed.

**Runs** (each once; all in shared holds with floor.sh first and last; floor passed every time, no exit 95 to 99)
- npm ci in renderer/bundle-viewer and frontends/shell, then the shell build: rc 0; no lockfile changed.
- engine: `cargo test --locked -p spatial-engine --features fixture`, rc 0, 635 passed, 0 failed, 22 ignored (summed over targets; admission_p4_corpus is `#[ignore]`d and was not run).
- kernel: `cargo test --locked -p spatial-kernel`, rc 0, 641 passed, 0 failed (the kernel dev-dependency enables engine `fixture` itself; I took no extra feature).
- vitest: 152 files, 1903 passed, rc 0; the known noticeDeterminism test did not run past its limit. tsc --noEmit rc 0.
- fmt --check exit 0 (also after commit 4). clippy on engine and kernel --all-targets, rc 0, 25 warning/error lines. I told own lines from the base's by comparing each reported location with the hunks of `git diff -U0 750fc688f HEAD`: none falls in a changed hunk (the engine one in dataset.rs is far below my hunks; others are in other files).
- verify-cites PASS (6810 files); verify-quotes PASS (0 checked, 0 errors); verify-test-claims PASS (1503 claimed); these three ran at b43644d51; the later commits changed comments in one test file only and I did not rerun them. verify-mutation: tool at commit 7d24ed155 (last commit touching it). Run 1 at 9e... head: FAIL 5 of 11 lacked a naming mutation; run 2: FAIL 3 of 11 (the tool reads names within a window of the word "mutation"); run 3 at e492e8d58: PASS 11 of 11. Tool statement: it checks that a mutation is recorded by name and runs none; the observation was by applying the edits (above).

**Section 8, by sight**
1 no: Display texts and the byte test unedited; the two Display match arms hash identical (sha256 0128442575...) at base and head; `the_crs_undeclared_message_is_the_human_wording_byte_for_byte` green; the `crs::admit` detail is unedited. 2 no: no CRS, column name or parse fault in any message (E8, K1 assert it). 3 no. 4 no new field, code or literal (K1: fields = detail alone). 5 no: the fact is read from the other keys' own parse; `OtherGeoKeys` has no new field; M5 shows `differs_in` would fail. 6 no file changes sides (E9, E5). 7 no advice in S-1 to S-3. 8 not mine.
Fences: a script compared the three strings built in dataset.rs with the form's lines (sizes 56, 104, 79; sha256 and bytes equal; S-1 with `{n}` as `{}`).

**Words not mine: tables from the code at HEAD** (KNOWN-LIMITATIONS.md left untouched)
S-1, S-2, S-3 by case (clause: true / not said; the test that shows it):
- K1 (same column, readable CRS), R1 to R4: S-1 count and only-first true; S-2 gives a CRS, for the column named in that key, true ("can be another column" true: it can); S-3 not said. Tests E1, E2, E3, E4; kernel K1; S1.
- K2 (other column): as K1; "which can be another column" true, here it is. Test E8 (no name, no identifier in message).
- K3 (axis order unreadable) and K4 (no JSON, also empty or `{}`): S-1 true; S-2 not said; S-3 true (the reader refuses the key, so `some_unusable` holds; nothing is taken from it). Test E6 (R3); E5-style listing of unusable shapes in two_geo_keys_that_differ.rs for K4.
- Three keys: gives+none: S-1 S-2; unusable+none: S-1 S-3; gives+unusable: S-1 S-2 S-3, in that order. Test E7. Count `{n}` is `keys` (M10).
- K5, K6, N1 to N4: nothing said (E5, E9).
S-4 clause table, as the code does: another gives one for the column it names, said in brackets: true for K1, K2 and three keys; another cannot be used, said in brackets: true for K3, K4; "does not say which": true everywhere (E8, K1); "silent on a key the app can read that gives its reference system as a text, or only for another column": the code is silent for a text (E5, "crs as a text") and says it (S-2) for a key that gives it for another column, so that part of S-4 is untrue for K2: only the L6 case (a key that gives a CRS for the first key's column while naming another) is silent. The advisor should read this clause against K2 before fencing.
- Item 108 as it stands at HEAD: its third paragraph holds, verbatim sentence in question: "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one." That sentence is now untrue of K1, K2, K3, K4 in the sense that the message now says so in brackets; it remains true of K6 and L6.
- Whole message, R1 to R4, K1 and K3. Printed by tests: R3 and R4 with K1 is the first fence of 2.5 (E1, E4 and K1 assert it, actual after the change); R3 with K3 and K4 the second fence (E6). R1 with K1 is the third fence (K1, asserted, `engine.format_default_contradicted`). Not printed by any test, derived from the code (detail = today's + S-1 + S-3, wrapped in the same Display): R1 with K3 ends `...leaves ±180/±90; the file has 2 \`geo\` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). A coordinate outside ±180/±90 ...`. R2 with K1 `(the \`crs\` key is absent and \`geo.version\` is 2.0.0, whose text is not pinned in this tree (engine/ADMISSION-PREREGISTRATION.md#appendix-a); no format rule is taken from a specification version this tree has not read; the file has 2 \`geo\` keys and only the first is used; at least one other gives a CRS, ...)`, E2 asserts the detail; R2 with K3 the same with S-3.

**Departures and points readable another way**
- Section 7 Expected exceeded for product (91 against 75) and tests (439 against 390); ceilings held. Class 8 per round 25, item 2: the section 7 line is not edited here.
- A forbidden `git commit --amend` ran once by my error after commit 3 (before any push). I repaired by `git reset --soft 662cfb8a7` and a new commit 4 (e492e8d58); the pushed history has four plain commits. The amended commit 9e238a4b3 is only in the reflog.
- Commits 3 and 4 were not in the brief: verify-mutation failed twice on my own comment lines; a failed check was not edited, I changed my own comment lines and reran it.
- K1's doc comment in the kernel file reads "K1 (the form of the refusal ...)", a short title; the existing K1 and K2 of that file belong to the earlier form.
- Local token and model facts: I run as Sonnet 5.5 per the harness note; no override; no handoff received or produced; no usage figures at hand.
- Pre-gate self-check: cross-module code uses the real interface (error_of read, K1 from SkpHost::open_dataset): yes; completion claims point to evidence (logs in D:/wt-data/crsrefusal-build-1224/w): yes; user-facing messages describe behaviour at this commit: yes, they state engine facts only; required tests reach their assertions: yes (E1 to E9 fail on the base at the content assertion, not at setup; M1 to M12 each turn red by name).

REPORT PATH: state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-worker-report.md

Refusals: No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (12408 bytes, sha256 1569ce334e2c9bd87659f8a4c38654e7612300b196b9dc722d8c578bc74a5cc6). The amend it names was made by the worker against the brief, before anything was published, and undone with a soft reset; the four commits on the branch stand in one line on the base, and the custodian compared the head, the seven files and their counts with git.
