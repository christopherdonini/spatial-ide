THE RULED WORDS, SECOND READ at 117209188, no verdict: the third pair true; the text for the human: untrue 1: sentence 3 (the Filter section's line), limits worth a word 2: sentences 2 and 4

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-the-ruled-words-second-read-reviewer.md

**1. Item 126**

The third pair is true by run R4: 20 changes, none refused. In 12 the replaced load had not ended for the page when its cancel was sent.

With all three pairs in, no other clause changes its meaning. The map's size is rightly gone: a size change before any other move reports no view, so neither of the two cases arises.

**2. The text for the human**

| Clause | Result |
|---|---|
| 1: new occasion, same words | True: the same constant |
| 2: refused because no connection was free | True |
| 2: nothing else is loading for the view | True: the request stops every load of the map, and a plan made meanwhile suppresses the sentence |
| 2: Apply or Clear refused twice | **Limit, worth a word**: only if the second refusal is also for want of a connection |
| 2: Colour by, Recover, first load refused once | True. Limit, no word needed: only the Colour by that loads again (item 56), and a Recover that changes the filter or opens a file |
| 2: card or command-bar condition counts as one | True: adding, switching and removing take the same path. A change the app itself blocks sends nothing |
| 2: filled map, or nothing drawn yet | True |
| 3: empty map and the sentence | True in every case: the map is cleared before the request |
| 3: does not ask again by itself | True |
| 3: a pan or a zoom asks again | True wherever the sentence stands |
| 3: the filter the app will ask for, if any | True |
| 3: named as applied | True |
| 3: as not applied, from a project or a Recover | **Untrue** once a load with that filter was accepted |
| 4: Apply run both ways, sentence stood, a pan filled the map | True (head R1, R2). **Limit, worth a word**: the test held all four connections |
| 4: a Clear and the other three read, not run | True, but the card and the command-bar condition were not run either, and it does not say so |
| 5 | The human's decision, not tried |

**Sentence 2**
- With no usable box column and a view that had changed, the second request is refused for another reason. The first refusal's sentence is cleared and none follows. As written, the reader would expect the sentence there.
- I found no further case that brings the sentence.
- A pan's own request refused again:
  - With nothing drawn yet, or no usable box column, the sentence stays or is set again. That is the same occasion going on.
  - On a map that had been filled, the pan asks for tiles. If those are refused too, the other sentence follows, "part of this view failed to load" (by reading and item 15).

**Sentence 3, the two cases of item 126**
- In neither does the sentence stand, so "A pan or a zoom asks again" misleads nobody once sentence 2 has its pair.
- The nothing-drawn case ends with a request that was accepted, so sentence 2 does not claim it. Item 126 carries it. No pair.

**The Filter section's line, by the code that writes it**

| Case | Line |
|---|---|
| Apply, card or condition refused twice | The filter before, as applied; no line if there was none. "Not applied" only if that filter came from a project or a Recover and no load with it was accepted yet |
| Clear refused twice | The same: the filter before still stands as applied |
| Colour by refused | The active filter, by the same rule |
| Recover refused | "Recovered, not applied to the map"; no line if it leaves no filter |
| First load of an open refused | "Saved with the project, not applied to the map"; after a Recover, the "Recovered" line; no line for a plain file |

The refused new filter is never named in that line. Where its refusal stands:
- an Apply or a Clear: below the line, in the Filter section
- a card: at the cards' foot, in the Filter section
- a command-bar condition: at the command bar
- a Colour by, a Recover or a first load: the attention strip or Problems

The text leaves this out. That changes no decision, so no pair.

The untrue clause was my own wording in the first trial. In ordinary use a project's saved filter reads "Applied" as soon as its first load is accepted; if a later Apply is then refused twice, it still does. The tests T-R3, T-R5 and T-R6 of App.reopenNotApplied.test.tsx say so (read, not run now).

**3. Exact pairs, each OLD found once in the ruling**

Untrue, sentence 3:
- OLD `or as not applied where it came with the project or a Recover.`
- NEW `or as not applied where it came with the project or a Recover and no load with it has been accepted yet.`

Limit a decider would want to know, sentence 2:
- OLD `was refused twice, and after`
- NEW `was refused twice, the second time for that reason, and after`

Limits a decider would want to know, sentence 4:
- OLD `In the app's window an Apply refused twice was run both ways`
- NEW `In the app's window, with the test holding the connections, an Apply refused twice was run both ways`
- OLD `A Clear refused twice and the other three were read`
- NEW `A Clear, a filter card or a condition of the command bar refused twice, and the other three, were read`

**How this was done:** by reading the code and the tester's report; no test was run. The checkout is clean at 1172091880b, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
