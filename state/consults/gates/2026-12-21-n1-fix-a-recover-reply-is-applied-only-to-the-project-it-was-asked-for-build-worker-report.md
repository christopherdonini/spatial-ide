N-1 BUILD: STOPPED at step 9: `node scripts/plan/verify-mutation.mjs --base d9be1ca7... --head HEAD` exited 1 (predicted 0), so nothing was published. Three of the four new tests have no recorded mutation naming them. The work is committed in D:/wt/n1-build (3 commits, HEAD f716a6f03146b74e22df3fb589b415f646420acd). I did not push, and I did not edit the check or the tests after it failed.

Summary line I would have given: base d9be1ca7; commits 3; files 6; lines 126; ceilings held yes; R0 pass; R1 as predicted yes; R2 as predicted yes; R3 green; e2e base 0,0; e2e head 0,0; mutations red as named 6 of 6; item 89 byte check match; cites exit 0; verify-mutation exit 1; test-claims exit 0.

## The stop

The log is D:/wt-data/n1-build/w/w-32-verify-mutation.log, exit 1. Its lines, in a fence:
```
  ok   frontends/shell/src/App.recover.test.tsx:549 — js test "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter"
  MISS frontends/shell/src/App.recover.test.tsx:598 — js test "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for"
  MISS frontends/shell/src/App.recover.test.tsx:617 — js test "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover"
  MISS frontends/shell/src/App.recover.test.tsx:637 — js test "N-1's fix: when the other open is refused, the project's Recover can be clicked again"
verify:mutation FAIL — 3 of 4 new test(s) have no recorded mutation naming them.
exit=1
```
- **Cause (my reading):** form §4 orders a RECORDED MUTATION comment only on T1. T2, T3 and T4 carry none in the file. M2 to M6 are named in §4 but not written as comments above T2 to T4.
- **Likely fix:** a comment above each new test naming its mutation, observed as below. This is a test-text change after the runs, so I did not make it; it may need a form amendment. For the custodian or advisor to rule.
- **Other step-9 checks:**
  - verify-cites: exit 0 ("verify:cites PASS … 6178 file(s)").
  - verify-test-claims: exit 0 ("all 1384 claimed test(s) across 397 file(s)").
- **Unpublished:** the branch is not on origin. `git ls-remote` was not run, because nothing was pushed.

## Commits

- `d5ecda40f7e7cd4e08ef6d055a10be62a61f13bb` fix: shell: a Recover reply is applied only to the project it was asked for, and Recover waits while another file opens (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for)
- `b76c4a0edd94f9b8edfe19245f2b756e86055f63` test: shell: T1's mark removed, T2 to T4 for the open-in-flight guard, the offer test's renders gain the new props (n1-fix-…)
- `f716a6f03146b74e22df3fb589b415f646420acd` docs: KNOWN-LIMITATIONS item 89, what stays after the fix, in the advisor's words (n1-fix-…)

Numstat of `d9be1ca7...HEAD` against §7:

| File | Changed | Ceiling |
|---|---|---|
| `App.tsx` | 14 (9+5) | 30 |
| `RecoveryOffer.tsx` | 24 (17+7) | 30 |
| `AdmissionPanel.tsx` | 8 (7+1) | 12 |
| `App.recover.test.tsx` | 70 (63+7) | 130 |
| `RecoveryOffer.test.tsx` | 6 (3+3) | 8 |
| `KNOWN-LIMITATIONS.md` | 4 (4+0) | 20 |
| Total | 126 over 6 files | 230 |

Every ceiling held; there is no class 8.

## Product diff

