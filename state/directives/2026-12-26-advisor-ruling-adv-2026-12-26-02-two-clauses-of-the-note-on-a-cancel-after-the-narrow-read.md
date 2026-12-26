Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-02. A Cancel inside the wait holds: two clauses of ADR-028's note are corrected after the reviewer's narrow read at fa1ab50993c1023deb4bc7f7f848fdcccecc6554. This replaces the note's body in item 3 of ADV-2026-12-26-01; its heading, its place and every other item of that ruling stand.

Read by me: the custodian's message on the narrow read; at fa1ab5099, the lines of the session file where a Cancel marks the tiles it stopped; the list of what changed under the shell's folder from c7ad69ef7 to fa1ab5099, which holds the files that main brought and neither the session file nor its test file. Not read: the narrow read's report, which is not on main yet. I read it there before the merge check.

1. Both pairs are taken, each once in the note.

Old:

```
any others stay queued and are not asked for while the latch stands
```

New, the reviewer's words by the custodian's account:

```
any others are not asked for while the latch stands
```

Old:

```
and whose latest stream had not failed,
```

New:

```
and of which no failure stood,
```

The second pair I checked against the code: a Cancel marks a stopped tile unless that tile is in the set of tiles for which a failure stands, and a tile stays in that set until one of its streams ends clean. So a tile that failed, was asked for again and was then stopped is not marked, though the stream that was stopped had not failed.

2. The note's body with both pairs is 2885 bytes without its last newline, sha256 526759cde45eb7f490575d990fe36aa73798ad4f9f86fb2f2454654e6d45f30f. I applied both pairs to my copy of the text of ADV-2026-12-26-01 and counted the same size and hash.

3. One commit of these words on the branch. The custodian checks it by the hash and by a diff that shows the two places alone. No further gate read, with one condition: if the narrow read's report does not itself give the words of the second pair, the reviewer signs that one clause in a line before the merge request.

4. The merge request may follow when CI is green at the new head and the closing amendment is in. The narrow read's report is on main by then.

Work this ruling orders: the commit of item 3.
