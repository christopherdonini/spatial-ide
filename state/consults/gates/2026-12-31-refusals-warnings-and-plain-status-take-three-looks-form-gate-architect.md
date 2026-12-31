VERDICT: BLOCK - at this main the whole-view sentence can stand over ground not yet loaded, so by the form's own section 5 it goes to the advisor before any code; two untrue claims in the form also block, with words ready below (main @ e8e583d06).

REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-form-gate-architect.md

The design is sound and I ask for no redesign. If the advisor accepts F1's words, and F1 to F3 are entered unchanged, I need no second read.

## Answers

**1. The class.** Right: full form, both gates. The piece changes how a user is told about a partial view or a refusal, which AUTONOMY section 40 (ii) names.

**2. Can the sentence stand while something in view is missing?** Yes, by two paths.

- **(a) While the view moves. Ordinary use reaches it.** `frontends/shell/src/residency/candidateArmSession.ts`, `onViewportChanged`: it marks the change pending, clears `shownBox`, restarts the debounce and sends no status. A complete sentence therefore stays up through the whole drag, and for 120 ms after its last change, over ground just exposed. The comment on `residencyStatusText` already declares this gap. The node `complete-sentence-does-not-outlive-an-accepted-camera-change` is proposed for it, graded S3. The form does not mention it.
- **(b) A stored box that does not enclose its feature.** KNOWN-LIMITATIONS item 90. The feature can be left out of the map while the sentence stands. The app cannot know it, so no look could tell it.

I found no path in the others:

| Writer | Why the sentence does not stand |
|---|---|
| A tile that failed or was refused | the settled reading is partial or partial-failure |
| A refused first look, after pull request 535 | `query-issued` had already cleared the line; an unfinished look is not settled |
| A cancelled fill | the relinquished status is sticky |
| A filter applied or cleared, a colour refill, a reopened project | each sends `query-issued` at once |
| The baseline arm | it never writes this sentence |
| Rows with no place | not answered, or lost: not complete; unread or more: another sentence |
| A view shown but not planned (`viewShown`) | partial |
| The session ended | the item is hidden |

**3. Section 2.3 against the code.** The rows are true. The row on "of ~…" features is true of the function, but no caller reaches it today, because `viewportTotal` is always null. `FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT` is covered by "in both its forms".

- **One sentence that changes its look is in no row (F2).** `PublishPanel.tsx` draws `summary.filter_scope` with `.publish-filter-scope-sentence`. With Whole dataset chosen and a filter active, that is `WHOLE_FILE_FILTER_SENTENCE` of `publish.rs`.
- **Elements in no row that this piece does not touch (F3).** They are listed in F3's words, with those of Layers, Export, the table and the command bar among them.

**4. Section 2.4 against the code.** The strip's table is whole: two openings from `stepRecorder.ts`, five from `saveProject.ts`, nine from `reopenNotices.ts`, one from `handleRecovered`. The line on a selection made by clicking can also follow a save that was refused; that changes nothing here.

Leaving these lines is right, and it is ruled. The words stay true. But once three looks exist, a refusal's look says more than one shared red did, so "The project was saved." in it misleads somewhat more than today. This does not block. I recommend the node on the strip's kinds straight after this piece.

**5. Completeness and colour.** Where the sentence is true, nothing changes in what is told: words, role and place stay. In path (a) something does change. Today every status is red, so red says nothing about completeness. After this piece plain means whole, so the look repeats the sentence's error for as long as the view moves. The rule touched is docs/01 principle 8. ADR-010 rule 5 is not breached: no stale geometry is drawn, and no cache takes part in a commit.

No message is told by colour alone. A contrast theme replaces the grounds and drops the inset edges, and the words carry the message (F7).

**6. Tests.** R1 and R3 go red under their mutations. R2 goes red only if the test moves from the whole-view sentence to another sentence; if the item disappears instead, there is no class to see (F5). What all of them could let through:

