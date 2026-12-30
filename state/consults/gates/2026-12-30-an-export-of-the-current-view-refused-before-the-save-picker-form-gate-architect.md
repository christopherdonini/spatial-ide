VERDICT: PASS WITH NOTES — the form of the early refusal of an export, form gate, architect: a promise of the log broken no; the place right yes; facts untrue at 27b419d24 0; records that must change and are not named 2; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at main @ 27b419d24022e2e13805b2fc56d79e8f38cdb32f. By reading and searching only.

**1. Section 2.3, the log.** No promise is broken; the request falls outside the promise.
- `kernel/PERMISSION-BOUNDARY.md` (the audit part) says: "every attempt that reached the gate is recorded, authorized or not." It adds that refusals at or before the intent write leave nothing, and names all of `preflight`'s refusals, `Engine` among them.
- A request refused in the summary never reaches the gate, like every other summary refusal today.
- docs/09 asks that every action be logged. Finding F-8 of PERMISSION-BOUNDARY.md already discloses that this is not met before the intent point. The piece adds one case to that known class.
- ADR-006 class 3 binds the side effect. Here none happens.
- What 2.3 says of today is true by the code: `execute` passes `preflight`, writes the intent, asks, publishes; `publish_outcome` gives `Failed` and `error_kind` gives "Engine". That is the ordinary path. A taken name, a cancelled pin or a log that cannot open ends it elsewhere.

**2. The place.** Right. docs/02 puts permissions in the kernel and calls frontends clients with no logic, so the shell would be wrong. The kernel already depends on the engine and already asks `covering()` in `skp.rs`. `no_covering_bbox_detail` becomes public with its product caller in the same piece.

**3. One source of truth.** The two conditions are two pieces of code and can come apart, for example if reading by area without a covering is built later (open in docs/07). Tests hold them:
- T2 compares with the error the engine really gives, so it fails if the engine stops refusing or rewords.
- T1 holds the publish path through the boundary.
- C8 holds the usable covering.

**4. Two answers to one request.** No rule of docs/01 is broken. The early answer is a public kernel function that any client may call, with the same code and words; only the moment differs. It is not said where a reader of the boundary would look, the doc comment of `preflight` (finding A).

**5. The facts.** F1 to F10 hold.
- F1: in every case a box without a usable covering is refused before any lease. Another refusal can come first (source changed, or a viewport CRS mismatch, which the app never sends). The unplaced-rows statement takes no box, raises the same error by itself, and is not used by a publish.
- F7: true of `Dataset`. The layout code, `engine/src/layout.rs`, builds the same error at its own site.
- F8: by search of the kernel and shell publish tests.
- F10: my search of the four lists of marked strings and the draft of 2026-12-27 finds neither the sentence's opening words nor the code.

**6. The parity piece.** It moves `compose_published_columns` into the kernel, adds a field to `ApprovalPrompt`, changes the prompt in `execute`, and edits both test files and the README row. It touches none of `engine/`, the preflight functions, `build_sql`, the audit record or limitation item 9. The worker reads again:
- `compose_summary` and its imports;
- `ApprovalPrompt` and `ApprovalSource`, for T1;
- the helpers of `permission_boundary.rs` and of the shell's `publish.rs`;
- the README row.

**7. Records.** Two places become untrue and are not named, both doc comments in `kernel/src/publish/mod.rs` (finding A). Not made untrue: PERMISSION-BOUNDARY.md, the module docs of `boundary.rs`, the visible words of limitation item 9, SKP-V0, docs/07, the walkthrough rows my search found on files without a covering (they speak of the canvas), and the `ceilings.rs` comments.

**8. Section 8.** Items 1 to 9 are each right. One is missing (finding D).

**9. The three rules.** The piece touches none. The form should say so (finding C).

**10. Posture.**
- (a) docs/09: **changes nothing.** What needs an approval, who may publish, what the boundary writes and what the log promises stay. What differs, and is disclosed: in the app this request is refused before the gate, so its intent record and its `failed` record are no longer written. No publish that succeeds, and none that reaches the gate, loses a record.
- (b) How the data plane admits a consumer: **changes nothing.** `viewport_query` and tickets are untouched.
- (c) What the page may call: **changes nothing.** No command, argument or capability.

