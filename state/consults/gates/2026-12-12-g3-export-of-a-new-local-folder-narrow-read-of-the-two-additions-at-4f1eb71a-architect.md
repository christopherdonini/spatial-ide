# G3 (cut/g3-export-of-a-new-local-folder): the architect's narrow read of the two additions at 4f1eb71a, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), G3's narrow read of the two additions at the words commit, under ADV-2026-12-12-04 item 8; by the facts script its first call was at 2026-12-12T03:03:07.733Z and its last at 2026-12-12T03:06:17.218Z, on claude-opus-5-5 alone, its calls Read 40, Grep 40, SubagentHandback 1. Received before 2026-12-12T03:06:50Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10349 bytes, sha256 b899d4f4d614db86f18c336fb6372710e58c8cb48388d16090f1fa44476892a4). Nothing is changed. Its F1 goes to the advisor before any word changes, with the reviewer's finding 1.*

---

G3 NARROW READ OF THE TWO ADDITIONS AT 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6, ARCHITECT: PASS WITH NOTES; the two files alone: yes; additions true at W: 15 of 15 clauses; F1 answered: yes; posture in those points and effects alone: yes; findings: 1, of which before the merge: 1; read cut/g3-export-of-a-new-local-folder @ 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6

**Verdicts under AUTONOMY §22:**
- **Correctness: pass.** W changes no code. All 15 clauses of the two additions are true against the code at W.
- **Evidence: pass.** No new measurement or run claim is made. The additions rest on reading the code, and they say so by naming symbols.
- **Documentation: one finding, F1.** It does not block. It is must-fix before the merge.

## 1. The commit

**W changes ADR-037 and KNOWN-LIMITATIONS.md, and nothing else.**
- `words2.patch` has exactly two file diffs. The worker's numstat matches them: 1/1 for KNOWN-LIMITATIONS.md and 2/0 for ADR-037.
- **ADR-037.** The hunk header `@@ -212,3 +212,5 @@` keeps item 6 as its last context line, with nothing after it. It adds one empty line and then item 7, at the end of the file. No `-` line exists, so nothing above item 7 is edited.
- **KNOWN-LIMITATIONS item 87.** The only change is one `-`/`+` pair, the comment line. The new line is the old line, unchanged up to "…Amendment 11 item 4.", followed by the new sentence group and then ` -->`. The item's own sentences are untouched context.
- **Against the ruling.** I compared both additions with the fenced text of ADV-2026-12-12-04 items 2 and 3 by reading, and they agree. I cannot compute hashes: the sizes and sha256 values in `words2-manifest.json` come from the custodian's script, as the worker reports.

## 2. The additions, clause by clause, against the code at W

**ADR-037, Note 2026-12-12, item 7**
1. "An export whose key another export of the same open dataset still holds registers nothing": **true.**
   - The key is `prepare_cancel_key(&dataset_handle)` in publish.rs.
   - Each open mints a fresh handle (`DatasetHandle::mint()` in `open_under`, kernel/src/skp.rs, from the OS CSPRNG in protocol/skp/src/v0/handles.rs). So an equal key means the same open.
   - `run_exclusive` returns `None` when `RunningPublishes::try_insert` answers `false`. `try_insert` checks and inserts in one critical section and leaves the token already held untouched.
2. "and answers `ExportOutcome::ExportRunning`": **true.** `run_export`'s `None => Ok(ExportOutcome::ExportRunning)`.
3. "on an ended page as on a live one": **true.** `try_insert` comes before `body(cancel)`, and the page check (`page_current`) is inside the body.
4. "It makes no comparison": **true.** The body, and so `page_current()`, is never called.
5. "writes no session-log line": **true.**
   - The only session-log write on this path is `log(...)` inside the body.
   - commands.rs writes no `.append(` on the export path.
   - Nothing in `run_exclusive` logs.
6. "and does none of the export's work": **true.** `spawn_blocking(export_with_progress …)` is inside the body, and no progress event is emitted. The inputs and the picker come before registration, which is item 2's own framing of "its work".
7. "Item 2's third and fourth points are read with this": **true.** Item 2's third point is "registers its token and then … compares", and its fourth is "It writes one session-log line". These are the two points item 7 qualifies.
8. "The page's Export section starts no such export": **true.**
   - The section is one `PublishPanel`, keyed `publish-${admitted.dataset}` in App.tsx.
   - StudioLayout never unmounts a section (its module doc: "nothing is ever unmounted"; sections are `hidden`).
   - A panel for another open has another handle, and so another key.
9. "its button is off from the click": **true.**
   - `handleExportClick` either returns without exporting or calls `runExport`. The first statement of `runExport` is `setState(EXPORTING_START)`.
   - `busy = state.kind === "exporting"`, and the button has `disabled={busy || …}`.
   - The update is made inside the click handler, so the disabled render comes before any later click.
10. "until that export has answered": **true.** `setState(nextStateFromExportOutcome(…))` runs only after `await settled`. `settleExportOutcome` turns a rejection into an outcome too, so the state cannot stay "exporting".

