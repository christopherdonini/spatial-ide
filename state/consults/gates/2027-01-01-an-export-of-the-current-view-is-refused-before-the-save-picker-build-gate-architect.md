VERDICT: PASS WITH NOTES — pull request 551 at 9554bb1ba, architect: a promise about the audit log broken no; the check on the right side of the boundary yes; a document now untrue none; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Order read whole: its first line begins "OPUS GROUNDS: architecture and security"; its last is the report's form and ends "No call was refused." I could not compute its hash. I read code and text only and ran nothing.

**1. Section 2.3, the log**
- **At BASE:** the app's summary succeeded. After a place was picked, `export_with_progress` pinned the source, minted a grant, opened the log and called `boundary::execute`. That wrote one intent, took the picker's accept as approval, and the engine refused inside `run_inner`. The outcome record was `failed` with kind `Engine`. This is the ordinary path; a taken name or a cancelled pin ended earlier.
- **At HEAD:** nothing. `compose_summary` refuses, and `export_with_progress` asks it again before the pin. No log file is made, and T4 asserts that.
- **Promise:** none is broken. `kernel/PERMISSION-BOUNDARY.md` promises a record of every attempt that reached the gate, and says it does not promise one for every command typed. Such a request never becomes an attempt now.
- **docs/09** asks that actions be attributable and logged. That this is not met before the intent point was already disclosed (F-8). The piece adds one case to a known class.
- **ADR-006, third class,** binds the side effect, and none happens.
- **Same as the others:** yes. The degrees, encoding, session-identity, licence, style and ceiling refusals of the summary leave no record either.

**2. Posture**
- (a) docs/09: **changes nothing.** What needs approval, who may publish, what the boundary writes and what the log promises all stay. What differs, and is disclosed: a request that could never succeed is turned away before the gate in the app, so its two records are no longer made. No export that succeeds, and none that reaches the gate, loses a record.
- (b) How the data plane admits a consumer: **changes nothing.** No file of `protocol/`, no ticket and no `viewport_query` code is in the diff.
- (c) What the page may call: **changes nothing.** No command, argument or capability is added.

**3. The seam**
- **Direction:** docs/02 holds. The kernel already depends on the engine and already asks `covering()` in `skp.rs`. `no_covering_bbox_detail` is public with a product caller in the same piece.
- **Two places, one text:** yes. The kernel builds the engine's own error from the engine's own detail function.
- **Naming each other:** the kernel's comment names `build_sql`, and the engine's detail function names `preflight_pinless`. `build_sql` itself does not name the kernel's check (note N1).
- **If the engine learns to read by area without a covering:** the kernel would refuse what the engine could do, but not silently. T2 and T4 ask the engine first and panic if it streams. T1 expects the engine's refusal through the publish path. All three would fail. What they would miss is a partial change, where only some such files become readable and the fixtures' two kinds do not.
- **End to end from the real shape:** T4 runs shell, kernel and engine with no stand-in. T5 uses the host's real string; I compared it with the engine's Display and detail, and it is equal.

**4. The place of the check**
- **Right side: yes.** In the shared parts it would move the boundary's refusal before the intent and change the command line's records, which the ruling did not allow.
- **The command line's user, today and after, gets the same:** the file is hashed, the approval is asked or given by its flag, the source is read again, the engine refuses, two records are written and no bundle is left.
- **A later client:** it gets the early answer by asking the same public kernel function, or the late one by going straight to the boundary. Code and words are equal; only the moment differs.
- **docs/02:** the decision is in the kernel and not in the page, so the client stays replaceable.

**5. The user's side**
- docs/01 has no rule on the wording of refusals, and docs/12 is the plugin runtime. My search of the numbered documents found no rule of the form "asked, failed, what to do". I judge by docs/01 principle 7 and by what the user sees.
- The user is told earlier, in the same words and the same section, and no longer loses a whole-file hash and a picked name.
- Nothing is told less about this refusal. It does not name "Whole dataset", as the form says; the choice stands above it, and the node `the-two-refusals-of-an-export-say-what-is-possible-for-this-file` holds the repair.
- One case is told differently: a file replaced on disk after the open. At BASE the late answer was that the source had changed; now it is the covering, until the file is opened again. The form (C10) and the pull request both say so.

