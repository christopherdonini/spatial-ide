# The advisor's draft ADV-2026-12-24-39, for the human's approval, not the human's words and not in force: a map made larger asks for the added ground by itself, and item 39 of KNOWN-LIMITATIONS.md

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and no form is committed and no code is written before that (ADV-2026-12-24-40 item 4). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 3153 bytes, sha256 2b4d46e3ea1b9bc2918c7cb037c45056cea5189620104e1bbafa80685f83eef5).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-24. On a map that is made larger, and on item 39 of `KNOWN-LIMITATIONS.md`, which is my wording. The advisor drafted this; it is mine once I approve it.

What was found, as the advisor read it in both reviews of the plan for this piece and in the reviewer's read of the text below, all filed on main: today, after a file is opened, after a filter is applied or cleared, after a new Colour by column and after the map fits itself, a map that is made larger leaves the added ground empty until the next pan or zoom. The piece I let the advisor prepare in ADV-2026-12-24-02 makes the map ask for that ground by itself. Both reviews say the map does not move when the ground fills. The reviewer read the text below clause by clause against the plan and the code; one clause was untrue, and the sentence that corrects it is in.

1. A larger map asks for the added ground by itself, also after a file is opened, after a filter is applied or cleared, after a new Colour by column and after the map fits itself.

2. This changes one ruling of mine, OPEN-2 (A) of 2026-10-09: that a change of size asks for nothing before the first view the map reports after an open. With this piece that rule ends as soon as the first plan of a load has run, which is the first time the map works out which areas to ask for, at the latest at that load's clean end. What stands is that a change of size asks for nothing before that plan, and that the first load is neither stopped nor sent again.

3. Item 39 then reads, between the two lines of three backticks, 1272 bytes, sha256 304ac26a747df952115585a96cf80bd656d9a5bac1342b36cdc7f5c86e628b07:

```
39. **Retired by shell-map-refill-after-resize.** When the map grows, because a region is closed, a splitter is dragged or the window is enlarged, the shell asks for the part of the map that lies outside the area it last asked for, with no pan or zoom. The same is so after a file is opened, after a filter Apply or Clear or a change to the filter cards, after a new Colour by column, and after the map fits itself to the data. While the first load after one of these still runs, the map asks at the latest when that load ends, for the size it then has. When the map shrinks inside the area it last asked for, it asks for nothing. Where the app already holds every feature that passes the filter, a larger map can ask for nothing, because nothing is missing. While the status line says that parts of the view are not drawn, to stay within the render budget (item 7), a larger map can also ask for nothing, and so can a small pan or zoom. After Cancel, after a first load that failed, and in the few cases item 110 names, a change of size can still leave ground that the app does not ask for until the next pan or zoom. Zoom to layer counts as a zoom when it has features to fit; when it has none, it does nothing. The number is kept so that references to it still resolve.
```

4. The code may be written now. The piece merges after its reviews and the advisor's check, and item 39 changes with it, not before.

5. This is for main. `release/v0.2` is not touched by it.
