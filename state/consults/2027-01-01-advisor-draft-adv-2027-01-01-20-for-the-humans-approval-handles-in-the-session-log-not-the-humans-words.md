*Filed by the custodian from the advisor's file ADV-2027-01-01-20 (1470 bytes, sha256 9fc6620c75489ea989d62de2f2256d3d88478e366a302982d126a052b042494d). One word of its first line, a first name, is masked as <user>. It waits for the human's word: nothing of it is in force.*

Draft for <user>'s approval.

To the custodian, 2027-01-01.

1. My section on the session log (ADV-2026-12-31-70) lets the log hold handles. When I approved it I did not know that the protocol document says the opposite. SKP-V0, section 3, and the comment of the module that defines the handles say that no handle is written to disk or logged.

2. The app's log holds handles today. Of the page's 53 lines, 24 can write the handle of a stream or of a dataset. No line writes a session reference or a cancel key. Both gates read what such a handle gives to someone who has the log. After the session: nothing. During the session, without the session token: nothing. With the token: a stream handle works once, for at most 30 seconds after it was made, and only before the app has used it. A dataset handle gives nothing on the data plane.

3. The log keeps the handles of streams and datasets. They are how one stream is followed through a log when a fault is looked for.

4. The protocol's text gets an exception for the app's session log, for these two kinds only. The rest of its rule stays: no handle is used again after a restart, and a session reference and a cancel key are never logged.

5. The exception goes in as a piece of its own after the section, with the full form and both gates. Its words are the advisor's. A gate that finds it wider than this message brings it back to me through the advisor.

6. My section on the session log merges as I approved it.
