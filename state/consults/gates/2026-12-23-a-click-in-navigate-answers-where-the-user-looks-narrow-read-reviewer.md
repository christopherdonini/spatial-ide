NARROW READ: PASS WITH NOTES (one blocking pair, N1: words only. With N1 to N11 applied the form can be committed; no second read.)

REPORT PATH: state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-narrow-read-reviewer.md

Reviewed: form-ca-ruled.md (24971 bytes, sha256 0d54b22c8af5d272993787d9f6e031c523fce1f5ed65b9ccc600e8147c2a22f9), an uncommitted text; main @ cf85993b26586b15e91ab1a8b8c4c597e649f537; code @ 16a68645f1093fa3bac778fc93a03264796e2878 (its tree was clean when I looked).

Every test or mutation outcome below is a PREDICTION from reading. Nothing was built, tested or started.

**Findings by class**
- **Correctness, blocking:** N1. K3 lost a clause that ADV-2026-12-23-09 item 2, point 4 orders into the form.
- **Evidence, not blocking:** N6, N7, N8. No mutation touches S3a, S3b or S6, and `CA1` does not say that it compares whole texts.
- **Documentation, not blocking, to apply before the commit:** N2, N3, N4, N5, N9, N10, N11.

## 1. Sizes, hashes, replay
- form-ca-joined.md: 23005 bytes, sha256 543fffb0…, as the joined list names it.
- K1 to K10: each OLD stands exactly once. Applied in order they give form-ca-ruled.md byte for byte.
- The form's fence equals the ruling's fence: 408 bytes, sha256 da742109d501e3962d79827f2a0db16b677eede9d3a54e840ccb084785583f6c.

## 2. The joined list's own words

| Place | Keeps what both gates asked | True of the code |
|---|---|---|
| J1 | yes | yes |
| J5 | yes. R2 whole, with A5's sentence on the hidden tab | yes |
| J8 | yes. A8 whole, R4's two bullets are in it, and the ended notice is added | the "where" clause is too narrow: N4 |
| J12 | yes. R8's "out of the bar's flow" became A12's result (no width, no gap, no line) | yes, as a requirement. No test holds the empty state: `CA4` has no stylesheet, so both build gates must read that clause off the diff |
| J18 | yes | incomplete, and one cite is wrong: N5 |
| J20 | yes. The pinned-and-clicked case is added | yes, but it does not say that texts are compared whole: N6 |
| J26 | yes | the count is right for fourteen; N8 follows N7 |
| J27 | yes. M12 is A's, M13 both gates', M14 is R's M12 | each can go red as its row says |
| J31 | yes; replaced by K9 | see N3 |

No assertion, step or mutation of either gate fell away in the joining. One clause fell away later, in K3.

