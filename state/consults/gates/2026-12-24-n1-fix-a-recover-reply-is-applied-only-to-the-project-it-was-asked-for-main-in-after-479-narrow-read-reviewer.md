VERDICT: PASS — N-1 main in twice, narrow read at b3b637ed; parents as stated; piece's change unchanged; main's change unchanged; tree plain combination; KNOWN-LIMITATIONS main's text and item 89 as each side, no number twice; App.tsx and AdmissionPanel.tsx hold together; both sides hold together yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings 0, before the merge 0 — cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for @ b3b637edd728c69075a78dfca4daecca08445acc

Verdicts by class: Correctness, no finding. Evidence, no finding. Documentation, no finding. One record is still owed (after check 6).

My script exited 1. The one failing line is a check I added beyond the brief: that item numbers rise through the file. It fails the same way at BASE, H and MAIN, so the merge did not cause it (check 2). The script was not edited or run again.

## Check 1. The merge

Command: `node D:/wt-data/n1-gate-1224/m/m-01-merge.mjs D:/wt-data/n1-gate-1224/m/m-02-merge-out.txt`. Run once, in the foreground. **Exit code 1.** Output, whole:

```text
N parents: 8e0d344ba795f1a3f813c129828dd54dca217f87 096831fba1e7ea32e46438341dee129bf655de01
M1 parents: 512de8fcf1701aabfe88754dc9f0faeac56463c7 e6b517bf84461e5c332e09dfd9e5d9118e156172
PASS N's parents are M1 then MAIN, and two
PASS M1's parents are H then e6b517bf8, and two
merge-base --is-ancestor e6b517bf8 MAIN exit: 0
PASS e6b517bf8 is an ancestor of MAIN
merge-base --all H MAIN: 41ae429aefae4345db0ff7578dc73db5d97c4960
PASS BASE is the one merge base of H and MAIN
paths BASE to H: 6
  KNOWN-LIMITATIONS.md
  frontends/shell/src/App.recover.test.tsx
  frontends/shell/src/App.tsx
  frontends/shell/src/admission/AdmissionPanel.tsx
  frontends/shell/src/project/RecoveryOffer.test.tsx
  frontends/shell/src/project/RecoveryOffer.tsx
paths BASE to MAIN: 507
  KNOWN-LIMITATIONS.md: 1
  QUICKSTART.md: 1
  docs/adr: 3
  engine/README.md: 1
  engine/src: 5
  engine/tests: 4
  frontends/shell: 43
  governance/CUSTODIAN-QUEUE.json: 1
  governance/CUSTODIAN-QUEUE.md: 1
  governance/PLAN.yaml: 1
  governance/forms: 18
  kernel/README.md: 1
  kernel/src: 1
  kernel/tests: 4
  protocol/skp: 26
  site/data: 1
  site/index.html: 1
  state/CUT-STATE.md: 1
  state/consults: 253
  state/directives: 112
  state/drafts: 27
  state/gate-log.json: 1
paths in both: 3
  KNOWN-LIMITATIONS.md
  frontends/shell/src/App.tsx
  frontends/shell/src/admission/AdmissionPanel.tsx
the piece's change (MAIN to N, BASE to H), index lines left out: bytes 40348 and 40348, equal false
    line 109 first:  @@ -926,6 +926,9 @@ export default function App() {
    line 109 second: @@ -923,6 +923,9 @@ export default function App() {
    line 119 first:  @@ -1320,12 +1323,13 @@ export default function App() {
    line 119 second: @@ -1317,12 +1320,13 @@ export default function App() {
    line 135 first:  @@ -2465,15 +2469,15 @@ export default function App() {
    line 135 second: @@ -2462,15 +2466,15 @@ export default function App() {
    line 157 first:  @@ -443,6 +443,8 @@ interface Props {
    line 157 second: @@ -442,6 +442,8 @@ interface Props {
    line 166 first:  @@ -462,8 +464,12 @@ export interface AdmissionPanelHandle {
    line 166 second: @@ -461,8 +463,12 @@ export interface AdmissionPanelHandle {
    lines that differ, place by place: 5
DIFFERENT the piece's change (MAIN to N, BASE to H), index lines left out
the piece's change (MAIN to N, BASE to H), index lines and the places in hunk headers left out: bytes 39063 and 39063, equal true
PASS the piece's change (MAIN to N, BASE to H), index lines and the places in hunk headers left out
the piece's change (MAIN to N, BASE to H), changed lines alone, by file and in order: bytes 23140 and 23140, equal true
PASS the piece's change (MAIN to N, BASE to H), changed lines alone, by file and in order
main's change (H to N, BASE to MAIN), index lines left out: bytes 10707451 and 10707451, equal false
    line 13 first:  @@ -649,3 +649,26 @@ header above describes. They move into the next release's list when that release
    line 13 second: @@ -645,3 +645,26 @@ header above describes. They move into the next release's list when that release
    line 3490 first:  @@ -2456,7 +2459,7 @@ export default function App() {
    line 3490 second: @@ -2452,7 +2455,7 @@ export default function App() {
    line 3499 first:  @@ -2545,6 +2548,10 @@ export default function App() {
    line 3499 second: @@ -2541,6 +2544,10 @@ export default function App() {
    line 3510 first:  @@ -2566,9 +2573,9 @@ export default function App() {
    line 3510 second: @@ -2562,9 +2569,9 @@ export default function App() {
    line 3522 first:  @@ -2639,6 +2646,7 @@ export default function App() {
    line 3522 second: @@ -2635,6 +2642,7 @@ export default function App() {
    line 3530 first:  @@ -2718,7 +2726,7 @@ export default function App() {
    line 3530 second: @@ -2714,7 +2722,7 @@ export default function App() {
    line 3539 first:  @@ -2735,6 +2743,7 @@ export default function App() {
    line 3539 second: @@ -2731,6 +2739,7 @@ export default function App() {
    line 3547 first:  @@ -2805,6 +2814,7 @@ export default function App() {
    line 3547 second: @@ -2801,6 +2810,7 @@ export default function App() {
    line 3900 first:  @@ -661,6 +662,7 @@ const AdmissionPanel = forwardRef<AdmissionPanelHandle, Props>(function Admissio
    line 3900 second: @@ -655,6 +656,7 @@ const AdmissionPanel = forwardRef<AdmissionPanelHandle, Props>(function Admissio
    lines that differ, place by place: 9
DIFFERENT main's change (H to N, BASE to MAIN), index lines left out
main's change (H to N, BASE to MAIN), index lines and the places in hunk headers left out: bytes 10680985 and 10680985, equal true
PASS main's change (H to N, BASE to MAIN), index lines and the places in hunk headers left out
main's change (H to N, BASE to MAIN), changed lines alone, by file and in order: bytes 10437008 and 10437008, equal true
PASS main's change (H to N, BASE to MAIN), changed lines alone, by file and in order
paths looked at: 7131, changed on both sides: 3, unshared paths that are not the changing side's blob and mode: 0
PASS every unshared path at N is the changing side's blob and mode
merge-tree --write-tree H MAIN exit: 0, tree f970d1e4f0ec032df730151dd5662bd9715f6713
N's tree: f970d1e4f0ec032df730151dd5662bd9715f6713
PASS the plain combination of H and MAIN is N's tree, with no conflict
merge-tree --write-tree H e6b517bf8 exit: 0, tree c237940bb73f4fe4f477ce7062d68d4ac4a7d610, M1's tree c237940bb73f4fe4f477ce7062d68d4ac4a7d610
PASS the plain combination of H and e6b517bf8 is M1's tree, with no conflict
item 89 stands at MAIN: false
item 89 at N: bytes 5900, non-empty lines 3, next item starts: 90. **A feat
item 89 at H: bytes 5900, next item starts: 90. **A feat
the file at N without item 89: bytes 375437; MAIN's file: bytes 375437
PASS KNOWN-LIMITATIONS.md at N without item 89 equals MAIN's file
PASS item 89 at N equals item 89 at H
numbered items at N: 92, highest 110, standing twice: [], numbers with no item: [43, 48, 49, 50, 63, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103]
PASS no item number stands twice at N
FAIL the item numbers at N rise
checks that failed: 1
```