**KNOWN-LIMITATIONS item 87, the comment's new sentence group**
11. "One case writes no session-log line: an export whose key … answers `ExportOutcome::ExportRunning` before the comparison is reached (`run_exclusive` …)": **true**, as in clauses 1 to 5.
12. "and nothing is written": **true.** No destination, audit record, log line or progress event.
13. "The Export section starts no such export": **true**, as in clause 8.
14. "its button is off from the click until that export has answered (`busy` in …PublishPanel.tsx)": **true**, as in clauses 9 and 10. The path exists at W.
15. "ADR-037's Note 2026-12-12, item 7, says the same.": **true.** Item 7 exists at W and states the same case.

**Named under §31, not blocking.** The case is reached only by a script that calls the command directly, or that drives a second export of the open while one runs. The debug build's e2e hook goes through `runExport`, so it sets `busy` too. Ordinary use cannot reach the case, and nothing is written either way.

## 3. F1 at 8312a597

**Answered: yes.**
- Item 7 records the case where the comparison is not reached, beside item 2.
- Item 87's comment records the one case with no session-log line, and that the Export section does not reach it.
- Item 87's own sentence ("The app's session log gets one line") remains true for every route the shipped page offers.

## 4. The constitution, 8312a597..W

- **docs/09: changes nothing.** No code, capability, configuration or dependency is in the diff.
- **ADR-019: changes nothing.** The file and the data plane are untouched.
- **ADR-020: changes nothing.** The file, `on_page_load` and the origin are untouched.
- **ADR-037: changes.** Its Note 2026-12-12 gains item 7 at the end of the file.
  - The item records behaviour the code already had at 8312a597.
  - No decision, section or row above it is edited. This is the appended-note form the ADR already uses.
- **The page's calls to the host: change nothing.** The handler list, the arguments and the answers are as at 8312a597.

## 5. The posture sentence (ADV-2026-12-10-42 item 6), at W

At 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6 the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.
- W changes documents only, so the code's posture is the one I stated at 8312a597.
- Item 7 and the comment describe the second effect of item 2: a second export of the same dataset, started while one runs, does nothing (paraphrase). They add no capability or path.

## 6. Findings

**F1. The provenance lines above the additions no longer cover them.**
- **Place:**
  - ADR-037, Note 2026-12-12, its italic header. It names "the advisor's rulings ADV-2026-12-12-02 and ADV-2026-12-12-03" and says the words are "on the architect's draft in its addendum at e42549bd". Item 7 is ADV-2026-12-12-04's, and it is not on that draft.
  - KNOWN-LIMITATIONS item 87, its comment's first sentence ("ruled in ADV-2026-12-12-03"). The new sentence group is ADV-2026-12-12-04's.
- **Class:** Documentation. It is a record-provenance gap, not a claim about the code.
- **Blocks:** no.
- **Before the merge:** yes.
- **Words only:** yes.
- **Who fixes it.** These are the advisor's words, not the human's, and the ADR note is red-line text. ADV-2026-12-12-04 item 2 forbids editing above item 7, so the advisor decides where the fix goes. A closing-amendment row naming item 7 and the comment's new sentences as ADV-2026-12-12-04's words, ruled on the code at 8312a597, would carry it without editing the header. I propose no words.

**Observation, not a finding.** On the carry of ADV-2026-12-12-04 item 7, which is the reviewer's to judge: `readers-search.txt` finds no product test or e2e source that reads either file. The readers it does list are governance scripts (`rotate-plan-summaries.mjs`, `verify-cites.test.mjs`). Item 7's last sentence already sends those to the push runs at the final head.

## Files read

- **D:/wt-data/g3-nr3-1212/ref**
  - Whole: `SIZES.txt`, `adv-12-04.md`, `words2.patch`, `words2-manifest.json`, `words2-worker-report.md`, `readers-search.txt` and `addendum-8312a597-architect.md`.
  - `read-8312a597-reviewer.md`: a search for its finding 2, then its findings 2 and 3 and its observations.
  - `adv-12-03.md`: not opened. Its texts were read in their place at W.
- **D:/wt-data/g3-r11g-1211/ref**, whole: `human-2026-12-06.md`, `human-2026-12-11.md` and `adv-10-42-draft.md`.
- **D:/wt/g3 at W**
  - ADR-037: the end of Consequences through item 7.
  - publish.rs: `ExportOutcome`; `PAGE_ENDED_BEFORE_PICKER_LINE` through the end of `run_export`; `PREPARE_CANCEL_KEY_PREFIX` and `prepare_cancel_key`; `RunningPublishes` from `try_insert` to the end of `run_exclusive`.
  - commands.rs: `binding_publish_export` through `binding_publish_export_e2e_destination`, and a search for `.append(`.
  - PublishPanel.tsx: `PublishPanelState` through `nextStateFromExportOutcome`; `askSummary` through the e2e hooks (`runExport`, `handleExportClick`); `PublishControls` up to the button.
  - App.tsx: the `PublishPanel` mount, `handleExportRunning`, `admitAndResetStaleUiState`.
  - StudioLayout.tsx: a search (its module doc and the section rendering).
  - kernel/src/skp.rs and protocol/skp/src/v0/handles.rs: searches for `DatasetHandle::mint` and `mint_hex_id`.
  - Searches over src-tauri/src for `.append(`.

## Paths needed and not given

None. The kernel and protocol files are W's files, reached by Grep only.

## Departures

- I searched with Grep in W's kernel, protocol and shell folders. The brief allows Grep in "the files of D:/wt/g3". I used no Glob.
- I could not recompute any hash, because this read has no shell. The byte-for-byte check against the ruling was made by reading.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-architect.md

No call was refused.
