*Filed by the custodian from the advisor's file ADV-2026-12-31-85 (1099 bytes, sha256 22f3cd9b97c7a798a2d5547b76dcbf8c2b65a9a48a1bf4896a5cf8f6e09248c9). One word of its first line, a first name, is masked as <user>. The human approved it by the message filed as `state/directives/2027-01-01-the-humans-message-adv-2026-12-31-87-85-and-83-approved.md`: it is in force from that message.*

Draft for <user>'s approval.

To the custodian, 2026-12-31.

1. Your reviewer found that one call of `records.mjs` can empty a file. `check --rev` hands its value to git unread, and with a value that begins with a dash git writes where that value tells it. With the page of `file-records` loaded, its permission line lets that call run with no question. I approved the file and the line without knowing this.

2. `records.mjs` goes in with one change to the file I approved. `check --rev` takes a commit that git knows and nothing else: a value that begins with a dash is refused before git is called with it, and a value that git does not know as a commit is refused too. One test goes with it, in the piece's own test file: such a value is refused, and no file is written or emptied.

3. The reviewer reads the change, tries again the call that emptied its file, and says whether a dependency is added. The form names the file's new hash. The other five files stay as I approved them by ADV-2026-12-31-64.

4. Nothing else of the file changes. Until this change is in, the two skills do not merge.