Reading of it:
- **With only the `index ` lines left out, as the brief asks, the diffs are not equal byte for byte**, though the byte counts match. The piece's change differs in 5 lines and main's in 9. All of them are hunk headers whose line numbers moved because the other side added lines above.
- With those numbers left out, both pairs are equal, context lines included.
- The strongest proof is the tree: N's tree is the tree git makes from H and MAIN, with no conflict. No hand edit is in either merge.

## Check 2. The three shared paths

**KNOWN-LIMITATIONS.md** (same script):
- The file at N without item 89 equals MAIN's file.
- Item 89, with its heading, text and comment, equals H's.
- No number stands twice.

My extra check that numbers rise fails at one place. A separate read-only `git show` and `awk` listing gave the same single place, "104 then 17", at BASE, H, MAIN and N. The file's order was so before the piece.

**App.tsx, changed ranges at N**

| Side | Symbol |
|---|---|
| Piece | the states `panelOpenInFlight` and `startOfferOpenInFlight` |
| Piece | `handleRecovered`: doc comment, fourth parameter, guard |
| Piece | the `region.layers` slot: `AdmissionPanel` and both `RecoveryOffer` instances |
| Main | the import of `fileNamesOf`, and the memo `fileNames` |
| Main | the prop `filterFields` |
| Main | `tellSession` in the `drawnViews` callback, with `onViewShown` and `onViewportWithinLastQuery` |
| Main | the `fileNames` prop on `StylePanel`, `FeaturePanel` and `TableTab` |

