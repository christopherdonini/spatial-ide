TWO GEO KEYS, THE REPAIR: PUBLISHED 09eaa10cf; corrections 7 of 7; M7 as the form writes it: E6 red; engine 9 passed, kernel 2, protocol 35, shell 51; tsc 0; fmt 0; clippy warnings on lines of the piece 0; cites PASS; test-claims PASS; lines against 35c3108a8 58, against 00c2be8e3 1629 of 1527

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-repair-worker-report.md

Commits: (i) d40b943f3 corrections 1-6; (ii) 09eaa10cf correction 7. Pushed (plain git push, own call). Head and porcelain were as briefed at start; porcelain is empty now.

Corrections
1. GeoFact::as_str removed from engine/src/geoparquet.rs (derives kept; the only other callers were in the test). In each_fact_that_differs_is_named_alone the file name and three messages use the Debug form `{fact:?}`. Nothing else changed in that function (rustfmt joined the write( call onto one line).
2. In describeSummaryText.test.ts, the test "carries the label of the row and nothing of a file" and the S6_LABEL constant are removed. W6 replaces the closing comment. S6_LABEL in DescribeSummary.test.tsx is its own constant and is untouched.
3. M7 made in geo_from_kv (engine/src/dataset.rs): a first key that is not UTF-8 or that GeoMeta::parse refuses is skipped (continue), and the next geo key is taken. The tests ran with it in place: a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second FAILED, panicked at engine/tests/two_geo_keys_that_differ.rs line 116. Result: 8 passed, 1 failed. Changed lines are in D:/wt-data/twokeys-repair-1224/r/m7.diff and the log in m7.log. The file was put back from a backup copy, not git, because it carried my uncommitted M7b edit. Porcelain matched its pre-mutation state, checked by diff. The mutation ran on 35c3108a8 plus my uncommitted corrections, and the head named in the new comment is 35c3108a8.
4. M7b label in both closing comments (dataset.rs and the engine test file). One new line beside M1's in the engine test file: M7 (go on to the next key) fails a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second (head 35c3108a8).
5. K1 doc comment in kernel/tests/two_geo_keys_skp.rs: first paragraph is W7.
6. SKP-V0.md: W5 replaces the last sentence of the source.other_geo_keys paragraph. W1 to W4 replace the six sentences in sections 10 to 15. Each old line was counted once per section before the write.
7. In "Last verified at", "at this piece's head" is now "at d40b943f3" in engine/README.md and kernel/README.md. Every pointer of the piece's rows was checked first: both test names exist, Dataset::other_geo_keys exists, and the form path exists. Neither README mentioned GeoFact::as_str.

Runs
- Engine two_geo_keys_that_differ test, rc 0: 9 passed.
- Engine lib a_geo_value_that_is_not_utf8_beside_a_sound_first_is_unusable, rc 0: 1 passed.
- Kernel two_geo_keys_skp, rc 0: 2 passed.
- Protocol fixtures, rc 0: 35 passed.
- Shell vitest (3 files), rc 0: 51 passed. tsc rc 0.
- Clippy rc 0. Its 25 warnings sit on lines this piece does not touch (checked against the diff to 00c2be8e3: dataset.rs line 2540, skp.rs lines 278 and 1086, and others elsewhere).
- cargo fmt --check (workspace) first gave rc 1 on my own test edit. I ran rustfmt on that one file, and it is rc 0 afterwards. frontends/shell/src-tauri fmt is rc 0.
- The engine test was not re-run after that whitespace-only rustfmt change.
- verify-cites PASS and verify-test-claims PASS (1457 claimed tests), both run outside a hold at HEAD 09eaa10cf.

Size (added plus removed)
- Against 35c3108a8, 58 in total. By file:
  - engine/README.md 2
  - engine/src/dataset.rs 2
  - engine/src/geoparquet.rs 12
  - engine/tests/two_geo_keys_that_differ.rs 15
  - frontends/shell/src/admission/describeSummaryText.test.ts 7
  - kernel/README.md 2
  - kernel/tests/two_geo_keys_skp.rs 4
  - protocol/skp/SKP-V0.md 14
- Against 00c2be8e3, 1629 across 49 files. That is the whole piece and does not come from this repair. The brief's "of 1527" is smaller than the count, and 1629 is not 1527 plus this repair's 58. I did not check whether the 1527 was a cap or the earlier count.

Departures
- The brief's hold command used -ExpectedMinutes, which the script does not accept. The first hold failed with "A parameter cannot be found that matches parameter name 'ExpectedMinutes'". My script went on, so the M7 cargo test ran with no hold, with floor checks before and after (both above floor). Your correction arrived afterwards. The later checks all ran in one hold with -Minutes 60 and release -Project SpatialIDE.
- M7 was restored from a copy, not from git (reason in item 3).
- Not touched, as ordered: MANUAL-WALKTHROUGH.md and P1's comment in fixtures.rs.
- The README rows name d40b943f3, the commit of corrections 1 to 6, as ordered.

Refusals: No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (4808 bytes, sha256 3b7457f1f552e13474a6336e1b4bda790aa728a1314fa90ffe985e3d1bd913ce). The full head is 09eaa10cfad1996c0d7c220b9148f222f0a20a5e, and the first of its two commits d40b943f3. The custodian read the changed lines, M7's changed lines and M7's log: they are as reported. The size stop of the form is 1,527 lines; the count at this head goes into the closing amendment. The run of M7 stood outside a hold because the brief named a parameter that the hold script does not have; that fault is the custodian's.
