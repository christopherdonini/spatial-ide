# The advisor's draft ADV-2026-12-22-13, for the human's approval, not the human's words and not in force: the page's data request takes one new member, for piece P-A of the covering fix

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and no code it names is written before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file with that word masked: as received 1592 bytes, sha256 097d80ba9303b2d3ee408c1d7060a62a50d4503a0dff5bcf2c1f52a8f30494d2; as filed below the rule 1593 bytes, sha256 c4732f4a44f40bb149c71bc091afd88c13e7d263f510ff61b6c720628b3d8d43.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-22. On the first piece of the covering fix (P-A) and what the page is allowed to call. The advisor drafted this; it is mine once I approve it.

Why it comes to me: by my approval ADV-2026-11-26-21 item 4, what the page is allowed to call stays mine. The architect's draft of the piece's form says, by reading, that it changes nothing of docs/09 and nothing of how the data plane admits a consumer, and that it changes one thing in the page's calls.

The change, as the architect's draft states it: today a query with an area leaves out, without a word, a row whose stored box is missing, broken or out of order. The fix reads those rows once for the open file and filter, apart from the map's own queries. To ask for that read, the page's existing data request, `viewport_query`, gets one new yes/no member. The end of such a read says how many rows could not be read and whether the read stopped at its limit.

1. I accept that `viewport_query` takes this one new member, and that the end of such a read carries those two facts.

2. I accept it on these terms, which the piece's gates say in so many words or the piece comes back to me: no command is added or removed; no file under `capabilities/` changes; the member reaches only rows of a file that is already open, under the same filter checks; nothing changes in who may connect to the data channel or how a consumer is admitted.

3. The rest of the piece is the advisor's to rule: the member's name, the row limit, the new ADR and its status, the Note on ADR-034 and the strings.