Only the component `App` is touched by both sides. No inner function or JSX element is.

**AdmissionPanel.tsx, changed ranges at N**

| Side | Symbol |
|---|---|
| Piece | `Props.onOpenInFlightChange`, the parameter list, `openInFlight` and its report effect |
| Main | the import of `fileNamesOf`, and the `fileNames` prop on the `IdentityDeclarationForm` under the session-tier offer |

Both sides touch the component `AdmissionPanel`, in different places.

**Read at N:** `handleAdmitted`, `handleReopened`, `handleRecovered`, `confirmOpen`, the close effect, the candidate arm's construction and `reissue`, the render slots, `runAdmitPath`, `isOpenInFlight`, `identityDeclarationOffer`, the component `AdmissionPanel`, `RecoveryOffer` with `recover` and `admitRecovered`, and the session's `reissueUnrestricted`. The component `App` as a whole was read by its changed ranges and these functions, not line by line.

**What each side does to the other**
- **Props, state, callbacks:** none is passed twice, dropped or in another order. `AdmissionPanel` has its seven props once each. The start offer gets `openInFlight={false}` and the real setter. The project offer gets the OR of the two booleans and a callback that writes nothing.
- **The guard:** it is still the first statement of `handleRecovered`, before any read or write. No path of main's walks around it. Main's `tellSession` tells the session which box is shown, and applies no filter, style or step.
- **New callers of the recovery answer:** none. `handleRecovered` is passed only to the two `RecoveryOffer` instances. `recoverSession` has one product caller, `admitRecovered`.
- **One side calls what the other changed:** the applied arm of `handleRecovered` reaches `reissueUnrestricted` through `issueQueryRef`. Main added three resets there (`tilesEndedShort`, `lookDeliveredAll`, `lookRowsLetGo`). Its parameters, its outcome and its order (clear, then the untiled query) are as they were.
- **Main's `fileNames` in the declaration offer:** it is drawn only in the state `admitted`, where `isOpenInFlight` is false. A submit still goes through `admitPath`, so the panel still reports that open as in flight.
- **Re-rendering:** `fileNames` is memoised on `admitted`, so the piece's two booleans do not rebuild it.

## Check 3. Both sides together

Read by `log --oneline BASE..MAIN` (cut by the tool near its end, not run again), the product diff, and the called files. Main brought in:
- the failed-tile, lost-row, first-look-place, fit-after-a-move and view-shown pieces;
- the refusals for a file's own `file_row_number` column and for repeated `geo` members;
- a column's own name in the file;
- `skp/0.19` and `skp/0.20`.

**Nothing main brought in makes a clause of item 89, a test of the piece, or a symbol it names untrue at N.**

- **Kernel symbols.** Under `kernel/src`, main changed only `skp.rs`, in `describe_dataset` (the new member) and one comment in `error_of`.
  - `recovery.rs`, `session_history.rs` and `kernel/tests/recovery.rs` are unchanged.
  - Read again at N, `adopt_bound`, `bindable`, `push`, `held_names`, `reopened`, `end_session` and `close_dataset` do what item 89's comment says.
  - `adopt_bound` looks for the open in the catalog first and refuses `skp.unknown_dataset`. It then binds and holds the record before it replies.
  - `close_dataset` does not touch the recorder's opens.
