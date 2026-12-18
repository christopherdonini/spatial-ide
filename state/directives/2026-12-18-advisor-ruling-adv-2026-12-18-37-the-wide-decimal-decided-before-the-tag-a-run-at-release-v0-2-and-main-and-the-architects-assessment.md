Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. The human's second message to me of today on the platform runs. They want the wide decimal decided before the v0.2 tag and ask for three things. This ruling orders the first two and changes ADV-2026-12-18-35 items 6 and 7 where it says so.

Read by me: the reproduction file as it stands now, with its part added at about 17:10Z, whole (13929 bytes, sha256 83ff75d4dab9c222912a43d98eb7c45266c266463aeac57ce222f0900b73fe34); the index's third batch. By my own search: the engine's source holds a `parquet_schema` statement at the docs-only piece's head a6f8a7ad and on main, and none at the tag v0.1.0. Not read: runs 7 and 9 to 11.

1. **The human's message to me of 2026-12-18, the second on these runs, for filing, verbatim:**

   "Fable ran more platform agents at my request; reports are in PLATFORM-RUNS-2026-12-18/ (INDEX.md, second and third batches). They are leads, not gates.

   One of them I want decided before the v0.2 tag: wide decimals. Run 5 found it through the engine; Fable reproduced it with DuckDB 1.5.5 alone (REPRO-WIDE-DECIMAL-DUCKDB-2026-12-18.md, same folder). Two findings, kept apart:
   1. Wrong decoding. A Parquet decimal with precision above 38 is read as DOUBLE, and where its fixed width is not a multiple of 8 bytes the values are wrong by large factors.
   2. Loss of exactness at every width above precision 38, including those that decode right: 9007199254740993 reads as 9007199254740992, so an equality filter on either returns two rows where one was written.
   Neither has been run against a build of ours. I ask for:
   (a) a reproduction against the bundled engine on release/v0.2 and on main, by exact comparison, with precisions 39, 57 and 76 and the adjacent integers 9007199254740992 and 9007199254740993; and, by reading or by running, whether v0.1.0 is the same. Nothing is assumed about a released binary until then.
   (b) an assessment of one containment: every decimal column above precision 38 is set aside by name, whatever its width, for display, filter, style and export, with the file's other columns left usable; and whether the engine's existing parquet_schema read can carry the file's own precision for it.
   (c) the result brought to me as one question before the tag, with the options.

   The rest waits for its turn. Run 5 also found that a "greater than" filter on a float column returns its NaN rows, and that a duration column loses its unit; neither has a KNOWN-LIMITATIONS item. Run 6 read exported bundles back: each equalled its source bit for bit. Runs 7 and 9 to 11 are pre-reads for a later direction: file them, no action. Run 8 is a sweep for things out of sight: check its group 1 first, in particular that my own wordings from block (vi), which ADV-2026-12-07-05 item 2 ruled go in as strings group G-VI with a form, have no node and no form."

2. **Filing.** Runs 9 to 11 are filed as ADV-2026-12-18-35 item 2 has it, and nothing is ordered on them. The reproduction file has grown since my last ruling: it is filed as it stands now, at the figures above. By my search the four files hold no profile path and no address. The sweep's group 1 and group G-VI are ruled in ADV-2026-12-18-35 items 3 and 4, which stand.

3. **The human's (a): the run.** It takes the place of the run of ADV-2026-12-18-35 item 7 and keeps that item's terms: an agent of the project, a worktree of its own for each commit, nothing committed or pushed, no dependency added, no lockfile changed, nothing installed on the machine, the machine's holds and the disk floors as always. If the files cannot be written with what the lockfile already holds, the agent says so and stops, and it comes to me at once.
   - **Where:** the bundled engine at the tip of `release/v0.2` and at main's tip of that hour, the same probe and the same files at both.
   - **Files:** decimal columns of precision 39, 57 and 76, and one of precision 38 as the control. Each holds, among its values, the adjacent integers 9007199254740992 and 9007199254740993, the values 1 and -500, and a null. The report says how each file was written and gives each column's physical type and length as the file holds them.
   - **Through the calls the app uses:** the open and the type it reports for each column; the stream with a projection; a filter admitted and drained.
   - **By exact comparison:** each value delivered is set against the value written as exact decimal text, with no tolerance, and each is marked equal or not. For an equality filter on each of the two adjacent integers and on -500, the ids delivered are set against the ids written. The two findings are reported apart: values wrong at a width that is no multiple of 8 bytes, and exactness lost where the width decodes right.
   - **v0.1.0:** by reading at the tag, the DuckDB version in the lockfile, where the open takes each column's type from, and the admitted attribute types, each set beside the same at `release/v0.2`. The report says in so many words that no released binary was run. If the reading cannot say that the tag is the same, the probe is run at the tag as well, as a third run under the same terms.
   - The float column with NaN and the duration column of ADV-2026-12-18-35 item 7 stay in the run at `release/v0.2`, as one more file. They delay nothing of the above.
   - The report is filed as a consult with the probe whole, every command whole and the output whole.

4. **The human's (b): the architect's assessment, by reading,** at the tip of `release/v0.2` and on main, with the run's report in hand. It answers:
   - The containment as the human states it: every decimal column of precision above 38 is set aside by name, whatever its width, for display, filter, style and export, and the file's other columns stay usable. For each of the four: where a column is admitted or refused today, and whether one refusal at one place covers it or each path needs its own.
   - Whether the engine's existing `parquet_schema` read can carry the file's own precision for it: what that statement selects today, what it would have to select, and what a nested column or a file of many columns does to it.
   - What the user would then see for such a column, set beside what they see today for a decimal of precision 38 or less, and whether any new string is needed. It proposes no string.
   - What changes on the wire and in a project or a bundle already saved from such a file, if anything.
   - The size of the change: files, a rough count of lines, tests, and the class of the piece. Whether the same change fits the branch and main alike.
   - The three posture sentences as far as a reading can give them.
   - What it cannot say without a run, named.
   - It also drafts KNOWN-LIMITATIONS item 104 as it would read if v0.2 ships holding the fault, each clause signed by the run's output or by the branch's code. The draft comes to me before any commit.

5. **The human's (c) is mine.** When the run's report and the assessment are filed, I bring the human one question with the options. No form is drafted for a fix, on the branch or on main, before their answer. The S1 node of ADV-2026-12-18-35 item 6 stands; its two first steps are items 3 and 4 above.

6. **In place of what ADV-2026-12-18-35 item 7 says after its run:**
   - Item 104 waits for the human's answer. Numbers 104 and 105 stay kept for these two faults, and main's next free number stays 106.
   - Item 105, NaN under "greater than", waits for its turn, as the human says: the architect drafts it after item 4 is filed. If I have ruled it before the docs-only pull request opens, it enters by one further commit and the reviewer reads that commit alone; if not, it goes to main.
   - The docs-only piece does not wait for any of this. Its gate's second attempt goes ahead, its pull request opens when that attempt has passed, and it comes to me for the merge check.
   - The cut-off of 2026-12-20 at 18:00Z is withdrawn. The tag waits for the human's answer on the wide decimal, by their own word.
   - If the run does not show a fault at the branch's code, it comes to me at once.

7. **Order.** Items 3 and 4 come before every other new work. The docs-only piece's own work goes on beside them.

Work this ruling orders: the filing of item 2; the run of item 3 and the assessment of item 4, in the node of the wide decimal that ADV-2026-12-18-35 item 6 opens. No new node.
