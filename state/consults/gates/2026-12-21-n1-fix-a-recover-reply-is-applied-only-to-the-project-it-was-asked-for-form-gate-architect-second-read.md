SECOND READ: FINDINGS 1 — N-1's fix form, corrected, architect: bytes equal; places read 18 of 18; against the code hold 17 of 18; with each other not; C3 with M6 agree; C1 with C2 not; corrections proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at the detached checkout D:/wt/read-main-d2019e3b @ d2019e3b84aedba203343c08c9a8bfa460430777 (its code is main's), with YOUR FOLDER D:/wt-data/n1-fgate-1221/a/.

The one finding is in my own C2 words from the first gate. One clause of the doc comment's span-2 sentence says the kernel bound the record in every case it names. My C1 says it only of an `applied` reply. The fix is a change of words only, and it goes to the advisor.

## Step 1: Bytes
- **Lines:** equal, by reading.
  - form-n1-corrected.md is form-n1.md with the eighteen NEWs in the places listed, and nothing else changed.
  - It has 229 lines, against 225 before: correction 13 adds one line, correction 5 adds two, and correction 16 adds one.
- **sha256:** I did not compute it, because I ran no command. apply-n1-corrections-1221.out records 25087 B, sha256 231176571e37bd74b695cced41382eac32a3591cbbf925e21e1e361f2768499b, "each NEW found once … 18 of 18" and ALL-OK. That matches the brief.
- **The script** (apply-n1-corrections-1221.mjs), by reading:
  - each OLD must be one line, found once as a whole line and once as a substring;
  - each NEW must be found once after all are applied.