- **Shell symbols.** The close effect over `selectClosable`, `admitRecovered` with its `recover-refused` line, and `confirmOpen` are unchanged by main.
- **Item 89 beside main's items 106 and 108.** These add refusals at an open. Item 89 is about a project already open in the run, so its record's file has passed them. Item 106 itself says when an earlier version's changes cannot be recovered. No contradiction.
- **The version literal.** `recoverSession` sends `SKP_VERSION`, now `skp/0.20`, and the kernel compares with the same constant. The piece's two test files hold no version literal.
- **The new wire member.** `name_in_file` is optional in the shell's type and `fileNamesOf` reads an absent member as none, so the piece's test fixtures stay valid.
- **The piece's test stand-ins.** The stand-in session in `App.recover.test.tsx` has no `viewShown`. Its canvas stub never calls `onViewShown` or `onViewportWithinLastQuery`, so the missing member is not reached.
- **Main's new app tests.** `App.nameInFile.test.tsx` and `App.viewShown.test.tsx` make no use of the recovery offer.

## Check 4. Posture at N, measured against the piece's posture at H

- **docs/09: changes nothing.** Under `docs/`, main changed only ADR-016, ADR-023 and ADR-028. It changed nothing under `frontends/shell/src-tauri`, capabilities included.
- **ADR-019 and ADR-020: changes nothing.** `protocol/data-plane` has no change. The merge adds no consumer, origin or stream to the piece.
- **The page's calls to the host: changes nothing.** The piece adds no command, and its narrowing of `recover_session` and of one `viewport_query` stands. Two things are main's own and stand at MAIN without the piece: every request now carries `skp/0.20`, and the candidate session asks for tiles on more occasions.

## Check 5. What carries forward

**Carries:** the four gates, the narrow read of fence X2, Amendment 4's words and the read at H. Every changed line of the piece is the same, item 89 is the same bytes, and the code its clauses name is unchanged or read again above.

**M1 to M6** carry as observations at their own commits. The lines they delete stand unchanged. They were not observed again at N.

**Runs the merge could alter:**
- **Repeated by the worker after N was made:** the shell build, the typecheck, the whole shell suite, the recover suite and the reopen suite.
- **No log at N in the worker's folder, so for the custodian's reading of the pull request's checks:**
  - the kernel tests, above all `a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`, because main changed the engine's open route in `engine/src/dataset.rs`;
  - the repository checks (cites, test claims, mutation), because KNOWN-LIMITATIONS.md and the tests around the piece grew;
  - the macOS job the pull request waited for.

## Check 6. Against the worker's logs

**Merge checks.** No difference in substance.
- `chk2.mjs` compares changed lines per file of M1 against MAIN, before the commit. Mine compares both sides over the whole diff and the tree, after it.
- `kl2.mjs` asks the same three questions as mine.
- The folder holds the scripts but no saved output, so I cannot confirm what they printed. My answers do not rest on them.

**Runs at N.** No log prints a commit. The tie to N is by time: HEAD's reflog shows N made at 11:23:48 +0100 with no move after it, and HEAD is N now.

| Log | Ended (+0100) | Result shown |
|---|---|---|
| r-11-build.log | 11:31:49 | rc=0 |
| r-12-tsc.log | 11:32:02 | rc=0 |
| r-13-vitest.log | 11:33:26 | 152 files and 1881 tests passed, none skipped or expected to fail, rc=0 |
| r-14-recover.log | 11:43:46 | RUN-1, RECOVER, DISCARD PASS, rc=0; the results file agrees |
| r-15-reopen.log | 11:45:58 | R1 to R10, E-CHANGED, E-REFUSED PASS, rc=0 |

**Runs at M1:** build, typecheck, 150 files and 1854 tests, cargo build, recover and reopen, each rc=0. All ended before N was made. M1 to N changes no engine, kernel, protocol or src-tauri file, by the worker's `files2.txt`, so the native code built at M1 is N's.

**What the logs do not show:**
- The shell suite's log does not list tests by name, so T1 to T4 are seen only as part of a whole suite with no failure.
- The two `app.log.copy` files of the runs at N are 0 bytes. They say nothing for or against the runs.

## Findings

None.

**Owed record, not a finding.** The form's Amendment 5 names only the first main-in (512de8fc). This second one is not recorded yet, since this read is what it waits on. Proposed words for the custodian's next amendment, in Amendment 5's shape:

