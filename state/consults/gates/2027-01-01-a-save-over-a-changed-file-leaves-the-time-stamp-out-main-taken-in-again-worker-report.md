BUILT ddbb5999999854e0efcc38276d10f01cb4c4c56b; 965 of 1,100 lines (941 added, 24 removed), 21 of 22 files.
REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-main-taken-in-again-worker-report.md

MERGE (parents 5a0b65460, cca85ed14; signed off; not published; status empty; no conflict). By script, before the commit:
- Changed by one side alone, carrying that side's bytes: 17 of 17 mine, 38 of 38 main's. No file changed by neither side differs.
- Changed by both: the four named. Line by line, the diff against main equals the branch's diff against b73d5386c (KNOWN-LIMITATIONS 7, walkthrough 23, e2e README 3, App.tsx 37 lines), and the diff against my head equals main's own change (17, 13, 3, 69).

READING (from the code, not tried in the app)
a. Yes, all three can be pressed: besideCondition, handleSaveProject and AdmissionPanel's "Open project" button read neither asking nor askRef, and PanelQuestion makes nothing inert (its block stands in Layers and may cover a control there). A reopen pressed then goes through confirmOpen, which answers the standing question no. unanswered still says what is so: only handleReopened and stepQueue's send change it, and the kernel's only at reopened and record_step; a question, its answer or discard_recoverable changes neither.
b. No. reopen.mjs names neither Discard nor Recover, and no test file of mine names Discard.
c. 564 touched neither: both bodies are the same on main before and after, and mine are byte-equal at head.
d. No denial. 136 is about opens, and speaks of a Discard as a button a late press can meet. Its list ("some losses") does not name an unsaved press of my button, but neither denies 132's "until you have answered and saved" nor item 76's sentence. I would change nothing.
e. ADR-036 on main ends with Amendment 4: yes. docs/09 unmoved since b73d5386c: yes. SKP-V0.md unmoved: yes.

CHECKS at ddbb59999, each once (logs in main-in2/logs)
- tsc --noEmit: 0
- vitest, one file per process, all exit 0, no skips: App.unanswered 5, project/unanswered 4, PublishPanel 58, App.openOverChanges 15, App.recover 29, layout/PanelQuestion 16, project/RecoveryOffer 18, App.reopenNotApplied 8, App.conditions 14, App.recording 4, App.workspace 2, savedView 14. The three test files 564 changed are App.recover, PanelQuestion and RecoveryOffer.
- node --check e2e/reopen.mjs: 0
- verify:adr-index: 0
- verify-cites, limitations, walkthrough, ADR-036: 0, 0, 0 (walkthrough: one advised loose reference)

SIZE, the three files over their share: project_reopen.rs 282 added, 3 removed; App.unanswered.test.tsx 289 added; walkthrough 22 added.

WHERE I LEFT THE ORDER: nowhere, but for one line: the commit message has a Claude-Session line above the Co-Authored-By line, as this session's attribution instruction asks.

Not run: the app, any build, pretypecheck, cargo. E-UNANSWERED with its new line is still untried in the app.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
