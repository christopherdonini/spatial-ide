# The advisor's ruling ADV-2026-12-12-03, under the human's delegation of 2026-11-13, not the human's words: G3, the two texts of ADV-2026-12-12-02 item 7, ruled against the code at fb0be2f8: ADR-037's note and KNOWN-LIMITATIONS item 87

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-03.md in the advisory folder, 7935 bytes, sha256 ec6e2248f661370e0b06a47f5839573fda228c93ac215684d8d45643d5782e5b, UTF-8, last modified at 2026-12-12T01:59:27Z by the file system. It was named by a session message received before 2026-12-12T01:59:44Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-03, to the custodian, 2026-12-12 (01:59Z). G3 (PR 402) at fb0be2f84e100c2f6e529fd4c83f36738b909976: the two texts of ADV-2026-12-12-02 item 7, ruled against the code at that head.

Read by me: the whole diff from e42549bd to fb0be2f8 (four files); at fb0be2f8, `binding_publish_export` from its entry to its call of `run_export`, the head of `binding_publish_export_e2e_destination`, `run_export` to its body's first statement, `run_exclusive`, `export_with_progress`'s first lines, `Pages::current_page`, and in `page_started` that the number is raised before the end's thread is started; G3's form, Amendment 13 whole and Amendment 11 item 4's declared gap; ADR-037 at that head, §4 and from Consequences to the end; the architect's F1 with its draft; KNOWN-LIMITATIONS at that head, its sections and its last item. A search of the shell's host sources at that head for the prepare command, the pending attempts and the prepare query finds nothing. Not read: the worker's report, which is in a folder I do not open and is not yet filed; your script's checks, which I take as your account; the tests' bodies beyond the diff.

1. **The round is the shape that was ruled.** The number is taken first in both commands. The comparison is the first statement of the body that `run_exclusive` runs, after the registration and before `export_with_progress`. The registry, the exit path and the page end are not in the diff. The gates rule on the rest.

2. **The note appended to ADR-037.** It goes at the end of the file, after item 1 of "Open", with one empty line before its heading. Nothing above it is edited. The words are mine, on the architect's draft, rewritten for the code as it now is.

```text
## Note 2026-12-12 — the export of a new local folder (G3) replaces the publish prepare, and an export runs only for the page that asked for it

*Appended under the advisor's rulings ADV-2026-12-12-02 and ADV-2026-12-12-03, under the human's delegation of 2026-11-13. The words are the advisor's, on the architect's draft in its addendum at e42549bd; none is the human's. Nothing above this heading is edited: §4's row "A publish prepare" stays as it was accepted and is read with this note in its place. This note carries no `path:line`; for the code, the tree is authoritative. Implementation: `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`, Amendment 13.*

1. **The row describes a flow that no longer exists.** From the merge of G3 there is no prepare command, no pending attempt and no 600 s limit. An export is one command: it opens its own native Save picker and, when the picker has answered, does the export.

2. **An export runs only for the page that asked for it.**
   - The export command notes the current page's number when it enters, before it reads its inputs and before the picker opens.
   - While the picker is open the export has registered nothing, so a page end does not reach it: no command can dismiss that dialog.
   - When the picker has answered, the export registers its token and then, before any of its work, compares the number it noted with the current page's. If they differ, the export ends there. It answers `ExportOutcome::Cancelled`, the answer of an export cancelled while it pins, whatever the picker answered. There is no taken-name check, no pin, no grant, no audit record and no write, and no destination is made.
   - It writes one session-log line of fixed words, which carries no handle, path or project identity. An export that runs writes no such line.
   - The new page shows nothing of it.

3. **The order.** The end of a page raises the page's number before it cancels the registered publishes (§3 (i)). An end that lands before the comparison is therefore seen by it. An end that lands after the comparison finds the token registered and cancels it, as the row "A publish, running" has it. No test shows this order; it is read in the code.

4. **How a page ends while the picker is open.** A dev full reload, a suite's `page.reload()` and a navigation by a script in the page end it. The picker is given the calling window as its parent, so that the window takes no input while the picker is open; no run of this project shows that it takes none. If it takes none, Ctrl+R, F5 and the context menu do not end the page then.

5. **The residual named under Consequences holds for an export as for an open.** An export command of the old page that the host begins handling after `Started` has been handled notes the new page's number, so that end is not seen by the comparison.

6. **The debug build's export command**, which the suites call with a destination in place of the picker, notes the number and makes the same comparison.
```

3. **KNOWN-LIMITATIONS.** The sentence takes the file's form for an item. It is item 87: of the forty branches changed most recently, none holds a number above 86. It goes at the end of the file, after item 79's comment, with one empty line before it. The three lines below are the item, byte for byte, their leading spaces included.

```text
87. **A Save picker left open across a reload of the page exports nothing when it is accepted, and the window does not say so.**
    An export opens a Save picker. If the app's page is reloaded while that picker is open, the picker is not closed. When it is then accepted, nothing is exported: no folder is made at the chosen place and no audit record is written. The window says nothing about it. The app's session log gets one line, which says that an export did not run. This is read from the code and pinned by a test of the host; no run of this project shows a reload with the picker open, or that the window takes no input while the picker is open.
    <!-- The advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in ADV-2026-12-12-03 on the code at fb0be2f84e100c2f6e529fd4c83f36738b909976; the case and its fix are ADV-2026-12-12-02 and G3's Amendment 13 (governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md); ADR-037's Note 2026-12-12 says the same of the page's end. Where the code does each clause, by symbol: `binding_publish_export` in frontends/shell/src-tauri/src/commands.rs takes `Pages::current_page` (frontends/shell/src-tauri/src/page.rs) when it enters and opens the picker with `set_parent`; `run_export` in frontends/shell/src-tauri/src/publish.rs makes the comparison first inside the body `run_exclusive` runs, answers `ExportOutcome::Cancelled` and writes `PAGE_ENDED_BEFORE_PICKER_LINE` through `log_fixed_line` in frontends/shell/src-tauri/src/lib.rs. Pinned by `an_export_whose_page_ended_before_its_picker_answered_runs_nothing`. The declared gap on the window's input is G3's Amendment 11 item 4. -->
```

4. **The session-log line's words stand as Amendment 13 fixed them.** They name the common case. An end that lands between the picker's answer and the comparison writes the same line, and so does the debug command, which has no picker. Neither text above quotes the line, so neither says more than the code does.

5. **The commit and the gates.** One worker words commit with the two texts and no other change, then the claims commit of ADV-2026-12-12-01 items 1 and 2, as ADV-2026-12-12-02 item 7 orders. Your script checks each text against this file byte for byte. Both gates read the two texts clause by clause against the code at that head; a clause a gate finds untrue comes to me before any word changes. If the Guardian refuses the append to the ADR, the refusal comes to me whole. Where a later piece's branch adds its own text at the end of either file, the order of the texts is settled at that piece's main-in.

6. Reserved here: nothing.