- `.feature-notice` taking the refusal's look. It shares `--attention-bg` and `--attention-fg` with the strip, so a build that only gives those variables new values gets it wrong.
- Any fault of box or ratio in the elements that section 3 does not name: Export, the Feature tab, the error banner, the origin's message, the Console (F4).

**7. Ceilings, stops, blocks, suites.** The ceilings and the suites are enough. The stop on an unlisted sentence would fire on F2's sentence, so F2 must go in first. `look.css` holds four comments that become untrue, not two (F6). Pull request 474 has merged and the colours are approved, so neither wait stands. One wait is missing: one piece at a time on the status path (ADV-2026-12-22-04 item 6). It is in F1's words. Section 0 names only one group of pieces in work (F8).

Walkthrough rows that no longer hold: **U9**, and **K3**, which says that the status line has the same dark red for both sentences and asks for a judgment on it. The words are the advisor's, before the merge. Rows that speak of a red border still hold.

**8. The human's three rules.**
- Which records: kept. The Export sentences keep their words and place, and gain in strength.
- Scrolling: kept. No handler changes.
- Opening a tool: kept. No box changes, and the map's box is compared.

**9. Security posture.**
- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing.

## Findings

None of the sentences below is the human's wording.

**F1. BLOCKS. Correctness.** The form's own condition is met, and only the advisor can lift it. Two ways:
- **Accept both paths as named limits (recommended).** Today's red stands on every status, so it warns of neither path and removing it takes no warning away. Path (a) lasts while the view moves and for the wait after it. Path (b) is already declared to users. The node on (a) should then come next on the status path.
- **Build that node first.** It changes when a sentence stands, so it cannot be part of this piece.

If the first is taken, section 5:

OLD
```
- **The form is wrong** if "Showing all features in view." can stand while something is missing: then a plain look would make an untrue sentence quieter. Both gates say whether any path at the base does that. If one does, it goes to the advisor before any code.
```
NEW
```
- **Two paths are known at e8e583d06 on which "Showing all features in view." stands while something in view is missing.** (a) While the view moves, and until the wait after its last change has ended, the sentence stays up over ground just shown: `onViewportChanged` in `candidateArmSession.ts` sends no status. Its node is `complete-sentence-does-not-outlive-an-accepted-camera-change`. (b) A feature whose stored box does not enclose it can be left out of the map: KNOWN-LIMITATIONS item 90. This piece mends neither, and the plain look stands with the sentence in both. Today's red is on every status sentence, so it warns of neither.
- **The form is wrong** if there is a third path. Then a plain look would make another untrue sentence quieter, and it goes to the advisor before any code. Both build gates look again at the base of the build.
- **It is not built beside another piece on the status path** (ADV-2026-12-22-04 item 6).
```
Clause check: (a) `onViewportChanged`, and the comment on `residencyStatusText`; (b) item 90; "on every status sentence": one class, `.residency-status`, with one pair of variables in `styles.css`.

**F2. BLOCKS. Correctness; the words close it.** The heading of 2.3 claims every sentence, and one is missing.

OLD
```
| "This export uses the map extent, not your filter. …", before the summary and in it | `.publish-filter-scope-sentence` | a faint red ground, ink | warning |
```
NEW
```
| "This export uses the map extent, not your filter. …", before the summary and in it | `.publish-filter-scope-sentence` | a faint red ground, ink | warning |
| "[P6 placeholder] your filter is not applied to this export: …", in the summary, with Whole dataset chosen and a filter active | `.publish-filter-scope-sentence` | a faint red ground, ink | warning |
```
Clause check: `filter_scope_sentence` in `publish.rs`; the one `summary.filter_scope` line in `PublishPanel.tsx`.

**F3. BLOCKS. Wording; the words close it.** Section 1 says that 2.4 names the messages whose look does not fit. It names only those of the Feature tab and the strip.

