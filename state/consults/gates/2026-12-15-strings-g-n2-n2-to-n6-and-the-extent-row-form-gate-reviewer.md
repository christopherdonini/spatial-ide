# The strings piece G-N2 (N2 to N6 and the Extent row at A3): the reviewer's form gate at 221b01ed: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), the form gate of the full form (`governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md`, committed at 221b01ed2200b22b08ebf55b2147702050f9febd; ADV-2026-12-15-03 item 8: the reviewer alone), read in a detached checkout at e62a1511982283f1e191b585a7da2f369cc5e7b1, where main had changed only the custodian's records since the form. By the facts script its first call was at 2026-12-15T06:02:14.613Z and its last at 2026-12-15T06:13:25.640Z, on claude-opus-5-5 alone, its calls Bash 100, Read 60, Grep 8, SubagentHandback 1. The 50 calls the script lists under the main checkout as the tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T06:14:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19932 bytes, sha256 540687dc561c12d87cf1d31eb100d8b0b0a59d971995ba46cadb1a0f0482cabc). Gate-log row 1135. Its three findings go to the advisor before any amendment is committed (ADV-2026-11-27-10 item 2). Its departures are in its own words under its heading for them.*

---

VERDICT: PASS WITH NOTES — form G-N2 at 221b01ed, read at the checkout e62a1511 (detached, D:/wt/read-gn2-1215). Every Old, New and fence matches its source byte for byte. Every clause of the six strings is true of the code, apart from the two gaps the form already declares (D-1, D-2). One case is missing from the architect's DescribeSummary.tsx comment, and two sentences of the form need fixing; ; findings: 3, of which before code: 2; to the advisor: 3

