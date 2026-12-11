# The engine owner's index: the pointers for identity-scan-refuses-a-null-by-name, lead-data's draft

*Filed by the custodian. The draft of lead-data (Opus), the owner's-index pointers of the form's section 2.7 for `identity-scan-refuses-a-null-by-name`, read at main's 3236c502 in a detached read checkout. It changes no file; the route that applies its lines is the advisor's to rule; by the facts script its first call was at 2026-12-11T11:46:56.365Z and its last at 2026-12-11T11:48:21.374Z, on claude-opus-5-5 alone, its calls Grep 10, Read 8, SubagentHandback 1. Received before 2026-12-11T11:49:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14288 bytes, sha256 59be527f5f60b76af72c5d7f547fd47b5474f66f454850d2fe24a99ac6928392). Nothing is changed.*

---

NULL ENGINE OWNER INDEX: CHANGES 3; SECTION LINES 35/60; OPEN POINTS: none

The three places §2.7 names are in the Owner's index section at the read checkout (3236c502). I found each by its words, not by §2.7's line cites from 20ed759b. Each change edits an existing line, so the section gains no line. Each Old line below is byte-copied, verbatim, from `engine/README.md` at D:/wt/read-1211a. Each New line is that Old line with only the added text.

**Change 1: the Open and admission row** (under "Interfaces this module owns"). T1's pointer goes at the end of the row, after the single-file bracket-name test, the same way that test was added.

Old:
```
  - Open and admission → `spatial_engine::Dataset::open_cancellable`, `spatial_engine::crs`, `spatial_engine::crs_catalog` (`engine/src/crs-catalog.json`), `spatial_engine::identity`, `spatial_engine::AdmissionRecord`, `spatial_engine::GeometryEncoding`, `spatial_engine::Dataset::geometry_encoding`, `spatial_engine::Dataset::declared_geometry_types`, `spatial_engine::Dataset::covering`; on the wire through `protocol/skp/SKP-V0.md` §1 (`open_dataset`, `describe`) · pinned by `engine/tests/covering_case_collision.rs::a_covering_whose_name_matches_two_of_the_files_names_by_case_refuses_the_open_by_name`, `engine/tests/slice.rs::an_assertion_over_a_file_that_declares_a_crs_is_refused`, `engine/tests/identity.rs::a_duplicate_id_column_is_refused_rather_than_admitted_as_identity`, `engine/tests/admission_format_semantics.rs::f1_an_absent_crs_key_admits_under_the_formats_own_rule_with_that_provenance`, `engine/tests/geometry_admission.rs::a_declared_set_selects_the_encoding_or_is_refused_at_open`, `engine/tests/geometry_admission.rs::a_declared_point_set_selects_the_point_encoding_and_other_sets_are_refused`, `engine/tests/geometry_admission.rs::a_declared_line_set_selects_the_line_encoding_and_other_sets_are_refused`, `engine/tests/covering_names_missing_column.rs::a_covering_naming_a_column_the_file_lacks_is_unusable_and_a_bbox_query_refuses_before_any_lease`, `engine/tests/single_file_bracket_name.rs::an_existing_single_file_whose_name_holds_a_bracket_or_a_brace_opens_and_streams_only_its_own_rows`
```
New:
```
  - Open and admission → `spatial_engine::Dataset::open_cancellable`, `spatial_engine::crs`, `spatial_engine::crs_catalog` (`engine/src/crs-catalog.json`), `spatial_engine::identity`, `spatial_engine::AdmissionRecord`, `spatial_engine::GeometryEncoding`, `spatial_engine::Dataset::geometry_encoding`, `spatial_engine::Dataset::declared_geometry_types`, `spatial_engine::Dataset::covering`; on the wire through `protocol/skp/SKP-V0.md` §1 (`open_dataset`, `describe`) · pinned by `engine/tests/covering_case_collision.rs::a_covering_whose_name_matches_two_of_the_files_names_by_case_refuses_the_open_by_name`, `engine/tests/slice.rs::an_assertion_over_a_file_that_declares_a_crs_is_refused`, `engine/tests/identity.rs::a_duplicate_id_column_is_refused_rather_than_admitted_as_identity`, `engine/tests/admission_format_semantics.rs::f1_an_absent_crs_key_admits_under_the_formats_own_rule_with_that_provenance`, `engine/tests/geometry_admission.rs::a_declared_set_selects_the_encoding_or_is_refused_at_open`, `engine/tests/geometry_admission.rs::a_declared_point_set_selects_the_point_encoding_and_other_sets_are_refused`, `engine/tests/geometry_admission.rs::a_declared_line_set_selects_the_line_encoding_and_other_sets_are_refused`, `engine/tests/covering_names_missing_column.rs::a_covering_naming_a_column_the_file_lacks_is_unusable_and_a_bbox_query_refuses_before_any_lease`, `engine/tests/single_file_bracket_name.rs::an_existing_single_file_whose_name_holds_a_bracket_or_a_brace_opens_and_streams_only_its_own_rows`, `engine/tests/identity_null_refusal.rs::a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null`
```

