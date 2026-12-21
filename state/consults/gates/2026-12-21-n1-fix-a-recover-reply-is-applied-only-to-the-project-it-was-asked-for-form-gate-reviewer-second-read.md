SECOND READ: PASS — N-1's fix form, corrected, reviewer: bytes equal; places read 18 of 18; against the code hold 18 of 18; with each other agree; C3 with M6 agree; C1 with C2 agree; corrections proposed 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at the checkout D:/wt/read-main-d2019e3b, which is detached at main d2019e3b84aedba203343c08c9a8bfa460430777. Its code paths equal d274603b6d5875df81dde83413f98f32f042f15e (first gate, r-05, diff-quiet exit 0). The form read is D:/wt-data/n1-fgate-1221/r/form-n1-corrected.md.

Under AUTONOMY §22 this read has no Correctness, Evidence or Documentation finding. There are three notes, and none of them blocks.

## Step 1: bytes

**s-01** is a one-line Bash read, not a check. It runs `wc -c` and `sha256sum` on form-n1-corrected.md and adv-2026-12-21-13.md, with output in D:/wt-data/n1-fgate-1221/r/s-01-bytes.out:
- form-n1-corrected.md: 25087 bytes, sha256 231176571e37bd74b695cced41382eac32a3591cbbf925e21e1e361f2768499b.
- adv-2026-12-21-13.md: 3758 bytes, sha256 dd3a36f7f99efd7cffa159beed92c1a5427142289162c828d599a8b030439dda.
- The file ends `exit 0`, but that is the pipeline's last command, `head` (see Departures).

**s-02** is the check, D:/wt-data/n1-fgate-1221/r/s-02-bytes-and-places.mjs, given whole here:
```js
// s-02: the corrected form's bytes and sha256 against the brief's; every line that differs from form-n1.md is a NEW line
// of one of the eighteen ruled corrections (taken from the two filed reports), and every such NEW line is in the corrected form once.
import fs from 'node:fs';
import crypto from 'node:crypto';
const P = 'D:/wt-data/n1-fgate-1221/r/';
const buf = fs.readFileSync(P + 'form-n1-corrected.md');
const sha = crypto.createHash('sha256').update(buf).digest('hex');
const wantSha = '231176571e37bd74b695cced41382eac32a3591cbbf925e21e1e361f2768499b';
console.log(`bytes ${buf.length} vs 25087: ${buf.length === 25087 ? 'EQUAL' : 'DIFFERS'}; sha256 ${sha}: ${sha === wantSha ? 'EQUAL' : 'DIFFERS'}`);
const oldL = fs.readFileSync(P + 'form-n1.md', 'utf8').split('\n');
const newL = buf.toString('utf8').split('\n');
// NEW blocks from the reports
function blocks(text, re) { const out = {}; let m; while ((m = re.exec(text)) !== null) out[m[1]] = m[2].split('\n'); return out; }
const arch = fs.readFileSync(P + 'gate-report-architect.md', 'utf8');
const rev = fs.readFileSync(P + 'gate-report-reviewer.md', 'utf8');
const A = blocks(arch, /^(C\d+[ab]?)\nOLD:\n```\n[\s\S]*?\n```\nNEW:\n```\n([\s\S]*?)\n```/gm);
const Rv = {};
{ const re = /^(\d+)\.\n```text\nOLD: [\s\S]*?\nNEW: ([\s\S]*?)\n```/gm; let m; while ((m = re.exec(rev)) !== null) Rv[m[1]] = m[2].split('\n'); }
const ruled = [['A', 'C1'], ['A', 'C2'], ['A', 'C3'], ['A', 'C4'], ['A', 'C8'], ...['1', '2', '4', '5', '6', '9', '10', '12', '13', '14', '15', '16', '17'].map((n) => ['R', n])];
let ok = true;
const newSet = new Map();
for (const [g, id] of ruled) {
  const lines = g === 'A' ? A[id] : Rv[id];
  if (!lines) { ok = false; console.log(`${g} ${id}: NEW not parsed from its report`); continue; }
  const counts = lines.map((l) => newL.filter((x) => x === l).length);
  const allOnce = counts.every((c) => c === 1);
  if (!allOnce) ok = false;
  lines.forEach((l) => newSet.set(l, `${g} ${id}`));
  console.log(`${g === 'A' ? 'architect' : 'reviewer'} ${id}: NEW lines ${lines.length}, each in corrected form once: ${allOnce ? 'YES' : 'NO ' + counts.join(',')}; at corrected line(s) ${lines.map((l) => newL.indexOf(l) + 1).join(',')}`);
}
// lines of corrected not in old: each must be a ruled NEW line
const oldSet = new Set(oldL);
const added = newL.map((l, i) => [i + 1, l]).filter(([, l]) => !oldSet.has(l));
const stray = added.filter(([, l]) => !newSet.has(l));
const newOnly = new Set(newL);
const removed = oldL.filter((l) => !newOnly.has(l)).length;
console.log(`lines in corrected not in form-n1: ${added.length}; of them not a ruled NEW line: ${stray.length}; lines of form-n1 gone: ${removed}; line counts ${oldL.length} -> ${newL.length}`);
stray.forEach(([i, l]) => console.log(`STRAY corrected line ${i}: ${l.slice(0, 120)}`));
if (stray.length) ok = false;
console.log(ok && sha === wantSha && buf.length === 25087 ? 'PASS: bytes equal; every changed line is a ruled NEW line; every ruled NEW line present once' : 'FAIL');
process.exit(ok && sha === wantSha ? 0 : 1);
```
Its output is D:/wt-data/n1-fgate-1221/r/s-03-bytes-and-places.out, and the exit is node's own (exit 0). These lines are copied from it:
```text
bytes 25087 vs 25087: EQUAL; sha256 231176571e37bd74b695cced41382eac32a3591cbbf925e21e1e361f2768499b: EQUAL
lines in corrected not in form-n1: 19; of them not a ruled NEW line: 0; lines of form-n1 gone: 15; line counts 226 -> 230
PASS: bytes equal; every changed line is a ruled NEW line; every ruled NEW line present once
exit 0
```
The same output places each NEW in the corrected form, exactly once. In the corrected form's own lines:
- C1 is at 94, C2 at 103, C3 at 64, C4 at 199 and C8 at 19.
- My corrections:
  - 1 at 149, 2 at 139, 4 at 135;
  - 5 at 150 to 152, 6 at 162, 9 at 146, 10 at 147;
  - 12 at 65, 13 at 117 to 118, 14 at 159, 15 at 182;
  - 16 at 212 to 213, 17 at 172.