OLD
```
- It does not say that every message now has the right look. Section 2.4 names those that keep a look which does not fit them.
```
NEW
```
- It does not say that every message now has the right look. Section 2.4 names those of section 2.3 whose look does not fit them, and the elements that this piece does not touch.
```
OLD
```
### 2.5 What must not change
```
NEW
```
**Elements this piece does not touch.** Each can state a refusal, a failure, a limit or something missing. Each keeps the look it has today, and none is claimed to have the right one:

- Layers: `.crs-assertion-definition-validation`, `.admission-reopen-not-found`, `.admission-open-cancelled-note`, `.recovery-note`, `.recovery-entry-text`, `.recovery-more`.
- Filter, Style, Export: `.filter-not-applied`, `.clause-line`, `.style-colour-line`, `.publish-scope-disabled-reason`, `.publish-summary-headline` where the outcome record could not be audited, `.late-cancel-statement`.
- The table, the command bar, the Console, Jobs, Problems: `.table-note`, `.table-line`, `.command-note`, `.console-error`, `.jobs-not-cancelled`, `.problems-not-kept`.
- The Feature tab, the map, the status bar: `.feature-attributes-not-held`, `.feature-last-click-session-ended`, `.hover-readout-session-ended`, `.status-source-watch`.

### 2.5 What must not change
```

**F4. Does not block. Evidence; enter before the commit.** R4 to R6 run on the states of section 3 alone, which leaves most of 2.3 unmeasured. The reviewer's reading row by row covers the colours, not the boxes.

OLD
```
| A strip with one, three and more than fit | refusal; the button that opens Problems at 4.5 to 1 |
```
NEW
```
| A strip with one, three and more than fit | refusal; the button that opens Problems at 4.5 to 1; the edge of each button in the strip at 3 to 1 against what lies beside it |
| `.feature-notice` with each of its two sentences | warning, not the strip's look, though both read the same variables today |
| Each other row of section 2.3 | the look its row gives; a row that the tester cannot bring about is named in the report, and the reviewer reads its look and its box from the rules |
```
On the buttons' edge: `--look-control-edge` on the refusal's ground is about 2.76 to 1 by my computation. `look.css` already answers this elsewhere with a 2px ring of the panel's colour, which changes no box.

**F5. Does not block. Evidence; enter before the commit.**

OLD
```
| R2 | in the app: the second class stands while the whole-view sentence stands, and is gone in the commit in which the sentence goes | the class is kept from the last settled status |
```
NEW
```
| R2 | in the app: the second class stands while the whole-view sentence stands, and is gone in the commit in which another status sentence takes its place, the item still standing | the class is kept from the last settled status |
```

**F6. Does not block. Wording; enter before the commit.**

OLD
```
The two comments there which say that the strip follows the system's theme are corrected in the same commit.
```
NEW
```
Four comments there become untrue and are corrected in the same commit: the one at the head of the file on the strip and the status items, the one on the splitter's focus, the one on the buttons' face, and the one on the Console's unclassified alert, if its edge or its ground is no longer the one it names. `styles.css` is not changed.
```

**F7. Does not block. Wording; enter before the commit.**

OLD
```
They are the same under both system themes. An edge is an inset shadow where no border stands today, so that no box changes.
```
NEW
```
They are the same under both system themes. An edge is an inset shadow where no border stands today, so that no box changes. Under a contrast theme the system's colours replace the three grounds and the inset edges are not drawn: there the words alone tell a refusal from a warning, as they must everywhere.
```

**F8. Does not block. Wording; enter before the commit.** Other pieces in work can also add a message.

OLD
```
Two pieces in work add elements of their own to the Layers panel, the question at an open in its two turns; if one of them has merged by then, the worker lists
```
NEW
```
Pieces in work add elements of their own, the question at an open in its two turns among them; for every piece merged by then, the worker lists
```

## What I did not establish

- I ran nothing. Contrast themes, boxes and the drag are read from code and comments, not seen.
- For F3's elements I found each class and its place. I did not read every sentence each can show, so the words say "can state".
- Whether another piece on the status path is in work today: the custodian knows it from the plan.
- I read the human's approval and its text only as far as the checkout and the form's folder hold them. The colours of section 2.1 equal those of the draft in that folder.
- I recomputed the form's ratios by hand. The reviewer's script remains the proof.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
