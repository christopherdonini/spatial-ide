VERDICT: PASS WITH NOTES — several features, the joined list, reviewer narrow read: pairs once 67 of 67; bytes equal yes; blocking findings closed 12 of 12; K and C carried as said yes; strings equal 15 of 15; N8 true yes; rule-table cases 754,644, failing 0 (with the limit counted on what deck returned, which R2 makes plain); contradictions inside the form 2; corrections 5; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-joined.md (sha256 f6877b869bed75470bb2f67934f0be3387b9c50d4d2964d5102127d5de0dd19c) at main 21cc26f3 (detached @ 21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941).

**Every test and mutation outcome below is a PREDICTION. No code of the piece exists, and I ran no product code.**

**What to do.** Apply R1 to R5 and commit the form; no further read is needed. None of the five changes a word the user reads. None changes what the piece does in any state either pick run showed. The form with R1 to R5 is 38,268 bytes, sha256 975348b51d0a7ee093b1aaa7ac1b2ec84a42e2421abdb1c0e78f3c87b9d942f4.

**Before or with that commit:** main must hold two files the form cites, the ruling ADV-2026-12-22-27 and the second pick run's report. Neither is in the 21cc26f3 checkout. In the main checkout's index I found the report but not the ruling.

---

# FINDINGS

None blocks.

**Correctness, not blocking**

1. **Section 2.3 disagrees with sections 2.2 and 2.4 on what counts toward the limit (R2).**
   - 2.2 and 2.4 count the objects deck returned. 2.3 says an object with a negative index is dropped "before anything is counted".
   - Read the second way, two objects at the hover's depth, one of them negative, look like a pick that ended. The hover then shows a bare id while the click opens a list.
   - Clause 1 of Amendment 5 also goes by what the renderer returned, so R2 follows 2.2, 2.4 and that clause.
   - Neither run saw such an object in a repeated pick, so this is a fault on paper.
2. **Amendment 5: clause 4 has the same gap as clause 5 (R3 records it).** See step 7. Optional words for the advisor are there.

**Evidence, not blocking**

3. **Section 0.3 is wider than the run (R1).** It says "in each direction". The report's six offsets all lie to the lower right.
4. **SF14's new case on index -1 does not separate right from wrong code.** A pick with only that object gives nothing even without the guard, because `resolvePick` returns null for a negative ordinal. R4 adds the case that does separate them.

**Documentation, fix before the commit**

5. **Section 8 item 10 blocks "A pick on a timer", but the settle re-pick is one** (`createHoverRepickScheduler`, `HOVER_REPICK_SETTLE_MS`), and section 2.3 keeps it (R5).

---

# STEPS

**1. Bytes** (`w-01-bytes.mjs`, exit 0)
- Both sizes and hashes are as given, with no CR.
- I parsed the 67 pairs from `joined-list.md` myself; they equal `pairs.json`.
- Each OLD stands once as a whole line, on 67 different lines. Applying all gives `form-joined.md` byte for byte.

**2. Nothing left open**

| Finding | Closed by | Do the words close it |
|---|---|---|
| Reviewer B1 | J3, J60, J64, J65 | yes |
| B2 | J58 | yes |
| B3 | J13, J37 | yes |
| B4 | J17, J11, J22, J24 | yes |
| B5 | J9, J29 | yes |
| B6 | J26, J34, J38, J40, J45, J49, J53 to J57 | yes |
| Architect F1 | J3, J60, J64, J65 | yes |
| F2 | J10, J11, J18 to J22, J32 | yes |
| F3 | J58 | yes |
| F4 | J13, J37 | yes |
| F5 | J45, J46, J49, J50 | yes |
| F6 | J5, J6, J8 | yes, with R1 |

- The reviewer's open strings N3 and N8 and the architect's F7 are settled by ruling items 5 and 6.
- **C, 31 of 31 carried.** 15 stand as whole lines (`w-03-carry.mjs`). I read the other 16 by hand.
- **K, 32 of 35 carried, as the list says.** K17 and K21 gave way by the ruling. K34 is moot, since SF23 is not a row.
- **Narrowed, nothing lost:**
  - K31: the direct comparison of depth 2 with depth 21 inside the app is gone. The hover and click compared at one place in every end-to-end step stands in for it.
  - C28: its remark on item 60 moved to section 7.1.
  - C2: "did not end" became "reached its limit". That loses no case, because a pass below its limit has already returned everything.

**The nine places where a side gave way:** the deciding fact is true in all nine.

