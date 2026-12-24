VERDICT: PASS WITH NOTES — the click's answer at 235b8ce85; own bounds check OK; ceilings held (the sum of the eight is 394 against 430 and 495; three files are over their own row, which is a class 8 record); sights clear; clauses of the six strings untrue 0; clauses of the rows, the note and the limitation untrue 1 (a draft clause of item 107, not exact by arithmetic; words given in D1); ADR-028 Amendment 5 clause 5 at the base kept; base as predicted; mutations 10 of 10 as named; the several-features suite green, three suites still to run; the bar's scroll bar when the answer needs a third line (never on the suite's fixture at its two sizes); rules one, two, three kept ; the ruling of 2026-10-09 kept; posture (a) changes nothing (b) changes nothing (c) changes nothing

Branch and commit reviewed: `cut/a-click-is-answered-in-the-status-bar @ 235b8ce857d95c5789af21638542698eda1365b3`, base 2fe54649896ad26a4d18b0f813111ca0a40fb762.
Correctness: no finding. Evidence: no blocking finding. Documentation: two must-fix before the merge (D1, D2). No correction needs a re-gate.
The verdict stands on what has run. The selection, layout and command-bar suites have not run at this head. Check 6 says what in their result would change it.

---

## Check 1. The form's bounds

Command: `node D:/wt-data/click-bgate-1224/r/r-01-bounds.mjs > .../r-01-bounds.log 2>&1`. Exit 0, last line `BOUNDS-OK`, run once. The script is in the appendix. Its results:

| What | Result |
|---|---|
| Files in BASE...HEAD | exactly the eight of section 7 and the three of section 7.1 |
| FeatureTab.tsx | 36+1 = 37, row 28, over by 9 |
| StudioLayout.tsx | 28, row 34 |
| App.tsx | 2+1 = 3, row 4 |
| styles.css | 18, row 14, over by 4 |
| FeatureTab.test.tsx | 24+1 = 25, row 40 |
| StudioLayout.test.tsx | 108, row 110 |
| App.selection.test.tsx | 57, row 90 |
| several-features.mjs | 118, row 110, over by 8 |
| Sum of the eight | 394, against 430 and 495 |
| Section 2.4's fence | 408 bytes, sha256 da742109d501e3962d79827f2a0db16b677eede9d3a54e840ccb084785583f6c, as stated |
| The six strings | each once in the product code, byte for byte, braces read as placeholders |
| RB14 | 736 bytes, the same text at BASE and HEAD |
| Existing tests | none removed or renamed; the only removed test line is one import line of FeatureTab.test.tsx |
| `skip`, `todo`, `only`, `fails` | none added |
| Forbidden files and folders | none in the diff |
| `lastClickLine` | the same function text at BASE and HEAD once its two new constants are read in, so the same text for all six kinds |
| `clickAnswerOf` | covers the same six kinds |
| Limitation item 107 | the reviewer's draft byte for byte after its number |
| Rows AN1 to AN3 | the architect's three rows byte for byte |

## Check 2. The change against section 2.1, and the nine sights

**Symbol by symbol**
- `clickAnswerOf` (`feature/FeatureTab.tsx`) is a pure function of `LastClick`. It returns `{text, more}`, or null for `session-ended`. As section 2.1 says.
- `clickAnswer` prop (`layout/StudioLayout.tsx`): text and a flag only. The layout imports nothing from `feature/` (bounds script).
- `featureShown` is "Inspector open and Feature selected". `answerText` is empty while it is true. M2 and M13 prove both halves.
- The live region `<span class="click-answer" role="status">` is always mounted, empty when there is no answer. The button is its sibling, outside the region (CA4).
- `revealFeature` does the same two `apply` steps as `revealProblems`. The effect on `featureShown` focuses the tab's head only when the button set the ref.
- `App.tsx`: one prop line, and `clickAnswerOf` has this product caller. The condition is admitted, a last click, and no ended session.
- `styles.css`: the empty group takes no width, gap or line and is not `display: none`, so it stays in the accessibility tree. By reading only.

**When the answer goes, and when it must**

| Event | What the bar does | True? |
|---|---|---|
| New open, reopen, recovery with a new open | goes; `handleAdmitted` clears `lastClick` (CA8, M14) | yes |
| The session's end | goes; `sessionEnded` is in the condition (CA8, M8) | yes |
| Pin, unpin, Clear, refill, tool switch | stays; the words are in the past tense | yes, stated in section 1 |
| A refused open, dataset kept | stays; `AdmissionPanel` calls `onAdmitted` only on success | yes |
| The Feature tab comes in sight | goes from the bar; the tab carries the line | yes |

- A new open sets `lastClick` and `sessionEnded` to null in one batch, so the old answer cannot flash.
- When the kept (pinned) feature is the one clicked, the bar says S1 with its id. That is true, and truer than S2.
- The focus is not lost. The button leaves the page on the press and the effect puts the focus on the Feature tab's head (CA3, E-CA-OPEN, M3 and M11 from the logs).

**Sights 1 to 9:** each clear. On sight 8, item 107 and Part AN are labelled as drafts awaiting the advisor.

## Check 3. The six strings, and clause 5

| String | Clause | Verdict and symbol |
|---|---|---|
| S1 | the last click's id | true; `handleClickPick`, `pick.id` |
| S2 | the click's id | true; `lastClick.id` |
| S2 | the pinned feature was kept | true; `keptPinned` in `clickEffect` holds only for Navigate with a pin and an inspected feature |
| S3a | refused below the resolution | true; `readPick`, `isBelowPickResolution`, 9 px |
| S3a | zooming in helps | true; limitation item 60 says so |
| S3b | too many features or parts there | true; kind `too-many`, limit reached |
| S3b | zooming in can help | true; it says "can" |
| S4 | the button opens the Feature tab | true; `revealFeature` |
| S6 | no drawn feature was found there | true; `clickAnswer` in `canvas/pickedHere.ts` gives `nothing` when the resolved pick holds no feature. "Drawn", "found" and "there" each narrow it to that pick |

Untrue: 0. One timing case is named and does not block. A batch that leaves the map before the next draw can give S6. The comment on `hoverAnswer` already records it.

**Clause 5 of Amendment 5 of ADR-028 at the base:** kept. The clause, verbatim: "A pick that found no feature the map holds says nothing." Its consequence, verbatim: "An answer covers the features drawn at that moment and is no statement about the file."
- S6 names no feature and claims nothing about the file. It reports the click's outcome in the app's own bar.
- The Feature tab already said the same of such a click at the base.
- This one clause is signed only by a short second word later. If that word reads the clause otherwise, S6 has to be looked at again.

## Check 4. The words that wait for the advisor's fence

- **AN1:** true. Id, button, Inspector closed, map unmoved (CA6, E-CA-CLOSED).
- **AN2:** true. Each click answered, Style in front (E-CA-TAB covers the feature click; CA6 covers the empty place on the Layer tab).
- **AN3:** true. Feature tab with that feature, answer leaves the bar (E-CA-OPEN). The screen reader is a question, not a claim.
- **"Before AN1":** true, same pattern as Part AM.
- **The dated note under Part W:** true. In W7's state a Select click gives S3a in the bar and no change of selection.
- **Item 107:**

| Clause | Verdict |
|---|---|
| Answered at the end of the bar while the Feature tab is out of sight and the session has not ended | true |
| The bar is two lines high | true; `STATUS_BAR_HEIGHT_PX` 48 |
| The answer stands below the other items when they leave no room | true; the group is last in a wrapping row |
| "and you do not see it until you scroll the bar" | not exact; by my arithmetic a strip of 3 to 9 px of the answer often shows. Words in D1 |
| Filling finished, attributes not kept, a selection ended | each true, by the model at 1280 px |
| More easily in a narrow window | true |
| The Feature tab also says it | true |

The item's number and the Part's letter change at the main-in.

## Check 5. My runs

All in one shared hold, each once. Outer command: `bash D:/wt-data/click-bgate-1224/r/r-02-runs.sh`, rc=0. Comparison: `node .../r-03-compare.mjs`, exit 0, `COMPARE-OK`. After every restore: porcelain empty and `diff --exit-code HEAD` exit 0.

**HEAD:** rc=0, 67 passed of 67.

**Base** (the four product files at their BASE bytes): rc=1, 8 failed and 59 passed. RB14 green. Failed, exactly the predicted set:
- CA1: `clickAnswerOf is not a function`
- CA2: no answer element where "Last click: id 7." was expected
- CA3: no button to focus (null)
- CA4: no live region (null)
- CA5: no answer on the page during the click
- CA6, CA7, CA8: no answer element in the status bar

**Mutations** (each rc=1; each anchor stood once):

| No. | Changed line | Failed | Section 4.4's least set |
|---|---|---|---|
| M2 | `featureShown` without `state.inspector.open &&` | CA2 | CA2, as named |
| M4 | the live region mounted only when `answerText !== ""` | CA4, CA2, CA6, CA8 | CA4, as named |
| M6 | `clickAnswer={null}` | CA6, CA7, CA8 | as named |
| M7 | `&& tool === "navigate"` added to the prop's condition | CA7 | as named |
| M8 | `&& sessionEnded === null` removed from it | CA8 | as named |
| M10 | after `recordNamed("gui-action", effect.row);` a click on `inspector-tab-feature` for `feature.inspect` | RB14, CA6, CA7, CA8 | RB14 and CA6, as named |
| M12 | the answer's group moved before `STATUS_ITEMS.map` | CA4 | as named |
| M13 | `featureShown = false` | CA2, CA3 | CA2, as named |
| M14 | `setLastClick(null)` removed from `handleAdmitted` | CA8 | as named |
| M15 | S6 changed to "Last click: no feature there." | CA1, CA6, CA7 | CA1, as named |

RB14 is green in every one but M10.

## Check 6. The worker's logs, and the three suites to come

**M1, M3, M5, M9, M11, M16**, read in `w-29-mut-batchA.log` and `w-31-mut-batchB.log`:

| No. | Unit run | e2e steps red, at both sizes |
|---|---|---|
| M1 | rc=1, CA1 | none named |
| M3 | rc=1, CA3 | E-CA-OPEN (focus lost) |
| M5 | CA5 | E-CA-CLOSED, E-CA-TAB (canvas height 713 to 689) |
| M9 | a style change, no unit test named | E-CA-CLOSED, E-CA-TAB (the answer outside the bar) |
| M11 | CA3 | E-CA-OPEN (the Inspector stayed closed) |
| M16 | CA1 | none named |

All as section 4.4 names them.

**The several-features suite**, `w-43-sfwhole.log`: `28 of 28 steps passed`, `run rc=0`. E-CA-CLOSED, E-CA-TAB and E-CA-OPEN each pass at 1280 x 801 and 1600 x 900. **E-SCALE is not in this suite.** It is a step of the layout suite, so it has not run at this head.

**Other logs:** whole vitest 1831 passed and 1 expected fail; the base red as mine. verify-mutation, verify-cites, verify-test-claims and verify-quotes each print PASS. The verify-mutation run shows that records exist, not that a mutation was observed. `w-41-head-tsc.log` is empty and holds no exit code, so I know the typecheck's exit code only from the worker's report.

**The three suites, by reading**

| Step | How it meets the change | I expect |
|---|---|---|
| selection, E-STATUS-HEIGHT | an answer may stand in the bar during its reads; it reads the first child, the notice and the bar's height | PASS; the height is fixed and the first child unchanged |
| selection, its click steps | read the Feature tab's own line | PASS; that text is unchanged |
| layout, E-FOCUS | a Tab walk with nothing clicked | PASS; an empty answer has no focus stop |
| layout, E-FLOOR, E-FIT | the frame's sizes | PASS; the empty group is out of the flow |
| layout, E-SCALE | the scale item inside the bar | PASS; no map click there, so no answer |
| layout, E-LANDMARKS | the footer's landmark | PASS |
| command-bar, E-SEL | one Select click with Layer in front | PASS; it reads the selection only |

**What would change my verdict to FAIL (Correctness):** any of these red because the bar's height or the canvas's size changed, because a focus stop appeared in the footer without an answer, or because the scale left the bar. That is the form's stop 3. A red for another cause needs its own reading.

## Check 7. The bar growing a vertical scroll bar

This is arithmetic from the styles and the printed rectangles (`r-04-bar-model.mjs`, exit 0), not a measurement. The model gives back the suite's printed tops and bottoms at 1280 for S1, S6, several and S3a exactly. The scroll bar's width (15 and 17 px) and the widths of S2 and S3b are assumed.

- **When:** the bar holds two lines. The answer makes it scroll when the other items fill those two lines without overflowing and the answer needs a third. On the suite's fixture it never does at either size.
- **At 1280:** new only for a refusal (S3a, S3b) while the "selection ended" notice stands. While filling has finished on budget, or attributes were not kept, the bar already scrolls before any click.
- **At 1600:** never, in the five states I modelled.
- **At 1024:** also for a refusal while over budget, and for S2, S6 or a refusal with the "selection ended" notice.
- **Does it take width from the items:** yes, if it is a classic scroll bar.
- **Is an item whole before no longer whole:** in one narrow band only. With the "attributes not kept" notice, at window widths of about 1423 to 1439 px, the scale drops to the third line. It can still be reached by scrolling. In the other modelled states, from 1024 to 1920 px, none.
- Below about 771 px, under the declared floor of 1024, S3a is wider than the bar and adds a horizontal scroll bar.

Not blocking: the form claims nothing against it, and the band is narrow.

## Check 8. The human's rules

Paraphrased from the design direction of 2026-12-17, item 5.
- **Rule one:** kept. The words beside the button report what happened. None explains how to use the button.
- **Rule two:** kept. No wheel or scroll handler and no field is added.
- **Rule three:** kept for the click and for the answer. Neither changes the canvas nor the camera (CA5, E-CA-CLOSED, E-CA-TAB).
- **The button:** does what section 2.3 says and nothing more. It opens a closed Inspector, selects Feature and moves the focus to its head. The canvas narrows only as it does whenever the Inspector opens.
- **The ruling of 2026-10-09 (OPEN-2):** kept. `handleClickPick` is unchanged, RB14 is unedited and green, and M10 turns it red. Only the user's press on the button opens the Inspector.

## Check 9. The tests' power

- **No test holds:** that the focus is not moved when the Feature tab is opened another way (the ref's guard); that the empty group takes no gap or line; that the answer stays after a pin, an unpin, a Clear or a refused open. The code is right in each, by reading.
- **Passing for the wrong reason:** none found in CA1 to CA8. They compare whole texts, and those that assert absence assert presence first.
- **An e2e step that fails:** `caStep` puts the Inspector back in `finally` but swallows a failure of that. The next step sets its own state, so I see no false result from it (E2).

## Check 10. Posture

Posture (a): changes nothing.
Posture (b): changes nothing.
Posture (c): changes nothing.

---

## Findings

**Correctness:** none.

**Evidence, none blocking**
- **E1.** E-CA-OPEN records that the hover at the old pixel reads "id 3" after the canvas narrows. The poll accepts any readout that is not null, so it may be the old one. It is recorded and not asserted. Do not cite it as proof of what lies there.
- **E2.** `caStep` in `several-features.mjs` swallows a failed put-back. Proposed: log it as a line of the step.
- **E3.** The focus guard of `revealFeature` has no test. Proposed, at the owner's choice: in CA3, open the Feature tab by its own head and assert that the focus is not moved by the effect.
- **E4.** The typecheck's log holds no exit code. The pull request's CI should be read for it before the merge.

**Architecture, not blocking**
- **A1.** `ClickAnswer` in `feature/FeatureTab.tsx` is exported and nothing imports it. Its function has a product caller, so this is no dead path. Proposed: drop the word `export`, as `ClickEffect` beside it does.

**Documentation, must-fix before the merge, no re-gate**
- **D1.** Item 107, "and you do not see it until you scroll the bar". It is a draft (the reviewer's words, carried by the worker), not the human's wording. It does not block because the text still waits for the advisor's fence. Exact replacement for the whole sentence:

  > When its other items leave no room for the answer on those two lines, the answer stands below them, wholly or partly out of sight, and you cannot read it whole until you scroll the bar.

  Clauses checked: "stands below them", the group is last in a wrapping row (`StudioLayout.tsx`). "Wholly or partly out of sight", the model gives 3 to 9 px showing, or none. "Cannot read it whole until you scroll", `.status-bar` has a fixed height and `overflow-y: auto`.
- **D2.** The three files over their own row (FeatureTab.tsx by 9, styles.css by 4, several-features.mjs by 8) go into the closing amendment as class 8. Section 7 is not edited.

**Nit:** the suite's README says of the answer and the button "that each lies whole inside the bar as its last child". It is their group that is the last child.

## To the advisor, in one place
1. The fence for rows AN1 to AN3 and the dated note: as they stand. For item 107: with D1's sentence.
2. The scroll bar of check 7. Optional sentence for item 107: "When the bar then gets a scroll bar, another item of the bar can move below as well." My view: leave it out, the band is about 17 px of window width.
3. Clause 5 of ADR-028's Amendment 5 waits for its second word. S6 keeps the clause as I read it.
4. The three suites still to run, with check 6's criterion.

## My departures
- One reading command early in my run began with `cd` into the directives folder, against the brief. It only read files.
- While my hold waited I read the end of its own note file once, together with other reading.

## Files read
**In `D:/wt/read-main-964a7617`, whole:** the form (`governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md`); the reviewer's narrow read of 2026-12-23; ADV-2026-12-22-06, ADV-2026-12-23-09, -14 and -31; `state/directives/2026-10-09-rulings-on-the-eight-forms.md`; the human's design direction of 2026-12-17.
**In part:** the architect's form gate; the reviewer's form gate (by search only).
**In the piece at HEAD, whole:** `FeatureTab.tsx`, `clickEffect.ts`, `pickedHere.ts`, `clickPick.ts`, and the diff of all eleven files.
**In the piece, in part:** `StudioLayout.tsx`, `App.tsx`, `styles.css`, `layoutConstants.ts`, `WorkingCanvas.tsx`, `pickResolution.ts`, `workspaceState.ts`, `AdmissionPanel.tsx`, `skp/types.ts`, `tauri.conf.json`, the three unit test files, `several-features.mjs`, `selection.mjs`, `layout.mjs`, `command-bar.mjs`, `manual_walkthrough_fixtures.rs`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, the suite's `README.md`, ADR-028 at the base.
**Leads:** the worker's report; in `D:/wt-data/click-build-1223/w`, w-29, w-31 and w-43, and the ends of w-04, w-40, w-41 and w-44 to w-47.

## At the end
Floor script: `/c above floor`, `/d above floor`, exit 0. HEAD 235b8ce857d95c5789af21638542698eda1365b3. Porcelain empty, exit 0. `diff --exit-code HEAD` exit 0. My hold was released (`MACHINE_RELEASED`). Nothing of mine still runs.

---

## Appendix. My scripts, whole

### r-01-bounds.mjs
```js
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const D = "D:/wt/click-build-1223", M = "D:/wt/read-main-964a7617";
const BASE = "2fe54649896ad26a4d18b0f813111ca0a40fb762", HEAD = "235b8ce857d95c5789af21638542698eda1365b3";
const git = (...a) => execFileSync("git", ["-C", D, ...a], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const show = (rev, p) => git("show", rev + ":" + p);
const sha = (s) => createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
let bad = 0;
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad += 1; console.log((ok ? "OK   " : "FAIL ") + name + " | got " + JSON.stringify(got) + " | want " + JSON.stringify(want)); };
const note = (s) => console.log("NOTE " + s);
const S = "frontends/shell/";
const FT = S + "src/feature/FeatureTab.tsx", SL = S + "src/layout/StudioLayout.tsx", AP = S + "src/App.tsx", CS = S + "src/styles.css";
const rows = { [FT]: 28, [SL]: 34, [AP]: 4, [CS]: 14, [S + "src/feature/FeatureTab.test.tsx"]: 40, [S + "src/layout/StudioLayout.test.tsx"]: 110, [S + "src/App.selection.test.tsx"]: 90, [S + "e2e/several-features.mjs"]: 110 };
const docs = [S + "MANUAL-WALKTHROUGH.md", S + "e2e/README.md", "KNOWN-LIMITATIONS.md"];
check("head of the checkout", git("rev-parse", "HEAD").trim(), HEAD);
check("merge base is BASE", git("merge-base", BASE, HEAD).trim(), BASE);
const num = git("diff", "--numstat", BASE + "..." + HEAD).trim().split("\n").map((l) => l.split("\t"));
check("files of the diff are those of sections 7 and 7.1", num.map((n) => n[2]).sort(), [...Object.keys(rows), ...docs].sort());
let sum = 0;
for (const [a, d, p] of num) if (p in rows) { const n = Number(a) + Number(d); sum += n; note(p + " " + a + "+" + d + "=" + n + " against its row " + rows[p] + (n > rows[p] ? " OVER ITS ROW by " + (n - rows[p]) : " within")); } else note(p + " " + a + "+" + d + " (section 7.1, not counted)");
note("sum of the eight " + sum);
check("sum at most 430", sum <= 430, true);
check("sum at most 495", sum <= 495, true);
// the six strings
const form = readFileSync(M + "/governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md", "utf8");
const fenceAfter = (text, mark) => { const i = text.indexOf(mark); const a = text.indexOf("\n```\n", i) + 5; return text.slice(a, text.indexOf("\n```", a)); };
const fence = fenceAfter(form, "The six strings, one line each");
check("fence bytes", Buffer.byteLength(fence), 408);
check("fence sha256", sha(fence), "da742109d501e3962d79827f2a0db16b677eede9d3a54e840ccb084785583f6c");
const [S1, S2, S3a, S3b, S4, S6] = fence.split("\n");
const ft = show(HEAD, FT), sl = show(HEAD, SL), ap = show(HEAD, AP);
const src = git("ls-tree", "-r", "--name-only", HEAD, S + "src").trim().split("\n").filter((p) => /\.tsx?$/.test(p) && !/\.test\.tsx?$/.test(p));
const product = src.map((p) => [p, show(HEAD, p)]);
const count = (needle) => product.reduce((n, [, t]) => n + t.split(needle).length - 1, 0);
const code = (s) => s.replace("{id}", "${id}").replace("{kept}", "${kept.id.toString()}");
check("S1 once in product code", [count("`" + code(S1) + "`"), ft.includes("`" + code(S1) + "`")], [1, true]);
check("S2 once in product code", [count("`" + code(S2) + "`"), ft.includes("`" + code(S2) + "`")], [1, true]);
for (const [n, s] of [["S3a", S3a], ["S3b", S3b], ["S6", S6]]) check(n + " once in product code", [count('"' + s + '"'), ft.includes('"' + s + '"')], [1, true]);
check("S4 once in product code, as the button's own text", [count(S4), sl.includes(">\n              " + S4 + "\n            </button>")], [1, true]);
// RB14
const RT = S + "src/App.selection.test.tsx";
const rb = (t) => { const i = t.indexOf('  it("RB14:'); return t.slice(i, t.indexOf("\n  });\n", i) + 7); };
const rbB = rb(show(BASE, RT)), rbH = rb(show(HEAD, RT));
note("RB14 bytes " + Buffer.byteLength(rbB) + " sha256 " + sha(rbB));
check("RB14 the same text at BASE and HEAD", [rbB.length > 200, rbB === rbH], [true, true]);
// tests: nothing removed, nothing skipped
for (const p of Object.keys(rows).filter((p) => /test\.tsx$|\.mjs$/.test(p))) {
  const d = git("diff", BASE + "..." + HEAD, "--", p).split("\n");
  const gone = d.filter((l) => l.startsWith("-") && !l.startsWith("---")), add = d.filter((l) => l.startsWith("+") && !l.startsWith("+++"));
  const names = (t) => [...t.matchAll(/\b(?:it|test|describe)(?:\.\w+)*\(\s*(["'`])(.*?)\1/g)].map((m) => m[2]);
  const nb = names(show(BASE, p)), nh = names(show(HEAD, p));
  check(p + ": removed lines are import lines only", gone.filter((l) => !/^-import /.test(l)), []);
  check(p + ": no test name of the base is gone", nb.filter((n) => !nh.includes(n)), []);
  note(p + ": new names " + JSON.stringify(nh.filter((n) => !nb.includes(n)).map((n) => n.slice(0, 40))) + "; removed " + JSON.stringify(gone));
  check(p + ": no skip, todo, only or fails added", add.filter((l) => /\.(skip|todo|fails|only)\b|\bx(it|describe)\(/.test(l)), []);
}
// files that must not be in the diff
const all = num.map((n) => n[2]);
check("forbidden files not in the diff", all.filter((p) => /layoutState\.ts|contributions\.ts|actionRegistry\.ts|surfaceRegistry\.ts|clickEffect\.ts|\/canvas\/|src-tauri|capabilities\/|^kernel|^engine|^protocol|^docs\//.test(p)), []);
// lastClickLine
const fn = (t) => { const i = t.indexOf("function lastClickLine("); return t.slice(i, t.indexOf("\n}\n", i) + 3); };
const cst = (n) => { const m = ft.match(new RegExp("^const " + n + " = (\"[^\"]*\");$", "m")); return m ? m[1] : "?"; };
const fb = fn(show(BASE, FT)), fh = fn(ft).replaceAll("MAYBE_SEVERAL_TEXT", "@@M").replaceAll("SEVERAL_TEXT", cst("SEVERAL_TEXT")).replaceAll("@@M", cst("MAYBE_SEVERAL_TEXT"));
check("lastClickLine the same at BASE and HEAD, its two constants read in", [fb.length > 500, fb === fh], [true, true]);
const ftd = git("diff", BASE + "..." + HEAD, "--", FT).split("\n").filter((l) => l.startsWith("-") && !l.startsWith("---"));
check("FeatureTab.tsx loses one line only", ftd.length, 1);
const kinds = (t) => [...fn(t).matchAll(/case "([a-z-]+)":/g)].map((m) => m[1]);
check("lastClickLine covers the six kinds", kinds(ft), ["feature", "nothing", "below-pick-resolution", "several", "too-many", "session-ended"]);
const ca = ft.slice(ft.indexOf("export function clickAnswerOf("), ft.indexOf("function lastClickLine("));
check("clickAnswerOf covers the six kinds", [...ca.matchAll(/case "([a-z-]+)":/g)].map((m) => m[1]).sort(), kinds(ft).slice().sort());
// imports and calls
check("no file under layout/ imports from feature/ (product)", product.filter(([p, t]) => p.includes("/src/layout/") && /from "\.\.\/feature\//.test(t)).map(([p]) => p), []);
const added = (p) => git("diff", BASE + "..." + HEAD, "--", p).split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++"));
const prodAdded = [FT, SL, AP, CS].flatMap(added);
check("no timer, JSON, page command, wheel or scroll handler in the product's added lines", prodAdded.filter((l) => /setTimeout|setInterval|JSON\.|invoke\(|onWheel|onScroll|addEventListener|recordNamed/.test(l)), []);
check("no display none, visibility hidden or hidden attribute rule in the new styles' code", added(CS).filter((l) => !/\/\*/.test(l) && /display:\s*none|visibility|\[hidden\]/.test(l)), []);
// documents
const gates = M + "/state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-";
const narrow = readFileSync(gates + "narrow-read-reviewer.md", "utf8"), arch = readFileSync(gates + "form-gate-architect.md", "utf8");
const item = fenceAfter(narrow, "## The limitation item, a proposal");
const kl = show(HEAD, "KNOWN-LIMITATIONS.md");
check("the limitation item is the reviewer's draft byte for byte after its number", kl.includes("\n107. " + item + "\n"), true);
check("item 107 is the next free number", [...kl.matchAll(/^(\d+)\. \*\*/gm)].map((m) => Number(m[1])).slice(-2), [106, 107]);
const s5 = fenceAfter(arch, "**S5**").split("\n"), mw = show(HEAD, S + "MANUAL-WALKTHROUGH.md");
s5.forEach((l, i) => { const m = l.match(/^\d\. (Do: .*?) (Expect: .*)$/); check("row AN" + (i + 1) + " is the architect's row " + (i + 1), mw.includes("| AN" + (i + 1) + " | " + m[1] + " | " + m[2] + " |"), true); });
for (const p of docs) { const d = git("diff", BASE + "..." + HEAD, "--", p).split("\n").filter((l) => l.startsWith("-") && !l.startsWith("---")); note(p + ": removed lines " + d.length); }
console.log(bad === 0 ? "BOUNDS-OK" : "BOUNDS-FAIL " + bad);
process.exit(bad === 0 ? 0 : 1);
```

### r-02-runs.sh
```bash
#!/bin/bash
# The runs of check 5: HEAD, the base, ten mutations. Each log ends with its own rc. Restores after each.
W=D:/wt/click-build-1223
R=D:/wt-data/click-bgate-1224/r
B=2fe54649896ad26a4d18b0f813111ca0a40fb762
FT=frontends/shell/src/feature/FeatureTab.tsx
SL=frontends/shell/src/layout/StudioLayout.tsx
AP=frontends/shell/src/App.tsx
CS=frontends/shell/src/styles.css
clean() {
  p=$(git -C $W status --porcelain); git -C $W diff --exit-code HEAD > /dev/null; d=$?
  if [ -z "$p" ] && [ $d -eq 0 ]; then echo "$1 CLEAN porcelain empty, diff exit $d"; else echo "$1 NOT-CLEAN diff exit $d: $p"; exit 90; fi
}
run() {
  TMP=D:/wt-data/click-bgate-1224/tmp TEMP=D:/wt-data/click-bgate-1224/tmp timeout 1200 npx vitest run src/feature/FeatureTab.test.tsx src/layout/StudioLayout.test.tsx src/App.selection.test.tsx --reporter=verbose > $R/r-02-$1.log 2>&1
  rc=$?; echo "rc=$rc" >> $R/r-02-$1.log; echo "$1 rc=$rc"
}
one() { n=$(grep -c -F -- "$2" $W/$1); echo "anchor count $n in $1"; [ "$n" = 1 ] || { echo "ANCHOR-STOP"; exit 91; }; }
restore() { git -C $W show HEAD:$1 > $W/$1; }
changed() { echo "== $1 changed lines"; git -C $W diff -U0 HEAD | grep -E '^[-+]'; }
clean start
run head
grep -q '^rc=0$' $R/r-02-head.log || { echo "HEAD-NOT-GREEN"; exit 92; }
git -C $W show $B:$FT > $W/$FT
git -C $W show $B:$SL > $W/$SL
git -C $W show $B:$AP > $W/$AP
git -C $W show $B:$CS > $W/$CS
echo "base: $(git -C $W diff --shortstat HEAD)"; echo "base against BASE, the four files: $(git -C $W diff --stat $B -- $FT $SL $AP $CS | wc -l) lines"
run base
restore $FT; restore $SL; restore $AP; restore $CS; clean base

one $SL '  const featureShown = state.inspector.open && state.inspector.tab === "feature";'
sed -i 's/^  const featureShown = state\.inspector\.open && state\.inspector\.tab === "feature";$/  const featureShown = state.inspector.tab === "feature";/' $W/$SL
changed M2; run M2; restore $SL; clean M2

one $SL '          <span className="click-answer" role="status">'
sed -i '/^          <span className="click-answer" role="status">$/,/^          <\/span>$/{s/^          <span/          {answerText !== "" \&\& <span/;s/^          <\/span>$/          <\/span>}/}' $W/$SL
changed M4; run M4; restore $SL; clean M4

one $AP '      clickAnswer={admitted && lastClick !== null && sessionEnded === null ? clickAnswerOf(lastClick) : null}'
sed -i 's/^      clickAnswer={admitted && lastClick .*$/      clickAnswer={null}/' $W/$AP
changed M6; run M6; restore $AP; clean M6

one $AP 'lastClick !== null && sessionEnded === null ? clickAnswerOf(lastClick)'
sed -i 's/^\(      clickAnswer={admitted && lastClick !== null && sessionEnded === null\) ? /\1 \&\& tool === "navigate" ? /' $W/$AP
changed M7; run M7; restore $AP; clean M7

one $AP 'lastClick !== null && sessionEnded === null ? clickAnswerOf(lastClick)'
sed -i 's/^\(      clickAnswer={admitted && lastClick !== null\) && sessionEnded === null ? /\1 ? /' $W/$AP
changed M8; run M8; restore $AP; clean M8

one $AP '    if (effect.row !== null) recordNamed("gui-action", effect.row);'
sed -i 's/^    if (effect\.row !== null) recordNamed("gui-action", effect\.row);$/&\n    if (effect.row === "feature.inspect") document.getElementById("inspector-tab-feature")?.click();/' $W/$AP
changed M10; run M10; restore $AP; clean M10

one $SL '        {STATUS_ITEMS.map((item) => ('
one $SL '      </footer>'
sed -i -e '/^        {STATUS_ITEMS\.map((item) => ($/,/^        ))}$/{H;d}' -e '/^      <\/footer>$/{x;s/^\n//;G}' $W/$SL
changed M12; run M12; restore $SL; clean M12

one $SL '  const featureShown = state.inspector.open && state.inspector.tab === "feature";'
sed -i 's/^  const featureShown = state\.inspector\.open && state\.inspector\.tab === "feature";$/  const featureShown = false;/' $W/$SL
changed M13; run M13; restore $SL; clean M13

one $AP '      setLastClick(null);'
sed -i '/^      setLastClick(null);$/d' $W/$AP
changed M14; run M14; restore $AP; clean M14

one $FT '      return { text: "Last click: no drawn feature was found there.", more: false };'
sed -i 's/^      return { text: "Last click: no drawn feature was found there\.", more: false };$/      return { text: "Last click: no feature there.", more: false };/' $W/$FT
changed M15; run M15; restore $FT; clean M15
echo RUNS-DONE
```

### r-03-compare.mjs
```js
import { readFileSync } from "node:fs";
const R = "D:/wt-data/click-bgate-1224/r/r-02-";
const all8 = ["CA1", "CA2", "CA3", "CA4", "CA5", "CA6", "CA7", "CA8"];
const want = { head: [], base: all8, M2: ["CA2"], M4: ["CA4"], M6: ["CA6", "CA7", "CA8"], M7: ["CA7"], M8: ["CA8"], M10: ["CA6", "RB14"], M12: ["CA4"], M13: ["CA2"], M14: ["CA8"], M15: ["CA1"] };
let bad = 0;
for (const [id, least] of Object.entries(want)) {
  const lines = readFileSync(R + id + ".log", "utf8").replace(/\u001b\[[0-9;]*m/g, "").split(/\r?\n/);
  const rc = lines.filter((l) => /^rc=/.test(l)).at(-1);
  const fails = [...new Set(lines.filter((l) => /^ FAIL /.test(l)).map((l) => l.split(" > ").at(-1)))];
  const ids = fails.map((f) => f.split(":")[0]).sort();
  const rb14 = lines.some((l) => /^\s*✓/.test(l) && l.includes("RB14:"));
  const exact = id === "head" || id === "base";
  const ok = (exact ? JSON.stringify(ids) === JSON.stringify([...least].sort()) : least.every((n) => ids.includes(n))) && rc === (id === "head" ? "rc=0" : "rc=1") && (id === "M10" ? !rb14 : rb14);
  if (!ok) bad += 1;
  console.log(`${ok ? "OK  " : "FAIL"} ${id} ${rc}; failed [${ids.join(" ")}]; named [${least.join(" ")}]; beyond the row [${ids.filter((n) => !least.includes(n)).join(" ")}]; RB14 ${rb14 ? "green" : "red"}; ${lines.filter((l) => /^\s+Tests /.test(l)).map((l) => l.trim()).join("")}`);
  lines.forEach((l, i) => { if (/^ FAIL /.test(l)) console.log("       " + l.split(" > ").at(-1).split(":")[0] + ": " + (lines[i + 1] ?? "").slice(0, 230)); });
}
console.log(bad === 0 ? "COMPARE-OK" : "COMPARE-FAIL " + bad);
process.exit(bad === 0 ? 0 : 1);
```

### r-04-bar-model.mjs
```js
// A width model of the status bar, by arithmetic from the styles and the rectangles the suite printed. Not a measurement.
const MONO = 7.04, GAPX = 12, GAPY = 2.4, PAD = 12, INNER = 48 - 1 - 4.8, TOP0 = 1 + 2.4;
const wrapMono = (t, w) => { let n = 1, c = 0; for (const word of t.split(" ")) { const l = word.length; if (c === 0) c = l; else if ((c + 1 + l) * MONO <= w) c += 1 + l; else { n += 1; c = l; } } return n; };
const boxed = (key, t) => ({ key, w: t.length * MONO + 16, h: (W) => 3.2 + 15 * wrapMono(t, Math.min(W, t.length * MONO + 16) - 16 + 0.01) });
const plain = (key, w, h) => ({ key, w, h: () => h });
const R4 = "Showing all features in view. 4 features loaded, including any outside the view.";
const RB = "Showing 1234567 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.";
const RF = RB + " Filling has finished for this view — the render budget is full; pan or zoom to see other areas.";
const AN = "Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.";
const SE = "The selection ended: 1 selected feature was dropped, because a dataset was opened.";
const watch = plain("source watch", "[P6 placeholder] source watch: watching".length * MONO, 15), scale = plain("scale", 148, 17);
const answers = { S1: [80.3 + 8 + 137.3, 21], S2: [300 + 8 + 137.3, 21], S6: [250.6, 17], several: [180.1, 17], S3a: [747, 17], S3b: [696, 17] };
function layout(items, W) {
  const lines = []; let line = [], x = 0;
  for (const it of items) { const w = Math.min(it.fixed ? it.w : Math.min(it.w, W)); if (line.length && x + GAPX + w > W + 0.01) { lines.push(line); line = []; x = 0; } x += (line.length ? GAPX : 0) + w; line.push({ ...it, hh: it.h(W) }); }
  if (line.length) lines.push(line);
  const hs = lines.map((l) => Math.max(...l.map((i) => i.hh))), total = hs.reduce((a, b) => a + b, 0) + GAPY * (lines.length - 1), free = Math.max(0, INNER - total) / lines.length;
  const at = {}; let y = TOP0;
  lines.forEach((l, k) => { const h = hs[k] + free; for (const i of l) at[i.key] = { line: k + 1, top: y + (h - i.hh) / 2, bottom: y + (h + i.hh) / 2 }; y += h + GAPY; });
  return { at, over: total > INNER + 0.01, wide: items.some((i) => i.fixed && i.w > W) };
}
const bar = (items, win, sb) => { let l = layout(items, win - 2 * PAD); let scroll = l.over; if (scroll) l = layout(items, win - 2 * PAD - sb); return { ...l, scroll }; };
const whole = (r) => r.top >= -0.5 && r.bottom <= 48.5;
const states = { "after an open": [boxed("residency", R4), watch, scale], "over budget": [boxed("residency", RB), watch, scale], "over budget, finished": [boxed("residency", RF), watch, scale], "attributes not held": [boxed("residency", R4), boxed("attributes", AN), watch, scale], "selection ended": [boxed("residency", R4), watch, boxed("ended", SE), scale] };
const group = (n) => ({ key: "answer", w: answers[n][0], fixed: true, h: () => answers[n][1] });
console.log("check against the printed rectangles, 1280 after an open, bar top 753:");
for (const n of ["S1", "S6", "several", "S3a"]) { const a = bar([...states["after an open"], group(n)], 1280, 15).at.answer; console.log("  " + n + " line " + a.line + " top " + (753 + a.top).toFixed(1) + " bottom " + (753 + a.bottom).toFixed(1)); }
for (const win of [1280, 1600, 1024, 880]) for (const [s, items] of Object.entries(states)) {
  const b = bar(items, win, 15); const out = [];
  for (const n of Object.keys(answers)) { const a = bar([...items, group(n)], win, 15); const r = a.at.answer; const seen = Math.max(0, Math.min(48, r.bottom) - Math.max(0, r.top)); out.push(n + ":" + (whole(r) ? "whole" : seen > 0 ? "cut, " + seen.toFixed(0) + " of " + (r.bottom - r.top).toFixed(0) + " px" : "out") + (a.scroll && !b.scroll ? " MAKES SCROLL" : "")); }
  console.log(win + " | " + s + " | before: " + (b.scroll ? "already scrolls" : "no scroll") + ", whole [" + Object.entries(b.at).filter(([, r]) => whole(r)).map(([k]) => k).join(", ") + "] | " + out.join("; "));
}
for (const sb of [15, 17]) for (const [s, items] of Object.entries(states)) for (const n of Object.keys(answers)) {
  const lost = []; let made = 0;
  for (let win = 1024; win <= 1920; win += 1) { const b = bar(items, win, sb), a = bar([...items, group(n)], win, sb); if (a.scroll && !b.scroll) made += 1; for (const i of items) if (whole(b.at[i.key]) && !whole(a.at[i.key])) lost.push(win + " " + i.key); }
  if (made > 0) console.log("scroll bar " + sb + " px | " + s + " | " + n + " | window widths 1024 to 1920 where the answer makes the bar scroll: " + made + "; of these an item whole before is not whole after: " + lost.length + (lost.length ? " (" + lost[0] + " to " + lost.at(-1) + ")" : ""));
}
```

REPORT PATH: state/consults/gates/2026-12-24-a-click-in-navigate-answers-where-the-user-looks-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (38771 bytes, sha256 975fb6090f4fb940ad060cf1ecc83a602563da52a3beda5f2967e9ec5bfd597b). The four scripts of the appendix are copied by the custodian from the reviewer's own folder, not from the message; the rest is the message.*
