VERDICT: PASS WITH NOTES — the wide-decimal containment form at 4f0a6c61, attempt 3: own attempt-2 finding closed; Doc1 closed; Doc2 closed; labels right; new untrue none; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete

Reviewed: main @ 4f0a6c6160c778b67d2e421573ba9e46ab1401c6, read-only checkout D:/wt/read-main-4f0a6c61. Under the proportional-gates rule this maps to: Correctness, none open. Evidence, none open. Documentation, no must-fix finding. The notes below change nothing in the form.

The form's "### Amendment 2" section matches the fence in ADV-2026-12-19-07. I compared the two by eye, line by line, and did not hash them. I had no shell, so I did not recompute the advisor's sha256.

# 1. My attempt-2 finding C-2: closed by Amendment 2 item 1

**The code my attempt-2 report cited still says what I cited it for at 4f0a6c61.** The line numbers are the same as at ee638476.
- `open_inner` (engine/src/dataset.rs):
  - It still drops the format default when an assertion is given: the `(true, Some(FormatDefault)) => None` arm, lines 458 to 459.
  - It still records `CrsSource::CallerAsserted` as `CrsProvenance::Asserted` with `format_rule_reference` None, lines 494 to 498.
  - It still refuses an unpinned no-`crs` file `CrsUndeclared` when there is no assertion, lines 445 to 451.
- `sanity_check` (engine/src/dataset.rs):
  - `Asserted` still gives `rule = None` (line 1271) and returns NotChecked "no format rule was applied…" at lines 1274 to 1281.
  - That return still comes before the `geo.bbox` return (lines 1291 to 1298), the covering lookup (line 1300), the covering-finding match (lines 1316 to 1333) and `covering_statistics` (line 1336).
- `format_semantics` (engine/src/geoparquet.rs):
  - For a pinned version with the key absent, it still gives `FormatDefault` and `RULE_CRS_ABSENT_DEFAULT` (lines 556 to 571).
  - For an unpinned version it still gives only `undeclared_detail`, with `admissible_crs` and `crs_provenance` None (lines 572 to 581).

**Each clause of item 1, against that code:**
- **"A file with no `crs` key holding such a covering, opened without a caller's assertion, is no longer judged from that covering's statistics or sample": holds.**
  - Without an assertion, a no-`crs` file opens only under a pinned version, as `FormatDefault` with a rule. An unpinned one is refused before `sanity_check`.
  - Under the rule, §2.4's arm sits in the match before `covering_statistics` and the sample.
- **"Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason": holds** once §2.4's arm is built. Line 1291 is not taken, line 1300 finds the covering, and the new arm returns.
- **"where it carries one, the level is read from that member, as today": holds.** See lines 1291 to 1298, which come before the covering.
- **"Opened under a caller's assertion, its level is NotChecked with "no format rule was applied…", as today": holds.**
  - The assertion is admitted over a file with no `crs` key in both cases:
    - pinned: `admissible` is None at line 459;
    - unpinned: the `undeclared_detail` refusal is skipped at line 445, and `admissible_crs` is None from `format_semantics`.
  - It is stamped `Asserted` (lines 494 to 495). `sanity_check` returns at lines 1274 to 1281 before anything else, and the piece does not change this.
  - The elision "…" keeps the code's opening words "no format rule was applied" unchanged and removes no negation or condition.
- **§5's fifth declared change: holds.**
  - The span "holding such a covering," occurs once in the sentence Amendment 1 item 2 gives. With the insertion, its first sentence carries the same qualifier as §1.
  - Its second and third sentences speak only of the unasserted case. Under an assertion today, no `FormatDefaultContradicted` and no covering-derived level arise (the return at line 1274), so nothing true is lost.
- **The Proof sentence: holds.**
  - `open_inner`'s R-C6 comment and arm are at lines 453 to 462.
  - The return in `sanity_check` for `Asserted` comes before line 1291 and line 1300.
  - The proof does not name the step that turns the assertion into `Asserted` (lines 492 to 499). That step is inside `open_inner`, which the proof names, so the proof resolves.

**Where the words differ from mine:**
- **"opened without a caller's assertion" against my "opened under the format's absent-key default and not under a caller's assertion": no difference to the code.** For a file whose `crs` key is absent (`CrsKeyState::Absent`), the only way to open without an assertion is under the pinned default; the unpinned case is refused at line 450. The two phrases therefore pick out the same set of opens. An explicit-null key is not "no `crs` key".
- **In §5, an inserted qualifier instead of my whole rewritten first sentence: same result.** Neither version puts the assertion case into §5's list of changes, which is right, because that case is unchanged.
- **"its level is NotChecked with" against my "its sanity level is NotChecked": no difference.**

# 2. The reviewer's Doc1: closed by Amendment 2 item 2