The custodian's numbers for my corrections match my filed report's 1 to 17. I mapped each one by its text as well.

**Step 1 result: bytes equal.** No line changed beyond the eighteen ruled NEW blocks.

## Step 2: each place against the code (paraphrase, by symbol)

**C1, §2.x clause 3 (corrected line 94): holds.**
- The guard compares `askedFor` with `admittedDatasetRef.current`.
- The only assignment to that ref is in `handleAdmitted` (s-04).
  - `handleAdmitted` is called from the panel's `onAdmitted`, from `handleReopened`, and from `handleRecovered`'s start arm (s-07).
  - So "another open is admitted" is the only way the guard fires.
- The two cases are both reachable:
  - Before the click: the report is an effect, so the offer has not yet rendered the open.
  - After the click: the panel's opens read only the panel's state, and the start offer reads only its own.
- In `runAdmitPath`:
  - A refusal sets `kind: "refused"`.
  - `CANCELLED_REFUSAL_CODE` sets idle, or `prev.resume`.
  - Neither calls `onAdmitted`, so "refused or cancelled … drops nothing" holds.
- The two facts of the bound record still hold:
  - An `applied` reply comes only after `adopt_bound` → `push` (F2).
  - `held_names`, `reopened` and `end_session` behave as described (F5, from the first gate).

**C2, span-2 New words (corrected line 103): holds.**
- The clause on the reply holds, as C1 does.
- The first-look clause:
  - `reportViewportOutcome`'s resolved arm returns unless `forDataset === admittedDatasetRef.current` and no session has ended.
  - It then runs `ownerClear` on route `viewport-refusal` for the target, with `forDataset` as the generation.
  - The rejected arm raises the refusal on the same route, with the same generation.
  - So a later look of the open on the map can clear the refusal of the recovered filter's query.
- "this query" already has an antecedent in the comment: the baseline clause's "leave this query unissued" is unchanged.

**C3, §2 (e) (corrected line 64): holds.**
- The start instance is the unconditional `<RecoveryOffer projectDataset={null} …/>` (s-05).
- The project instance is the conditional `{admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} …/>}`.
- The project arm of `recover` uses `setBusy` and `admitRecovered`, not `runAdmitPath`. Its own state never leaves idle, so its report could only ever be `false`.

