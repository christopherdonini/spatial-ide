Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-34. Several features under the pointer, after both build gates: the texts I can fence now, one more timed run before the human is asked, and what waits for it. It follows ADV-2026-12-23-24 and ADV-2026-12-23-30.

Read by me, on main at c902f17f2a8483cd3f80626d0075c804fe258d40: the reviewer's build gate report and the architect's second message, each whole. On the branch at 2fe54649896ad26a4d18b0f813111ca0a40fb762: items 36, 38, 52, 60 and 106 of KNOWN-LIMITATIONS with their comments; the section "Look at it" of QUICKSTART; the end of the picking note; Part AM of the walkthrough, whole, and the two dated notes under Parts P and T; the end of ADR-028, where the amendment equals my fence of ADV-2026-12-23-24 by script; the results section, read for ADV-2026-12-23-30. Not read: the code, the reviewer's bounds output, the architect's first message again.

Each fence is the text between two lines of three backticks, with no line break at its end. The architect's sentences are taken from its report by script. The others are typed, and I say of each whose words they are; the reviewer's two I checked against its report by script.

1. The gates. Both ended PASS WITH NOTES at that head, with no finding in the code. Both say of posture that the piece changes nothing, and that the human's three rules are kept. The reviewer's own bounds check printed one FAIL, which by its account is its own pattern counting one hook twice; I take it as no finding, and read its output at the merge check. Neither verdict lifts the stop of part G item 4.

2. Items 36, 38 and 52. Four sentences are untrue, and one case cannot happen; the reviewer signs the architect's words. Each sentence below takes the place of the sentence both reports name.

Item 36, first paragraph, last sentence, 126 bytes, sha256 7c6c81c06ef4a873ab12057942145661fa0e574662ec1aaaf2ee336df25fe586:

```
This holds at any zoom, also when every point lies at one place, except where the next paragraph says that a click is refused.
```

Item 36, second paragraph, first sentence, 279 bytes, sha256 d85cd2a682df8fc092db7759bdb627dbedaa98aeaddccb1e977a3b84e6bd3c92:

```
At a coarse zoom, with the average on-screen spacing of the resident points under the 9 pixel threshold (the average does not look at each point's own neighbours), a click that finds 21 or more points is refused by name instead, while the hover still says that several are there.
```

Item 38, first paragraph, last sentence, 96 bytes, sha256 9f8601de5c6962185e06ad1baf959a789aa8c0620722b144e1e5ae4cf17a2f45:

```
This holds at any zoom, except where the next paragraph says that a click or a hover is refused.
```

Item 38, second paragraph, first sentence, 320 bytes, sha256 ddbf5413ecb05833e7269b2206600b8b008e200f2f9ddf5a02ec38072e303df9:

```
At a coarse zoom, with the average line's on-screen extent (the larger side of its bounding box, over all its parts) under the 9 pixel threshold, a click that finds 21 or more lines or parts of lines is refused by name instead, in the words item 36 gives, and so is a hover over one line that has 21 or more parts there.
```

Item 52, last sentence, 225 bytes, sha256 06e2f13d5b251f1a0745b626c38bddd3b53b066903e497f147e3ef47d8dca273:

```
The Feature tab shows a feature's attribute values, or says why it shows none, when, with the Navigate tool and no other feature pinned, you click the feature or choose it from the list that a click on several features opens.
```

3. The piece's own item, numbered 106 on the branch. It takes the next free number when the branch takes main in, and that number is then written in items 36 and 38, in the picking note and in the source comments.

After its first sentence, added, 66 bytes, sha256 8e53d7f867a9f5aab6c464cf7d13d5f71744f4ebe30dfa4466e35c32a709913e:

```
A polygon file answers the same way where item 60 does not refuse.
```

Its sentence on parts becomes, 197 bytes, sha256 54bc39ebada6a77c8912e80373ef91d29d219f6e5ba2aba5e785dfb9c4d62763:

```
A feature drawn with several parts counts once for each part drawn there toward that limit, while the list shows it once, so 25 parts of one feature, like 25 features at one place, reach the limit.
```

Its sentence on when a hover answers becomes, in my words from the reviewer's finding on the wheel, 294 bytes, sha256 f81ddb7ad4c7f386c8639c19b800f01c40bc7917b7a342532c787a61f482c7f5:

```
A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a wheel zoom with the pointer still, an answer that stood is given again; after a drag of the map it answers once the pointer has moved again, and while the pointer moves no look is made.
```

After that sentence, added, 101 bytes, sha256 4dc153d5988b9c8a038e18fee457d998eb19335600ea7353b732bce8c46f5db6:

```
While a mouse button is held, an id already shown can stay although the pointer has left the feature.
```

