# The advisor's draft ADV-2026-12-24-02, for the human's approval, not the human's words and not in force: item 39 of KNOWN-LIMITATIONS.md gains one sentence, and a piece on a larger map may be prepared

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and nothing it names is done before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 2162 bytes, sha256 f5e42c1c738d62e5c05640e237cddeed966385901edb1aaaa1b25cc5b3276635).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-24. On item 39 of `KNOWN-LIMITATIONS.md`, which is my wording, and on a map made larger. The advisor drafted this; it is mine once I approve it.

What was found, as the advisor read it in both reviews of the form for the larger-window repair, filed on main: after a new Colour by column has made the map load its features again, a change of the map's size asks for nothing new until the next pan or zoom. Item 39 names the cases where that is so, and does not name this one. Both reviews read the sentence below against the code and found it true at the place given.

1. Item 39 gains one sentence, directly after the sentence that begins "One exception": "The same is so after a new Colour by column makes the map load its features again." No other word of the item changes. The item then reads, between the two lines of three backticks, 834 bytes, sha256 aa5edf612772cb45c2dd757d1b045514188c1b7b17014f0050e886801c8179cf:

```
39. **Retired by shell-map-refill-after-resize.** When the map grows, because a region is closed, a splitter is dragged or the window is enlarged, the shell asks for the part of the map that lies outside the area it last asked for, with no pan or zoom. When the map shrinks it asks for nothing, because what it shows is already inside that area. One exception: after a file is opened, after a filter Apply or Clear or a change to the filter cards that the app sends, whatever its outcome, and after the map fits itself to the data, a change of size asks for nothing new until the next pan or zoom. The same is so after a new Colour by column makes the map load its features again. Zoom to layer counts as a zoom when it has features to fit; when it has none, it does nothing. The number is kept so that references to it still resolve.
```

2. The advisor may have a piece prepared that makes a larger map ask for the added ground by itself, so that the ground does not stay empty until a pan or zoom. That would make my exception in item 39 untrue. Its new words for item 39 come to me before any code of it is written.

3. This is for main. `release/v0.2` is not touched by it.