**C4, §8 item 6 (corrected line 199): holds.** It names exactly the wiring that C3 forbids and that M6 applies.

**C8, Authority (corrected line 19): holds.** The items are:
- ADV-2026-12-17-07 item 2: the form;
- item 3: the KNOWN-LIMITATIONS fences;
- item 4: `release/v0.2`;
- item 5: the doc comment.

§2.y says item 3's words are not landed.

**Mine 1, M5 (corrected line 149): holds.**
- Under M5, the panel still reports opening and admitted. So:
  - T1's own reopen reports `false` at admission, and T1 passes.
  - T2 and T3 meet no refusal and pass.
- T4's refusal leaves the panel flag `true`, so T4 fails at its re-enabled assertion.

**Mine 2, T4's refusal (corrected line 139): holds.**
- In `runAdmitPath`, a non-cancel refusal builds `{ kind: "refused", …, inFlight: false }`, and `isOpenInFlight` is false.
- `engine.cancelled` would leave the panel idle, which M5 still reports.

**Mine 4, T3 reordered (corrected line 135): holds.**
- The start offer's `runAdmitPath` is "opening", so the start flag is `true`.
- The panel's `.admission-open-project` is not gated by it.
- `handleReopened` → `handleAdmitted` → `setProjectOffer` mounts P's offer while the start open is held.
- On release, the start arm's admission replaces P, and only the start record reaches `recover_session`.

**Mine 5, M6 and the declared line (corrected lines 150 to 152): holds.**
- M6: P's instance, mounting with idle state, reports `false` into the start flag. The OR becomes false and P's Recover is enabled, so T3 fails at its disabled assertion.
- The declared line holds by reading. `click()` uses `button.click()`, which jsdom does not activate on a disabled button. No row reaches `state.kind === "refused" && state.inFlight`.

**Mine 6, the restore check (corrected line 162): holds.**
- The mutations follow R3 at the committed head, so `git diff --exit-code HEAD -- <file>` exits 0 after a true revert.

**Mine 9, M2 (corrected line 146): holds.** T4's first assertion is a disabled assertion made while Q is held.

**Mine 10, M3 (corrected line 147): holds.**
- The panel flag never rises, so T2 and T4's first disabled assertions fail.
- T3 rests on the start flag, and T1 on no flag.

**Mine 12, the file comment (corrected line 65): holds.** "(`admission/AdmissionPanel.tsx`, not edited)" occurs once, in `RecoveryOffer.tsx`'s file comment (s-04, count 1).

**Mine 13, the fence shape (corrected lines 117 and 118): holds.** It agrees with ADV-2026-12-17-07 item 3's two fences (first gate, r-19) and with ADV-2026-12-21-13 item 5.

**Mine 14, R1 (corrected line 159): holds.**
- Under the product, `RecoveryOffer`'s report effect runs at mount. `RecoveryOffer.test.tsx`'s three base renders pass no `onOpenInFlightChange`, so they would throw.
- `App.recover.test.tsx` renders the real `App`, which passes every new prop.

**Mine 15, Size (corrected line 182): holds.** The ceilings are as checked at the first gate (r-22).

**Mine 16, Reviewer and Suites (corrected lines 212 and 213): holds.**
- The Reviewer line is carried over byte-equal.
- The Suites line's checks are the ones §5 runs "before the build gates".

**Mine 17, the gate's repeats (corrected line 172): holds.** It now includes M6.

**Step 2 result: 18 of 18 hold.**

## Step 3: the places with each other

**C3 with M6 and T3 (mine 4 and 5): agree.**
- C3 leaves the start flag written only by the start instance.
- M6 breaks exactly that.
- T3, as reordered, is the row that mounts P's offer while the start flag is `true`.
  - Under C3, P's Recover is disabled.
  - Under M6, it is enabled.
  - On base, it is enabled, so R2's "first disabled assertion" holds.
- If a build lists the callback in the report effect's dependencies, the start instance's effect may run again. It runs before P's effect in the same commit, because the start offer is the earlier sibling in the JSX. The flag still ends `false` under M6, so the prediction stands.

**C1 with C2: agree.**
- They name the same two cases, with the same condition (admitted before the reply lands) and the same bound-record consequence.
- C1 also states that nothing is dropped when the open is refused, cancelled or admitted later. C2's "when …" implies the same.
- §2.y's "two timing-only cases of §2.x's clause 3" still counts two.