Its sentence on what a refused click can cost is not fenced here; item 9 says why.

4. The comments under items 36, 38, 52 and the new item. Each now says that the words are the worker's and the architect's, ruled by the advisor in this ruling under the delegation of 2026-11-13, and are not the human's; the clause that the advisor rules them before the merge request goes. In items 36 and 38 the last sentence of that comment becomes "The words these replace were themselves a DRAFT wording for the human's sight, as the comments below say." In item 52's comment, "one sentence is added and one is extended".

5. QUICKSTART and the picking note.

QUICKSTART, in place of the clause from "where several points or lines lie under the pointer it reads" to "and a click lists them.", 135 bytes, sha256 924486b05a82d3f3fb49c664545f6215fedfb5b98d8c7c6a05cfc112145553fa:

```
where several features are drawn under the pointer it reads *"Several features are here."* instead, and a click lists up to 20 of them.
```

QUICKSTART gets no words on the wheel: its own sentence on the readout across a zoom-out says it.

The picking note, its sentence on when a hover is looked at, in my words from the same finding, 292 bytes, sha256 be1a0b83dd30f129b4f735133a8561ace6bbfcdd45c48b1c67bf101f7d8c0f88:

```
A hover is looked at when the pointer comes to rest over the map and after a click on it; after a wheel zoom with the pointer still, an answer that stood is looked at again; after a drag of the map it is looked at once the pointer has moved again, and while the pointer moves no look is made.
```

6. The walkthrough.
- Part AM, from its heading to its last line with the line break after it, stands as on the branch with one sentence changed. In its introduction "The rows are the worker's draft wording, for the advisor's ruling, and not the human's or the advisor's." becomes "The rows are the worker's wording, ruled by the advisor in ADV-2026-12-23-34 under the delegation of 2026-11-13, and not the human's." The Part is then 8777 bytes, sha256 2791f16df2656096f1af924590492bac49c7a6bb24fa7e8a55387e8160e8f2e1; on the branch at that head it is 8748 bytes, sha256 efaaf6bbac86f71166c14ae754911839777eeb27eff908fc18cf572dfa944273. Both gates give rows AM1 to AM8 as true, row by row. Its introduction gets no words on the wheel: Part L runs that case.
- Row AM8 shows the human's marker in a new place. It stands in the file, and it holds only from the human's word on the draft of item 10.
- The dated note under Part P stands as on the branch: 1110 bytes, sha256 39047af2ae8033537903e9bc410373c650c53eff71ea7c63cb478e977c27d897.
- The dated note under Part T stands as on the branch: 953 bytes, sha256 4de107dfea682d8c5017f47d8dbf287eacbe1f947114449db1affdce53858a89.

7. The results section. ADV-2026-12-23-30 item 1 said that it stays as it is. No figure and no limit line changes; these words are added or corrected, the first four in the architect's words, which the reviewer gives the same for the two cells.

The cell of the lines file, centre of the grid, in place of "(declared)", 46 bytes, sha256 c304e699f6a48cdd9eff30a9cc9957599c180f9c2cca2983386c0a27e90810fd:

```
(hover declared; click recorded, not declared)
```

The cell of the polygons file, zoom 1, feature of 25 parts, in place of "(declared)", 46 bytes, sha256 0a48107e450d7cd5a1e9c5e2edc541a06687c1c167c1f430ae507a8d62835ca5:

```
(click declared; hover recorded, not declared)
```

Under the table heads, 103 bytes, sha256 1f8e1e0231a028dc18f7c6b148a542b171124eb8149b07c142ef26e1319a8cfd:

```
The columns on passes and layers are those of the look at rest; the passes of a click were not counted.
```

After the sentence on what was timed, 263 bytes, sha256 1162f7b1437bc7539f21f44bffbe0407871ec4b7eccdade77448242788062ecc:

```
For the moving pointer the figures are taken over every gap along one path, not over the longest of each trial. A click's figure takes in the frame gap in which the look ended, and its window ends one second after the look, not at the frame that shows the answer.
```

In the first run's part, 316 bytes, sha256 75d0121a5d0c8305fb9843f6b6db95a3de88eb62aba7e3de3f347fcf95838be6:

```
The run was at commit 16a68645f1093fa3bac778fc93a03264796e2878. Here a is the piece's own work in the hover, b one pick by the renderer at the same pixel, and c the click from its event to its answer. They are times of code and not gaps between frames, so they are not to be set beside the figures of the second run.
```

In the first run's part, in place of the words after "the reason, in one sentence:", 180 bytes, sha256 e55cafefd24c4934afc9edecd966ea857c705bbd3fd6934287158c58348e1737:

```
the wrong aim also pushed the view off the file, by a different amount for each place, so part of the file was not asked for (by reading of the harness; the report gives no cause).
```

After the tables, in my words, 242 bytes, sha256 69ee6296e6c2f7181606ade83d0787bdcf66ab7f78f7fa8bfd700ac8a46841da:

```
After the build gates two cells of the piece's table were corrected by hand: at the lines file's centre of the grid and at the polygons' feature of 25 parts the script had printed "(declared)" for an answer that was recorded and not declared.
```

With what main's figures are, the reviewer's clause made a sentence, 62 bytes, sha256 5c43e67c9d73d151535da08a6239c94048c7549a745be513dae8adfb16de6fdf:

```
On main, a rest over an empty place ends after a fixed 600 ms.
```

Under what the run does not show, in the reviewer's words, 138 bytes, sha256 8ebc95cfc66c180269027fc39c6a386787f5d5fe0bff8643af91636700b8ebcc:

```
`extentOfBatch` walks each batch's coordinates once, synchronously, at the first pick. The warm-ups hide that cost and no run measures it.
```

8. Two comments in the code, no fence. In the head of the pick-resolution module the list of callers takes the architect's phrase: "calls it from the settle after a camera change, from the camera-change decision, and through `readPick` in every look and click". The doc of the hover readout's view no longer says "all four of its states"; the worker corrects it to what the code has.

9. One more timed run before the human is asked. The architect predicts three kinds of place that cost more than any place measured: a file whose rows lie in no order of place, a file of long lines, and dense points where many boxes meet. The cost files are the best case, since their rows lie in the order of their place. I do not ask the human to take a miss of 0.1 ms while a larger cost is predicted and not measured. So these cells are registered in the form's next amendment, of class 1, before any figure of them exists:
   (a) the lines cost file with its rows in a random order, fixed by a seed: the whole file in view; the centre of the grid, the pile of 25 and an empty place;
   (b) the points cost file, the same;
   (c) a made file of long lines: 20,000 lines of 50 vertices, each running across about a tenth of the extent, at random places and in random directions, fixed by a seed and written in that order; the whole file in view; the centre of the extent, its answers recorded and not declared.
   The files are made by ignored generators beside the others. At each place the run is part F item 5's, on main first and then on the piece, in one hold if the machine allows it and else as part F item 8 has it. For (a) and (b) the declared answers are those of the same places in the ordered files. The limits of part C are printed as marks and not as stops, and C12a is not widened to these cells. No prediction of a figure is made beyond the architect's, that they cost more.
   Decided now, before the figures. If on the piece a click's p95 is above 200 ms at any of these places, or a look at rest is over its limit of part C, or the moving pointer is over its limit against main: the human is not asked about the miss; the architect first names a repair by a probe, and it comes to me. Otherwise the draft goes to the human with these figures beside the miss. A cell that is not measured has no outcome and comes to me.

10. What waits for that run, and is fenced in one later ruling: Amendment 5 of ADR-028, whole; the new item's sentence on what a refused click can cost; and the one draft for the human, which takes the place of ADV-2026-12-22-28 and holds the last sentence of item 60, the marker in its new places with row AM8, and the miss. Until then the branch keeps the amendment of ADV-2026-12-23-24, and item 60 keeps its bytes.
   Chosen already between the gates' wordings, so that nobody waits on it: for the cost in the fifth consequence, the architect's text, since by its reading the lines at the measured place do not cross; for the third reopen condition, the reviewer's, which keeps a look at rest whole; for the limitation, the architect's, with the figures of item 9's run.

11. The refusal "Features here are below pick resolution — zoom in to inspect them." Its words do not change. It now shows on a polygon open only, which is what Amendment 5 decides on the human's answers at P2 and T2. Neither gate found it recorded as the human's wording, and my search of the filed directives found none. The draft of item 10 names it in one clause.

12. The order. One worker commit with the generators and the harness's places of item 9, and the form's amendment that registers them, before the run. One worker commit of the words of items 2 to 8. Then the tester's run. Then my ruling of item 10. Then the branch takes main in, and both gates read the final head narrowly, each with a verdict at that head: every fence against the branch, the amendment clause by clause, and the new cells' record.

13. Proposed nodes, filed as proposed: an id that stands unmarked while a button is held (ADV-2026-12-23-24); the refused click on a dense place, as the architect's part 7 has it, which also measures the first pick after a batch arrives; and the focus after a choice in the list, which both gates name. I grade the second with the figures of item 9, and the third when it is placed.

Nothing here goes to the human now. They are asked once, by the draft of item 10.

Work this ruling orders: the two worker commits and the form's amendment of item 12; the tester's run of item 9; its figures and the report's commit sent to the advisor; the three proposed nodes of item 13.
