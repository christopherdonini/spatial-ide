# The human's second message of 2026-12-18 on the platform runs: the wide decimal decided before the v0.2 tag, a run, an assessment, one question

*Filed by the custodian through a script from the advisor's ruling ADV-2026-12-18-37 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), item 1, which holds the message verbatim between quotation marks, typed by the human to the advisor on 2026-12-18. The text below is that quotation without its outer marks and without the three spaces the ruling sets before each of its lines, byte for byte otherwise (2067 bytes, sha256 697e84bafc71efb2aa43bed75c97216b247be154ad1cdb4dfa7edfb0121e2a9e).*

````text
Fable ran more platform agents at my request; reports are in PLATFORM-RUNS-2026-12-18/ (INDEX.md, second and third batches). They are leads, not gates.

One of them I want decided before the v0.2 tag: wide decimals. Run 5 found it through the engine; Fable reproduced it with DuckDB 1.5.5 alone (REPRO-WIDE-DECIMAL-DUCKDB-2026-12-18.md, same folder). Two findings, kept apart:
1. Wrong decoding. A Parquet decimal with precision above 38 is read as DOUBLE, and where its fixed width is not a multiple of 8 bytes the values are wrong by large factors.
2. Loss of exactness at every width above precision 38, including those that decode right: 9007199254740993 reads as 9007199254740992, so an equality filter on either returns two rows where one was written.
Neither has been run against a build of ours. I ask for:
(a) a reproduction against the bundled engine on release/v0.2 and on main, by exact comparison, with precisions 39, 57 and 76 and the adjacent integers 9007199254740992 and 9007199254740993; and, by reading or by running, whether v0.1.0 is the same. Nothing is assumed about a released binary until then.
(b) an assessment of one containment: every decimal column above precision 38 is set aside by name, whatever its width, for display, filter, style and export, with the file's other columns left usable; and whether the engine's existing parquet_schema read can carry the file's own precision for it.
(c) the result brought to me as one question before the tag, with the options.

The rest waits for its turn. Run 5 also found that a "greater than" filter on a float column returns its NaN rows, and that a duration column loses its unit; neither has a KNOWN-LIMITATIONS item. Run 6 read exported bundles back: each equalled its source bit for bit. Runs 7 and 9 to 11 are pre-reads for a later direction: file them, no action. Run 8 is a sweep for things out of sight: check its group 1 first, in particular that my own wordings from block (vi), which ADV-2026-12-07-05 item 2 ruled go in as strings group G-VI with a form, have no node and no form.
````