| # | Where I checked it |
|---|---|
| 1 | hover run: 36 of 36 |
| 2 | section 8 item 12 |
| 3 | hover run: nothing found at -1, -1 |
| 4 | hover run, case 3 |
| 5 | my model, "2 left out over one". C2's own words can also be read to allow that look, so C2 gave way less than the list says |
| 6 | section 2.5, first event |
| 7 | the table's last two rows |
| 8 | J12 |
| 9 | `QUICKSTART.md` section 3; whose words they are rests on the custodian's record |

**3. The ruling**

| Item | |
|---|---|
| 2, two facts, one row per case | entered |
| 2, `complete` defined once from them | entered (2.2; 2.3 points to it) |
| 2, the limit counts drawn objects | entered |
| 2, Tab | entered (SF13) |
| 2, how the list learns of a change, and the pixel ratio | entered (2.5) |
| 2, cost run | entered |
| 2, tests by the reviewer's words | entered; J32, J37, J39, J42 and J48 join both sides, which the ruling's last point allows |
| 2, documents by the architect's words, with `QUICKSTART.md` | entered |
| 3, 21 of 25; the guard for index -1 | entered. The architect followed the report on where -1 appears, as told |
| 5, strings | 15 of 15 equal by script; N3 and N8 equal the fences; both records are in 2.9 |
| 6, Amendment 5 | entered: size, hash, date, status and place. I recomputed 3851 bytes and sha256 82bcd73ebe3e188faf0e6251e2666ffb26e700120fa914a965af00ba4e042e9a, taken without the newline before the closing fence. The report equals main's copy |
| 7, item 60 and the marker | entered (7.1, 8 item 14, 9) |
| 8, the branch | entered (Base) |

**4. N8: true.**
- With a feature pinned, `clickEffect` returns the chosen one as `lastClick`, with the pinned one kept and no transition.
- `lastClickLine` then shows the chosen id and says the pinned one stays inspected. A pinned view always has an inspected feature (`viewTransitions.ts`), so the second sentence is true too.
- The line stands in the Inspector's Feature tab. If that tab is not in front, the user sees it when they open it. That is the separate node `click-in-navigate-shows-nothing-when-the-inspector-is-closed`, already out of scope here. I ask for no other words.

**5. The rule table** (`w-02-rule.mjs`, my own model)

*Contradict* means: the two answers cannot both be true, or the hover promises something the click does not give. Nothing goes with nothing, an id with that same feature, and the zoom refusal with itself. Several goes with a list of two or more, or with N3. "May be several" goes with a list of the one found. N3 goes with N3.

| Stacks | Cases |
|---|---|
| to 7 objects, every pattern, all resident | 6,936 |
| the same, with a layer left out | 24,834 |
| the same, with a negative index | 95,106 |
| 8 to 25 objects, all resident, every number of ids, four orders | 7,128 |
| 8 to 25, one left out in each place | 129,240 |
| 8 to 25, one negative in each place | 129,240 |
| 1 to 25 left out on top | 2,160 |
| random, some left out | 360,000 |
| **Sum** | **754,644** |

With the limit counted on what deck returned: **0 failing checks.**
- **Rows:** every case has a row. As a set, two rows fit only on a polygon open below the rule (26,274 answers), and "the first that fits" settles those.
- **Ids and numbers:** no id is shown or acted on, and no number is said, after a pick that did not end.
- **N3 and the list:** N3 appears only at the limit. The list never holds more than 20. "There are more" appears only with 21 distinct ids.
- **Settle re-pick:** it differs from the click only on a polygon open below the rule over nothing (3,476 cases), which is the declared exception.

With negative objects dropped before the count: 117,693 failing checks, all in stacks with a negative index. Example: `[1, neg, 1, 1, 1, 1, 2]` gives a bare id on hover and a list on click. R2 closes it.

Named cases. "Points" includes lines; R1 to R8 in this table are the rows of section 2.4.

| Under the pointer | Above the rule: hover, click | Points, below: hover, click | Polygon, below |
|---|---|---|---|
| nothing | R1, R1 | R1, R1 | nothing |
| 1 | R3 id, R3 feature | the same | zoom refusal, both |
| 2 | R5 several, R4 list of 2 | R7 several, R4 list of 2 | zoom refusal |
| 20 | R5 several, R4 list of 20 | R7 several, R4 list of 20 | zoom refusal |
| 21 | R5 several, R5 list of 20 and more | R7 several, R7 N3 | zoom refusal |
| 2 or 20 parts of one | R3 id, R3 feature (second look) | the same | zoom refusal |
| 25 parts of one | R6 may be several, R6 list of the one | R8 N3, R8 N3 | zoom refusal |
| 1 or 2 left out over one | R6, R6 | R6, R6 | zoom refusal |
| 21 left out over one | R1, R1 | R1, R1 | nothing |

