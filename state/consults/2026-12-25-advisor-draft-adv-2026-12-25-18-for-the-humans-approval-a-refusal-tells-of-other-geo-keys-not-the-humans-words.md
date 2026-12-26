# The advisor's draft ADV-2026-12-25-18, for the human's approval, not the human's words and not in force: the three whole messages of the refusal that tells of other geo keys

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session. Until then the piece does not merge. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 3458 bytes, sha256 ecf0ce22deccdea97c121b899375a486912747390364f827d3bb55592e42fb49).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-25. On the refusal that says a file declares no CRS, whose wording is mine (2026-10-10), where the file holds more than one `geo` key. The advisor drafted this; it is mine once I approve it.

What was found, as the advisor read it in both reviews of the built piece, filed on main: a file can hold more than one `geo` key, and the app uses the first. When the first gives no CRS the app can use, the file is refused with my words, also where another key gives one. The piece adds, inside the brackets of my text, what the app knows of the other keys. Both reviews found every added clause true in each case of the plan, and the reviewer found my own words unchanged by a byte. The three messages below are copied from the reviewer's run.

1. Where another key gives a CRS, the refusal reads, for a file of two keys:

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

2. Where another key cannot be used:

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

3. The other refusal that says the file declares no CRS, the one for coordinates that contradict the format's default, gains the same additions:

```
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it
```

4. I take these as they are, and I know this:
- My opening words, "the file declares no CRS", stay, and in the cases of items 1 and 3 the addition contradicts them in the same message.
- The message does not say which CRS the other key gives, and no place in the app shows it. The user has to look into the file with another tool.
- Where the message says nothing of another key, another key can still name a CRS: one that gives it as a text, or only for a column which that key does not name. `KNOWN-LIMITATIONS.md` says so, in the advisor's words.
- With three keys or more, both additions can stand in one message, one after the other.
- Where the file's version is one the app has not read, the part of the brackets before the addition is longer, as it is in item 3.

5. This is for main. `release/v0.2` is not touched by it.