## 3. K1 to K10
- **K1, K4, K5, K8, K9, K10:** they say what the ruling says and nothing more.
- **K2:** not checked. `tools/reuse.mjs` is not a tracked file on main, and the reuse clone is off limits to me.
- **K3: blocking.** Both gates' text ended with "and the piece changes nothing in how an opening Inspector treats the map". ADV-2026-12-23-09 item 2, point 4 rules that clause and adds "The form says it in these words". Item 6 of the new ruling makes "nothing more" exact and says that the rest of point 4 stands. K3 dropped the clause. N1 puts it back.
- **K6:** true to the ruling. The sentence before it no longer fits the ruled rows: the architect's row 3 asks about the button and the screen reader, not where the user looked. The form also does not say where the rows stand. N9.
- **K7:** it adds a rule that the ruling does not have (the build gates write the item's words), and that breaks the order of section 9. Commit 4 is "the documents" and comes before the gates, so no commit would hold the item. N2, N3.

What K7 touches:
- **Ceilings of section 7:** still right. AUTONOMY §21c, by the human's note, counts code and tests; section 7.1 stands apart from the table. Stop 4 allows the file, since 7.1 is inside section 7.
- **Block on sight:** item 8 covers only section 2.4. N10.
- **Section 1:** agrees with the item once N4 is in.
- **Section 9:** N3.

## 4. The six strings in every state
No clause is untrue in a state that ordinary use can reach.

| String | States read | Result |
|---|---|---|
| S1 | one feature in Navigate; in Select, with or without a pin or a full selection; the pinned feature clicked itself; a choice from the list, which arrives as a `feature` click | true |
| S2 | Navigate with another feature pinned; later unpin, filter or zoom | true, being in the past |
| S3a | `below-pick-resolution`: polygon opens only, and only when the pick landed on an object | true. "on average" and "the map holds" match `averageFeatureExtent` and limitation 60 |
| S3b | `too-many`: points or lines below the rule with the limit reached, also one feature with many parts | true; "features or parts" covers that |
| S4 | beside S1 or S2 only | true; it promises no values |
| S6 | an empty place at any zoom, also a coarse zoom over polygons; data still loading | true; "found" makes no statement about the file |

- **Timing case for S6's source comment, not blocking:** between a batch leaving the map and the next draw, a feature still on the screen can give S6 (`hoverAnswer`'s comment records the instant).
- **Placeholders:** `clickAnswerOf` has both in hand: {id} is `click.pick.id`, {kept} is `click.keptPinned.id`. Neither needs the anchor.
- **Clause 5 of Amendment 5 of ADR-028** ends with "A pick that found no feature the map holds says nothing." The amendment is not on main at cf85993b. K10 leaves the question to the build gates, as ruled.

## 5. Leftovers
- "led by": only in the S3a and S3b row, of "Last click:". Right.
- Placeholders: only the tab's two lines. Right.
- "First in the bar": only M12, the mutation. Right.
- "nothing more": only section 2.3. N1.
- "S1 to S3" in the Base paragraph is an id from before the split. N11.

## 6. What holds S3a, S3b and S6

| String | Tests and steps | Mutation in the form |
|---|---|---|
| S3a | `CA1`, `CA6`, E-CA-CLOSED (coarse zoom) | none |
| S3b | `CA1`, `CA6`; no step in the real app | none |
| S6 | `CA1`, `CA6`, `CA7`, E-CA-CLOSED | none |

- Each test can fail if it compares the whole text. The form asks for that nowhere, so a test for "Last click:" alone would let S3a and S3b be exchanged unseen.
- M6 (null) stops each test at its first kind, so it proves nothing for these three.
- N6 and N7 close it with two unit mutations and no further app run.

## 7. Posture
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call: changes nothing.

## The pairs
By my script: each OLD stands exactly once in form-ca-ruled.md and none overlaps. **After all eleven: 25932 bytes, sha256 e68b9fde0f654e0e4cf900b4b18fb0fad5cf676cf2741afda42f2a8b4f1493db.**

**N1**, section 2.3, rule three. BLOCKING. OLD
~~~
it does what the Inspector's own control does today and nothing more (ADV-2026-12-23-14 item 6).
~~~
NEW
~~~
it does what the Inspector's own control does today and nothing more, and the piece changes nothing in how an opening Inspector treats the map (ADV-2026-12-23-09 item 2, point 4; ADV-2026-12-23-14 item 6).
~~~

**N2**, section 7.1, the limitation. NOT BLOCKING. OLD
~~~
- `KNOWN-LIMITATIONS.md`: one new item at the next free number (ADV-2026-12-23-14 item 1). Its purpose: where the bar's two lines are full already, the answer is out of sight and that click stays silent to the eye. The build gates give its words with a clause table; the advisor fences them before the merge.
~~~
NEW
~~~
- `KNOWN-LIMITATIONS.md`: one new item at the next free number (ADV-2026-12-23-14 item 1). Its purpose: where the status items leave no room for the answer in the bar's two lines, the answer is out of sight and that click stays silent to the eye. Its draft words, with a clause table, are in the reviewer's narrow read of this form; both build gates say of each clause true or not against the built app, and the advisor fences them before the merge.
~~~

