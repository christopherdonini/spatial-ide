Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-03. The refusal that tells of the second `geo` key: one sentence of the comment line under item 108 is corrected after the reviewer's narrow read at b97b721b5. This replaces the comment line of item 1 of ADV-2026-12-25-17; every other text of that ruling stands.

Read by me: the custodian's message on the narrow read; at b97b721b5, the function that says whether another key gives a reference system, and in the key's reader the place where a key is refused when the column it names is missing from its columns; that the old sentence stands once in `KNOWN-LIMITATIONS.md` at that head. Not read: the narrow read's report, which is not on main yet. I read it there before the merge check.

1. The sentence on limit L6 was mine and is untrue for one case, as the reviewer found: a key that names a column missing from its own columns is refused by the reader, so the message says that at least one other key cannot be used, and not that it gives none. The code I read bears that.

Old, once in the comment:

```
A key that gives a reference system only for a column it does not name is read as giving none (limit L6 of the form).
```

New, the reviewer's words by the custodian's account:

```
A key the app can read that gives a reference system only for a column other than the geometry column it names is read as giving none (limit L6 of the form).
```

2. The whole comment line is then 1155 bytes with its four spaces and without its line end, sha256 173d02490643997b58291371aea0b829dfa551fde455d671786ce375aa6f996c. I applied the pair to the line of ADV-2026-12-25-17 and counted the same size and hash.

3. One commit of that one comment line. The custodian checks it by the hash and by a diff that shows the one place alone. No further gate read. No sentence a user reads changes, and the three messages in the draft ADV-2026-12-25-18 are not touched.

4. The merge still waits for the human's typed answer on ADV-2026-12-25-18, filed in the directives, and for the macOS job at the final head.

Work this ruling orders: the commit of item 3.