**Change 2: the preregistration list** (under "Governed by"). The list is alphabetical by file name, whatever the folder. The new path goes after `engine/GEOMETRY-POINTS-PREREGISTRATION.md` and before `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`.

Old:
```
  - preregistrations in this module: `engine/ADMISSION-PREREGISTRATION.md`, `engine/ADMITTED-INTEGER-OVERFLOW-SILENT-WRAPAROUND-PREREGISTRATION.md`, `engine/B1-FOLLOWUPS-PREREGISTRATION.md`, `engine/B1-PROJECTION-PREREGISTRATION.md`, `engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md`, `governance/forms/engine/CANCEL-REQUESTED-STAMP-ORDER-PREREGISTRATION.md`, `engine/CLAUSE-COMPOSITION-PROPERTIES-PREREGISTRATION.md`, `engine/CONNECTION-REUSE-RECYCLED-INTERRUPT-FLAKE-FULL-PREREGISTRATION.md`, `engine/CORPUS-REPRODUCIBILITY-PREREGISTRATION.md`, `engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md`, `engine/COVERING-NAMES-MISSING-COLUMN-PREREGISTRATION.md`, `engine/CRS-UNDECLARED-MESSAGE-WORDING-PREREGISTRATION.md`, `governance/forms/engine/ENGINE-CANCEL-BEFORE-EXECUTE-SIBLINGS-PREREGISTRATION.md`, `engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md`, `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`, `engine/GEOMETRY-LINES-PREREGISTRATION.md`, `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`, `governance/forms/engine/LITERAL-ONLY-FLOAT-INTEGER-ARITHMETIC-REFUSED-PREREGISTRATION.md`, `engine/LOD-PREREGISTRATION.md`, `engine/LOD-RELEASE-GUARD-PREREGISTRATION.md`, `governance/forms/engine/LOD-TIER-TESTS-OWN-TIER-FOLDER-PREREGISTRATION.md`, `engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`, `governance/forms/engine/NARROW-INTEGER-ID-UNSTREAMABLE-PREREGISTRATION.md`, `governance/forms/engine/SINGLE-FILE-BRACKET-NAME-REFUSED-AS-PARTITIONED-PREREGISTRATION.md`, `engine/SOURCE-WATCHER-PREREGISTRATION.md` (§2a), `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`, `engine/STREAM-FLUSH-CANCEL-EXIT-PREREGISTRATION.md`, `engine/SUITES-BEYOND-WINDOWS-PREREGISTRATION.md`, `engine/TESTS-CONFIGURED-CONNECTIONS-PREREGISTRATION.md`, `engine/TYPE-WALK-NULL-LITERAL-ARITHMETIC-PREREGISTRATION.md`, `engine/WATCHER-FIRST-READ-PREREGISTRATION.md`
```
New:
```
  - preregistrations in this module: `engine/ADMISSION-PREREGISTRATION.md`, `engine/ADMITTED-INTEGER-OVERFLOW-SILENT-WRAPAROUND-PREREGISTRATION.md`, `engine/B1-FOLLOWUPS-PREREGISTRATION.md`, `engine/B1-PROJECTION-PREREGISTRATION.md`, `engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md`, `governance/forms/engine/CANCEL-REQUESTED-STAMP-ORDER-PREREGISTRATION.md`, `engine/CLAUSE-COMPOSITION-PROPERTIES-PREREGISTRATION.md`, `engine/CONNECTION-REUSE-RECYCLED-INTERRUPT-FLAKE-FULL-PREREGISTRATION.md`, `engine/CORPUS-REPRODUCIBILITY-PREREGISTRATION.md`, `engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md`, `engine/COVERING-NAMES-MISSING-COLUMN-PREREGISTRATION.md`, `engine/CRS-UNDECLARED-MESSAGE-WORDING-PREREGISTRATION.md`, `governance/forms/engine/ENGINE-CANCEL-BEFORE-EXECUTE-SIBLINGS-PREREGISTRATION.md`, `engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md`, `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`, `engine/GEOMETRY-LINES-PREREGISTRATION.md`, `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, `governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md`, `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`, `governance/forms/engine/LITERAL-ONLY-FLOAT-INTEGER-ARITHMETIC-REFUSED-PREREGISTRATION.md`, `engine/LOD-PREREGISTRATION.md`, `engine/LOD-RELEASE-GUARD-PREREGISTRATION.md`, `governance/forms/engine/LOD-TIER-TESTS-OWN-TIER-FOLDER-PREREGISTRATION.md`, `engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`, `governance/forms/engine/NARROW-INTEGER-ID-UNSTREAMABLE-PREREGISTRATION.md`, `governance/forms/engine/SINGLE-FILE-BRACKET-NAME-REFUSED-AS-PARTITIONED-PREREGISTRATION.md`, `engine/SOURCE-WATCHER-PREREGISTRATION.md` (§2a), `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`, `engine/STREAM-FLUSH-CANCEL-EXIT-PREREGISTRATION.md`, `engine/SUITES-BEYOND-WINDOWS-PREREGISTRATION.md`, `engine/TESTS-CONFIGURED-CONNECTIONS-PREREGISTRATION.md`, `engine/TYPE-WALK-NULL-LITERAL-ARITHMETIC-PREREGISTRATION.md`, `engine/WATCHER-FIRST-READ-PREREGISTRATION.md`