> Main was taken in twice more, by git alone, with no conflict and no hand edit: main at e6b517bf84461e5c332e09dfd9e5d9118e156172 as 8e0d344ba795f1a3f813c129828dd54dca217f87, and main at 096831fba1e7ea32e46438341dee129bf655de01 as b3b637edd728c69075a78dfca4daecca08445acc. The reviewer read the two merges as one, a PASS with no finding: `state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-in-after-479-narrow-read-reviewer.md`.

## My script, whole (m-01-merge.mjs)

```js
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const REPO = "D:/wt/n1-build";
const H = "512de8fcf1701aabfe88754dc9f0faeac56463c7";
const M1 = "8e0d344ba795f1a3f813c129828dd54dca217f87";
const MA = "e6b517bf84461e5c332e09dfd9e5d9118e156172";
const MAIN = "096831fba1e7ea32e46438341dee129bf655de01";
const BASE = "41ae429aefae4345db0ff7578dc73db5d97c4960";
const N = "b3b637edd728c69075a78dfca4daecca08445acc";

const out = [];
let fails = 0;
const say = (line) => out.push(line);
const run = (args) => {
  const r = spawnSync("git", ["-C", REPO, ...args], { maxBuffer: 1024 * 1024 * 1024 });
  if (r.error) throw r.error;
  return { rc: r.status, buf: r.stdout, err: r.stderr.toString("utf8") };
};
const ok = (args) => {
  const r = run(args);
  if (r.rc !== 0) throw new Error("git " + args.join(" ") + " exited " + r.rc + ": " + r.err);
  return r.buf;
};
const text = (args) => ok(args).toString("latin1");
const line = (args) => text(args).trim();
const check = (name, holds) => {
  if (!holds) fails += 1;
  say((holds ? "PASS " : "FAIL ") + name);
};

// 1. parents
const parents = (c) => line(["log", "-1", "--format=%P", c]).split(" ");
const pn = parents(N);
const pm = parents(M1);
say("N parents: " + pn.join(" "));
say("M1 parents: " + pm.join(" "));
check("N's parents are M1 then MAIN, and two", pn.length === 2 && pn[0] === M1 && pn[1] === MAIN);
check("M1's parents are H then e6b517bf8, and two", pm.length === 2 && pm[0] === H && pm[1] === MA);
const anc = run(["merge-base", "--is-ancestor", MA, MAIN]);
say("merge-base --is-ancestor e6b517bf8 MAIN exit: " + anc.rc);
check("e6b517bf8 is an ancestor of MAIN", anc.rc === 0);
const mb = line(["merge-base", "--all", H, MAIN]);
say("merge-base --all H MAIN: " + mb.split("\n").join(" "));
check("BASE is the one merge base of H and MAIN", mb === BASE);

// 2. paths
const paths = (a, b) => text(["diff", "--no-renames", "--name-only", "-z", a, b]).split("\0").filter((p) => p !== "");
const pH = paths(BASE, H);
const pM = paths(BASE, MAIN);
const both = pH.filter((p) => pM.includes(p));
say("paths BASE to H: " + pH.length);
for (const p of pH) say("  " + p);
say("paths BASE to MAIN: " + pM.length);
const byTop = new Map();
for (const p of pM) {
  const top = p.split("/").slice(0, 2).join("/");
  byTop.set(top, (byTop.get(top) ?? 0) + 1);
}
for (const [top, count] of byTop) say("  " + top + ": " + count);
say("paths in both: " + both.length);
for (const p of both) say("  " + p);

// 3. diffs compared
const diff = (a, b) => text(["-c", "core.quotepath=true", "diff", "--no-ext-diff", "--no-textconv", "--no-renames", "--no-color", "--binary", a, b]);
const noIndex = (d) => d.split("\n").filter((l) => !l.startsWith("index ")).join("\n");
const noPlace = (d) => noIndex(d).split("\n").map((l) => l.replace(/^@@ -[0-9,]+ \+[0-9,]+ @@.*$/, "@@")).join("\n");
const changedOnly = (d) => noIndex(d).split("\n").filter((l) => /^[-+]/.test(l) || l.startsWith("diff --git ")).join("\n");
const compare = (name, a, b) => {
  const da = diff(...a);
  const db = diff(...b);
  const levels = [["index lines left out", noIndex], ["index lines and the places in hunk headers left out", noPlace], ["changed lines alone, by file and in order", changedOnly]];
  for (const [label, f] of levels) {
    const x = f(da);
    const y = f(db);
    say(name + ", " + label + ": bytes " + x.length + " and " + y.length + ", equal " + (x === y));
    if (x !== y) {
      const xl = x.split("\n");
      const yl = y.split("\n");
      let shown = 0;
      let count = 0;
      for (let i = 0; i < Math.max(xl.length, yl.length); i += 1) {
        if (xl[i] !== yl[i]) {
          count += 1;
          if (shown < 12) {
            say("    line " + (i + 1) + " first:  " + String(xl[i]).slice(0, 160));
            say("    line " + (i + 1) + " second: " + String(yl[i]).slice(0, 160));
            shown += 1;
          }
        }
      }
      say("    lines that differ, place by place: " + count);
    }
    if (f === noPlace || f === changedOnly) check(name + ", " + label, x === y);
    else say((x === y ? "SAME " : "DIFFERENT ") + name + ", " + label);
  }
};
compare("the piece's change (MAIN to N, BASE to H)", [MAIN, N], [BASE, H]);
compare("main's change (H to N, BASE to MAIN)", [H, N], [BASE, MAIN]);

// 4. blobs of every path not shared
const tree = (c) => new Map(text(["ls-tree", "-r", "-z", "--full-tree", c]).split("\0").filter((l) => l !== "").map((l) => {
  const tab = l.indexOf("\t");
  return [l.slice(tab + 1), l.slice(0, tab)];
}));
const tN = tree(N);
const tH = tree(H);
const tM = tree(MAIN);
const tB = tree(BASE);
const all = new Set([...tN.keys(), ...tH.keys(), ...tM.keys(), ...tB.keys()]);
let wrong = 0;
let shared = 0;
for (const p of all) {
  const hc = tH.get(p) !== tB.get(p);
  const mc = tM.get(p) !== tB.get(p);
  if (hc && mc) { shared += 1; continue; }
  const want = hc ? tH.get(p) : tM.get(p);
  if (tN.get(p) !== want) { wrong += 1; say("  not either side's: " + p); }
}
say("paths looked at: " + all.size + ", changed on both sides: " + shared + ", unshared paths that are not the changing side's blob and mode: " + wrong);
check("every unshared path at N is the changing side's blob and mode", wrong === 0);

// 5. merge-tree
const mt = run(["merge-tree", "--write-tree", H, MAIN]);
const mtTree = mt.buf.toString("latin1").split("\n")[0];
const nTree = line(["rev-parse", N + "^{tree}"]);
say("merge-tree --write-tree H MAIN exit: " + mt.rc + ", tree " + mtTree);
say("N's tree: " + nTree);
check("the plain combination of H and MAIN is N's tree, with no conflict", mt.rc === 0 && mtTree === nTree);
const mt1 = run(["merge-tree", "--write-tree", H, MA]);
const m1Tree = line(["rev-parse", M1 + "^{tree}"]);
say("merge-tree --write-tree H e6b517bf8 exit: " + mt1.rc + ", tree " + mt1.buf.toString("latin1").split("\n")[0] + ", M1's tree " + m1Tree);
check("the plain combination of H and e6b517bf8 is M1's tree, with no conflict", mt1.rc === 0 && mt1.buf.toString("latin1").split("\n")[0] === m1Tree);

// 6. KNOWN-LIMITATIONS.md
const kl = (c) => text(["show", c + ":KNOWN-LIMITATIONS.md"]);
const cut = (t) => {
  const ls = t.split("\n");
  const from = ls.findIndex((l) => l.startsWith("89. "));
  if (from < 0) return null;
  let to = from + 1;
  while (to < ls.length && !/^[0-9]+\. /.test(ls[to])) to += 1;
  return { block: ls.slice(from, to).join("\n"), rest: [...ls.slice(0, from), ...ls.slice(to)].join("\n"), next: String(ls[to]).slice(0, 12) };
};
const kN = cut(kl(N));
const kH = cut(kl(H));
const kMtext = kl(MAIN);
say("item 89 stands at MAIN: " + (cut(kMtext) !== null));
say("item 89 at N: bytes " + kN.block.length + ", non-empty lines " + kN.block.split("\n").filter((l) => l !== "").length + ", next item starts: " + kN.next);
say("item 89 at H: bytes " + kH.block.length + ", next item starts: " + kH.next);
say("the file at N without item 89: bytes " + kN.rest.length + "; MAIN's file: bytes " + kMtext.length);
check("KNOWN-LIMITATIONS.md at N without item 89 equals MAIN's file", kN.rest === kMtext);
check("item 89 at N equals item 89 at H", kN.block === kH.block);
const nums = kl(N).split("\n").map((l) => /^([0-9]+)\. /.exec(l)).filter((m) => m !== null).map((m) => Number(m[1]));
const twice = nums.filter((n, i) => nums.indexOf(n) !== i);
const missing = [];
for (let i = 1; i <= Math.max(...nums); i += 1) if (!nums.includes(i)) missing.push(i);
say("numbered items at N: " + nums.length + ", highest " + Math.max(...nums) + ", standing twice: [" + twice.join(", ") + "], numbers with no item: [" + missing.join(", ") + "]");
check("no item number stands twice at N", twice.length === 0);
check("the item numbers at N rise", nums.every((n, i) => i === 0 || n > nums[i - 1]));

say("checks that failed: " + fails);
writeFileSync(process.argv[2], out.join("\n") + "\n", { flag: "wx" });
console.log(out.join("\n"));
process.exitCode = fails === 0 ? 0 : 1;
```