**C4 against C3 and M6: agree.**
- §8 item 6 forbids in the diff what C3 forbids.
- M6 is applied only in the worker's tree, and reverted. Mine 6's restore check proves the revert, so §8 item 6 is not engaged by the mutation.

**Mine 1 and 2 against mine 9 and 10: agree.**
- M2 and M3 fail T4 at its first disabled assertion, which comes before the refusal.
- M5 fails T4 only after the refusal. Mine 2 makes that refusal leave the panel "refused".
- The four rows split T4 cleanly.

**Mine 14 against §5 as a whole: agrees.**
- The invalidator "R1 or R2 failing any other set" now reads against one file at R1.
- R2 runs on the base product, where `RecoveryOffer.test.tsx`'s added props are ignored.
- R3 runs both files, then the whole `npx vitest run` and `npx tsc --noEmit`.
- No other run in §5 brings `RecoveryOffer.test.tsx` to base renders under the product.

## Step 4: posture (ADV-2026-12-21-09 item 7)

- **(a) docs/09: changes nothing.** None of the eighteen places adds a capability, command, data path or file.
- **(b) Data-plane admission of a consumer under ADR-019 and ADR-020: changes nothing.** No consumer, origin or stream. C2 only rewords the doc comment's account of the one `viewport_query`.
- **(c) The page's calls, its commands and `capabilities/`: changes nothing.** The places change wiring between `App`'s booleans, test rows, mutations and record steps. No call is added.

## Findings

None. No correction is proposed, and nothing goes to the advisor from this read.

## Notes (outside a correction; none blocks)

1. **The export ask.** `runAdmitPath` awaits `confirmOpen` before its first `setState`, so an open waiting on the export ask is not in flight by `isOpenInFlight`, and P's Recover stays enabled. Answering the ask after Recover's click starts the open after the click. C1's and C2's words cover this, and the drop still needs that open admitted inside Recover's call. When the advisor words item 89, the first case's window is not only one render: it can also be the time the export ask stands.
2. **§9's Reviewer line against §5.** The Reviewer line says it "repeats the runs of §5", while §5 says "The gate repeats R2, R3 and M1 to M6". Both lines say the same as before the corrections; place 16 carries the Reviewer line over byte-equal, and place 17 only adds M6. Named, with no correction.
3. **M6 depends on the effect order.** M6's prediction rests on sibling order: the start offer is rendered before the project offer. A build that reorders those two in the JSX would change which report lands last. This is for the build gate to watch.

## Files read

- In D:/wt-data/n1-fgate-1221/r/:
  - adv-2026-12-21-13.md (whole)
  - gate-report-architect.md (whole)
  - form-n1-corrected.md (whole)
  - apply-n1-corrections-1221.out (whole, through `cut -c1-200`); the .mjs itself was not opened, only its output
  - gate-report-reviewer.md (lines 100 to 259)
  - form-n1.md (lines 211 to 213, and whole through s-02)
- At D:/wt/read-main-d2019e3b, under frontends/shell/src/:
  - App.tsx: `reportViewportOutcome` read whole; the JSX of `AdmissionPanel` and the two `RecoveryOffer`s; searches for the ref's assignments and for `handleAdmitted`'s callers
  - admission/AdmissionPanel.tsx: `runAdmitPath` through its refused arm; searches for `CANCELLED_REFUSAL_CODE`, `isOpenInFlight` and `kind: "refused"`
  - project/RecoveryOffer.tsx: a search for the file comment's span

Outputs written: s-01-bytes.out, s-02-bytes-and-places.mjs, s-03-bytes-and-places.out, s-04-symbols.out, s-05-render.out, s-06-refused.out and s-07-admitted-callers.out, all in D:/wt-data/n1-fgate-1221/r/.

## Departures

1. **Exit lines.** In s-01, s-04, s-05, s-06 and s-07, the printed `exit` is the exit of the pipeline's last command (`head` or `cut`), not of the read's own command. These are reads, not checks. The one check, s-02, records node's own exit through `PIPESTATUS`.
2. **Output not saved to files.** Three reads printed to the tool rather than to a file of my folder:
   - two searches for `reportViewportOutcome` and `ownerClear` in App.tsx;
   - the search for the correction headers in gate-report-reviewer.md, together with lines 211 to 213 of form-n1.md.
3. **An empty grep.** s-04's search for `const reportViewportOutcome` matched nothing, because the symbol is a `function` declaration. I found it by a second search (departure 2).
4. **No cd was used.**

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-gate-reviewer-second-read.md

No call was refused.