```

**Change 3: the "Last verified at" line.** One clause is added at the end, in the line's existing form.

Old:
```
- **Last verified at:** 32c3e807 (every pointer checked at that commit); the test-support row, whose `spatial_engine::fixture` gains `write_zone_texts`, at 979a7d5d; the covering-case pin, the preregistration and item 53 below, at 741d5b3e; the O1 preregistration and its pinned test, at 5d9a7eb3; the Viewport stream row's fetch-site overflow test, at e967da33; the Cancellation row's three execute-window tests, at 2ccac3d1; the preregistration list's two governance paths, at 7b311b11; the Producer trace row's `classify_stamps_producer_cancelled_when_it_returns_cancelled` pointer, at c63e5daf; the preregistration list's literal-only float-integer arithmetic path, at f2955007; the Open and admission row's single-file bracket-name test and the preregistration list's path for its form, at e05a8b90; the Viewport stream row's narrow-integer-id stream test and the preregistration list's path for its form, at b52522c3; the preregistration list's path for the per-run tier folder form, at 36c12ff2; the Cancellation row's two stamp-order pinning tests and the preregistration list's path for the cancel request's stamp-order form, at b33e496d; the Attributes paragraph's admitted text type and the preregistration list's path for the LargeUtf8 and Utf8View form, at cea0ef8c; the Cancellation row's first-interrupt test, at bff2da4b
```
New:
```
- **Last verified at:** 32c3e807 (every pointer checked at that commit); the test-support row, whose `spatial_engine::fixture` gains `write_zone_texts`, at 979a7d5d; the covering-case pin, the preregistration and item 53 below, at 741d5b3e; the O1 preregistration and its pinned test, at 5d9a7eb3; the Viewport stream row's fetch-site overflow test, at e967da33; the Cancellation row's three execute-window tests, at 2ccac3d1; the preregistration list's two governance paths, at 7b311b11; the Producer trace row's `classify_stamps_producer_cancelled_when_it_returns_cancelled` pointer, at c63e5daf; the preregistration list's literal-only float-integer arithmetic path, at f2955007; the Open and admission row's single-file bracket-name test and the preregistration list's path for its form, at e05a8b90; the Viewport stream row's narrow-integer-id stream test and the preregistration list's path for its form, at b52522c3; the preregistration list's path for the per-run tier folder form, at 36c12ff2; the Cancellation row's two stamp-order pinning tests and the preregistration list's path for the cancel request's stamp-order form, at b33e496d; the Attributes paragraph's admitted text type and the preregistration list's path for the LargeUtf8 and Utf8View form, at cea0ef8c; the Cancellation row's first-interrupt test, at bff2da4b; the Open and admission row's identity null-refusal test and the preregistration list's path for its form, at 3236c502
```

**The "Last verified at" clause.** This is the new text at the end of the line in Change 3:
```
; the Open and admission row's identity null-refusal test and the preregistration list's path for its form, at 3236c502
```
3236c502 is short for 3236c5028b4f4ef9b1c1794bf58df7521484a197, the read checkout where I checked both pointers. It is on main after the merge 3c984c08.

**Section line count.** Paraphrase: I counted from the section heading through the last Ceilings row, blank lines included. That is 35 lines before the change and 35 after, since all three changes edit existing lines. The rules line's limit is "At most 60 lines." (verbatim). Result: 35/60.

**Item 4 checks, one line per pointer**
- `engine/tests/identity_null_refusal.rs::a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null`: the file exists at D:/wt/read-1211a. My search found a function with that name, marked as a test (`#[test]` on the line above it), in `engine/tests/identity_null_refusal.rs`. Its name matches the test name in the form's §4 row T1.
- `governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md`: the file exists at D:/wt/read-1211a, since I read parts of it. This pointer is a path with no symbol. Its heading, verbatim: `# Preregistration: identity-scan-refuses-a-null-by-name (full form)`.
- The "Last verified at" clause adds no new pointer. It names only the two pointers above.
- No pointer names the refusal's place in `engine/src/dataset.rs`, so I did not search that file.

