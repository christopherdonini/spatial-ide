TWO EMPTY COLUMN NAMES BEFORE A COLUMN CALLED C2, main at 677b4485c: the file is refused; values under a wrong name none (P1 shows no values; see P5 below, where the shown `_1` is not the file's own `_1`); controls as known yes; floors held yes

**The answer.** P1 (`""`, `""`, `C2`) does not open. The reviewer's inference that it could open is not borne out on this build.

Every file has `id` and `geometry` first. "Shown" lists the names after those two. Each text value is `col<k>-row<i>`, where k is the column's place among the named columns. Filters are `"<shown name>" = 'col<k>-row0'`.

| File | Names in the file | Result | Shown | `name_in_file` | Values | Filters |
|---|---|---|---|---|---|---|
| P1, the question | `""`, `""`, `C2` | refused | none | none | none shown | not run |
| P2, control | `""`, `C2` | refused | none | none | none shown | not run |
| P3, control | `""`, `""` | opens | `C2`, `_1` | `""`, `""` | each column reads its own position | both admitted, each gives id 0 |
| P4 | `C2`, `""` | opens | `C2`, `C3` | `None`, `""` | each column reads its own position | both admitted, each gives id 0 |
| P5 | `""`, `""`, `_1` | opens | `C2`, `_1`, `_1_1` | `""`, `""`, `_1` | each column reads its own position | all three admitted, each gives id 0 |
| P6 | `""`, `""`, `C2`, `_1` | refused | none | none | none shown | not run |

- `name_in_file` is `None` for `id` and `geometry` in every file that opens.
- For P3, P4 and P5, projecting each column alone and all of them together gave the same first two values.
- P1, P2 and P6 were refused with the same error text, verbatim:

```
source: schema probe: Binder Error: table "read_parquet" has duplicate column name "C2"

LINE 1: SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0
                      ^
```

**What a user would see.**
- P1 and P6: the file does not open. The message names `C2` and says nothing of the empty names.
- P5 (by reading for the screen; no app was run): the column shown as `_1` holds the second empty column's values. The file's own `_1` column is shown as `_1_1`. `name_in_file` does say so for both.

**Step 6: reading, not tested.**
- **Matching is by position.** `names_in_file` in `engine/src/dataset.rs` zips the footer's top-level nodes with the schema fields. `check_names_align` checks only that the counts agree. `name_in_file` is an index lookup.
- **A file like P1 reaches none of it.** It is refused in `probe_schema`, which runs before the names are paired. So it cannot lead a filter, the Attributes view or a bundle to a wrong column.
- **Filters and projections go by shown name.** `admit_projection` and `namespace_admit` find the field whose shown name equals the typed one, and the SQL quotes that name. The file's own names are consulted only to word a refusal when no column is shown under the typed name.
- **P5 therefore has a trap.** A condition on `_1` would be admitted and read the second empty column, not the column the file calls `_1`, with no refusal. This probe did not run that exact condition. `engine/tests/name_in_file.rs` already pins the same behaviour for a shown `name_1` (test E5), so it is existing behaviour and not new here.
- **Attributes view.** The shell's `fileNamesOf` (`frontends/shell/src/attributes/fileName.ts`) maps shown name to file name, so renamed columns can carry a note.
- **Published bundle.** Publish resolves by shown name. A grep of `kernel/src/publish` and `renderer/bundle-viewer/src` found no use of `name_in_file`. So a bundle would likely show `_1` with no note that the file's `_1` is another column.

**What the run does not show.**
- Only text columns, ten rows, `id` first, and the six orders above.
- No other collision, such as two empty names beside a column called `C3`, or an empty first column.
- No app, `describe` through the kernel, Attributes view or publish.
- Why DuckDB assigns these names.
- Nothing on macOS or Linux.

**Scratch test.**
- Copy: `D:/wt-data/c2probe-1226/t/t-03-probe_c2_scratch.rs`, 10212 bytes, sha256 `219f66a388b04bf166d623b03d4bcc2ca8ddab6458ea7cf362d04287cc6188bb`, equal to the worktree file before removal.
- The worktree file is removed. `git status --porcelain` is empty and HEAD is `677b4485ced1bd86f194a26373a8061c558efc1e`.
- It compiled and ran on the first attempt, with two unused-code warnings. The one test passed. It asserts nothing about the answer.

**Made files,** in `D:/wt-data/c2probe-1226/tmp/spatial-engine-name-in-file/`, each unchanged after its open:

| File | sha256 |
|---|---|
| `p1.parquet` | `0cd6e7e85173ab257f86426c654f3f0869d5201b1359dfb9ca583dba6ab164d3` |
| `p2.parquet` | `80343b3321703e585b0b0ecc3966d9d00bf26fe181cc4b8eaf8d5dc17274cb5e` |
| `p3.parquet` | `0688f705069ab82e1c481051799005371d77c5fbb9bf35a36352ad32baf9514e` |
| `p4.parquet` | `8bf1106d007b50a30cd17a672a65c04449f532120c682d5cb6a673c18fcbf734` |
| `p5.parquet` | `6a7970a16e2537e3557613939cc68ece13c661e6054d419687b994f9300a7947` |
| `p6.parquet` | `a5ceb36bc065ced2a62a8eda4d33199fdea69e37b0f5a6081debc26c181a32c8` |

**Hold lines and exit codes.** A shared hold was taken and then released (`D:/wt-data/c2probe-1226/t/m-01-hold.txt`). `floor.sh` read above floor on both drives at the start, inside the hold before the run, and after it. The test run ended `rc=0` (`D:/wt-data/c2probe-1226/t/t-02-run.log`), and the background command exited 0.

**Departures from the brief:**
- The scratch file was not written whole by Write. I byte-copied the header, imports and lines 33 to 123 of `name_in_file.rs` by shell redirection, added one comment line, and appended a tail written by Write (`D:/wt-data/c2probe-1226/t/t-01-tail.rs`). A diff showed the copied writer identical.
- Besides `write` and `shown`, I also copied `sha256_file` and `members` (in the tail).
- The filters use the text written at each position.

**Model and measurement notes.** I observe myself running as `claude-sonnet-5-6`. I know of no model override, and there was no context handoff. This is not a measurement handed to a gate and it makes no performance claim. On the four failure classes:
- It used the engine's public interface (`Dataset::open`, projection, stream, filter admission).
- The results are in the run log named above; no results file is claimed.
- It adds no operator-facing results line.
- The test reached its final line for all six files.

REPORT PATH: state/consults/2026-12-27-two-empty-column-names-before-a-column-called-c2-probe-tester-report.md

No call was refused.

---

**Filed by the custodian as the tester gave it, unchanged. The custodian compared its table with the log of the run: the refusals, the shown names and the values agree. Its case P5 is what item 109 of `KNOWN-LIMITATIONS.md` says of a shown name that another column of the file bears.**