Reviewed: detached HEAD @ e62a1511982283f1e191b585a7da2f369cc5e7b1 (the form's commit is 221b01ed2200b22b08ebf55b2147702050f9febd).

Scripts and their output are in D:/wt-data/gn2-formgate-1215/rv/. Every check ran in the foreground with its exit code printed. All exit codes were 0, except where a grep's rc=1 is the "absent" answer and is said so.

**Pre-check (r-01-diffcheck.txt).** From 221b01ed to e62a1511 the changed files are governance/CUSTODIAN-QUEUE.json, governance/CUSTODIAN-QUEUE.md, governance/PLAN.yaml, site/data/plan.json, site/index.html, state/CUT-STATE.md and two files under state/consults/. No file outside the allowed set changed, so I went on.

## Checks

**1. Each Old against main** (r-03-fences.mjs → r-03-fences.json / r-03-fences.out.txt; r-04-olds.mjs → r-04-olds.out.txt). The form has 30 fences, extracted by script. Each Old stands once in its file at e62a1511:
- **N2:** whole lines 40–41, OpenDuringExportAsk.tsx.
- **N3 entries:** lines 22–23, ToolSwitch.tsx. **N3 template:** line 85.
- **N4:** line 37, CommandBar.tsx.
- **N5:** line 85, stepRecorder.ts.
- **N6:** line 303, wkb.rs.
- **Extent:** lines 53–54, DescribeSummary.tsx. It holds U+2014.
- **§2.3 comment spans (span count 1 each):**
  - OpenDuringExportAsk.tsx line 11;
  - ToolSwitch.tsx line 18, after "(Amendment 1 A11); " as the form says;
  - CommandBar.tsx line 22, the last sentence of the first paragraph;
  - wkb.rs comment, whole line 301 (12-space indent).
- **§2.4 tests:**
  - ToolSwitch.test.tsx lines 70–71;
  - stepRecorder.test.ts line 62;
  - wkb.rs PE-4 lines 1070–1071.
- **§2.5 spans:** W11 on line 1886 and AB11 on line 2001 of MANUAL-WALKTHROUGH.md, once each.

No Old differs, so invalidator 5 is not raised.

**2. Each New against the sat script** (r-05-news.mjs → r-05-news.out.txt). The script finds each item's head, then the one `Replacement words:**` line inside the item, takes the backtick spans and strips a leading `[P6 placeholder] ` once.
- All seven are byte-equal to the form's fences:
  - N2: line 157, mark removed, 312 B;
  - Navigate: line 170 span 1, 61 B; Select: line 170 span 2, 55 B (neither carries a mark);
  - N4: line 174, mark removed, 45 B;
  - N5: line 180, no mark, 115 B, one `${`;
  - N6: line 185, mark removed, 86 B;
  - Extent: line 244, no mark, 264 B.
- **Code points above U+007F:** only the Extent New, one U+2014. None of the seven holds an apostrophe, double quote or backslash.
- **The hint template:** the sat script gives no words for it (line 165 only names its place). Its new form is the Old minus the mark (ADV-2026-12-15-03 item 12), and the new whole-string `toBe` in the hint test pins it.
- **Would §4.5 catch a one-byte difference?** Yes. Steps 2–3 compare every product literal and test literal byte for byte. One narrow gap: step 2 trims each JSX line, so a space React would render on a line shared with the `<p>`/`<dd>` tag is not seen. RB12a's `shown()` check and the DescribeSummary `rows()` check compare the rendered text and would catch it.
- Step 1 checks the source only by byte counts (finding 3).
- r-38-satscript-log.txt: the sat script last changed at 1b044372 (2026-11-26), before the sittings of 2026-12-05 and 2026-12-06. So the words the human said yes to are the words now on main.

**3. Each fence against the filed ruling** (r-06-ruling-fences.mjs → r-06-ruling-fences.out.txt). ADV-2026-12-15-03 has five fences. Each equals the form's fence byte for byte (197, 166, 221, 155 and 269 B). The form wraps none of them; the three in §2.3 are indented 2 spaces, stripped. The wkb.rs comment New equals the backtick span on line 234 of the architect's first draft (r-26-wkb-comment-draft.txt). On the comments beside N5 and the Extent row (item 5, last bullet), §2.3 checks both:
- `noticeText`'s doc is quoted correctly. It names the owner module, not whose words, and stays true.
- DescribeSummary's component doc states no wording authority.
- So no New is owed. Met.

**4. §2.1, clause by clause.** Sources: r-16 App.tsx, r-17/r-18 close path, r-19 admission, r-20 clickEffect.ts, r-08 commandDraft.ts, r-09 registry, r-21/r-23 WorkingCanvas.tsx, r-22 candidateArmSession.ts, r-25 limits.ts, r-12 wkb.rs, r-47 mount, r-48 describe fixture, r-42 wire.

- **N2 (a): confirmed, D-1 apart.** `confirmOpen` asks only while `exportRunsRef.current.size !== 0`. `handleExportRunning` binds each run to `admittedDatasetRef.current`.
- **N2 (b): confirmed.** `runAdmitPath` awaits `confirmOpen` before its first setState and returns null on false.
- **N2 (c): confirmed.** `answerOpenAsk(true)` calls `run.cancel()` over the ask's runs and the standing runs. It also calls `cancel()` on runs already ended, which the clause does not claim about.
- **N2 (d): confirmed.**
- **N2 (e): confirmed.** `admit` drops the view's consumer. The export consumer is released in `report.ended.then`. Then `selectClosable` and `closeDataset` run in App's close effect. An Open project (`reopenPath`) also goes through `runAdmitPath` and `confirmOpen`; "this open" still holds.
- **N3 Navigate and Select: confirmed** (`clickEffect`: the `kept` pin branch; `selection.apply` on every feature click outside Navigate).
- **N4: confirmed.** `resolveDraft` gives unknown-command in its two cases and a `?` draft lists every entry. `/layers` takes nothing (registry), so `/layers x` is unknown-command, and `/zzz` has no prefix match.
- **N5: confirmed.** `waiting` holds the in-flight head until its call settles.
- **N6 clause 1: confirmed** (`x.is_nan() || y.is_nan()`). The parenthesis is D-2.
- **Extent (a): confirmed.** The wire fixture's `extent` is `{"basis":"not-established-at-open","value":null}`.
- **Extent (b): confirmed.** WorkingCanvas is keyed by `admitted.dataset`, so `hasAutoFitRef` starts false. `pushBatch`/`pushTileBatch` fit once, when `residentExtentRef` is non-null. `clearAllTiles` nulls `residentExtentRef`.
- **Extent (d): confirmed.** `reissue(null, …)` runs, then `applyView`, which sets `hasAutoFitRef` to true.
- **Extent (e): no command or SKP path returns an extent** (r-49, r-50). A lead, and not an untrue finding: the bundle writer records a `bounds` field in a published bundle's manifest (kernel/src/bundle/mod.rs, around line 838). The clause is unchanged from the Old.
- **Extent (c): true, and the form's list of extra cases is incomplete.** On the candidate arm, `handleRecovered` with `next === null` and a filter step calls `issueQueryRef.current(null, null, filter)` → `reissue` → `reissueUnrestricted` with no option, which resets the fit. A Recover of a project's record therefore also refits. This is reachable from the project recovery offer mounted after every project reopen (`handleReopened` → `setProjectOffer`). It does not make the human's sentence untrue: the sentence says "and again after an Apply or a Clear" and does not say "only". It is finding 1, against the architect's comment and §2.1 (c).
- **Untrue clauses in the human's words:** none, so invalidator 1 is not raised.

**5. D-1 and D-2.** D-1 is stated as item 2 has it, in §2.1, §5 D-1 and invalidator 2. "The old words carry the same clause" is stated. §9 asks each build gate in so many words "what keeps such a run in the app's list after its cancel, what its end waits for, whether a person can ask for another open in that time, and so whether ordinary use can reach it". D-2 is stated as item 7 has it, and the sat script's line 185 told the human so. Leads on D-1, for the build gates, not settled here:
- the run leaves `exportRunsRef` only in `report.ended.then` (App.tsx `handleExportRunning`), and `answerOpenAsk` only calls `cancel()`;
- `ended` is the export command's own outcome. OpenDuringExportAsk.tsx's constants comment names the window after the kernel's last cancel check as shorter than one round trip. How often the kernel checks for a cancel during an export was not read;
- every open path calls `confirmOpen`, and RC8's busy line guards only an open in flight. A second open is possible as soon as B's admission ends. Whether A's export has ended by then is not read.

**6. §2.3's comments.**
- **The three advisor texts:** true against the code after the build. CommandBar's "every operator string … except": lines 32–41 and 205–206 keep their marks, and `COMMAND_UNAVAILABLE_MARK` keeps its mark too.
- **The wkb.rs comment (architect):** each clause is true.
- **The DescribeSummary comment (architect):** every clause is true as written, but it omits the Recover case found in check 4. Replacement words are in finding 1.
- **W11 and AB11 News:** true after the build. W11's other sentences stay true, and AB11's other listed strings keep their marks.

**7. §2.6 and §2.8** (r-27-old-places.txt, r-28-kl-p7-a3.txt, r-31/r-32/r-33). A git grep of 21 distinctive fragments over the whole tree, without state/, governance/, site/ and spikes/, finds the Olds only at the places §2 names. Each reason to keep a place holds:
- A3 quotes "not established at open…";
- P7 (c) says "until then";
- KNOWN-LIMITATIONS item 31 (line 408) reads "An empty Point (WKB's NaN coordinates)", is marked as the human's wording, and stays true;
- PE-4's doc (wkb.rs line 1055) is a record;
- point_stream.rs S-P2 (line 225) is for type refusals;
- engine/tests holds no NaN-refusal assertion.

No place holding an Old is missing from §2.

**8. §7.** Every change §2 names falls in the twelve files, and no thirteenth file is needed. The ~85 estimate is plausible. wkb.rs is likely ~12 rather than ~9: there is no rustfmt.toml, so the width is 100 (r-13), and the new literal line is 112 columns. rustfmt will move `.into()` to its own line, as it does at lines 288–290, and `assert_eq!` will span several lines. The total stays under 100, within 130.

**9. §4** (r-34-names.mjs → r-34-names.out.txt; r-10, r-11, r-35, r-36). Every backticked test name exists at e62a1511. Each mutation can turn its must-fail test red at the named assertion and leave its stay-green tests green:
- RB12b/c/e/f read the ask by class;
- M-N3's Navigate `toBe` passes first;
- M-N4 fails only at constant == New;
- R1 does not read the notice;
- `each_unreadable…` has no NaN case;
- the four DescribeSummary tests do not read Extent.

§4.6 is true (r-29-e2e.txt, r-30): no suite holds any of the six strings, and E-ASK uses the ask's classes.

**10. §5 and §8.** The invalidators cover the routes the rulings give. Each is tied to a gate finding, not to a result that could be chosen after seeing it. One more invalidator is needed: a change to the sat script between now and the build (finding 3). All of §8 can be enforced by reading the diff or the report. The exception is item 5 ("copied by script, not typed"): a gate can check it only through the worker's script and log.

**11. The rulings.**
- **ADV-2026-12-15-03:** items 1, 2, 4, 5, 6, 7, 8, 9, 10, 11 and 12 met. Item 3 is met in form but not in full (finding 1).
- **ADV-2026-12-12-08:** items 1, 2, 3 and 6 met. Item 7: the turn is met. "None delays the retry or PR 370" is the custodian's schedule, so I cannot say from the form.
- **ADV-2026-12-06-40:** items 1, 3, 5 and 6 met.
- **ADV-2026-12-06-14:** items 4 and 6 met.

**12. Posture.**

Posture (a): changes nothing. The piece changes the words of six strings, three of them carried in comments, and nothing about network, grants, logging or files.

Posture (b): changes nothing. N6's new text travels in the existing String detail of the data-plane terminal (`error_of` → `engine.wkb`). No admission, origin, token or consumer change; ADR-019 is still Proposed and ADR-020 Accepted.

Posture (c): changes nothing. No Tauri command and no file under `capabilities/` is in the piece.

## Findings

**1. Documentation (the architect's comment and the form's §2.1 (c) list). Fix before code, words only. To the advisor, for the words and for the amendment's class, which I do not choose.**
- **What is missing:** the DescribeSummary.tsx comment, and §2.1 (c), leave out a Recover of a project's record whose steps hold a filter. Place: App.tsx `handleRecovered`, the `next === null` branch → `issueQueryRef` → `reissue` → candidateArmSession.ts `reissueUnrestricted` → `resetFitForNewGeneration(undefined)`.
- **Why before code:** §8 item 6 binds the comment's words to §2.3's text, so the fix must be in the form before code.
- **The amendment text, whole:**

````text
### Amendment 1 (before any code and before any build outcome; the reviewer's form gate, finding 1; its class is the advisor's to name)

- Touches: §2.1's Extent clause (c) list, §2.3's `DescribeSummary.tsx` comment text and its clause check. Nothing else.
- §2.1, The Extent row, (c): one case is added to the list: a Recover of a project's record whose steps hold a filter. `handleRecovered` (`App.tsx`), when `next` is null, issues the recovered filter's query through `issueQueryRef` once; on this arm that is `reissue`, then `reissueUnrestricted`, which resets the fit with no option, and the map fits to the first features of that query.
- §2.3, the `DescribeSummary.tsx` comment: in its text, this sentence
  Old:
  On the default (candidate) residency arm the map also fits again to the first features that arrive after a filter card change that the app sends, and after a refused Apply, whose re-issue of the filter in force resets the fit as an Apply does (`reissueUnrestricted` in `residency/candidateArmSession.ts`).
  New:
  On the default (candidate) residency arm the map also fits again to the first features that arrive after a filter card change that the app sends; after a refused Apply, whose re-issue of the filter in force resets the fit as an Apply does (`reissueUnrestricted` in `residency/candidateArmSession.ts`); and after a Recover of a project's record whose steps hold a filter, whose query goes through the same `reissueUnrestricted` (`handleRecovered` in `App.tsx`).
  The rest of the comment is unchanged.
- Clause check of the added clause: "a Recover of a project's record whose steps hold a filter": `handleRecovered` with `next === null` and a `filter.apply` step. "whose query goes through the same `reissueUnrestricted`": `issueQueryRef.current` on this arm is `(bbox, _bboxCrs, filter, options) => reissue(bbox, filter, options)`, and `reissue` calls `session.reissueUnrestricted`, which calls `canvas.resetFitForNewGeneration(options)` with `options` undefined, so `hasAutoFitRef` becomes false. "fits again to the first features that arrive": the one-shot auto-fit in `pushBatch`/`pushTileBatch`. True. The baseline arm's `issueViewportQuery` resets no fit, so the "Not covered" sentence stays true.
````

The Old above appears once in the form (r-45-olds-in-form.out.txt).

**2. Documentation (§2.2). Fix before merge, not before code. Words only; to the advisor before commit.** "the shell's formatter" names a tool that does not exist. frontends/shell/package.json has no format script (r-14). No prettier config is tracked, and the only formatter workflow in CI is .github/workflows/rust-fmt.yml (r-13, r-15). As an amendment item:

````text
- §2.2, a correction of one sentence (the form gate, finding 2). Old: "- The line layout of each is the formatter's; `cargo fmt` and the shell's formatter leave it, and CI's Rust fmt run is green." New: "- The line layout of `engine/src/wkb.rs` is `cargo fmt`'s, and CI's Rust fmt run is green. The shell has no formatter (`frontends/shell/package.json` has no format script); its files keep the indentation of the lines around each change."
````

The Old appears once in the form.

**3. Documentation (§4.5 step 1). Fix before code, because the worker's byte-check script implements this step. Words only; to the advisor before commit.** Step 1 reads "the filed sat script" at an unnamed tree, and checks it only by byte counts. An edit that keeps the same length would pass. As an amendment item:

````text
- §4.5 step 1, an addition (the form gate, finding 3): the script first compares `state/drafts/sitting-script-2026-11-24.md` at the build's base byte for byte with the same file at 1b044372e6ca140236339e3171a2cc24cb594bfc, its last change before the sittings of 2026-12-05 and 2026-12-06, and stops on any difference; a difference goes to the advisor (§5, invalidator 5).
````

The Old anchor "1. **The Newes.** From the filed sat script, it finds each line by its item and its `Replacement words:` marker" appears once in the form. 1b044372 is on main's history (r-38).

Notes, no change needed: §7's wkb.rs estimate is low by about 3 lines (check 8); the JSX-trim gap in §4.5 step 2 is covered by RB12a and the DescribeSummary test (check 2).

## Files read
- **Whole:**
  - the form;
  - ADV-2026-12-15-03;
  - the span-check rerun at 221b01ed;
  - ADV-2026-12-12-08;
  - ADV-2026-12-06-40;
  - docs/09;
  - OpenDuringExportAsk.tsx, ToolSwitch.tsx, stepRecorder.ts, DescribeSummary.tsx, clickEffect.ts;
  - ToolSwitch.test.tsx, stepRecorder.test.ts.
- **In part, records and rules:**
  - sat script lines 140–254 (block (ii) N1–N8 and block (iii) strings);
  - the block (ii) lines 8–12 and the block (iii) line 7 (by grep);
  - ADV-2026-12-06-14, its numbered lines 11–39, items 4 and 6 whole;
  - ADV-2026-12-12-07, by grep, item 7 at lines 35–38;
  - AUTONOMY §21–§21c (lines 306–358) and §31 (lines 530–552);
  - PREREGISTRATION-TEMPLATE lines 1–145 and 165–178;
  - ADR-019 and ADR-020, the Status lines and the Context sections;
  - the architect's draft, line 234.
- **In part, code:**
  - CommandBar.tsx lines 1–80 and 150–249;
  - wkb.rs lines 276–315 and 940–1079;
  - App.tsx lines 330–439, 1290–1453, 1770–1805 and 1976–1984;
  - WorkingCanvas.tsx lines 160–201, 1560–1674 and 1857–1882;
  - candidateArmSession.ts lines 1745–1804;
  - commandDraft.ts lines 30–64;
  - workspaceState.ts lines 120–235;
  - App.selection.test.tsx lines 280–288 and 936–968;
  - DescribeSummary.test.tsx lines 25–47;
  - KNOWN-LIMITATIONS lines 400–412;
  - MANUAL-WALKTHROUGH lines 162, 1697, 1886 and 2001;
  - kernel/src/bundle/mod.rs lines 832–842;
  - engine/tests/admission_property_campaign.rs lines 590–612.
- **By grep only:** actionRegistry.ts, limits.ts, ClauseCards.tsx, AdmissionPanel.tsx, App.command.test.tsx, commandDraft.test.ts, error.rs, skp.rs, frontends/shell/e2e/*, engine/tests, kernel tests, package.json, .github.

**Named but not read:**
- the human's message of 2026-12-06 (the form cites it by name, and nothing needed it);
- the first span check at 4a517459 (superseded for this gate by the rerun at the form's commit);
- files under `capabilities/` (posture (c) was judged on the change as declared, with no such file in §7);
- the kernel's describe builder (I used the wire fixture instead);
- RecoveryOffer.tsx (the reachability of the Recover case comes from App.tsx only);
- release/v0.2 (it belongs to the twin).

**Departures:**
- My first grep call began with a `cd` into the checkout; it was read only. No later call used `cd`.
- One case-insensitive grep (r-31) produced output the harness saved to a file under <profile>. I did not open it and re-ran the grep case-sensitively as r-32.
- Several step numbers have two files (r-08, r-12, r-16, r-21, r-22). No file was overwritten.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-form-gate-reviewer.md

No call was refused.