**Files read** (all under D:/wt/read-1211a)
- `engine/README.md`: the Owner's index section, whole, including its rules line and its "Last verified at" line. Before that, one search for the file's headings.
- `governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md`, in part:
  - §2.7, whole.
  - §4's row T1: one line, found by search.
  - §7, whole (Estimate, Scope and Counting).
  - Amendment 11: the whole amendment (items 1 to 5), slightly more than item 3 alone.
  - My searches for headings and for "2.7" also showed the heading lines and one line of Amendment 6, item 3. I did not read the rest.
- `engine/tests/identity_null_refusal.rs`: by search only, for function names.
- `engine/tests/identity_null_refusal_scan_count.rs`: by search only, for function names. I need no pointer from it.
- I did not read `kernel/README.md`'s Owner's index. My definition asks me to read it first, but the brief's read list does not name it, so I kept to the brief. The task touches only the engine index.

**Paths needed and not given:** none.

**Notes** (paraphrase):
- §2.7's line cites from 20ed759b are each one line above the place they name at 3236c502. I found each place by its words.
- §7's Scope table lists `engine/README.md` with about 6 lines. Amendment 11, item 3 says these pointers are written on main after the merge. The route for applying them is the advisor's to rule.

**sha256:** not computed. I wrote no file and ran no command; the custodian hashes the filed bytes.

REPORT PATH: state/drafts/2026-12-11-identity-scan-null-engine-owners-index-lead-data-draft.md

No call was refused.