- **`GeoMeta::parse` (engine/src/geoparquet.rs):** it still reads `columns[primary_column]` and refuses with `GeoMetadata` "`geo.columns.{primary_column}` missing, but it is named as the primary column" (lines 388 to 395). This happens before `encoding` and the rest are read.
- **`columns.d`:** with `columns.d` a copy of D39's `columns.geometry` entry, parse finds the entry and reads it as it reads D39's.
- **Nothing on the way refuses DG first:** between parse and `check_geometry_column` (line 480 of `open_inner`), only these run: admission (lines 445 to 473, as for D39), `probe_schema`, `read_file_names` and `check_names_align`, which compares counts only.
- **`check_geometry_column`:** its type refusal is `EngineError::Source` "geometry column `{geometry_column}` is {}; WKB must be a binary column" (lines 2371 to 2374), still as cited.
- **So WD-13 can go red and green for its own reason only.**
- **Fact for the record:** `check_geometry_column` is in engine/src/dataset.rs, not engine/src/geoparquet.rs as the brief places it. Amendment 2 item 2 names a file only for `GeoMeta::parse`, so this is no defect of the form.

# 3. The reviewer's Doc2: closed by Amendment 2 item 3

Checked against the WD-10 and WD-11 rows of §4:
- **"DI's open is refused (WD-10)":** WD-10 asserts only DI's `IdentityUnusable` refusal and its detail. My attempt-2 item 15 held that DI is refused at the open. I did not re-read the code that raises it, because it is outside this gate's list.
- **"`k` is asserted for DC-N and DC-T by WD-11 (i) and (ii)":** the row reads "`k` usable" for (i) and (ii).
- **"no row asserts the other columns of DC-A or DC-L":**
  - WD-11 (iii) asserts only the `Absent` texts for `ymin`.
  - WD-11 (iv) asserts the open, `covering()` None, `NoCoveringBbox` and the sanity reason.
  - A search of the form finds DC-A and DC-L in only these places: the P0-5 row, the fixtures table, WD-11's row, Amendment 1 item 5's WD-5 bullet and Amendment 2 item 3. No other row names them.

# 4. Labels: right

- **Item 1 (class 5, narrowed by both gates):** right. It narrows the same two sentences Amendment 1 item 2 narrowed as class 5.
- **Item 2 (class 4, as Amendment 1 item 5):** right. It is a fixture detail inside Amendment 1 item 5's class-4 addition.
- **Item 3 (class 5, narrowed by a gate):** right, and as ADV-2026-12-19-07 item 2 rules it.
- I did not re-read the template's class list, which is outside this gate's list.

# 5. Anything new made untrue: none

**A note, not a finding.** It comes from before Amendment 2, which did not make it.
- Read alone, §1's fourth bullet and §5's fifth change would give a DC-A-shaped file (no `crs` key, no `bbox` member, an absent covering path) "the advisor's reason". In fact its reason is today's `Absent` text, from the match at lines 1323 to 1330.
- I hold both sentences true in their context:
  - §1's third bullet reads "An absent path is found first, as today" directly above the fourth;
  - §5's list is headed "for such a column or covering only", and DC-A's outcome is unchanged;
  - WD-11 (iii) asserts the case.
- My attempt-2 report did not name it either. No words are owed for it.

# 6. Posture

- (a) **docs/09: changes nothing.** Amendment 2 changes the form's words and one fixture's metadata only. There is no change to caller text, grants, sockets, network, extensions, the parser or telemetry.
- (b) **The data plane's admission of a consumer under ADR-019 and ADR-020: changes nothing.** No consumer, stream or batch rule changes because of Amendment 2.
- (c) **What the page may call, its commands and `capabilities/`: changes nothing.** No command, capability file or payload shape changes.
- (d) **List complete.** Amendment 2 adds no binary and no code path. DG is written by the fixture support already in the list. My attempt-2 list stands:
  - the shell app (frontends/shell/src-tauri);
  - `slice-host`;
  - `publish-bundle`;
  - kernel/examples time-open and verify-bundle;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of the engine, the kernel and src-tauri.

# 7. Verdict

**PASS WITH NOTES.** C-2, Doc1 and Doc2 are closed, the labels are right and nothing new is untrue. The notes are:
- the location of `check_geometry_column`, an error in the brief only;
- the context note in item 5;
- the comparison of Amendment 2 against the fence was by eye, not by hash.

None of them asks for a change to the form.

# Files read (all under D:/wt/read-main-4f0a6c61)

- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-07-the-wide-decimals-containment-amendment-2-in-the-reviewers-words-a-narrow-third-attempt-of-both-form-gates.md: whole.
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect-2.md:
  - its headings and the lines naming C-2, by search;
  - the sections "Each new sentence against the code", "C-2" and "Posture".
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer-2.md:
  - its headings, by search;
  - the sections "Correctness: blocking" (C1), "Evidence", "Documentation" (Doc1, Doc2) and "Amendment proposed".
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md:
  - its headings, by search;
  - "## Amendments" whole (Amendment 1 and Amendment 2);
  - §1 "The covering", bullets 1 to 4;
  - §5's header and its six declared changes;
  - the WD-10 and WD-11 rows;
  - the fixture rows DI, DC-N, DC-T, DC-A and DC-L;
  - a search for DC-A, DC-L and DI.
  - Departure: the fixture rows, §1's bullets 1 to 3 and the search go slightly beyond the replaced sentences. They were needed to resolve "no row asserts" and the context of the fourth bullet.
- engine/src/dataset.rs:
  - `open_inner`, the part from the asserted axis to the provenance match;
  - `sanity_check`, from its signature to the `covering_statistics` call;
  - `check_geometry_column`, whole.
- engine/src/geoparquet.rs:
  - `GeoMeta::parse`, from its start to `geometry_types`;
  - `format_semantics`, whole.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect-3.md

No call was refused.