**N3**, section 9, item 2. NOT BLOCKING. OLD
~~~
Commit 3: the mutations' records. Commit 4: the documents.
~~~
NEW
~~~
Commit 3: the mutations' records. Commit 4: the documents, with the walkthrough rows and the limitation item in their draft words. Commit 5, after the build gates: those words as the advisor fences them, and nothing else.
~~~

**N4**, section 1. NOT BLOCKING. The reviewer's form gate names the case: after a plain open at 880 px, S2 or a refusal lands on line 3 though line 2 is not full. OLD
~~~
where the status items already fill the bar's two lines, the answer comes after them and is seen only when the bar is scrolled.
~~~
NEW
~~~
where the status items leave no room for the answer in the bar's two lines, it comes below them and is seen only when the bar is scrolled.
~~~

**N5**, section 2.4, reused texts. NOT BLOCKING. ADV-2026-12-23-09 item 3 speaks only of the sentence for nothing, and the text for too many was in neither list. OLD
~~~
Not reused: the tab's sentence for nothing and HOVER_BELOW_RESOLUTION_TEXT, which the human has sat or approved for the places where they stand (ADV-2026-12-23-09 item 3).
~~~
NEW
~~~
Not reused: the tab's sentence for nothing and HOVER_BELOW_RESOLUTION_TEXT, which the human has sat or approved for the places where they stand, and HOVER_TOO_MANY_TEXT, which speaks in the present and of "here" (ADV-2026-12-23-14 items 2 and 3).
~~~

**N6**, section 4.2, `CA1`. NOT BLOCKING. OLD
~~~
the two refusals; both session-end reasons |
~~~
NEW
~~~
the two refusals; both session-end reasons. Every text is compared whole, those of section 2.4 with the words there |
~~~

**N7**, section 4.4, after M14. NOT BLOCKING. OLD
~~~
| M14 | a new open no longer sets `lastClick` to null | `CA8` |
~~~
NEW
~~~
| M14 | a new open no longer sets `lastClick` to null | `CA8` |
| M15 | `clickAnswerOf` answers a click on nothing with the tab's sentence in place of S6 | `CA1` |
| M16 | `clickAnswerOf` exchanges S3a and S3b | `CA1` |
~~~

**N8**, section 4.4, the lead. NOT BLOCKING; goes with N7. OLD
~~~
the e2e steps are run for M1 to M14 only where the table names one.
~~~
NEW
~~~
the e2e steps are run for M1 to M16 only where the table names one.
~~~

**N9**, section 7.1, the walkthrough. NOT BLOCKING. OLD
~~~
Each asks whether the user saw the answer and where they looked. One row asks for a screen reader if one is at hand. Their words are the architect's, with the file to open named before the first;
~~~
NEW
~~~
The first two ask whether the user saw the answer and where they looked first; the third asks whether they saw the button and, if a screen reader is at hand, whether the answer was spoken. Their words are the architect's (S5 in `state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-form-gate-architect.md`), with the file to open named before the first;
~~~

**N10**, section 8, item 8. NOT BLOCKING. OLD
~~~
8. A string of section 2.4 shipped in words the advisor has not ruled.
~~~
NEW
~~~
8. A string of section 2.4, or the limitation item of section 7.1, merged in words the advisor has not ruled.
~~~

**N11**, the Base paragraph. NOT BLOCKING. OLD
~~~
`clickAnswerOf` in section 2.1; S1 to S3 and S6;
~~~
NEW
~~~
`clickAnswerOf` in section 2.1; S1, S2, S3a, S3b and S6;
~~~

## The limitation item, a proposal (the advisor's to fence; not the human's wording)

```
**A click's answer in the status bar can be out of sight, because it comes after the bar's other items.**
    While the Feature tab is not in sight and the dataset's session has not ended, the app answers a click on the map at the end of the status bar. The bar is two lines high. When its other items leave no room for the answer on those two lines, the answer stands below them, and you do not see it until you scroll the bar. This can happen while the bar says that filling has finished because the render budget is full, that attribute values could not be kept, or that a selection ended, and more easily in a narrow window. The Feature tab also says what the last click was.
```