**6. The strings against the rows**

| String | Stands for | True |
|---|---|---|
| N1 | hover, two or more ids | always |
| N2 | hover, one id, not ended, outside row 8 | always |
| N3 | hover row 8; click rows 7 and 8 | yes, whenever 21 resident objects are drawn. The one exception is the instant 2.9 already records. Never on a polygon and never above the rule |
| N4 | click, ended, 2 to 20 | always; the number is exact |
| N5 | click, 21 distinct ids | always |
| N6 | click list, not ended, fewer ids | always |
| N13 | click list of two or more | always |
| N14 | click list of the one found | always |

**7. Finding A**
- It is as described, and it reaches one clause further. When the 21 objects returned have all just left the map, a click below the threshold on points or lines reached its limit and says nothing. Clause 4 says that click is refused by name. Clause 5 is untrue the same way below the limit.
- **It does not block.** It needs a pick between a batch leaving and the next draw. By reading, `clearStream` and `clearAllTiles` draw at once and tile batches draw at the next frame.
- The joined form records it nowhere. R3 does.
- No other clause of Amendment 5 is untrue of the form as joined.

If the advisor wants it closed in the ADR before the merge, these are possible words. They change the ruled hash. **The advisor's words.**

Clause 4:
```
4. On a point or a line open below the threshold, a click whose pick reached its limit and found at least one feature is refused by name, and so is a hover whose second look reached its limit with one feature.
```
Clause 5:
```
5. In every other case where the pick did not end and found at least one feature, the click lists what it found and says that there are, or may be, more, and a hover that found one feature says that there may be several. No total is stated. A pick that found no feature the map holds says nothing.
```
Check: 4 is rows 7 and 8; 5 is rows 5 and 6; its last sentence is row 1.

**8. Agreement inside the form**
- **Terms:** I read every line that uses "ended", "at its limit", `complete`, `atLimit` or `leftOut`. They agree, except line 99 against lines 94 and 113 (R2).
- **J43 on SF20: true.** `App.selection.test.tsx` mocks `./canvas/WorkingCanvas` with a stand-in.
- **New assertions:** each is decidable by an event a test can see.
- **New mutations:** SF11, SF15, SF20, SF22, E-SF-SAME-PLACE, E-SF-CROSSING, E-SF-STILL and E-SF-CLOSE are each predicted red, and only by their own mutation. SF14's second is red on "calls no pick".
- **Budget:** 640 and 1,530, equal to the rows.
- **Rendering:** all tables have equal cell counts, blank lines stand where needed, and fences pair up.
- **Claims, invalidators, documents, gates and runs:** no other contradiction found.

**9. Posture**
- (a) What docs/09 covers: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

---

# CORRECTIONS against form-joined.md

None is ADR text or text a user reads. The same bytes are in `D:/wt-data/sf-join-1222/r/w/w-04-pairs.txt`.

**R1 OLD**
```
- Beside a crossing, 1 to 4 px off in each direction, radius 4 found both lines. Radius 0 found neither.
```
**R1 NEW**
```
- Beside a crossing, at six places 1 to 4 px to its right and 1 to 4 px below it, radius 4 found both lines. Radius 0 found neither. No other side was tried.
```

**R2 OLD**
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object with a negative index or without a layer is no object, as in today's guard: it is dropped before anything is counted. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When deck reports the pointer off the canvas (`isPointerOnCanvas` is false), `onHover` runs no pick and the readout clears. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```
**R2 NEW**
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object with a negative index or without a layer is no object, as in today's guard: it is dropped, and it is neither a candidate nor left out. `atLimit` goes by the number of objects deck returned, taken before that drop. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When deck reports the pointer off the canvas (`isPointerOnCanvas` is false), `onHover` runs no pick and the readout clears. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```

**R3 OLD**
```
The re-pick after the camera settles reads the hover's column, with one exception. On a polygon open below the rule it gives today's refusal before any pick, also where nothing lies under the pointer, as today.
```
**R3 NEW**
```
The re-pick after the camera settles reads the hover's column, with one exception. On a polygon open below the rule it gives today's refusal before any pick, also where nothing lies under the pointer, as today.

One instant is recorded here, and by the worker in the source comment beside the rule. Between a batch leaving the map and the next draw, every object a pick returns can belong to a layer with no resident batch. Then n is 0, and the hover and the click say nothing, as today, also where the limit was reached. Clauses 4 and 5 of Amendment 5 do not name this instant.
```
If the advisor changes clauses 4 and 5, R3's last sentence goes.