`App.tsx`. Its doc-comment line carries the form's §2.x New words, byte-copied by script w-07-doccomment.mjs. Before replacing, the script confirmed the line's sha256 was bd3fe621… (EQUAL to the form's) and each old span occurred once.
```
@@ -923,6 +923,9 @@
   const [projectOffer, setProjectOffer] = useState<string | null>(null);
+  /** Whether `AdmissionPanel`, and whether the start offer (`projectDataset === null`), has an open in flight; the project's offer does not enable Recover while either has. */
+  const [panelOpenInFlight, setPanelOpenInFlight] = useState(false);
+  const [startOfferOpenInFlight, setStartOfferOpenInFlight] = useState(false);
@@ -1317,12 +1320,13 @@  (the doc comment: one line replaced, the old and new spans as in the form's §2.x)
+   * project's record, whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`); a reply that lands after another open is admitted applies nothing, and the offer does not enable Recover while an open is in flight (`openInFlight`) (the filter becomes the view's active filter as in the other arm, and its query is issued through `issueQueryRef` … nothing is recorded. Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, a reply the kernel gave after binding the project's record to that project's open is dropped, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued). In both arms each filter step also writes the not-applied mark … (rest of the line unchanged)
-    (next: Admitted | null, recovery: Recovery, fileName: string): void => {
+    (next: Admitted | null, recovery: Recovery, fileName: string, askedFor: string | null): void => {
+      if (next === null && askedFor !== admittedDatasetRef.current) return;
       const before = workspaceRef.current;
@@ -2462,15 +2466,15 @@
-            <AdmissionPanel ... datasetOnMap={admitted === null ? null : admitted.dataset} />
+            <AdmissionPanel ... datasetOnMap={admitted === null ? null : admitted.dataset} onOpenInFlightChange={setPanelOpenInFlight} />
-            <RecoveryOffer projectDataset={null} confirmOpen={confirmOpen} onRecovered={handleRecovered} />
-            {admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} projectDataset={projectOffer} confirmOpen={confirmOpen} onRecovered={handleRecovered} />}
+            <RecoveryOffer projectDataset={null} confirmOpen={confirmOpen} onRecovered={handleRecovered} openInFlight={false} onOpenInFlightChange={setStartOfferOpenInFlight} />
+            {admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} projectDataset={projectOffer} confirmOpen={confirmOpen} onRecovered={handleRecovered} openInFlight={panelOpenInFlight || startOfferOpenInFlight} onOpenInFlightChange={() => undefined} />}
```
`AdmissionPanel.tsx`:
```
   datasetOnMap: string | null;
+  /** Called with `isOpenInFlight(state)` whenever it changes: `App` passes it to the project's recovery offer, which does not enable Recover while an open is in flight. */
+  onOpenInFlightChange: (inFlight: boolean) => void;
 }
