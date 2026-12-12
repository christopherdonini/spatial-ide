# G3 (cut/g3-export-of-a-new-local-folder): the words and claims commits, fb0be2f8 to 8312a597, worker report

*Filed by the custodian. The report of the worker (Sonnet), the words commit of ADV-2026-12-12-03 item 5 and the claims commit of ADV-2026-12-12-01 items 1 and 2, on G3's branch. Its appended bytes were prepared by the custodian's scripts; the custodian's own check after it finds each of the 10 documents at its head equal to its bytes at fb0be2f8 followed by its prepared append; by the facts script its first call was at 2026-12-12T02:01:14.702Z and its last at 2026-12-12T02:21:40.194Z, on claude-sonnet-5-5 alone, its calls Bash 26, Read 4, SubagentHandback 1; the 13 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T02:22:33Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3123 bytes, sha256 30aee683453b6258496d18db38aeec10b8dc5101caa25e7d48f09828a66f52df). Nothing is changed.*

---

G3 WORDS AND CLAIMS PUSHED 8312a5973e98448761d2c795fcc897dba4a2c36e; words 0b9c370984e3d02e462611345475c89a3f181f04; documents 2 and 8; checks 3 of 3 exit 0

- Step 1: HEAD was fb0be2f84e100c2f6e529fd4c83f36738b909976 (H). Porcelain was empty (w-01). ls-remote printed H.
- Script w-02-append.mjs checks blob id, append size and sha256, no CR, one final LF and not two. It writes nothing unless every entry passes, then post-checks old bytes + append bytes. Both manifests passed.
- Words output (w-03): ADR-037 22141 + 3019 = 25160; KNOWN-LIMITATIONS 279424 + 1844 = 281268.
- Words commit 0b9c3709: diff --stat named exactly the ADR-037 file and KNOWN-LIMITATIONS.md (25 insertions).
- Before the claims run, `git diff --name-only HEAD~1 HEAD` showed the words commit touched only those two, none of the claims manifest's eight paths.
- Claims output (w-06): all eight documents passed; sizes before, append, after:
  - ADR-024: 29784, 472, 30256
  - MULTIPOLYGON-MP1: 75907, 367, 76274
  - PUBLISH-APPROVAL-TTL: 33319, 926, 34245
  - PUBLISH-ATTEMPT-LIFECYCLE: 45812, 937, 46749
  - PUBLISH-FILTER-SENTENCE: 29927, 675, 30602
  - PUBLISH-REFUSAL-CODE: 18221, 1457, 19678
  - BUNDLE-REDACTION-SCAN: 133588, 372, 133960
  - MODULE-DOCS-STALE-STATEMENTS: 50446, 379, 50825
- Claims commit 8312a597: diff --stat named exactly the eight manifest paths (41 insertions).
- Checks, each in its own shared hold:
  - verify-test-claims, w-09 log, exit 0: "PASS — all 1212 claimed test(s) across 340 file(s) exist or are planned, superseded or withdrawn (108 planned, 39 superseded, 17 withdrawn, advisory)".
  - verify-cites, w-10 log, exit 0: "PASS — every rooted (in-tree) path:line reference across 5070 file(s) resolves. (375 loose reference(s) advised above.)"
  - verify-quotes, w-11 log, exit 0: "PASS — 276 checked, 244 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 971 ruling cites resolved, 0 ruling-cite errors."
- Push: normal, not forced. fb0be2f8..8312a597.
- End state:
  - HEAD is 8312a5973e98448761d2c795fcc897dba4a2c36e. HEAD~1 is 0b9c370984e3d02e462611345475c89a3f181f04. HEAD~2 is fb0be2f84e100c2f6e529fd4c83f36738b909976 (H).
  - ls-remote for the branch prints 8312a597...
  - Porcelain is empty.
  - Numstat (w-12) is 10 files, additions only, 0 deletions: 4 KNOWN-LIMITATIONS, 4 ADR-024, 21 ADR-037, 4 MP1, 6 TTL, 6 ATTEMPT-LIFECYCLE, 5 FILTER-SENTENCE, 8 REFUSAL-CODE, 4 BUNDLE-REDACTION, 4 MODULE-DOCS.
- Files read: both rulings, both manifests, and the git status/ls-remote outputs.
- Paths needed and not given: none.
- Departures: none. The two append commits were each preceded by the script's own checks. I did not diff the ADR-037 and KNOWN-LIMITATIONS appends against the ruling's fenced text myself, beyond the manifest's sha256 check. The Read tool was used on the two rulings.
- Logs and files are in D:/wt-data/g3-words-1212/w (w-01 to w-12, m-01 to m-03).
REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-words-and-claims-commits-worker-report.md
No call was refused.