## Step 2: Each place against the code
- **C8** (§0, ADV-2026-12-17-07 items 2, 4 and 5, and item 3 not landed): holds. Those are the ruling's items: placing the fix, the words not landed, `release/v0.2`, and the doc comment.
- **C3** (§2 (e), the two booleans): holds. The project arm of `RecoveryOffer.recover` never runs `runAdmitPath`, so its `state` stays idle. A report from that instance could only ever be `false`, and writing neither boolean is what keeps the start flag true.
- **Reviewer 12** (§2 (f), RecoveryOffer.tsx's file comment): holds. The file comment reads "(`admission/AdmissionPanel.tsx`, not edited)" at the Recover bullet. The piece edits that file, and §8 item 4 does not reach a comment.
- **C1** (§2.x clause 3): holds, as checked at my first gate:
  - the guard reads `admittedDatasetRef`, and `handleAdmitted` writes it first;
  - the report is made by an effect, after a render;
  - the Open controls are not gated by Recover;
  - `admitRecovered` returns `applied` only when `opened === null`, and that comes only from `adopt_bound` after `push`;
  - `held_names`, `reopened` and `end_session` are in the kernel as cited;
  - a refused or cancelled open never writes the ref.
- **C2** (§2.x span-2 New words): does not fully hold. See finding 1. The first-look clause holds: `reportViewportOutcome`'s resolved arm runs `ownerClear` on `viewport-refusal` for the current dataset. The baseline-arm clause is unchanged.
- **Reviewer 13** (§2.y, the stop on the fence shape): holds. ADV-2026-12-17-07 item 3 gives one fence for the heading with its `**` and one for the text, and ADV-2026-12-21-13 item 5 orders that shape.
- **Reviewer 4** (T3 reordered): holds.
  - The start offer's `recover` awaits `confirmOpen`, which resolves at once with no export, then sets "opening", while the panel's own state stays idle. So Open project can still be clicked.
  - P's offer then mounts with `openInFlight` taken from App's start boolean, which is true.
  - `mocks.lists` gives the start list first and P's list second.
- **Reviewer 2** (T4, refused with a code other than `engine.cancelled`): holds. `CANCELLED_REFUSAL_CODE` is "engine.cancelled". In `runAdmitPath`, that code takes the state to idle or resume, and any other refusal takes it to `kind: "refused"` with `inFlight: false`.
- **Reviewer 9** (M2 fails T2, T3 and T4): holds.
- **Reviewer 10** (M3 fails T2, and T4 at its first disabled assertion): holds. T1 and T3 do not depend on the panel's report.
- **Reviewer 1** (M5 returns before reporting while the state is "refused"): holds. No row but T4 puts the panel in the refused state. P's and Q's reopens in T1 and T2 end admitted, and that state is still reported as `false`.
- **Reviewer 5** (M6, and the two declared gaps): holds.
  - M6 makes P's mount report `false` into the start flag after the start offer has reported `true`, so T3 fails at its disabled assertion.
  - Both declared gaps are true as stated.
- **Reviewer 14** (R1 runs App.recover.test.tsx alone): holds.
- **Reviewer 6** (restore check against HEAD): holds. Mutations are made uncommitted at the head and then reverted.
- **Reviewer 17** (the gate repeats M1 to M6): holds.
- **Reviewer 15** (insertions plus deletions, `<base>...HEAD`): holds. The diff is three-dot, and the six rows still sum to 230.
- **C4** (§8 item 6): holds.
- **Reviewer 16** (§9 Suites line): holds. It names exactly §5's checks, and §5 already runs them before the build gates.

## Step 3: The places against each other
- **C3, C4 and M6:** agree. C3 forbids the project instance writing either boolean. C4 makes that a block-on-sight. M6 is that same wiring, applied only in the worker's tree and reverted. T3 as reordered is the row it fails, and M4 and M2 also still fail T3 in its new order.
- **C1 and C2:** not in agreement, in one respect. They name the same two cases and the same condition (another open admitted before the reply lands). But C1 ties the loss to an `applied` reply, while C2 says that in every such case the reply is dropped after the kernel has bound the record. See finding 1.
- **C4 against C3 and M6:** agree.
- **Reviewer 1 and 2 against 9 and 10:**
  - agree: under M2 and M3, T4 fails at its first disabled assertion, which comes before the refusal;
  - under M5 it passes that assertion and fails at re-enabling;
  - the refused state that reviewer 2 orders is what M5 needs.
- **Reviewer 14 against §5:** agrees.
  - Invalidator: "R1 or R2 failing any other set" now reads against one file.
  - R2: RecoveryOffer.test.tsx with the added props passes on the base product.
  - R3: runs both files, then the whole suite.
- **Against the form around them:** each holds.
  - §2.x clause 2, "from `AdmissionPanel` and the start offer", agrees with C3.
  - §2.y's "two timing-only cases of §2.x's clause 3" agrees with C1.
  - §1's third claim is what T4 now reaches through a refused state.
  - No "M1 to M5" is left anywhere.

## Step 4: Posture
- (a) docs/09: changes nothing.
- (b) Data-plane admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call (the app's commands, `capabilities/`): changes nothing.

None of the eighteen corrections adds a command, a capability, a consumer or a file outside the three .tsx files, the two test files and KNOWN-LIMITATIONS.md.

## Findings
1. **Correctness: an untrue claim of a limit, in timing-only words. It goes to the advisor, and it blocks this read's PASS (ADV-2026-12-21-13 item 4).**
   - **What it rests on:**
     - `adopt_bound` can refuse before anything is bound: by its catalog check (`unknown_dataset`), by `bindable`, or when `push` returns false.
     - `recover_session` takes `GATE`, which `list_recoverable` also holds, before it reaches `adopt_bound`.
     - So when another open is admitted before the reply lands, the close effect can close P's open first, and the kernel then refuses.
     - A refusal is not dropped by the guard: `recover` sends it to `setShown`, and nothing is bound.
   - **The untrue clause:** C2's "the reply is dropped after the kernel has bound the project's record" is untrue in that sub-case.
   - **Why C1 is unaffected:** C1 says "An `applied` reply comes only after the kernel has bound the record", which is exact. Item 89's source therefore stands.
   - **The wording:** the words are mine (the architect's, a doc comment), not the human's or the advisor's.
   - Correction below.

## Correction proposed (OLD found once in form-n1-corrected.md)
OLD:
```
    Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, the reply is dropped after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```
NEW:
```
    Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, a reply the kernel gave after binding the project's record to that project's open is dropped, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```

Each clause checked against the code:
- The two cases and the drop condition are unchanged from C2.
- "a reply the kernel gave after binding … is dropped": `adopt_bound` answers `Ok` with `opened: None` only after `push` sets `open.bound` and pushes the `Holder::Project` record. `admitRecovered` maps that to `applied`, and the guard drops it. A refusal binds nothing and never reaches the guard.
- "not offered again" (`held_names`, `reopened`) and "a normal end removes it" (`end_session`) hold as before.
- The first-look and baseline clauses are unchanged.

With this, C2 agrees with C1.

## Notes (no correction)
- **The early return at the start of `recover`'s project arm**, which §2 (d) orders and reviewer 5 declares unreached, cannot be reached in the shipped page either. The click handler carries the props of the render that set `disabled`, so when the button is enabled the handler's `openInFlight` is `false`. It is a defensive line with no path that reaches it.
- **Reordering T3 drops the old order**, in which the start offer reports while P's offer is already mounted. The same prop path from App carries that report, so M4 and M2 still discriminate.

## Files read
- In D:/wt-data/n1-fgate-1221/a/:
  - adv-2026-12-21-13.md (whole)
  - form-n1-corrected.md (whole)
  - gate-report-reviewer.md (whole)
  - apply-n1-corrections-1221.mjs (whole)
  - apply-n1-corrections-1221.out (whole)
  - form-n1.md (whole, at the first gate)
- At the checkout:
  - kernel/src/recovery.rs (`GATE` and its doc comment; `recover_session`)
  - frontends/shell/src/admission/AdmissionPanel.tsx (`CANCELLED_REFUSAL_CODE`; the `useEffect` sites, by search)
  - Read at the first gate and relied on here: App.tsx (`handleRecovered`, `reportViewportOutcome`), RecoveryOffer.tsx, AdmissionPanel.tsx `runAdmitPath`, recovery.rs `adopt_bound`, `bindable` and `push`, session_history.rs `reopened` and `end_session`, App.recover.test.tsx.
- Not opened: gate-report-architect.md in my folder (my own report, already known), and the C:/dev/spatial-ide paths the script names (off limits).

## Departures from the brief
- I did not recompute the sha256 (reading only). Step 1's "equal" rests on a comparison of every line plus the script's recorded output.
- This brief came after my first gate's report had already been handed back. This is a separate, second hand-back for the second read.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-gate-architect-second-read.md

No call was refused.