-const AdmissionPanel = forwardRef<...>(function AdmissionPanel({ onAdmitted, confirmOpen, onReopened, heldProject, datasetOnMap }, ref) {
+const AdmissionPanel = forwardRef<...>(function AdmissionPanel({ onAdmitted, confirmOpen, onReopened, heldProject, datasetOnMap, onOpenInFlightChange }, ref) {
   const [state, setState] = useState<State>({ kind: "idle", note: null });
+  const openInFlight = isOpenInFlight(state);
+  useEffect(() => {
+    onOpenInFlightChange(openInFlight);
+  }, [openInFlight, onOpenInFlightChange]);
```
`RecoveryOffer.tsx`:
```
- * - **Recover** runs through `runAdmitPath` (`admission/AdmissionPanel.tsx`, not edited) with ...
+ * - **Recover** runs through `runAdmitPath` (`admission/AdmissionPanel.tsx`) with ...
-  /** A recover's result: the admission it made (`null` for a project's record) and what to apply. */
-  onRecovered: (admitted: Admitted | null, recovery: Recovery, fileName: string) => void;
+  /** A recover's result: the admission it made (`null` for a project's record), what to apply, and the open the recover was asked for (`projectDataset`; `null` for the start offer). */
+  onRecovered: (admitted: Admitted | null, recovery: Recovery, fileName: string, askedFor: string | null) => void;
+  /** Whether an open is in flight elsewhere on the page (`App` gives it for the project's offer): Recover is not enabled while it is. Read only when `projectDataset !== null`. */
+  openInFlight: boolean;
+  /** Called with `isOpenInFlight(state)` of this offer's own `runAdmitPath` whenever it changes. */
+  onOpenInFlightChange: (inFlight: boolean) => void;
-export default function RecoveryOffer({ projectDataset, confirmOpen, onRecovered, formatTime = defaultTime }: Props) {
+export default function RecoveryOffer({ projectDataset, confirmOpen, onRecovered, openInFlight, onOpenInFlightChange, formatTime = defaultTime }: Props) {
+  const ownOpenInFlight = isOpenInFlight(state);
+  useEffect(() => {
+    onOpenInFlightChange(ownOpenInFlight);
+  }, [ownOpenInFlight, onOpenInFlightChange]);
+
     if (projectDataset !== null) {
+      if (openInFlight) return;
-        onRecovered(null, outcome.recovery, entry.file);
+        onRecovered(null, outcome.recovery, entry.file, projectDataset);
-        if (recovery !== null) onRecovered(admitted, recovery, entry.file);
+        if (recovery !== null) onRecovered(admitted, recovery, entry.file, null);
-              <button ... className="recovery-recover" disabled={!idle} ...
+              <button ... className="recovery-recover" disabled={!idle || (projectDataset !== null && openInFlight)} ...
```
Test files:
- `App.recover.test.tsx` (+63 −7):
  - T1: `{ fails: true }` removed; the comment is now one history line, RECORDED MUTATION M1 and its OBSERVED AT line.
  - New helpers: `reopenedQ` and `recoverButtons`.
  - T2 ("N-1's fix: while another open is in flight, …"), T3 ("… while the start offer's Recover is opening, …") and T4 ("… when the other open is refused, …").
- `RecoveryOffer.test.tsx` (+3 −3): its three renders gain `openInFlight={false} onOpenInFlightChange={() => undefined}`.

## Runs

All of the commands below ran with PREFIX written out, each in its own shared hold. Logs are in D:/wt-data/n1-build/w.

- **R0:** passed. `git diff --quiet d274603b… d9be1ca7…` over the 8 files exited 0, and the file holds no item 89.
- **Tree** (w-01 to w-04):
  - `npm ci` in bundle-viewer: rc 0.
  - `npm ci` in shell: rc 0.
  - shell `npm run build`: rc 0.
  - dev `cargo build --locked --manifest-path …/src-tauri/Cargo.toml`: rc 0, "Finished `dev` profile … in 11m 22s".
- **e2e at the base:**
  - `node e2e/recover.mjs` (w-05): rc 0. Its summary shows RUN-1, RECOVER and DISCARD all PASS.
  - `npm run e2e:reopen` (w-06): rc 0; R9, R10, E-CHANGED and E-REFUSED were among its PASS rows.
  - No warm-up was needed (`never came up within` counted 0 in both).
- **R1** (w-09): `npx vitest run src/App.recover.test.tsx --reporter=verbose`, rc 1, as predicted.
  - Lines: `× … N-1: a Recover reply for a project's record that lands after a second open …`, `→ Expect test to fail`, and `Tests  1 failed | 14 passed (15)`.
  - T1 is the only failure and RecoveryOffer.test.tsx was not run, as the form says.
- **R2** (w-11): both files, run on the base product files and then restored (`git diff --exit-code HEAD` on the three files: 0).
  - `Tests  4 failed | 25 passed (29)`, as predicted.
  - T1: `the second open's filter is untouched by the late reply: expected [ 'Applied: zone = \'a\'' ] to deeply equal [ 'Applied: zone = \'q\'' ]`.
  - T2: `Recover cannot be clicked while another open is in flight: expected [ false ] to deeply equal [ true ]`.
  - T3: `the project's Recover cannot be clicked while the start offer's open is in flight: expected false to be true`.
  - T4: `Recover cannot be clicked while another open is in flight: expected [ false ] to deeply equal [ true ]`.
  - Nothing else failed.
- **R3:**
  - Both files (w-15): `Test Files  2 passed (2)`, `Tests  29 passed (29)`, rc 0.
  - Whole `npx vitest run` (w-16): `Test Files  144 passed (144)`, `Tests  1793 passed (1793)`, rc 0.
  - `npx tsc --noEmit` (w-17): no output, rc 0.
- **e2e at the head**, after a fresh `npm run build` (w-18, rc 0): `e2e/recover.mjs` (w-19) rc 0 and `npm run e2e:reopen` (w-20) rc 0. No warm-up was needed, and neither is red at the head.
- **App checks around each e2e run (4 runs):**
  - Before each run: no spatial-ide-shell.exe and 0 LISTENING rows on 9223 or 5180.
  - After each run: the same, and no process of the listed names held n1-build in its command line, so I stopped nothing.
  - Log folder, names only (new session logs): base recover session-1797839089, -102, -115; base reopen session-1797839206; head recover session-1797840073, -089, -104; head reopen session-1797840133. Their hashes were not taken.
  - No output named the audit log; none did.

## Mutations M1 to M6

Each was applied by one sed in w-21-apply.sh, with both test files run in a hold, and was never committed. The head was b76c4a0e (the test commit) when M1 to M6 ran. The changed lines are in w/diff-M1.txt to w/diff-M6.txt. After each run I reverted with `git checkout -- <file>` and `git diff --exit-code HEAD -- <file>` returned 0.

| Mutation | Changed lines | Failed (file, assertion) |
|---|---|---|
| M1 | deleted `if (next === null && askedFor !== admittedDatasetRef.current) return;` in `App.tsx` | T1 at "the second open's filter is untouched by the late reply", `Applied: zone = 'a'` received. 1 failed, 28 passed. |
| M2 | deleted `if (openInFlight) return;`; `disabled={!idle || (projectDataset !== null && openInFlight)}` → `disabled={!idle}` | T2, T3 and T4, each at its first disabled assertion. 3 failed. |
| M3 | deleted AdmissionPanel's 3-line report `useEffect` | T2 and T4 at their first disabled assertion. 2 failed (T3 passed). |
| M4 | deleted RecoveryOffer's 3-line report `useEffect` | T3 at its disabled assertion. 1 failed. |
| M5 | added `if (state.kind === "refused") return;` before `onOpenInFlightChange(openInFlight);` in AdmissionPanel's effect | T4 at "Recover can be clicked again after the other open is refused", `[ true ]` against `[ false ]`. 1 failed; T1, T2 and T3 passed. |
| M6 | in the project instance, `onOpenInFlightChange={() => undefined}` → `onOpenInFlightChange={setStartOfferOpenInFlight}` | T3 at "the project's Recover cannot be clicked while the start offer's open is in flight". 1 failed. |

All six were red as named. Before the test commit I made one more M1 observation, on the product commit d5ecda40 with the test text in the working tree. It is the M1 OBSERVED AT line in T1's comment (see departures).

## Item 89

- **Script:** w-28-item89.mjs read fence H and fence X from the ruling and parsed the stated figures from the ruling text. Its output:
```
fence H: bytes 139 vs stated 139 EQUAL; sha256 bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125 vs stated bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125 EQUAL
fence X: bytes 1134 vs stated 1134 EQUAL; sha256 a1dffc40cfeedf1085ed75dd69ecd6d35d28632ea552840844a23c3b18ca5c32 vs stated a1dffc40cfeedf1085ed75dd69ecd6d35d28632ea552840844a23c3b18ca5c32 EQUAL
item 89 entered
```
- **Byte check** (w-29-bytecheck.mjs, a file; output in w-29-bytecheck.log):
```
item 89 spans 2 lines before its comment; text lines: 1
heading: EQUAL (138 bytes against 138)
text: EQUAL (1133 bytes against 1133)
exit=0
```
- **Layout:** the heading is `89. ` plus fence H, the text is one 4-space-indented line, then one `<!-- -->` comment line and a blank line, placed between item 88 and item 90.
- **Comment:** it names ADV-2026-12-21-15 item 4 by id and path, and this form by path (its §2.y). It names T1 to T4 by name and the kernel test `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`. The seam form names exactly that one kernel test. It names symbols, and carries no line number.
- **Symbols checked:** I grepped `adopt_bound`, `push`, `held_names`, `reopened` and `end_session` in the named files; all exist.
- **KNOWN-LIMITATIONS.md numstat:** 4 insertions, 0 deletions.

## §8, item by item

1. No: the mark is gone and the diff adds no `fails`, `skip` or `todo` (grep rc 1).
2. No: the guard tests only `askedFor !== admittedDatasetRef.current` and is the first statement.
3. No: the six files are the three product files, the two test files and KNOWN-LIMITATIONS.md.
4. No: no string the app shows changed.
5. No: Discard still has `disabled={!idle}`, and the start offer's controls and `confirmOpen` are unchanged.
6. No: all three new props are required and `App` is their caller; the project instance's report is `() => undefined`, which writes neither boolean.
7. No: the first-look and baseline-arm clauses stay.
8. No: only item 89's four lines changed, the byte check matched and its output is recorded, the words are the ruling's fences, and the words of ADV-2026-12-17-07 item 3 were not landed.
9. No: no claim beyond §1 appears in code or comments, and no `verify-mutation` run is called an observation.
10. No: the guard returns silently, with no log line or condition.

## Departures and points readable another way

- **verify-mutation exit 1:** described above. T2 to T4 have no RECORDED MUTATION comments.
- **T1's OBSERVED AT:** the form says OBSERVED AT `<base>`, but the guard does not exist at the base. I observed M1 at d5ecda40 (the product commit) with the T1 text uncommitted in the working tree, and the comment says exactly that. I re-observed M1 at the head in step 7. If the form meant `<base>` literally, the comment needs a ruling.
- **R2:** it ran by checking the base's three product files into the tree (staged), then restoring them from HEAD with the diff check. It ran both test files, so it also confirms RecoveryOffer.test.tsx passes on the base product.
- **Doc comment reads oddly:** New span 1 was inserted as written. It sits before the original " (the filter becomes the view's active filter…" parenthesis, so "(`openInFlight`) (the filter becomes …" now has two adjacent parentheses. The build reviewer's clause signing may want that looked at.
- **Item 89 layout:** the ruling says "wrapped at the file's width as items 88 and 90 are laid out". Items 86 to 90 keep their text on one unwrapped line, so I did the same. Wrapping would not change the check, which joins lines with single spaces.
- **Item 89's comment is mine.** The ruling gives no comment text, only what it must name.
- **Guard-test details I chose:**
  - T4's refusal uses `skp.open_project_panicked`.
  - T3 and T4 select buttons by DOM order via `recoverButtons`.
  - `reopenedQ` is `reopenedWith(filterOf("zone = 'q'"), "ds_…03")`, so Q's project and session ids differ from T1's inline Q. The assertions do not read them.
- **Machine status:** the `machine.ps1 status` calls exited 124 (timeout 60) but printed.
  - Start: `hold project=SpatialIDE mode=shared kind=hold pid=6240 … what="G-VI build: whole spatial-engine tests"`, `bookings none`.
  - End: `holds none`, `bookings none`.
- **Hold files m-01 to m-21:** each has one MACHINE_HOLD and one MACHINE_RELEASED, and MACHINE_WAITING lines appear in m-01 to m-06, m-08, m-10 to m-13. Every command started after its hold. No exit code 96 to 99.
- **Disk floor:** "/c above floor" and "/d above floor" at the start, after the tree, before and after the head e2e runs, after M7 and at the end.
- **Log sizes:** no log passed 20 MB (the largest was w-31-verify-cites.log, 67078 bytes).
- **End state:** HEAD f716a6f03146b74e22df3fb589b415f646420acd, `git status --porcelain` empty, no app process of mine running, 0 LISTENING rows on 9223 and 5180.
- **Hash of w-29 script vs form:** the byte check was not given a tampered control; the form does not ask for one.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: ADV-2026-12-21-18 takes the stop and orders the form's Amendment 1, appended at the form's end in the commit that files this report. By the facts script, every call of the worker into the main checkout was a Bash call whose working folder was the main checkout.