**6. The documents**
- None is now untrue. I searched for the preflight, the picker, the approval and the covering in docs/, the ADRs, `kernel/PERMISSION-BOUNDARY.md`, `kernel/README.md`, KNOWN-LIMITATIONS, QUICKSTART and the walkthrough.
- KNOWN-LIMITATIONS item 9 already places this refusal in the Export section, and its source comment now names the new place. Items 5 and 6 speak of the ceilings alone.
- QUICKSTART describes the v0.2.0 package.
- The walkthrough rows on files without a covering speak of the canvas, or meet the encoding refusal first.
- **No ADR note is owed.** ADR-006, 017 and 025 say nothing about this moment. ADR-024 is Proposed; its note of 2026-12-10 on what is shown before the click still holds.

**7. The doc comments**
Yes. `preflight_pinless` says that it makes one refusal more, which one, and that it comes last. `preflight` says that it does not make it and who gets it later. Both are true of the code. The comment on the two cases is heavy ("In both, unless the scope has"), but correct.

**8. T1 as a guard**
- It holds what matters to docs/09: a counted approval, exactly one intent and one outcome of the same attempt, `failed` / `Engine`, no destination and no staging folder left. Its mutation is the very change that would move the boundary.
- `publish-bundle` itself is not run on such a file. Its source is not in the diff, and it reaches the publish through `boundary::execute`. No further test is owed.

**9. The three rules**
- Which records an operation will use: touched, and kept. Where the scope line stood, the refusal stands, and the button is off, so nothing can start with its records unsaid. T5 shows the return when the whole dataset is chosen.
- Scrolling: nothing reads a scroll.
- Opening a tool and the map: no tool opens, and the map is not moved.

**10. Section 8**
1. Clear: same variant, same detail function; T2 and T4 compare the text.
2. Clear.
3. Clear: `engine/src/stream.rs` is not in the diff.
4. Clear: two facts fixed at the open.
5. Clear.
6. Clear.
7. Clear on test code: no existing test body or assertion changed, and each new test has its mutation. But an existing test lost its record by position: finding D1.
8. Clear: the pull request says the opposite, openly.
9. Clear.
10. Clear.

**11. The pull request's text**
- **What happens today:** two inexact points, finding D2.
- **What changes; How; What the audit log no longer holds; What it does not do:** true. "Two records" is the ordinary path.
- **Tests:** five new, as described. That each mutation turned its test red rests on the worker's report and on the comments; the reviewer makes the runs. "No existing test changed" is true of code.
- **Main:** true by main-in.txt; the worker's table adds up to 274 lines in eight files.
- **Form, FAIL count, no dependency, no page command, no workflow file:** true.
- **Still owed:** true for the gates. Four CI rows still ran when ci.txt was laid.

**FINDINGS**

**D1. Documentation. Does not block; to be corrected before the merge.** In `frontends/shell/src-tauri/src/publish.rs` the new test T4 was put between an older test and its mutation record. At BASE the two comment lines of mutation R3 stand directly above `a_taken_name_is_refused_before_any_grant_or_audit_record`. At HEAD they stand above T4's own record, so R3's observation reads as one of T4, and the older test has no record above it.
- **Described change:** move the two R3 comment lines, unchanged, to directly above the `#[test]` line of `a_taken_name_is_refused_before_any_grant_or_audit_record`. T4 keeps its M4 line alone. Comment lines only; no second gate is needed.

**D2. Documentation. Does not block.** In the pull request's first paragraph, the app has no approval step after the picker: the picker's accept is the approval (`ShellPickerApproval`). "nothing is written" also stands against the two log records that a later paragraph names. Exact pairs:
- OLD: `choose a place and approve;` NEW: `and choose a place, which is the approval;`
- OLD: `and nothing is written.` NEW: `and no export is left.`

To read well, the comma after "press Export" goes. Clause check: the approval is `ShellPickerApproval::respond`; no destination or staging folder is left, by T1's last assertion.

**N1. Note, Architecture. Does not block, and nothing is asked of this piece.** `build_sql` carries no comment that names the kernel's check. Whoever changes it learns of the check from three failing kernel and shell tests, not from the code. One comment line there would suit the piece that next touches `engine/src/stream.rs`.

**TO THE ADVISOR:** nothing. No posture changes, and no ruled word was found untrue.

**NOT ESTABLISHED**
- No test, mutation or app was run by me.
- The CI rows that still ran.
- The hashes of the order and the form.
- ADR-019 and ADR-020 were not opened; (b) and (c) rest on what the diff does and does not touch.
- That no document outside the named ones speaks of this moment.

REPORT PATH: state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
