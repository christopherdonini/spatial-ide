VERDICT: none — stopped at check 1 because a call was refused (quoted whole on the last line); attempt 2 at a6f8a7adbe85b07281ec5cf146ae7c13322f8533, the same reviewer resumed; own byte check not run; result at item 4's figures not read; numbers (i) not read (ii) not read; clauses true not read; sitting sentences as their answers not read; fault rows not read; first vertex not read; twelve marked not read; posture (a) not read (b) not read (c) not read (d) not read. Branch and commit: cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ a6f8a7adbe85b07281ec5cf146ae7c13322f8533

Under the refusal rule I stopped at the refused call and made no further call. Checks 2 to 8 were not started.

## What was done before the stop

**The three opening commands.** Each was run as one command, with its output saved to my folder, D:/wt-data/docsonly-gate-1218/r.

| Command | Exit | Output file | Output |
|---|---|---|---|
| `git -C D:/wt/docsonly rev-parse HEAD > D:/wt-data/docsonly-gate-1218/r/r-15-piece-head.txt 2>&1` | 0 | r-15-piece-head.txt | `a6f8a7adbe85b07281ec5cf146ae7c13322f8533` — matches the brief |
| `git -C D:/wt/docsonly status --porcelain > D:/wt-data/docsonly-gate-1218/r/r-16-piece-status.txt 2>&1` | 0 | r-16-piece-status.txt | 0 bytes: the checkout is clean |
| `git -C D:/wt/read-main-fa36dc45 rev-parse HEAD > D:/wt-data/docsonly-gate-1218/r/r-17-records-head.txt 2>&1` | 0 | r-17-records-head.txt | `fa36dc4591a1fa8702b176bad8ab2c9d4e14c490` — matches the brief |

The parent of a6f8a7ad was not checked by a command. It was to be one of the new script's assertions.

**Other commands.**
- `ls D:/wt/read-main-fa36dc45/state/directives | grep -E 'adv-2026-12-18-(28|29|30)'; echo rc=$?` — exit 0. It printed the three ruling file names for ADV-2026-12-18-28, -29 and -30, then `rc=0`.
- `wc -l` of the form, then `grep -n -E '^#|Amendment 4'` of it — exit 0. The form has 102 lines; Amendment 4's heading is the last heading.
- `sed -n '93,102p'` of the form — exit 0. This is Amendment 4, read whole. Its item 3 sets the budget for KNOWN-LIMITATIONS.md at most 100 added and 30 removed over the piece's whole range.
- `sed -n '1,9p;269,272p' D:/wt-data/docsonly-gate-1218/r/r-03-check.cjs > D:/wt-data/docsonly-gate-1218/r/r-18-r03-ends.txt` — exit 0. Output: r-18-r03-ends.txt, which holds the head and the tail of r-03.

**Rulings read whole.**
- `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-28-the-docs-only-gate-fail-stands-three-new-items-99-to-101-the-architect-drafts-them.md`
- `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-30-the-words-of-v0-2s-limitation-items-99-to-101-and-a-sentence-under-item-9.md`

I found no difference between these rulings and the coordinator's message on what check 1 must assert. These are:
- the six fences of ADV-2026-12-18-30 at its figures;
- the file at ADV-2026-12-18-30 item 4's figures;
- item 7's two number assertions;
- README.md and QUICKSTART.md unchanged from the first head;
- the second commit changing KNOWN-LIMITATIONS.md alone;
- the budget of 100 added and 30 removed.

**The refused call.** I wrote the new byte check as one quoted here-document, `cat > D:/wt-data/docsonly-gate-1218/r/r-19-check.cjs <<'EOF' … EOF`. It was r-03 whole, with three changes:
- REC set to D:/wt/read-main-fa36dc45;
- the constants H2 and A30 added;
- a new section 7 for the second head.

Claude Code did not run it, because the command was too long for the shell on Windows. By the refusal's own words the command was not run, so r-19-check.cjs should not exist in my folder. I did not check this, because the refusal stopped the work. The custodian can confirm it by a listing of my folder.

## Findings

Process only; there is nothing yet against the piece.

- **P1 — the check-1 script cannot be written the required way here.** The brief requires the script to be written by one quoted here-document. The harness refuses a here-document as long as the whole byte check, which is r-03 at 22116 B plus the new section. Its text says to save the script with the Write tool, which this agent does not have. Three ways the advisor could rule:
  - allow the script to be written by several appending here-documents;
  - allow a short new script that runs r-03 unchanged and then adds only the second-head assertions, the diff against r-03 being one of the files;
  - give the gate an agent that has a Write tool.

  I took none of these, because a refusal stops the work and another attempt would be another spelling of the refused call.

## Files read
- Whole: ADV-2026-12-18-28 and ADV-2026-12-18-30 (paths above, in D:/wt/read-main-fa36dc45).
- In part:
  - D:/wt/read-main-fa36dc45/governance/forms/root/V0-2-DOCS-ONLY-PIECE-AFTER-THE-SITTING-PREREGISTRATION.md (the headings, and Amendment 4 whole);
  - the directory listing of D:/wt/read-main-fa36dc45/state/directives (grep for the three rulings);
  - D:/wt-data/docsonly-gate-1218/r/r-03-check.cjs (head and tail lines, through r-18).

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer-2.md

Refused, by Claude Code (the harness), the Bash call writing D:/wt-data/docsonly-gate-1218/r/r-19-check.cjs by a here-document, quoted whole: "Claude Code did not run this command: it is too long to hand to the shell on Windows in one piece, and it does not fit when sent in pieces either. Save it as a script file outside /tmp, with the Write tool for example, then run that file with a short command."