| Clause | Checked against |
|---|---|
| comes after the bar's other items | section 2.1, the footer; `CA4`, M12 |
| Feature tab not in sight | `featureShown` |
| session has not ended | `clickAnswerOf` gives null, and App's condition on `sessionEnded`; `CA8` |
| two lines high | `STATUS_BAR_HEIGHT_PX`, 48 |
| no room, so below them; seen by scrolling | `.status-bar`: `flex-wrap: wrap`, fixed height, `overflow-y: auto`; the group does not wrap inside |
| filling finished, budget full | `SETTLED_PARTIAL_SUFFIX` |
| attribute values not kept | `ATTRIBUTES_NOT_HELD_TEXT` in `App.tsx`, until the next open |
| a selection ended | the `status.selectionEnded` item; it stands until the next selection change |
| "can happen", "more easily in a narrow window" | both gates' width models, not a measurement; the build gates check it in the built app |
| Feature tab also says it | `lastClickLine`, in every kind |

## To the advisor
1. N1 restores your own clause.
2. N2 and N4 say "leave no room" where item 1 of your ruling says that the two lines are full already. The answer goes out of sight a little earlier than your words say.
3. The limitation item above, to fence after the build gates.
4. By reading only: when the answer goes below line two, the bar may grow a vertical scroll bar, which narrows it and could wrap another item. Neither form gate names this. The form claims nothing against it, since H1 is about the fixtures. The build gates should look at it once in a full bar.

**For the custodian before the commit:** the session's status shows ADV-2026-12-23-15 staged, by its name on Amendment 5 of ADR-028 once more. It lies in a folder I may not read. Check it against the parts the Base paragraph lists. After the commit such a change can go only to section 10.

## To the human
Nothing.

## Files read
- In D:/wt-data/ca-narrow-1223: form-ca-ruled.md, custodians-pairs.md, ruling-14.md; form-ca-joined.md by script.
- In D:/wt/read-main-cf85993b: the joined list and both form gates, whole; ADV-2026-12-23-09; in part `KNOWN-LIMITATIONS.md` (item 60 and by search), `governance/AUTONOMY.md` §21c, `docs/PREREGISTRATION-TEMPLATE.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` (W7).
- In D:/wt/sf-build-1222, under frontends/shell/src: `feature/FeatureTab.tsx`, `feature/clickEffect.ts`, `layout/StudioLayout.tsx`, `canvas/pickedHere.ts`, `canvas/clickPick.ts`; in part `App.tsx`, `App.selection.test.tsx`, `styles.css`, `canvas/HoverReadoutView.tsx`, `canvas/pickResolution.ts`, `canvas/WorkingCanvas.tsx`, `residency/residencyStatus.ts`, `workspace/viewTransitions.ts`, `workspace/selection.ts`, `layout/contributions.ts`, `layout/layoutConstants.ts`, `layout/StudioLayout.words.test.tsx`.
- Elsewhere in that tree, in part: the shell's `e2e/several-features.mjs`, `e2e/layout.mjs`, `e2e/selection.mjs`; `src-tauri/tauri.conf.json`; ADR-028 (Amendment 5).

## Departures
- One of my commands began with `cd /`, against the brief's "Do not cd". It only read files by full path and changed nothing.
- One print of `App.tsx` was longer than the tool shows. I cut it and ran it again; the saved copy was not opened.
- D:/wt-data/ca-narrow-1223/w holds two scripts, the pairs as text and the form after the pairs, far under the bound. No script gave a FAIL and none was edited after its run.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the form's fixed text before its one commit, as it arrived (15078 bytes, sha256 2ad0689ab5b67926ca4555547a68a58e5c0873b20046a45e5fed1f9bf8f66454). All eleven pairs were applied by a script, each OLD found once.*