**R4 OLD**
```
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks; a hover at a negative pixel over a stack calls no pick and emits null; and an answer whose only object has index -1 emits null | read deck's own `info.index`; and, applied apart, drop the on-canvas test in `onHover` |
```
**R4 NEW**
```
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks; a hover at a negative pixel over a stack calls no pick and emits null; an answer whose only object has index -1 emits null; and an object of index -1 on top of two features still emits several | read deck's own `info.index`; and, applied apart, drop the on-canvas test in `onHover` |
```

**R5 OLD**
```
10. A pick on a timer, or on every frame of a pan.
```
**R5 NEW**
```
10. A pick on a timer, the settle re-pick excepted, or on every frame of a pan.
```

Output of `w-05-check.mjs`, exit 0:
```
R1 OLD stands 1 at line 35 ok
R2 OLD stands 1 at line 99 ok
R3 OLD stands 1 at line 126 ok
R4 OLD stands 1 at line 246 ok
R5 OLD stands 1 at line 358 ok
pairs ok 5 of 5 shared lines 0
with R applied 38268 975348b51d0a7ee093b1aaa7ac1b2ec84a42e2421abdb1c0e78f3c87b9d942f4
```

---

# FILES READ

**In `D:/wt-data/sf-join-1222/r/`**
- Whole: `adv-27.md`, `form-joined.md`, `gate-reviewer.md`, `gate-architect.md`, `hover-pick-run.md`.
- `joined-list.md`: its tables, the first pairs and its end by eye; all 67 pairs by script.
- `draft.md`: parts 2 and 5.
- By script only: `form-sf.md`, `pairs.json`, `r-06-corrections.txt`.

**In the checkout, under `frontends/shell/src/`**
- Whole: `canvas/clickPick.ts`, `canvas/HoverReadoutView.tsx`, `feature/clickEffect.ts`, `feature/FeatureTab.tsx`.
- In part: `canvas/WorkingCanvas.tsx`, `canvas/pickResolution.ts`, `canvas/pick.ts`, `App.tsx`, `workspace/viewTransitions.ts`, `App.selection.test.tsx`, `canvas/WorkingCanvas.wiring.test.tsx`, `canvas/WorkingCanvas.test.ts`, `testUtils/batchFixtures.ts`.

**Elsewhere in the checkout, in part:** `QUICKSTART.md`, ADR-028, `governance/PLAN.yaml`, `KNOWN-LIMITATIONS.md` (item 60's first line), ADV-2026-12-22-12, the first pick run's report.

**Not read:** deck's files, the earlier reviewer's model and its output (I wrote mine without them), docs/09, ADR-019 and ADR-020 (posture is judged from the form's scope), the walkthrough, `HOVER-REPICK-PREREGISTRATION.md`, and the draft ADV-2026-12-22-28.

# COMMANDS

| Command | Exit |
|---|---|
| `w-01-bytes.mjs` | 0 |
| `w-02-rule.mjs raw table` | 0 |
| `w-02-rule.mjs dropped` | 0 |
| `w-03-carry.mjs` | 0 |
| `w-05-check.mjs` | 0 |

- No script was edited after it ran.
- The rest were reads: `ls`, `sed`, `grep`, `wc`, `cmp`, `sha256sum`, and git's `rev-parse`, `status` and `ls-files`.
- Folders listed: `r/`, `r/w/`, and in the checkout `state/directives`, `governance/forms/frontends` and `frontends/shell/src/testUtils`. That last command also named a `test-fixtures` folder, which gave nothing.
- The checkout's status is still empty.

# DEPARTURES

- Several prints were over 200 lines: the form, both gates, and some source files. One was longer than the tool shows; I read those files again in cuts and did not open the saved copy.
- I ran `git ls-files` in the main checkout, read only, to see whether the two cited files are there.
- `w-06-form-with-R.md` in `r/w` is the form with R1 to R5 applied, for comparison only.

REPORT PATH: state/consults/gates/2026-12-22-several-features-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the joined list, ordered by ADV-2026-12-22-27 item 4, as it arrived, its lines without the two-space indent the message frame adds (18262 bytes, sha256 0e315f820d1de7855c13d46be8bc7040168807868901a797fc9b15b698c7f8fc). The text it read is the form text of ledger 1222g with the sixty-seven pairs of the joined list applied by script (37656 bytes, sha256 f6877b869bed75470bb2f67934f0be3387b9c50d4d2964d5102127d5de0dd19c). The custodian applied its five pairs by script and got the size and hash it states; that text is the form as committed in this ledger.*