My other commands were read-only `git show`, `diff`, `log`, `grep` and `reflog`, with `sed`, `awk` and `stat`. I did not print their exit codes one by one. One `sed` in a listing of `reportViewportOutcome` had an empty line number and printed an error. That function was not read; main's hunks in App.tsx do not touch it.

## Files read

**At N, whole or nearly so** (very long lines cut in the listing):
- `frontends/shell/src/project/RecoveryOffer.tsx` (from the admits to the end)
- `frontends/shell/src/admission/AdmissionPanel.tsx` (from the type `State` to the end)
- `frontends/shell/src/attributes/fileName.ts`
- the form: section 0 to section 10, with Amendments 1 to 5

**At N, in part:**
- `frontends/shell/src/App.tsx`
- `frontends/shell/src/App.recover.test.tsx`
- `frontends/shell/src/App.nameInFile.test.tsx` and `frontends/shell/src/App.viewShown.test.tsx` (by search)
- `frontends/shell/src/residency/candidateArmSession.ts`
- `frontends/shell/src/admission/DescribeSummary.tsx`
- `kernel/src/recovery.rs`, `kernel/src/session_history.rs`, `kernel/src/skp.rs`, `kernel/tests/recovery.rs`
- `governance/PLAN.yaml` (the node)
- `KNOWN-LIMITATIONS.md` (by script, and item 89 by the piece's diff)

**As diffs:**
- BASE to H: the piece's six files.
- BASE to MAIN:
  - `KNOWN-LIMITATIONS.md`, `App.tsx`, `kernel/README.md`;
  - `frontends/shell/src/admission`, `project`, `command` and `streaming`;
  - `skp/types.ts`, `residencyStatus.ts`, `candidateArmSession.ts` and `WorkingCanvas.tsx`, the last two in part;
  - `kernel/src`, `protocol/skp/src`;
  - `engine/src/dataset.rs`, `error.rs`, `fixture.rs` and `identity.rs`, changed lines only.

`engine/src/geoparquet.rs` and main's new engine and kernel tests were not read beyond their names and sizes.

**In D:/wt-data/n1-mainin-1224/w:** `chk2.mjs`, `kl2.mjs`, `files2.txt`, `msg2.txt`, the hold files m-01 to m-15, `out-before3.txt`, `out-before4.txt`, and the logs r-01 to r-15, some by their ends; the results file in `recover2-out`; the listing of `reopen2-out`; and the difference between two log listings.

**In my folder, D:/wt-data/n1-gate-1224/m:** m-01 to m-09, the largest 280750 bytes. m-03 to m-09 are copies of files at N.

The checkout is at N and clean at the end. The read ran from 10:48:09Z to 10:50:49Z by `date -u`, the writing of this report not counted.

## Floor check at the end

```text
/c above floor
/d above floor
```

At the start it printed the same two lines.

No call was refused.

REPORT PATH: state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-in-after-479-narrow-read-reviewer.md

---

*Filed by the custodian as it arrived, (27924 bytes, sha256 5ea00ea374e457a1cddab756bed112526befb3282d7cc5250c5b2de68e0fbb95); the script and its output are taken from the reviewer's own files, and the custodian added the report path line at the end.*