**11. What a build could get wrong and this form would let through, worst first.**
1. T4 passes without looking at the log, so the central sentence of 2.3 rests on inference (finding B).
2. The doc comments keep saying that both functions refuse the same things. A later worker then "repairs" the difference by moving the check into the shared parts. T1 would catch it, but the comment would have invited it.
3. T5 answers with an invented refusal text. It should use C5's real string, with the code before the colon. The shape between host and page is not new, so this is a note.

**FINDINGS**

**A. Wording (documentation). Does not block. The words can go in as they stand.** `preflight_pinless` opens: "Every refusal [`preflight`] can produce **without reading the source's pin**", and goes on that it "is the same" checks, reordered (last part paraphrase). The doc comment of `preflight` sends early callers to it as if only the moment differed (paraphrase). After the piece one function refuses a request that the other admits. In section 2.4:

OLD
```
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering.
```
NEW
```
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering. Its opening, which says that it makes the refusals of `preflight` and no others, names the one refusal that it adds: a box over a file with no usable covering.
- Doc comment of `preflight`: it says that it does not make that refusal, that `preflight_pinless` does, and that a caller which goes straight to the boundary, as `publish-bundle` does, gets it from the engine during the publish.
```
Clause check: the added refusal is 2.2; the direct caller is F6; the engine's refusal during the publish is F2.

**B. Evidence. Does not block:** C7 already asserts no pin, and without a pin `execute` stops in `preflight` before any record, so the claim follows. It should still be asserted directly. The shell's tests have `logged_workspace`, which also holds the lock on the log's variable. The words can go in as they stand. In section 3:

OLD
```
| C7 | shell export call, current view, a free destination given | the same text as C5; no pin, no grant, no destination |
```
NEW
```
| C7 | shell export call, current view, a free destination given | the same text as C5; no pin, no grant, no destination, and no audit log file made |
```
In section 4, row T4:

OLD
```
C5, C6 and C7, through `summary` and `export_with_progress`
```
NEW
```
C5, C6 and C7, through `summary` and `export_with_progress`, in a workspace with its own audit log, which must not exist after the export call
```

**C. Wording. Does not block. The words can go in as they stand.** After posture (c) in section 9:

OLD
```
- (c) What the page may call: changes nothing. No command, argument or capability is added.
```
NEW
```
- (c) What the page may call: changes nothing. No command, argument or capability is added.

**The human's three rules of 2026-12-17.** None is touched.
- "An operation says which records it will use, and how many when that is known, beside its button." No operation or button is added. For a refused current view the button is off and the refusal stands in the summary's place.
- "Scrolling never changes a control that is not open." Nothing reads a scroll.
- "Opening a tool never moves the map." No tool is opened and the map is not moved.
```
Clause check: the button and the refusal are F5; the page does not change. The rules are copied from the human's message of 2026-12-17.

**D. Wording. Does not block. The words can go in as they stand.** In section 8:

OLD
```
9. The command line's or the boundary's answer, approval or records differ from the base.
```
NEW
```
9. The command line's or the boundary's answer, approval or records differ from the base.
10. A doc comment of `preflight` or `preflight_pinless` still reads as if both made the same refusals, or the comment at the new check does not name `build_sql` as the other place of the same condition.
```

**NOT ESTABLISHED**
- The form's size and sha256: I have no tool to hash.
- That the ceilings hold with the added words. By estimate the 32 lines of `mod.rs` do; the 48 of the shell's tests are tight.
- ADR-019 and ADR-020 were not opened. (b) and (c) rest on the form's scope and on the code read.
- No test or mutation was run.

**FILES READ**
- Whole: the form; the ruling ADV-2026-12-27-71; the parity form; docs/01, 02, 09; ADR-006; `kernel/PERMISSION-BOUNDARY.md`; `kernel/src/publish/mod.rs` and `error.rs`; `kernel/src/permission/boundary.rs`; `PublishPanel.tsx`.
- In part: ADR-024; docs/07; `engine/src/stream.rs`, `dataset.rs`, `error.rs`; `kernel/src/publish/ceilings.rs`; `publish-bundle.rs`; the shell's `publish.rs`; `kernel/tests/publish.rs` and `permission_boundary.rs`; `PublishPanel.test.ts`; `KNOWN-LIMITATIONS.md`; `kernel/README.md`; `MANUAL-WALKTHROUGH.md`; the reviewer's report with F1.
- By search only: SKP-V0; `engine/src/layout.rs`; `kernel/src/skp.rs`; the human's message of 2026-12-17; the marked-string lists.

REPORT PATH: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
