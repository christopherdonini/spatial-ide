ITEM 127, the words after the piece: where this request fails, the status bar names no cause, and the session log has a message, a code with no message, or only the word `unknown`.
REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-the-words-of-item-127-reviewer.md

My gate verdict stays as it is. I read this at main @ 4e7c3a5a306d6f63b54af3e034fb39d4d05382d1, and ran no build, test or app. My gate report missed this item: I had counted its sentence among those that stay true.

## 1. OLD

It stands exactly once in `KNOWN-LIMITATIONS.md`, at line 783 (counted by script). The words are the advisor's, not the human's.
```
which is written to the session log alone
```

## 2. NEW

```
for which the session log has a message, a code with no message, or only the word `unknown`
```

The sentence then runs: the status bar says that part of the view failed to load, without its cause, for which the session log has one of the three, and the file is read again after each pan or zoom. The words before and after are not touched.

## 3. Each clause against the code

All code places are in `frontends/shell/src/residency/candidateArmSession.ts` unless another file is named.

| Clause of NEW | Way in | Result |
|---|---|---|
| the session log has a message | The stream starts and then fails | True, today and after the piece. `onTerminal` in `issueUnplacedRows` writes `candidate-unplaced-rows-terminal` with the kind of end and its detail. The detail is the engine's text, with a code when the engine gave one, or the page's own text for a broken connection (`connectionFailed` in `streaming/adapterWs.ts`). |
| a code with no message | A typed refusal of the request | True after the piece. The catch in `issueUnplacedRows` writes `candidate-unplaced-rows-refused` through `refusalForLog`. For `engine.connections_exhausted`, `class` and `capacity` follow the code. They are not a message. |
| or only the word `unknown` | `viewportQuery` or `dataPlaneAttach` fails with no typed refusal | True after the piece. The helper writes `unknown {}`. The empty braces are not worth telling a user. |
| (dropped) "alone" | All | Dropped, because it was not exact. The Console's row for the request also keeps a typed refusal, and the text of a failed `viewport_query`, while the app runs. |

Two typed refusals do not reach this sentence of the item:
- **`engine.source_changed` and `engine.source_coverage_lost`:** they end the session, and the attention strip speaks instead.
- **`engine.no_covering_bbox`:** it sets the state `unavailable`, not `failed`.

**One gap, outside ordinary use.** A stream that ends as plainly completed, without its count, is also treated as failed, and its line then has no message. The data plane sends that end only when the producer's channel closes without its counted end (`protocol/data-plane/src/adapter_ws.rs`). I found no ordinary way to it, so it does not change the words. If the advisor wants it recorded, it belongs in the item's source comment.

## 4. Other places

**The item's source comment:** none. It names the limits, the request and the sentences, and says nothing of the log.

**Other items:** none. I searched the list for the session log, for "the log" and for "cause".

| Item | Why it stays true |
|---|---|
| 56 and its comment | It speaks of a refused tile and says that its code is written to the log. |
| 101 and its comment | The refusal shows in the log by its code. |
| 113 | It speaks of a load that starts and then fails. Those lines do not change. |
| 126 and its comment | The item does not name the log. The comment says that the second refusal is written there, which holds: its code is. |
| 133 | Its new words speak of a refused filter only. The correction F2 of my gate report stands. |

**One text outside the list.** A dated note in `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (line 682, under "What it narrows") says of this same request: "its cause is written to the session log alone". After the piece that is not so for a failure with no typed refusal, and for a typed refusal only the code is left. The form's list of ADRs that speak of the log names ADR-028 only as evidence of its trials, so it misses this note. I give no replacement: the text of an accepted ADR is not edited, and an appended note is a red-line text. It is for the advisor to decide whether one is owed.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
