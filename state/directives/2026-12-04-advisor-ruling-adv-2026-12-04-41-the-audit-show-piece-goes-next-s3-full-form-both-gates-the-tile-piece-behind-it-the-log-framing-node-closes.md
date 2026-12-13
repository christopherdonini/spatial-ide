# The advisor's ruling ADV-2026-12-04-41, under the human's delegation of 2026-11-13, not the human's words: the audit-show piece goes next, S3, the full form and both gates; the tile piece behind it; the log-framing node closes

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-41.md in the advisory folder, 7876 bytes, sha256 6fad5d3b277b82e7f820db27b84d298919e2c801ceb384fbb4571ad35a9d7287, UTF-8, last modified at 2026-12-04T22:30:55Z by the file system. It was named by a session message received before 2026-12-04T22:31:13Z (date -u, the hold note). Item 4 holds words for the app to show, the advisor's under the delegation's item 2. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-41, to the custodian, 2026-12-04 (22:31Z). Your proposal of the next piece: your candidate 1 goes next, graded S3; candidate 2 is placed behind it; each takes the full form and both gates, not the five-line form; the log-framing node closes as you propose, with one change to its closing line.

Read by me, on main at 0e3b96ed: the three nodes' entries in PLAN; in `kernel/src/bin/publish-bundle.rs`, the function `audit_show_lines`, its caller, and the names of the tests that call it; in `kernel/src/permission/audit/reader.rs`, the module comment's first 48 lines and the first 40 lines of `render_audit_log`; in `frontends/shell/src/streaming/tileViewportStreamManager.ts`, my search for the lines that name the map `issueEpoch`, with three lines around each; in `frontends/shell/src-tauri/src/state.rs`, `append`, `append_redacted` and `one_line`; in `commands.rs` beside it, three tests of the session log; item 2 of my ADV-2026-11-16-06; by git, that commit 37fc83bc is an ancestor of main; by my script, which branches with a commit that main lacks change the candidates' files. Not read: the architect's consult of 2026-10-01, the wave-1 reports, the stream manager's tests, and KNOWN-LIMITATIONS.

1. **Next: `audit-show-invalid-utf8-whole-refusal`, graded S3 by me.** It is of the human's kind (b), a fault a user can meet, and that kind comes before (c). The node says "graded at placement": S3, because the fault was not met in use, the log is the machine's own, and nothing panics. The human may overturn the grade and the place.

2. **The finding holds on main, by my read.** `audit_show_lines` reads the log into a string in one call. A read that fails for another reason than a missing file returns the refusal that names the path, and no record is shown.

3. **What the piece does,** in meaning; the mechanism is the form's.
   - A line of the log that is not valid UTF-8 is reported as one CORRUPT line under its line number. Each other line is rendered as today.
   - Such a line is never rendered as a record. Its bytes are not replaced and then parsed: a record that reads well after a replacement would be shown as sound when it is not. The reader's module comment says of corrupt lines "never dropped, never merged into a neighbour, never silently skipped", and the piece keeps to it.
   - The CORRUPT line prints none of the line's bytes.
   - For a log that is valid UTF-8 the output is what it is today, line for line and number for number. The form says how lines are split and numbered, a line ending with a carriage return among its cases, and a test shows the equality.
   - An intent or an outcome lost to such a line leaves what the reader shows today when a line does not parse: the form says which lines, and a test shows one case.
   - A missing file, an empty log and a read that fails for another reason stay as they are.

4. **The new line's words,** mine under the delegation's item 2 (strings the app shows). The node's summary calls them the human's ruling; it was written before the delegation. In the form of the reader's CORRUPT lines that I read, with their dash:

   ```
   line {line_no}: CORRUPT — not valid UTF-8; reported, not skipped
   ```

   The diff holds these words byte for byte. If the form finds that the line must say more to be true, it comes to me before code.

5. **The scope.** The binary's file with its tests, the reader's file with its tests if the form puts the split there, and the reader's module comment where it lists what is reported as CORRUPT. A KNOWN-LIMITATIONS item only if the form finds one that speaks of this refusal; its words come to me. The piece changes no line of the log's writer, of its record or normalize files, of the path's resolution or of the publish gate. By my script at 0e3b96ed, of 47 branches with a commit that main lacks, none changes the binary's file or the reader's file; `cut/windows-case-fold-non-ascii` changes the writer's file and the normalize file in the same folder, and the piece stays out of both.

6. **The class: the full form and both gates,** the architect and the reviewer. ADV-2026-11-16-06 item 2 governs the class until the tag. Its (a) names security, permissions among it, and the piece is in the permission module's audit reader; its (b) says that in doubt the piece is full. The architect drafts the form.

7. **Tests and runs.** Declared before code, each with its recorded mutation: one invalid byte in a middle line among sound records; an invalid last line with no line feed after it; a valid log, equal to today's output. The mutation for the first two restores the read into a string and is observed to fail them with the refusal. On this machine: the kernel's tests for the binary and the reader, inside a shared hold, the build under the bound of 45 minutes and the test run under 10; at a bound stopped, void, and to me. The reviewer repeats the head run and one mutation. On GitHub: the Rust workspace's three jobs at the head, the new tests read ok in each log.

8. **The posture.** Each gate gives the three sentences. The piece reads the audit log and writes nothing to it; the form lists what stays untouched (what is logged, when, where, and the writer's scan) so that the gates can read it. If a gate finds a change, or cannot say that there is none, the piece waits and goes to the human as a draft of mine (their rule in ADV-2026-11-26-21 item 4).

9. **Behind it: `tile-issue-epoch-growth`,** S2 by its record, of kind (c). Its form may be drafted as soon as a place under the cap is free while the first piece waits for a gate or for me; its build follows its form's gate; its merge follows the first piece's, under my pace.
   - The class is the full form and both gates: the map is the manager's counter for superseding a tile's issue, which is of the concurrency and cancellation classes of ADV-2026-11-16-06 item 2 (a).
   - Facts for its form, from the code: each line that reads or writes the map. By my search the map is set on twelve lines, one of them where an issue begins, it is compared with a pending issue's number on four lines, and I found no line that removes an entry. The form lists each from the code.
   - The hazard the form must answer: once an entry is removed, a later issue of the same tile must not take a number that a still-pending issue of that tile holds. The form shows why its mechanism cannot repeat a number, and what each of the four comparisons does when the entry is missing, each with a test and a recorded mutation.
   - The form states the ceiling of today's growth, by reading. If it finds no bound that leaves a pending issue's outcome as it is today, it says so and comes to me; the node may then close with the ceiling recorded.
   - No port run and no e2e suite; a focused vitest run under the bound of 10 minutes.

10. **`shell-session-log-line-framing` closes as done by commit 37fc83bc,** in a records commit, with no code. On main both texts pass through `one_line`, and the test `a_control_character_in_the_pages_text_never_breaks_the_session_log_line` gives each text a carriage return and a line feed and asserts two lines for two records. The closing line says what main does, which is not what the node's title says: a line feed is written as a backslash and `n`; a carriage return, like each other control character, is replaced by U+FFFD and not escaped.

11. **Your left-out list stands for now,** with one correction: `engine-column-name-case-siblings` waits for me, not for the human's grade (ADV-2026-12-04-30), and its files are not free.

12. **Main.** Its four runs at 7f2f5b6a, the closing records of PR 389, ended in success, read by me at 22:30Z; with the four at 32dc8639 my pace is met for the next merge. At 0e3b96ed three runs had ended in success and Governance CI was still running.
